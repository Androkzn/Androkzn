// Deterministic mixed failures, stalls, late callbacks, bursts and repeated closes.
import { createTelemetry } from './proposal/telemetry.ts'
import assert from 'node:assert/strict'
let seed = 71,
  rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296
let touched = 0,
  dispatched = 0
const flush = async () => {
  for (let i = 0; i < 6; i++) await Promise.resolve()
}
for (let trial = 0; trial < 1000; trial++) {
  let t = 0,
    events = [],
    attempts = 0,
    last = -1,
    reset = 0,
    idCount = 0,
    terminated = false,
    identified = false,
    errors = []
  let clock = {
    now: () => t,
    random: rnd,
    after: (delay, fn) => {
      let entry = { at: t + delay, live: true, fn }
      events.push(entry)
      return () => {
        entry.live = false
      }
    }
  }
  function op(name, factor, callback = () => {}) {
    const val = rnd()
    if (val < 0.08) throw new Error(name + ' sync throw')
    return new Promise((resolve, reject) => {
      if (val <= 0.15) return
      clock.after(Math.round(factor * rnd()), () => {
        if (val < 0.42) reject(Error(name + ' async reject'))
        else {
          callback()
          resolve()
        }
      })
    })
  }
  const sdk = {
    load() {
      attempts++
      if (terminated) errors.push('load after close')
      return op('load', 1500)
    },
    track(n) {
      const i = Number(n.slice(1))
      if (terminated || !identified || last >= i) errors.push('bad dispatch')
      last = i
      dispatched++
      return op('track', 112)
    },
    reset() {
      reset++
      identified = false
      if (rnd() < 0.3) throw Error('reset failed')
    }
  }
  const identify = () => {
    idCount++
    if (terminated) errors.push('late identify')
    return op('identify', 800, () => {
      identified = true
    })
  }
  const gate = createTelemetry(sdk, identify, clock, trial % 2 ? 'spread' : 'short')
  let settled = 0,
    total = 0
  const record = () => {
    let i = total++
    void gate.record('e' + i).then((res) => {
      assert(['expired', 'unknown', 'ok', 'closed', 'overflow', 'unavailable'].includes(res))
      settled++
      touched++
    })
  }
  for (let j = 0; j < 35; j++)
    clock.after(Math.round(rnd() * 4800), () => {
      for (let j = 0, n = Math.ceil(20 * rnd()); j < n; j++) record()
    })
  if (trial % 3)
    clock.after(Math.round(rnd() * 5000), () => {
      terminated = true
      gate.close()
      gate.close()
    })
  while (true) {
    await flush()
    events.sort((a, b) => a.at - b.at)
    if (!events.length) break
    const next = events.shift()
    if (!next.live) continue
    t = next.at
    next.fn()
    const s = gate.snapshot()
    assert(s.active <= 4)
    assert(s.waiting + s.active <= 64)
    assert(attempts <= 3)
    assert(idCount <= 1)
    assert(reset <= 1)
  }
  await flush()
  assert.equal(total, settled)
  assert.deepEqual(errors, [])
}
console.log({ trials: 1000, settled: touched, dispatched })
