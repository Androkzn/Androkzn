// Node-only validation of the live engine's two exported paths.
// Virtual contexts validate the model, not browser rendering or network behavior.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
const enginePath = new URL('./live/engine.js',import.meta.url)
const referencePath = new URL('./out/results.json', import.meta.url)
const ref = JSON.parse(readFileSync(referencePath, 'utf8'))
const engine = new vm.Script(readFileSync(enginePath,'utf8'), {filename: enginePath.pathname})
const outages = [0,250,500,750,1000,1500,2000]
const cases = [...outages.map(ms=>({mode:'recovery',ms})), {mode:'pressure',ms:750}, {mode:'waves',ms:750}]
const thresholds = Array.from({length:49}, (_,i)=>100+i*50)
assert.deepEqual([...new Set(ref.profiles.map(r=>r.downUntil))], outages)
assert.equal(ref.profiles.length, 14)
assert.equal(thresholds.at(-1),2500)
const totals = {cases: 0, recovery: 0, pairedSliderComparisons: 0, individualSliderCounts: 0, pressure: 0, waves: 0, identicalToFirstRun: 0}
// Independent direct expression for the readiness times. No SDK or scheduler.
// Integer division and 32-bit modular arithmetic are done in BigInt here.
function expectedTimes(outage, base) {
  const result = []
  const modulus = 2n ** 32n
  for (let i=1n; i<=1000n; i++) {
    let seed = (i * 0x9e3779b1n) % modulus
    const delay = max => {
      seed = (1664525n * seed + 1013904223n) % modulus
      return Number((modulus + seed) * BigInt(max) / (2n * modulus))
    }
    const second = 100 + delay(base)
    const third = second + 100 + delay(2*base)
    const start = [0,second,third].find(t=>t>=outage)
    if (start !== undefined) result.push(start + 100 + 20)
  }
  return result.sort((a,b)=>a-b)
}
const oracle = new Map(outages.map(ms=>[ms, [expectedTimes(ms,250), expectedTimes(ms,600)]]))
const byCase = new Map()
function runner(path) {
  const messages = []
  const sandbox = path==='main' ? {window:{}} : {self:{postMessage:value=>messages.push(value)}}
  engine.runInNewContext(Object.assign(sandbox, {CustomEvent}))
  if (path==='main') return job => sandbox.window.runStudy(job.mode,job.ms)
  return async job => {
    await sandbox.self.onmessage({data:job})
    assert.equal(messages.length,1)
    return messages.shift()
  }
}
for (const path of ['main','worker']) {
  const run = runner(path)
  for (let round=1;round<=2;round++) {
    for (const job of cases) {
      const key = job.mode + '-' + job.ms
      const where = [path,round,key].join('/')
      const output = structuredClone(await run(job))
      assert.equal(output.mode,job.mode,where)
      assert.equal(output.ok,true,where)
      if (byCase.has(key)) {
        assert.deepEqual(output,byCase.get(key),where)
        totals.identicalToFirstRun++
      } else byCase.set(key,output)
      const {rows} = output
      if (job.mode==='recovery') {
        assert.equal(output.ms,job.ms,where)
        const rowsRef = ref.profiles.filter(r=>r.downUntil===job.ms)
        assert.deepEqual(rows.map(({times,...rest})=>rest),rowsRef,where)
        const timesRef = oracle.get(job.ms)
        assert.deepEqual(rows.map(r=>r.times),timesRef,where)
        const indices = [0,0]
        for (const cutoff of thresholds) {
          for (const index of [0,1]) {
            const a = timesRef[index]
            while (indices[index] < a.length && a[indices[index]] <= cutoff) indices[index]++
            const n = rows[index].times.filter(t=>t<=cutoff).length
            assert.equal(n,indices[index],where+'/'+index+'/'+cutoff)
            if (cutoff===1100 || cutoff===2000) assert.equal(n,rowsRef[index]['by'+cutoff],where)
            totals.individualSliderCounts++
          }
          totals.pairedSliderComparisons++
        }
      } else if (job.mode==='pressure') {
        assert.deepEqual(rows,ref.runs.outage,where)
        assert.equal(rows[2].overflow+rows[2].unavailable,rows[2].input,where)
      } else {
        assert.deepEqual(rows,ref.fleets,where)
        for (const r of rows) {
          assert.equal(r.bins.reduce((s,[,n])=>s+n,0),r.retries,where)
          assert.equal(Math.max(...r.bins.map(([,n])=>n)),r.peak,where)
        }
      }
      totals[job.mode]++
      totals.cases++
    }
    console.log('PASS', path, 'round', round, cases.length, 'scenarios')
  }
}
assert.equal(byCase.size,9)
assert.equal(totals.individualSliderCounts,2744)
console.log('PASS',JSON.stringify(totals))
