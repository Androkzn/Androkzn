const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
async function compute(mode,ms){
 if(mode==='recovery'){
  const rows=[await sweep(1000,'short',ms,true),await sweep(1000,'spread',ms,true)]
  const ok=eq(rows.map(({times,...rest})=>rest),data.profiles.filter(x=>x.downUntil===ms))
  return {mode,ms,rows,ok}
 }
 if(mode==='pressure'){
  const rows=[]
  for(const name of ['direct','loadFirst','bounded']){
    const a=await simulate(name)
    rows.push({policy:name,input:a.count,scripts:a.attempts.length,attemptsMs:a.attempts.slice(0,4),peakEvents:a.peak,pending:a.pending,...a.outcomes,maxActive:a.maxActive,identityReadyMs:a.called.find(x=>x[1]==='identified')?.[0]??null,loaderEntries:a.loaderEntries})
  }
  return {mode,rows,ok:eq(rows,data.runs.outage)}
 }
 const rows=[await fleet(1000,false),await fleet(1000,true)]
 return {mode,rows,ok:eq(rows,data.fleets)}
}
if(typeof window==='undefined'){
 self.onmessage=async e=>{
  try{ self.postMessage(await compute(e.data.mode,e.data.ms)) }
  catch(err){self.postMessage({error:true})}
 }
}else {
 window.runStudy=compute
 // A separate DOM contract check. The detached document cannot run scripts.
 window.checkLoaderContract=async function checkLoaderContract(){
   const doc=document.implementation.createHTMLDocument('Loader test')
   const state={USERFLOWJS_ENV_VARS:{USERFLOWJS_ES2020_URL:'about:blank',USERFLOWJS_LEGACY_URL:'about:blank'}}
   const warnings=[]
   const sdk=loadOriginal(state,doc,navigator,CustomEvent,{warn:value=>warnings.push(value)})
   function expect(pass){if(!pass)throw Error('Unexpected loader behavior')}
   const scripts=()=>doc.head.querySelectorAll('script')
   const initial=sdk.load()
   const failed=initial.then(()=>false,err=>err.message==='Could not load Userflow.js')
   void sdk.track('invite_opened')
   expect(sdk.load()===initial && scripts().length===1)
   scripts()[0].dispatchEvent(new Event('error'))
   expect(await failed)
   expect(warnings.length===1 && scripts().length===0 && state.USERFLOWJS_QUEUE.length===1)
   const retry=sdk.load()
   expect(retry!==initial && sdk.load()===retry && scripts().length===1)
   scripts()[0].dispatchEvent(new Event('load'))
   await retry
   expect(sdk.load()===retry)
   return 'Browser check passed. One shared load, one event still queued after error, one explicit retry.'
 }
}
