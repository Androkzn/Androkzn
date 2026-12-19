# Does a second script tag make a second HTTP request?

This local check runs the [Userflow.js 2.14.0 loader](../upstream/src/userflow.ts) and the [proposed integration](../proposal/telemetry.ts) in real browser frames. The page counts script insertions. A Node server independently records requests for the script and the HTTP response sequence. A small local script stands in for the hosted runtime.

## Run

From the study directory, use Node 22.13 or later with no package installation.

```sh
node browser-check/server.mjs
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). All six cases run automatically. Select **Fresh session** for another run. Stop the server with Ctrl+C. To use a different port, add `--port 4180` to the command.

## Observed in Chrome 159 on macOS

Two fresh runs matched all six expectations each. Every row below ran once with a module script and once with a classic script per run. Counts are per frame.

| Case | HTTP responses | Requests | Script insertions | Identify calls | Final phase |
| --- | --- | ---: | ---: | ---: | --- |
| Healthy | 200 | 1 | 1 | 1 | ready |
| Recover | 503 → 200 | 2 | 2 | 1 | ready |
| Blocked | 503 → 503 → 503 | 3 | 3 | 0 | unavailable |

The server assigns one URL per frame and session. Retries reuse it exactly. Responses use `Cache-Control: no-store`. The browser console will show the intentional failures. In the recovery case, the host application makes no additional SDK calls to trigger retries.

These are same-origin requests to a local server. Other browsers, cached responses, a CDN, a service worker or a content blocker could produce different results. Both script types ran in the same modern browser. This check does not measure latency, guide visibility or user activation. No account, token or request to Userflow is required.
