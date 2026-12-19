// Optional app-side policy for disposable analytics on one authenticated page.
// Nothing here changes Userflow.js or reads its private queue.
type SDK = {
  load(): Promise<void>
  track(name: string): Promise<void>
  reset(): void | Promise<void>
}
type Clock = {
  now(): number
  random(): number
  after(ms: number, fn: () => void): () => void
}
const browserClock: Clock = {
  now: () => performance.now(),
  random: Math.random,
  after(ms, fn) {
    const timer = setTimeout(fn, ms)
    return () => clearTimeout(timer)
  }
}
type Outcome =
  | 'ok'
  | 'overflow'
  | 'expired'
  | 'closed'
  | 'unavailable'
  | 'unknown'
  | 'invalid'
type Item = {name: string; born: number; settle: (result: Outcome) => void}
type Phase = 'loading' | 'identifying' | 'ready' | 'unavailable' | 'closed'
const policy = {
  capacity: 64,
  ttlMs: 2000,
  deadlineMs: 5000,
  attempts: 3,
  retryBaseMs: 250,
  concurrency: 4,
  drainIntervalMs: 16,
  trackTimeoutMs: 5000
} as const

// WebKit remembers a failed module script for the page lifetime: loading the same URL again
// fails at once, without a request. Safari 14+ and Chrome on iOS 100+ get the module build, so give
// each retry its own URL. The loader reads these variables on every load() call.
const scriptUrls = {
  USERFLOWJS_ES2020_URL: 'https://js.userflow.com/es2020/userflow.js',
  USERFLOWJS_LEGACY_URL: 'https://js.userflow.com/legacy/userflow.js'
} as const
type ScriptHost = {USERFLOWJS_ENV_VARS?: Record<string, unknown>}

export function useRetryScriptUrls(
  retry: number,
  host: ScriptHost | undefined = typeof window === 'undefined'
    ? undefined
    : (window as ScriptHost)
) {
  if (!host) return
  const env = (host.USERFLOWJS_ENV_VARS = host.USERFLOWJS_ENV_VARS || {})
  for (const key of Object.keys(scriptUrls) as (keyof typeof scriptUrls)[]) {
    const current = env[key]
    const base = (typeof current === 'string' ? current : scriptUrls[key])
      .replace(/([?&])retry=\d+$/, '')
      .replace(/[?&]$/, '')
    env[key] = base + (base.includes('?') ? '&' : '?') + 'retry=' + retry
  }
}

export function createTelemetry(
  sdk: SDK,
  // Set config, call init once and return identify() immediately. No delayed side effects.
  identify: () => Promise<void>,
  clock: Clock = browserClock,
  profile: 'short' | 'spread' = 'short'
) {
  let phase: Phase = 'loading'
  let attempts = 0,
    highWater = 0,
    resetErrors = 0
  let initialized = false
  let cancelRetry: (() => void) | undefined
  let cancelPump: (() => void) | undefined
  const queue: Item[] = []
  const inFlight = new Map<Item, () => void>()
  const start = clock.now()
  const cancelDeadline = clock.after(policy.deadlineMs, () =>
    stop('unavailable')
  )

  async function resetSession() {
    try {
      await sdk.reset()
    } catch {
      resetErrors++
    }
  }

  function stop(reason: 'closed' | 'unavailable') {
    if (
      phase === 'closed' ||
      (phase === 'unavailable' && reason === 'unavailable')
    )
      return
    const shouldReset =
      initialized && (reason === 'closed' || phase === 'identifying')
    phase = reason
    cancelDeadline()
    cancelRetry?.()
    cancelPump?.()
    for (const item of queue.splice(0)) item.settle(reason)
    // The SDK might have accepted the call. Do not retry an ambiguous result.
    for (const [item, cancel] of inFlight) {
      cancel()
      item.settle('unknown')
    }
    inFlight.clear()
    if (shouldReset) {
      initialized = false
      void resetSession()
    }
  }

  function expire() {
    const cut = clock.now() - policy.ttlMs
    while (queue.length && queue[0].born <= cut)
      queue.shift()!.settle('expired')
  }
  function schedule() {
    if (
      phase !== 'ready' ||
      cancelPump ||
      !queue.length ||
      inFlight.size >= policy.concurrency
    )
      return
    cancelPump = clock.after(policy.drainIntervalMs, () => {
      cancelPump = undefined
      pump()
    })
  }
  function dispatch(item: Item) {
    // A previous synchronous track call can use up the remaining lifetime.
    if (clock.now() - item.born >= policy.ttlMs) return item.settle('expired')
    const cancel = clock.after(policy.trackTimeoutMs, () => stop('unavailable'))
    inFlight.set(item, cancel)
    function finish(outcome: Outcome) {
      if (!inFlight.delete(item)) return
      cancel()
      item.settle(outcome)
      schedule()
    }
    try {
      sdk.track(item.name).then(
        () => finish('ok'),
        () => finish('unknown')
      )
    } catch {
      finish('unknown')
    }
  }
  function pump() {
    expire()
    const slots = policy.concurrency - inFlight.size
    for (let i = 0; phase === 'ready' && i < slots && queue.length; i++) {
      dispatch(queue.shift()!)
    }
    schedule()
  }

  async function begin() {
    if (phase !== 'loading') return
    if (clock.now() - start >= policy.deadlineMs) return stop('unavailable')
    attempts++
    if (attempts > 1) useRetryScriptUrls(attempts - 1)
    try {
      await sdk.load()
    } catch {
      if (phase !== 'loading') return
      if (attempts >= policy.attempts) return stop('unavailable')
      // Equal jitter, retry only explicit loader failures. A hung load has one deadline.
      const base = profile === 'spread' ? 600 : policy.retryBaseMs
      const delay = base * 2 ** (attempts - 1)
      cancelRetry = clock.after(
        Math.floor((delay * (1 + clock.random())) / 2),
        begin
      )
      return
    }
    if (phase !== 'loading') return
    if (clock.now() - start >= policy.deadlineMs) return stop('unavailable')
    phase = 'identifying'
    initialized = true
    try {
      await identify()
    } catch {
      return stop('unavailable')
    }
    if (phase !== 'identifying') return
    if (clock.now() - start >= policy.deadlineMs) return stop('unavailable')
    cancelDeadline()
    phase = 'ready'
    pump()
  }

  function record(name: string): Promise<Outcome> {
    if (phase === 'closed' || phase === 'unavailable') {
      return Promise.resolve(phase)
    }
    // Keep only short event names, no user attributes or arbitrary payloads.
    if (typeof name !== 'string' || !/^[a-z][a-z0-9_]{0,63}$/.test(name))
      return Promise.resolve('invalid')
    expire()
    const depth = queue.length + inFlight.size
    if (depth >= policy.capacity) return Promise.resolve('overflow')
    highWater = Math.max(highWater, depth + 1)
    return new Promise<Outcome>(settle => {
      const item = {name, born: clock.now(), settle}
      if (
        phase === 'ready' &&
        !queue.length &&
        inFlight.size < policy.concurrency
      )
        dispatch(item)
      else {
        queue.push(item)
        schedule()
      }
    })
  }

  void begin()
  return {
    record,
    close: () => stop('closed'),
    snapshot: () => ({
      phase,
      attempts,
      highWater,
      waiting: queue.length,
      active: inFlight.size,
      resetErrors
    })
  }
}
