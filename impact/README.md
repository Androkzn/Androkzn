# User impact: one failed script load, two first sessions

[Open the demo](https://androkzn.github.io/Androkzn/impact/)

Two phones open the same team screen, where an onboarding guide should invite the user to add a teammate. On both phones the first request for the SDK script fails with HTTP 503 and later requests succeed.

| | Before | After |
| --- | --- | --- |
| Integration | `userflow.init()` + `userflow.identify()`, as in the Userflow.js README | The same two calls through [`telemetry.ts`](https://github.com/Androkzn/Androkzn/blob/main/labs/userflow-sdk/proposal/telemetry.ts) from the reference PR |
| After the 503 | The loader waits for another SDK call. The screen makes none. | A retry about 0.2 s later requests `…?retry=1` |
| Result | No guide after 3 s | The stand-in guide appears at about 0.9 s |

Observed in Chrome 159 on macOS and in Safari on the iOS 27.2 simulator.

## Check your browser

Below the phones, [`check.html`](check.html) asks the browser it runs in whether a retry of a failed module script reaches the network. It loads a probe script three times at the same URL, then with a new URL per retry. The first request in each series gets a 503. A request counts as sent only when the service worker receives it.

| Browser | Same URL | New URL per retry |
| --- | --- | --- |
| Safari on the iOS 27.2 simulator | 1 request in 3 attempts, never loads | loads on the 2nd request |
| Chrome 159, macOS | loads on the 2nd request | loads on the 2nd request |

Open [the check](https://androkzn.github.io/Androkzn/impact/#check) on any device to add a row.

## What is real

- [`vendor/loader.js`](vendor/loader.js) is the pinned Userflow.js 2.14.0 loader and [`vendor/adapter.js`](vendor/adapter.js) is the proposed adapter, with types stripped by [`build.mjs`](build.mjs). Run `node build.mjs` after changing either source.
- The browser makes real script requests and receives real 503 and 200 responses.

## What is simulated

- [`sw.js`](sw.js), a service worker, plays the CDN. The first request per page run fails, later ones, including retry URLs, succeed.
- [`standin.js`](standin.js) replaces the hosted Userflow runtime. It drains the loader queue as the real runtime would and draws a neutral card after identification. It is not a Userflow guide. Nothing is sent to Userflow, and no account is needed.
- The 3-second cutoff and the network delays are illustrative. The demo does not show how often such failures happen.

## Run locally

Service workers need HTTPS or a loopback address. From `labs/userflow-sdk`:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/impact/`. Safari refuses some ports, such as 4190. Add `?target=legacy` to force the classic-script build.
