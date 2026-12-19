# Handling optional telemetry during startup

Use this example when an authenticated page emits optional events before the SDK is ready, and losing the earliest signals matters. If early events can be skipped and one load attempt is enough, use the shorter [load() example](https://docs.userflow.com/docs/userflow-js#load).

The host owns the integration. Instantiate **once** in the browser shell after authentication, on a page with one user identity. This example is separate from the SDK bundle.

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
void telemetry.record('item_viewed').then(outcome => counts.increment(outcome))

// Log a single session summary through an independent diagnostic channel.
// Capture snapshot() before close if the terminal reason matters.
const summary = telemetry.snapshot()
telemetry.close() // on logout or page teardown, when this integration owns identity
```

Keep the application's main interaction independent of this promise. Do not call other Userflow methods while this integration is booting. Direct calls bypass the policy. Never put billing, consent or other authoritative business data in this buffer. There is no persistence.

## Semantics

- At most three load attempts, including the first. Retry only explicit script failures. A five-second startup deadline stops the adapter. It cannot cancel a pending script or an SDK call. JavaScript timers can be delayed in background tabs.
- Equal jitter samples a delay between half the current ceiling and the ceiling, rounded down. The short profile starts at 250 ms and doubles. To explore a 600 ms base, pass `undefined, 'spread'` after the callback. The lab compares both. These are experimental inputs, not service limits.
- Up to 64 optional events combined across waiting and active calls. Only fixed application-defined names of up to 64 ASCII characters. No arbitrary values. Old entries are checked on admission and before dispatch. Two seconds is an age limit at dispatch, not a promise resolution deadline.
- Initial backlog is submitted in order, up to four outstanding calls. While a backlog remains, the next scheduled batch waits 16 ms. An empty queue permits immediate dispatch. This bounds concurrency, not requests per second.
- `ok` means the track promise resolved. `unknown` means the SDK may have accepted the event. Never replay it automatically. `overflow`, `expired`, `closed`, `unavailable` and `invalid` describe work that the adapter did not dispatch. A track timeout stops this telemetry path and leaves active guidance alone.
- The integration owns SDK reset. Closing settles local work, and stops later dispatch by this instance. It cannot revoke in-flight identity or telemetry requests. Reload before switching accounts in this example. No group management or SPA user switching is supported.
- SDK initialization and identification happen once after load. A delayed init or a failed identify may prevent a guide from appearing. Preserve loader warnings and collect outcome counts independently. Verify that your own integration permits deferred initialization.

Test the consumer path in staging before choosing a policy. If a content policy blocks the script permanently, fix the policy. A script error by itself cannot identify the underlying cause.
