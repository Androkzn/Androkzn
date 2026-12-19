// Independent count of every equiprobable integer wait pair in the timing model.
// No SDK code, random generator or saved summaries. Run with node exact-timing.mjs.
import assert from 'node:assert/strict'

const outages = [0, 250, 500, 750, 1000, 1500, 2000]
const scriptMs = 100
const identityMs = 20
const maxCutoff = 2500

function enumerate(base, outage) {
  const cumulative = new Uint32Array(maxCutoff + 1)
  let pairs = 0
  for (let wait1 = base / 2; wait1 < base; wait1++) {
    for (let wait2 = base; wait2 < base * 2; wait2++) {
      // Count even unused waits so early successes retain their full weight.
      pairs++
      let start = 0
      if (start < outage) start += scriptMs + wait1
      if (start < outage) start += scriptMs + wait2
      if (start < outage) continue // all three attempts failed
      const ready = start + scriptMs + identityMs
      assert.ok(ready <= maxCutoff)
      cumulative[ready]++
    }
  }
  assert.equal(pairs, (base / 2) * base)
  for (let t = 1; t <= maxCutoff; t++) cumulative[t] += cumulative[t - 1]
  return {pairs, by: t => cumulative[Math.floor(t)]}
}

for (const outage of outages) {
  const short = enumerate(250, outage)
  const long = enumerate(600, outage)
  if (outage === 750) {
    assert.deepEqual([short.by(1100), long.by(1100)], [17125, 0])
    assert.deepEqual([short.by(2000), long.by(2000)], [17125, 172979])
    const firstLead = Array.from({length: maxCutoff + 1}, (_, t) => t)
      .find(t => long.by(t) * short.pairs > short.by(t) * long.pairs)
    assert.equal(firstLead, 1698)
    console.log('First longer-wait lead under independent uniform jitter (ms)', firstLead)
  }
  for (const t of [1100, 2000]) {
    const show = x => x.by(t) + '/' + x.pairs + ' (' + (100*x.by(t)/x.pairs).toFixed(4) + '%)'
    console.log('outage', outage, 'by', t, 'short', show(short), 'long', show(long))
  }
}
