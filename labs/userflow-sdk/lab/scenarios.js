// No external requests. Deterministic scheduler. At most one loader insertion
// pending at once. Promise chains are drained between simulated turns.
function scheduler(seed = 19) {
  let t = 0, seq = 0
  const jobs = []
  const clock = {
    now: () => t,
    random() {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
      return seed / 4294967296
    },
    after(ms, fn) {
      const item = {at: t + ms, fn, id: ++seq, live: true}
      jobs.push(item)
      return () => { item.live = false }
    },
    async advance(until) {
      if (until < t) throw Error('Clock ran backwards')
      for (;;) {
        for (let i = 0; i < 10; i++) await Promise.resolve()
        jobs.sort((a,b) => a.at - b.at || a.id - b.id)
        if (!jobs.length || jobs[0].at > until) break
        const job = jobs.shift()
        t = job.at
        if (job.live) job.fn()
      }
      t = until
    }
  }
  return clock
}

function setup(clock, config = {}) {
  const w = {}, attempts = [], warnings = [], called = [], scriptErrors = []
  let active = 0, maxActive = 0, didIdentify = false
  const log = action => called.push([clock.now(), action])
  // Minimal successful hand-off stub for exercising the *adapter* only.
  // We do not emulate the private runtime draining its own queue.
  function handoff() {
    Object.assign(w.userflow, {
      init() {log('init')},
      reset() {log('reset'); didIdentify = false},
      identify() {
        log('identify')
        return new Promise((resolve,reject) => clock.after(config.identityMs ?? 20, () => {
          if (config.failIdentity) return reject(Error('Identity unavailable'))
          didIdentify = true
          log('identified')
          resolve()
        }))
      },
      track(name) {
        if (!didIdentify) log('before_identity')
        log(name)
        maxActive = Math.max(maxActive, ++active)
        return new Promise((resolve, reject) => {
          if (config.hangTrack) return
          clock.after(config.trackMs ?? 5, () => {
            active--
            if (config.failTrack) reject(Error('Unknown outcome'))
            else resolve()
          })
        })
      }
    })
  }
  const document = {
    createElement(tag) {
      if (tag !== 'script') throw Error('Unexpected element')
      return {}
    },
    head: {
      appendChild(script) {
        const index = attempts.push(clock.now())
        // Observe the loader's shared rejection without altering any SDK call result.
        clock.after(0, () => w.userflow.load().catch(e => scriptErrors.push(e.message)))
        if (config.hang) return
        clock.after(config.latency ?? 100, () => {
          if (config.downUntil !== undefined ? attempts[index-1] < config.downUntil : index <= (config.failures ?? Infinity)) script.onerror()
          else { handoff(); script.onload() }
        })
      },
      removeChild() {}
    }
  }
  const sdk = loadOriginal(w,document,{userAgent:'Chrome/130'},CustomEvent,{warn: msg => warnings.push(msg)})
  return {
    w, sdk, attempts, warnings, scriptErrors, called, maxActive: () => maxActive,
    identify() { sdk.init('local-example'); return sdk.identify('synthetic-user') }
  }
}

async function simulate(mode, options = {}) {
  const {count = 1000, span = 10000, seed = 19} = options
  if (mode === 'direct' && (options.downUntil !== undefined || options.failures !== undefined)) {
    throw Error('Direct comparison stops at the loader boundary. No runtime flush is modeled.')
  }
  const clock = scheduler(seed)
  const ctx = setup(clock, options)
  const {sdk,w,attempts,identify,called} = ctx
  const outcomes = {}
  const countResult = key => { outcomes[key] = (outcomes[key] || 0) + 1 }
  let gate, ready = false, peak = 0, controlPending = 0
  const series = []
  if (mode === 'direct') {
    controlPending++
    identify().then(() => controlPending--, () => controlPending--)
  } else if (mode === 'loadFirst') {
    // Example consumer policy: ignore pre-ready telemetry. Not an SDK default.
    sdk.load().then(identify).then(() => ready = true, () => {})
  } else if (mode === 'bounded' || mode === 'retryOnly') {
    gate = createTelemetry(sdk, identify, clock, options.profile)
  } else throw Error('Unknown policy')
  for (let i = 0; i < count; i++) {
    await clock.advance(i * span / count)
    if (mode === 'retryOnly' && gate.snapshot().phase !== 'ready') countResult('notReady')
    else if (gate) gate.record('item_viewed').then(countResult)
    else if (mode === 'loadFirst' && !ready) countResult('notReady')
    else sdk.track('item_viewed').then(() => countResult('ok'), () => countResult('unknown'))
    const depth = gate ? gate.snapshot().waiting + gate.snapshot().active :
      mode === 'direct' ? w.USERFLOWJS_QUEUE.length - 2 : 0
    peak = Math.max(peak, depth)
    if (i % Math.max(1, Math.ceil(count/100)) === 0) series.push([clock.now(),depth,attempts.length])
  }
  await clock.advance(span + 6000)
  const pending = count - Object.values(outcomes).reduce((a,b) => a+b,0)
  series.push([clock.now(),pending,attempts.length])
  return {mode, count, span, attempts, peak, pending, outcomes, controlPending,
    loaderEntries:w.USERFLOWJS_QUEUE.length, maxActive:ctx.maxActive(),
    phase:gate?.snapshot().phase, series, called, errors:ctx.scriptErrors.length}
}

function navigation(loader, copies, op, win) {
  const calls = [], hits = []
  const event = op === 'pushState' ? 'userflow:pushstate' : 'userflow:replacestate'
  const listener = () => hits.push(win.history.state?.n)
  const original = win.history[op]
  win.history[op] = function (...args) {
    calls.push(args[0])
    return original.apply(this, args)
  }
  win.addEventListener(event, listener)
  let first
  for (let i = 0; i < copies; i++) {
    const instance = loader(win, {}, {}, win.CustomEvent || CustomEvent, console)
    if (i === 0) first = instance
    if (first !== instance) throw Error('Unexpected singleton change')
  }
  win.history[op]({n: 42}, '')
  win.removeEventListener(event, listener)
  return {nativeCalls:calls.length, notifications:hits.length, seen:hits}
}

// All clients fail twice. Only the delay distribution changes.
// Both target 75% of the ceiling before integer rounding.
async function fleet(size = 1000, jitter = true) {
  const bins = new Map()
  for (let i = 1; i <= size; i++) {
    const clock = scheduler(Math.imul(i, 0x9e3779b1))
    if (!jitter) clock.random = () => 0.5
    const ctx = setup(clock, {failures: 2})
    const gate = createTelemetry(ctx.sdk,ctx.identify,clock)
    await clock.advance(2000)
    if (gate.snapshot().phase !== 'ready' || ctx.attempts.length !== 3) throw Error('Expected two retries')
    for (const t of ctx.attempts.slice(1)) {
      const bin = Math.floor(t / 25) * 25
      bins.set(bin, (bins.get(bin) || 0) + 1)
    }
  }
  return {size, jitter, binMs:25, initial:size, retries:size*2, peak:Math.max(...bins.values()),
    bins:Array.from(bins).sort((a,b) => a[0]-b[0])}
}

// Matched virtual clients with no additional calls after page entry.
// The client issues one optional event at t=0. Readiness is an identity stub,
// never a claim about a real guide or end-user activation.
async function sweep(size, profile, downUntil, keepTimes = false) {
  const times = []
  let early = 0, attempts = 0
  for(let i = 1; i <= size; i++) {
    const clock = scheduler(Math.imul(i,0x9e3779b1))
    const ctx = setup(clock,{downUntil})
    const gate = createTelemetry(ctx.sdk,ctx.identify,clock,profile)
    const result = gate.record('first_view')
    await clock.advance(6000)
    const stamp = ctx.called.find(e=>e[1]==='identified')
    if (stamp) times.push(stamp[0])
    if (await result === 'ok') early++
    attempts += ctx.attempts.length
  }
  times.sort((a,b)=>a-b)
  return {...(keepTimes ? {times} : {}), size, profile, downUntil, attempts, ready:times.length, early,
    by1100:times.filter(t=>t<=1100).length, by2000:times.filter(t=>t<=2000).length,
    p50:times[Math.ceil(times.length*0.50)-1] ?? null, p95:times[Math.ceil(times.length*0.95)-1] ?? null}
}
