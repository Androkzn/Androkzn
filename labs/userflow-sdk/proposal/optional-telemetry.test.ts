import {setImmediate as nextTurn} from 'timers'
import {
  createTelemetry,
  useRetryScriptUrls
} from '../examples/optional-telemetry/telemetry'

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

test('each dispatch rechecks expiry even when an earlier track call takes time', async () => {
  const {sdk, start} = fixture()
  sdk.track.mockImplementationOnce(async () => {
    // Synchronous work inside the first call crosses the event age limit.
    jest.advanceTimersByTime(5)
  })
  const page = start()
  const pending = ['first', 'second', 'third'].map(name => page.record(name))
  jest.advanceTimersByTime(1999)
  await settle()
  expect(await Promise.all(pending)).toEqual(['ok', 'expired', 'expired'])
  expect(sdk.track.mock.calls).toEqual([['first']])
  page.close()
})

test('closing during identification prevents dispatch after late success', async () => {
  const {sdk, identify, start} = fixture()
  let finish!: () => void
  identify.mockReturnValue(
    new Promise<void>(resolve => {
      finish = resolve
    })
  )
  const page = start()
  const pending = page.record('invite_opened')
  await settle()
  expect(page.snapshot().phase).toBe('identifying')
  page.close()
  page.close()
  finish()
  await settle()
  expect(await pending).toBe('closed')
  expect(await page.record('stale')).toBe('closed')
  expect(sdk.track).not.toHaveBeenCalled()
  expect(sdk.reset).toHaveBeenCalledTimes(1)
  expect(jest.getTimerCount()).toBe(0)
})

test('failed cleanup is counted and late work cannot reopen a closed page', async () => {
  const {sdk, start} = fixture()
  sdk.reset.mockImplementation(() => {
    throw new Error('reset failed')
  })
  const page = start()
  await settle()
  page.close()
  expect(page.snapshot()).toMatchObject({phase: 'closed', resetErrors: 1})
  expect(await page.record('late')).toBe('closed')
  expect(sdk.track).not.toHaveBeenCalled()
})

test('a rejected asynchronous reset is observed without reopening the session', async () => {
  const {sdk, start} = fixture()
  sdk.reset.mockRejectedValueOnce(new Error('cleanup unavailable'))
  const page = start()
  await settle()
  page.close()
  await settle()
  expect(page.snapshot()).toMatchObject({phase: 'closed', resetErrors: 1})
  expect(sdk.reset).toHaveBeenCalledTimes(1)
})

test('a stalled dispatch stops local tracking without replay or premature reset', async () => {
  const {sdk, start} = fixture()
  const page = start()
  await settle()
  sdk.track.mockReturnValueOnce(new Promise<void>(() => {}))
  const pending = page.record('view')
  jest.advanceTimersByTime(5000)
  await expect(pending).resolves.toBe('unknown')
  await expect(page.record('later')).resolves.toBe('unavailable')
  expect(sdk.track).toHaveBeenCalledTimes(1)
  expect(sdk.reset).not.toHaveBeenCalled()
  page.close()
  expect(sdk.reset).toHaveBeenCalledTimes(1)
  expect(jest.getTimerCount()).toBe(0)
})

type ScriptHost = {USERFLOWJS_ENV_VARS?: Record<string, unknown>}
// Read through a function so TypeScript does not narrow the global after delete.
const envVar = (key: string) => (window as ScriptHost).USERFLOWJS_ENV_VARS?.[key]

test('each retry requests the SDK script from its own URL', async () => {
  const host = window as ScriptHost
  delete host.USERFLOWJS_ENV_VARS
  const {sdk, identify, start} = fixture()
  const seen: unknown[] = []
  sdk.load.mockImplementation(async () => {
    seen.push(envVar('USERFLOWJS_ES2020_URL'))
    if (seen.length < 3) throw new Error('script failed')
  })
  const page = start()
  await settle()
  jest.advanceTimersByTime(125)
  await settle()
  jest.advanceTimersByTime(250)
  await settle()
  // A healthy first attempt keeps the configured URL. Retries never reuse a failed one.
  expect(seen).toEqual([
    undefined,
    'https://js.userflow.com/es2020/userflow.js?retry=1',
    'https://js.userflow.com/es2020/userflow.js?retry=2'
  ])
  expect(envVar('USERFLOWJS_LEGACY_URL')).toBe(
    'https://js.userflow.com/legacy/userflow.js?retry=2'
  )
  expect(identify).toHaveBeenCalledTimes(1)
  expect(page.snapshot().phase).toBe('ready')
  page.close()
  delete host.USERFLOWJS_ENV_VARS
})

test('retry URLs keep host-configured script URLs and their query', () => {
  const host: ScriptHost = {
    USERFLOWJS_ENV_VARS: {
      USERFLOWJS_BROWSER_TARGET: 'es2020',
      USERFLOWJS_ES2020_URL: 'https://cdn.example.com/uf.js?v=3'
    }
  }
  useRetryScriptUrls(1, host)
  useRetryScriptUrls(2, host)
  expect(host.USERFLOWJS_ENV_VARS).toEqual({
    USERFLOWJS_BROWSER_TARGET: 'es2020',
    USERFLOWJS_ES2020_URL: 'https://cdn.example.com/uf.js?v=3&retry=2',
    USERFLOWJS_LEGACY_URL: 'https://js.userflow.com/legacy/userflow.js?retry=2'
  })
  expect(() => useRetryScriptUrls(1, undefined)).not.toThrow()
})
