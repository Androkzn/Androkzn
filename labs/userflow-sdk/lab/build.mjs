import {out} from './compile.mjs'
import {readFileSync, writeFileSync} from 'node:fs'
const read = path => readFileSync(new URL(path, import.meta.url),'utf8')
const data = JSON.parse(read('../out/results.json'))
const markup = read('view.html').replace('/*SOURCE*/',()=>out).replace('/*DATA*/',()=>JSON.stringify(data))
  .replace('<script>','<script>\n(async function(){\n')
  .replace('</script>\n<script>','\n')
  .replace('</script>','\n})()\n</script>')
writeFileSync(new URL('../Userflow-Startup-Lab.html',import.meta.url),markup)
