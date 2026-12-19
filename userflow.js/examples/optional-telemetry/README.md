# Recover from a failed SDK load on a quiet page

A user opens the invite screen. A network interruption prevents the first script load. The loader accepts a new attempt after the error, but the page may make no further SDK calls. This example gives the host a small retry budget without tying it to clicks or analytics volume.

Use this example on a single authenticated page when early events matter. If losing those events and making only one attempt are acceptable, the [simple load() integration](https://docs.userflow.com/docs/userflow-js#load) is cheaper.

Create **one instance per browser shell** after authentication. Keep the form interactive even when the SDK is unavailable.

```ts
import userflow from 'userflow.js'
import {createTelemetry} from './telemetry'

// Supply the current token and signed-in user ID from the host application.
const telemetry = createTelemetry(userflow, () => {
  userflow.init(token)
  return userflow.identify(userId)
})

// Only optional events that the application can afford to lose.
// Accumulate counters locally. Do not send failures back through Userflow.
void telemetry.record('invite_opened').then(outcome => counts.increment(outcome))

// Hook this into logout or teardown of the owning shell.
function onSessionEnd() {
  const previousPhase = telemetry.snapshot().phase
  telemetry.close()
  return {previousPhase, ...telemetry.snapshot()}
}
```

Do not call other Userflow methods while this integration is booting. Direct calls bypass the policy. Never put billing, consent or other authoritative business data in this buffer. There is no persistence.

## Failure handling and limits

- Each retry loads the script from its own URL (`?retry=1`, `?retry=2`), keeping any URL the host configured in `USERFLOWJS_ENV_VARS`. In Safari a failed module script stays failed for the page, and a same-URL retry never reaches the network. Confirm that the production CDN serves these URLs without bypassing its cache in ways that matter.
- At most three load attempts, including the first. Retry only explicit script failures. A five-second startup deadline stops the adapter. It cannot cancel a pending script or an SDK call. JavaScript timers can be delayed in background tabs.
- Equal jitter samples a delay between half the current ceiling and the ceiling, rounded down. The short profile starts at 250 ms and doubles. To explore a 600 ms base, pass `undefined, 'spread'` after the callback. The lab compares both. These are experimental inputs, not service limits.
- Up to 64 optional events combined across waiting and active calls. Only fixed application-defined names of up to 64 ASCII characters. No arbitrary values. The adapter checks event age on admission and again before every dispatch, even within a batch. Two seconds is an age limit at dispatch, not a promise resolution deadline.
- Initial backlog is submitted in order, up to four outstanding calls. While a backlog remains, the next scheduled batch waits 16 ms. An empty queue permits immediate dispatch. This bounds concurrency, not requests per second.
- `ok` means the track promise resolved. `unknown` means the SDK may have accepted the event. Never replay it automatically. `overflow`, `expired`, `closed`, `unavailable` and `invalid` describe work that the adapter did not dispatch. A track timeout stops this telemetry path and leaves active guidance alone.
- The integration owns SDK reset. Closing settles local work, and stops later dispatch by this instance. It cannot revoke in-flight identity or telemetry requests. A late identification can still change shared SDK state after reset. Give each identity its own page lifetime and reload before switching accounts in this example. A rejected custom asynchronous reset increments the counter only when it settles. No group management or SPA user switching is supported.
- SDK initialization and identification happen once after load. A delayed init or a failed identify may prevent a guide from appearing. Preserve loader warnings and collect outcome counts independently. Verify that your own integration permits deferred initialization.

## What to measure

On a staging page with a known guide, count openings in the host app so failed starts are included. Measure guide visibility before exit and completed invitations separately. Confirm that interaction latency and duplicate events do not regress.

Test the consumer path in staging before choosing a policy. If a content policy blocks the script permanently, fix the policy. A script error by itself cannot identify the underlying cause.
