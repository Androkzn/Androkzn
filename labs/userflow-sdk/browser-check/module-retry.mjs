// Does a browser request a script URL again after that URL failed once?
// Run: node browser-check/module-retry.mjs [--port 8081], then open the printed URL in each browser.
// Every script URL answers 503 on its first request and 200 afterwards. The terminal prints
// each request the server receives, and the page prints what the browser reported.
// Safari refuses some ports (4190 among them); 8081 works.
import {createServer} from 'node:http'

const i = process.argv.indexOf('--port')
const port = Number((i >= 0 && process.argv[i + 1]) || process.env.PORT || 8081)
const hits = new Map()

const page = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Same-URL script retry</title><pre id="out" style="font-size:18px"></pre><script>
const id = Math.random().toString(36).slice(2), lines = []
const log = (s) => { lines.push(s); out.textContent = lines.join('\\n') }
const attempt = (type, n, url) => new Promise((done) => {
  const s = document.createElement('script')
  if (type === 'module') s.type = 'module'
  s.src = url
  s.onload = () => { log(type + ' ' + n + ' ' + url.split('?')[1] + ': load'); done(true) }
  s.onerror = () => { s.remove(); log(type + ' ' + n + ' ' + url.split('?')[1] + ': error'); done(false) }
  document.head.appendChild(s)
})
;(async () => {
  // Same URL three times, as the shipped loader and the original adapter did.
  for (const type of ['module', 'classic']) {
    const url = '/s.js?' + id + '-' + type
    for (let n = 1; n <= 3 && !(await attempt(type, n, url)); n++) await new Promise((r) => setTimeout(r, 300))
  }
  // A fresh URL per retry, as the adapter does now.
  const base = '/s.js?' + id + '-module-fresh'
  for (let n = 1; n <= 3; n++) {
    if (await attempt('module', n, n === 1 ? base : base + '&retry=' + (n - 1))) break
    await new Promise((r) => setTimeout(r, 300))
  }
  log('done')
  fetch('/done?' + encodeURIComponent(lines.join(' | ')))
})()
</script>`

createServer((req, res) => {
  const url = new URL(req.url, 'http://local')
  const send = (status, type, body) => {
    res.writeHead(status, {'Content-Type': type, 'Cache-Control': 'no-store'})
    res.end(body)
  }
  if (url.pathname === '/') return send(200, 'text/html; charset=utf-8', page)
  if (url.pathname === '/s.js') {
    // One outage per script: retry URLs share the count of their base URL.
    const key = url.search.replace(/&retry=\d+$/, '')
    const count = (hits.get(key) || 0) + 1
    hits.set(key, count)
    const status = count === 1 ? 503 : 200
    const agent = req.headers['user-agent'] || ''
    const browser = agent.match(/(Version|Chrome|Firefox)\/[\d.]+/)?.[0] || 'unknown'
    console.log(`request ${url.search} #${count} -> ${status} (${browser})`)
    return send(status, 'text/javascript', status === 200 ? '/* ok */' : '')
  }
  if (url.pathname === '/done') console.log('browser saw: ' + decodeURIComponent(url.search.slice(1)))
  send(204, 'text/plain', '')
}).listen(port, '127.0.0.1', () => console.log(`Open http://127.0.0.1:${port}/`))
