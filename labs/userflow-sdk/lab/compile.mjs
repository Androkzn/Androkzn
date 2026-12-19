import {readFileSync, writeFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
import {createHash} from 'node:crypto'

function read(path) {return readFileSync(new URL('../'+path,import.meta.url),'utf8')}
function upstream(file, expected){
  const source = read('upstream/src/'+file)
  const blob = createHash('sha1').update('blob '+Buffer.byteLength(source)+'\0').update(source).digest('hex')
  if (blob !== expected) throw new Error('Source mismatch: '+file)
  return source
}
const detector = upstream('detect-browser-target.ts','6f41f46f589bfd574b03d5e3806abe0fe161345c')
const entry = upstream('userflow.ts','776152c98e8f20f29f920cf18883113c59cb022f')
const guarded = entry.replace('if (history) {','if (history && !w.__userflowStatePatched) {')
const strip = s => stripTypeScriptTypes(s).replace(/[ \t]+$/gm,'').replace(/\bexport function /g,'function ').replace(/^import .*$/mg,'').replace('export default userflow','return userflow')
const bundle = code => strip(detector)+'\n'+strip(code)
const out = '/*\n'+read('upstream/LICENSE')+'\n*/\n'+
  'function loadOriginal(window,document,navigator,CustomEvent,console){\n'+bundle(entry)+'\n}\n'+
  'function loadGuarded(window,document,navigator,CustomEvent,console){\n'+bundle(guarded)+'\n}\n'+
  strip(read('proposal/telemetry.ts'))+'\n'+read('lab/scenarios.js')
writeFileSync(new URL('../out/compiled.mjs',import.meta.url),out+'\nexport {loadOriginal, loadGuarded, createTelemetry, simulate, navigation, setup, scheduler, policy, fleet, sweep}\n')
export {out}
