import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { stripTypeScriptTypes } from 'node:module'
const arg = (name, fallback) => {
  const i = process.argv.indexOf('--' + name)
  return (
    process.argv.find((a) => a.startsWith('--' + name + '='))?.split('=')[1] ||
    (i >= 0 && !process.argv[i + 1]?.startsWith('--') && process.argv[i + 1]) ||
    fallback
  )
}
const host = arg('host', '127.0.0.1')
const port = Number(arg('port', process.env.PORT || '4173'))
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const index = read('index.html'),
  frame = read('frame.html')
const script = read('standin.js')
const reads = new Map()
createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost/').pathname
  const send = (body, type = 'text/html', status = 200) => {
    res.writeHead(status, {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': 'no-store'
    })
    res.end(body)
  }
  if (path === '/') {
    const id = randomUUID()
    reads.set(id, new Map())
    if (reads.size > 64) reads.delete(reads.keys().next().value)
    return send(index.replace('SESSION_UUID', id))
  }
  if (path === '/loader.js')
    return send(
      stripTypeScriptTypes(read('../upstream/src/userflow.ts')).replace(
        "'./detect-browser-target'",
        "'/detector.js'"
      ),
      'text/javascript'
    )
  if (path === '/detector.js')
    return send(
      stripTypeScriptTypes(read('../upstream/src/detect-browser-target.ts')),
      'text/javascript'
    )
  if (path === '/adapter.js')
    return send(stripTypeScriptTypes(read('../proposal/telemetry.ts')), 'text/javascript')
  if (path === '/favicon.ico') return send('', 'text/plain', 204)
  const route = path.match(
    /^\/(frame|asset|stats)\/([0-9a-f-]{36})\/(module|classic)\/(recover|healthy|blocked)\.js$/
  )
  if (!route || !reads.has(route[2])) return send('Unknown local trial', 'text/plain', 404)
  const [, kind, id, target, scenario] = route
  const results = reads.get(id),
    key = target + '/' + scenario
  const statuses = results.get(key) || []
  if (kind === 'frame') return send(frame)
  if (kind === 'stats') return send(JSON.stringify(statuses), 'application/json')
  const fail = scenario === 'blocked' || (scenario === 'recover' && !statuses.length)
  statuses.push(fail ? 503 : 200)
  results.set(key, statuses)
  return send(
    fail ? '/* controlled script failure */' : script,
    'text/javascript',
    fail ? 503 : 200
  )
}).listen(port, host, () => console.log('Open http://' + host + ':' + port + '/'))
