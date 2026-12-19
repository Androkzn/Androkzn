import {setImmediate as nextTurn} from 'timers'
import {createTelemetry} from '../examples/optional-telemetry/telemetry'

// Let promise continuations schedule retries before moving the fake clock.
function settle() {
  return new Promise<void>(resolve => nextTurn(resolve))
}

function fixture() {
  const sdk = {
    load: jest.fn(async () => {}),
    track: jest.fn(async (_name: string) => {}),
    reset: jest.fn()
  }
  const identify = jest.fn(async () => {})
  // Use the lower end of each jitter interval to make retry times exact.
  const clock = {
    now: () => Date.now(),
    random: () => 0,
    after(ms: number, callback: () => void) {
      const timer = setTimeout(callback, ms)
      return () => clearTimeout(timer)
    }
  }
  return {
    sdk,
    identify,
    start: () => createTelemetry(sdk, identify, clock)
  }
}

beforeEach(() => {
  jest.useFakeTimers('modern')
})
afterEach(() => {
  jest.useRealTimers()
})

test('a quiet page recovers without a second call from the host', async () => {
  const {sdk, identify, start} = fixture()
  sdk.load.mockRejectedValueOnce(new Error('script failed'))
  const page = start()
  await settle()
  jest.advanceTimersByTime(124)
  expect(sdk.load).toHaveBeenCalledTimes(1)
  jest.advanceTimersByTime(1)
  await settle()
  expect(sdk.load).toHaveBeenCalledTimes(2)
  expect(identify).toHaveBeenCalledTimes(1)
  expect(page.snapshot().phase).toBe('ready')
  expect(sdk.track).not.toHaveBeenCalled()
  page.close()
})

test('persistent failures stop after three attempts and bound pending work', async () => {
  const {sdk, identify, start} = fixture()
  sdk.load.mockRejectedValue(new Error('blocked'))
  const page = start()
  const events = Array.from({length: 64}, () => page.record('view'))
  await expect(page.record('overflow')).resolves.toBe('overflow')
  await settle()
  for (const delay of [125, 250, 5000]) {
    jest.advanceTimersByTime(delay)
    await settle()
  }
  expect(await Promise.all(events)).toEqual(Array(64).fill('unavailable'))
  expect(sdk.load).toHaveBeenCalledTimes(3)
  expect(identify).not.toHaveBeenCalled()
  expect(page.snapshot()).toMatchObject({highWater: 64, waiting: 0, active: 0})
})

test('a stalled load cannot initialize the page after its deadline', async () => {
  const {sdk, identify, start} = fixture()
  let finish!: () => void
  sdk.load.mockReturnValue(
    new Promise<void>(resolve => {
      finish = resolve
    })
  )
  const page = start()
  const event = page.record('invite_opened')
  jest.advanceTimersByTime(5000)
  await expect(event).resolves.toBe('unavailable')
  finish()
  await settle()
  expect(sdk.load).toHaveBeenCalledTimes(1)
  expect(identify).not.toHaveBeenCalled()
})

test('closing the page during backoff cancels the retry', async () => {
  const {sdk, start} = fixture()
  sdk.load.mockRejectedValueOnce(new Error('offline'))
  const page = start()
  const pending = page.record('view')
  await settle()
  expect(jest.getTimerCount()).toBe(2)
  page.close()
  jest.runAllTimers()
  await expect(pending).resolves.toBe('closed')
  expect(sdk.load).toHaveBeenCalledTimes(1)
})

test('only fresh events dispatch after identity and ambiguous outcomes never replay', async () => {
  const {sdk, identify, start} = fixture()
  let identified!: () => void
  identify.mockReturnValue(
    new Promise<void>(resolve => {
      identified = resolve
    })
  )
  sdk.track.mockRejectedValueOnce(new Error('unknown outcome'))
  const page = start()
  const stale = page.record('old_screen')
  await settle()
  jest.advanceTimersByTime(2000)
  const fresh = page.record('new_screen')
  expect(sdk.track).not.toHaveBeenCalled()
  identified()
  await expect(stale).resolves.toBe('expired')
  await expect(fresh).resolves.toBe('unknown')
  jest.runAllTimers()
  expect(sdk.track.mock.calls).toEqual([['new_screen']])
  page.close()
})

test('an identity failure never retries load or replays events', async () => {
  const {sdk, identify, start} = fixture()
  identify.mockRejectedValueOnce(new Error('signed out'))
  const page = start()
  await expect(page.record('view')).resolves.toBe('unavailable')
  jest.runAllTimers()
  expect(sdk.load).toHaveBeenCalledTimes(1)
  expect(identify).toHaveBeenCalledTimes(1)
  expect(sdk.track).not.toHaveBeenCalled()
  expect(sdk.reset).toHaveBeenCalledTimes(1)
})
