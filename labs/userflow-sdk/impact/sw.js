// Simulated CDN for the SDK script (cdn/userflow.js) and the browser check (cdn/probe.js). The first request for each run URL fails with HTTP 503,
// later requests for that script, including retry URLs, return the local stand-in runtime. Nothing goes to Userflow.
const FAIL_DELAY_MS = 350
const OK_DELAY_MS = 200
const seen = new Map()
// One simulated outage per page run. Retry URLs (?retry=N) count as the same script.
const scriptKey = (url) => {
  const key = new URL(url)
  key.searchParams.delete('retry')
  return key.href
}

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function tell(clientId, message) {
  const client = clientId && (await self.clients.get(clientId))
  if (client) client.postMessage({source: 'cdn', ...message})
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  const probe = url.pathname.endsWith('/cdn/probe.js')
  if (!probe && !url.pathname.endsWith('/cdn/userflow.js')) return
  event.respondWith(
    (async () => {
      const key = scriptKey(url)
      const count = (seen.get(key) || 0) + 1
      seen.set(key, count)
      if (seen.size > 200) seen.delete(seen.keys().next().value)
      const headers = {'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store'}
      if (count === 1) {
        await wait(FAIL_DELAY_MS)
        tell(event.clientId, {request: count, status: 503, url: url.href})
        return new Response('/* simulated CDN failure */', {status: 503, headers})
      }
      // The browser check only needs a script that loads; the demo gets the stand-in runtime.
      const body = probe
        ? '/* probe ok */'
        : await (await fetch(new URL('standin.js', self.registration.scope), {cache: 'no-store'})).text()
      await wait(OK_DELAY_MS)
      tell(event.clientId, {request: count, status: 200, url: url.href})
      return new Response(body, {status: 200, headers})
    })()
  )
})
