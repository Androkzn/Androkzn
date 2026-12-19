import './compile.mjs'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const {createTelemetry, sweep, fleet, setup, simulate, scheduler, navigation, loadOriginal, loadGuarded, policy} = await import('../out/compiled.mjs')
const checks = []
async function check(name, fn) {
  await fn()
  checks.push(name)
  console.log('PASS',name)
}
function create(opts) {
  const clock = scheduler()
  const ctx = setup(clock, opts)
  return {...ctx, clock, gate: createTelemetry(ctx.sdk,ctx.identify,clock)}
}
function summarize(s) {
  return {policy:s.mode, input:s.count, scripts:s.attempts.length, attemptsMs:s.attempts.slice(0,4),
    peakEvents:s.peak, pending:s.pending, ...s.outcomes, maxActive:s.maxActive,
    identityReadyMs:s.called.find(x=>x[1]==='identified')?.[0] ?? null, loaderEntries:s.loaderEntries}
}
const runs = {}
for (const [name, opts, modes] of [
  ['outage', {}, ['direct','loadFirst','bounded']],
  ['stall', {hang:true}, ['direct','bounded']],
  ['recovery', {downUntil:500,count:20}, ['loadFirst','retryOnly','bounded']],
  ['burst', {downUntil:500}, ['retryOnly','bounded']],
  ['late', {downUntil:1000,count:20}, ['bounded']],
  ['healthy', {downUntil:0,count:20}, ['loadFirst','bounded']]
]) {
  const rows = runs[name] = []
  for (const m of modes) rows.push(summarize(await simulate(m,opts)))
}
await check('Direct calls share one outstanding load. After onerror the next method may start another.', async () => {
  const clock = scheduler(), ctx = setup(clock)
  for(let n=0;n<25;n++) void ctx.sdk.track('open')
  assert.equal(ctx.attempts.length,1)
  await clock.advance(101)
  assert.equal(ctx.scriptErrors.length,1)
  assert.equal(ctx.w.USERFLOWJS_QUEUE.length,25)
  void ctx.sdk.track('open')
  assert.equal(ctx.attempts.length,2)
  await clock.advance(300)
})
await check('Outage stress includes two separate control calls and 1,000 pending track calls', () => {
  const [raw,first,guard] = runs.outage
  assert.deepEqual([raw.scripts,raw.loaderEntries,raw.pending],[100,1002,1000])
  assert.deepEqual([first.scripts,first.notReady],[1,1000])
  assert.deepEqual([guard.scripts,guard.peakEvents,guard.pending],[3,64,0])
  assert.equal(guard.unavailable + guard.overflow,1000)
})
await check('A never-ending load is not retried in parallel. All local results settle.', () => {
  const [raw,guard] = runs.stall
  assert.equal(raw.scripts,1)
  assert.equal(guard.scripts,1)
  assert.equal(guard.pending,0)
  assert.ok(guard.expired>0)
  assert.equal(guard.expired+guard.unavailable+guard.overflow,1000)
})
await check('Same retries, same readiness, separate contribution from buffering', () => {
  const [single,retry,gate] = runs.recovery
  assert.equal(single.notReady,20)
  assert.equal(retry.identityReadyMs,gate.identityReadyMs)
  assert.deepEqual([retry.ok,gate.ok],[18,20])
  assert.equal(runs.burst[1].ok+runs.burst[1].overflow,1000)
  assert.equal(runs.late[0].unavailable,20)
})
await check('No extra modeled delay to identity when the first load succeeds', () => {
  assert.deepEqual(runs.healthy.map(x=>x.identityReadyMs),[120,120])
})
await check('First four calls follow identity. Later calls yield. FIFO submission respects the concurrency cap.', async () => {
  const c=create({failures:0})
  const names=Array.from({length:25},(_,i)=>'event_'+i)
  const pending=names.map(x=>c.gate.record(x))
  await c.clock.advance(120)
  assert.deepEqual(c.called.map(x=>x[1]),['init','identify','identified',...names.slice(0,4)])
  await c.clock.advance(1000)
  assert.deepEqual(await Promise.all(pending),names.map(()=> 'ok'))
  assert.equal(c.maxActive(),4)
  assert.deepEqual(c.called.slice(3).map(x=>x[1]),names)
})
await check('No stale replay after a 2.5 second initial load', async () => {
  const c=create({latency:2500,failures:0})
  const stale=c.gate.record('stale')
  await c.clock.advance(2200)
  const fresh=c.gate.record('fresh')
  await c.clock.advance(3000)
  assert.deepEqual(await Promise.all([stale,fresh]),['expired','ok'])
  assert.ok(!c.called.some(x=>x[1]==='stale'))
})
await check('Cancel during load, retry wait, identification or dispatch. Late callbacks cannot send buffered work.', async () => {
  for(const when of [60,150,370,378]){
    const c=create({failures:1,trackMs:50})
    const waiting=Array.from({length:8},()=>c.gate.record('open'))
    await c.clock.advance(when)
    c.gate.close()
    c.gate.close()
    const issued=c.called.filter(x=>x[1]==='open').length
    await c.clock.advance(7000)
    const outcomes = await Promise.all(waiting)
    assert.ok(outcomes.every(x=>x==='closed'||x==='unknown'))
    assert.equal(c.called.filter(x=>x[1]==='open').length,issued)
    assert.equal(await c.gate.record('later'),'closed')
    assert.equal(c.called.filter(x=>x[1]==='reset').length,when>=355?1:0)
    if (when<255) assert.equal(c.attempts.length,1)
  }
})
await check('Authentication failure aborts tracking and does not retry identify', async ()=>{
  const c=create({failures:0,failIdentity:true})
  const p=c.gate.record('open')
  await c.clock.advance(6000)
  assert.equal(await p,'unavailable')
  assert.deepEqual(c.called.map(x=>x[1]),['init','identify','reset'])
})
await check('A load that resolves after the startup budget cannot initialize a stale session', async ()=>{
  const c=create({failures:0,latency:6000})
  const p=c.gate.record('open')
  await c.clock.advance(7000)
  assert.equal(await p,'unavailable')
  assert.equal(c.called.length,0)
})
await check('Unknown track outcomes are never retried. A stall stops telemetry without resetting active guidance.', async ()=>{
  for(const opts of [{failTrack:true},{hangTrack:true}]){
    const c=create({failures:0,...opts})
    const p=c.gate.record('open')
    await c.clock.advance(6200)
    assert.equal(await p,'unknown')
    assert.deepEqual(c.called.map(x=>x[1]),['init','identify','identified','open'])
    c.gate.close()
    assert.equal(c.called.at(-1)[1],'reset')
  }
})
await check('Session without a second app call can recover with a scheduled retry',async()=>{
  const clock=scheduler(), raw=setup(clock,{downUntil:500})
  void raw.identify()
  await clock.advance(6000)
  assert.equal(raw.attempts.length,1)
  const c=create({downUntil:500})
  await c.clock.advance(6000)
  assert.deepEqual(c.called.map(x=>x[1]),['init','identify','identified'])
})
const fleets=[await fleet(1000,false),await fleet(1000,true)]
await check('Retry jitter spreads the same retry budget across time',()=>{
  assert.equal(fleets[0].retries,fleets[1].retries)
  assert.ok(fleets[1].peak<fleets[0].peak)
  for(const f of fleets) assert.equal(f.bins.reduce((s,b)=>s+b[1],0),2000)
})
function standIn(){
  const win=new EventTarget()
  win.history={state:null,pushState(x){this.state=x},replaceState(x){this.state=x}}
  return win
}
const historyRuns=[]
await check('Independent loader copies. One underlying call, post-change notifications, singleton preserved.', ()=>{
  for(const op of ['pushState','replaceState']) for(const n of [1,2,3]) {
    const raw=navigation(loadOriginal,n,op,standIn())
    const fixed=navigation(loadGuarded,n,op,standIn())
    assert.deepEqual([raw.nativeCalls,fixed.nativeCalls],[1,1])
    assert.deepEqual(raw.seen,Array(n).fill(42))
    assert.deepEqual(fixed.seen,[42])
    historyRuns.push({op,copies:n,original:raw.notifications,guarded:fixed.notifications})
  }
})
await check('Return value, exception and server-side import behavior survive the guard', ()=>{
  const w=standIn()
  let hits=0
  w.addEventListener('userflow:pushstate',()=>hits++)
  w.history.pushState=x=>{if(x===0)throw Error('Invalid route');return 17}
  loadGuarded(w,{},{},CustomEvent,console)
  loadGuarded(w,{},{},CustomEvent,console)
  assert.equal(w.history.pushState(42),17)
  assert.throws(()=>w.history.pushState(0),/Invalid route/)
  assert.equal(hits,1)
  assert.equal(typeof loadGuarded(undefined,undefined,undefined,CustomEvent,console).init,'function')
})
const profiles=[]
for (const downUntil of [0,250,500,750,1000,1500,2000]) {
  for(const profile of ['short','spread']) profiles.push(await sweep(1000,profile,downUntil))
}
await check('Budget sensitivity under the same outage, with longer delays exposing first-event expiry',()=>{
  const [fast,spread] = profiles.filter(row=>row.downUntil===1000)
  assert.equal(fast.ready,0)
  assert.equal(spread.ready,1000)
  assert.ok(spread.early < spread.ready)
  assert.ok(profiles.every(r=>r.attempts <= 3*r.size && r.early<=r.ready))
})
await check('Short visits can reverse the policy ranking. Unready clients remain in the denominator.',()=>{
  const [a,b] = profiles.filter(row=>row.downUntil===750)
  assert.ok(a.by1100>b.by1100 && a.by2000<b.by2000)
  assert.ok(profiles.every(r=>r.by1100<=r.by2000 && r.by2000<=r.ready))
})
console.table(profiles)
const result = {profiles,source:'userflow/userflow.js@5517ad8de8c0a3bce44ebce62ea670e86380e571',node:process.version,
  scope:'Public loader, virtual clock, simulated script events and successful runtime. No CDN or backend traffic.',
  policy, checks, runs, fleets, historyRuns}
writeFileSync(new URL('../out/results.json',import.meta.url),JSON.stringify(result,null,2)+'\n')
console.table(Object.entries(runs).flatMap(([test,rows])=>rows.map(({attemptsMs,...r})=>({test,...r}))))
