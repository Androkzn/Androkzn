// Simulated CDN for the SDK script. The first request for each run URL fails with HTTP 503,
// later requests for the same URL return the local stand-in runtime. Nothing goes to Userflow.
const FAIL_DELAY_MS = 350
const OK_DELAY_MS = 200
const RUNTIME = new URL('standin.js', self.registration.scope).href
const seen = new Map()
let runtime = null

// Keep the stand-in in memory so a slow connection does not add to the simulated CDN timing.
const loadRuntime = async () => (runtime ??= await (await fetch(RUNTIME, {cache: 'no-store'})).text())

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(loadRuntime())
})
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function tell(clientId, message) {
  const client = clientId && (await self.clients.get(clientId))
  if (client) client.postMessage({source: 'cdn', ...message})
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (!url.pathname.endsWith('/cdn/userflow.js')) return
  event.respondWith(
    (async () => {
      const count = (seen.get(url.href) || 0) + 1
      seen.set(url.href, count)
      if (seen.size > 200) seen.delete(seen.keys().next().value)
      const headers = {'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store'}
      if (count === 1) {
        await wait(FAIL_DELAY_MS)
        tell(event.clientId, {request: count, status: 503})
        return new Response('/* simulated CDN failure */', {status: 503, headers})
      }
      const body = await loadRuntime()
      await wait(OK_DELAY_MS)
      tell(event.clientId, {request: count, status: 200})
      return new Response(body, {status: 200, headers})
    })()
  )
})
