# Can guidance arrive before the user moves on?

[**Run the live experiment**](https://androkzn.github.io/Androkzn/) · [**See the user impact**](https://androkzn.github.io/Androkzn/impact/) · [Review the proposed change](https://github.com/Androkzn/Androkzn/pull/1) · [One-page summary](Userflow-Guide-Timing.pdf)

Imagine opening the **Invite a teammate** screen just as the onboarding script fails to load. If the guide becomes available after you leave, a successful retry still missed its chance to help.

I built a small experiment around the [public Userflow.js loader](https://github.com/userflow/userflow.js/blob/5517ad8de8c0a3bce44ebce62ea670e86380e571/src/userflow.ts#L244-L321). With the same three attempts, **the better retry schedule changed at about 1.7 seconds** in one simulated outage.

[Technical brief](Userflow-Startup-Brief.pdf) · [TypeScript example](proposal/telemetry.ts) · [Methods and tests](METHODS.md)

![Cumulative readiness in a 750 ms simulated outage. At 1.1 seconds, short waits lead by 55.2 percentage points. At 2 seconds, longer waits lead by 40.8 points.](readiness.png)

**What the chart measures.** Each schedule ran against 1,000 synthetic sessions. The loader source is real. Network timing and the identity response are simulated. A session counts as ready when the test double resolves identification at or before the selected cutoff. The experiment does not measure guide impressions, conversions or Userflow production traffic.

## The product decision

Before choosing a retry policy, I would measure **the share of eligible visits where guidance appears while the user is still on the relevant screen**. Count eligibility independently in the host app so failed loads stay in the denominator. Then check whether users completed the task and whether the host app stayed responsive.

The 1.7-second crossover depends on the test inputs. An [independent enumeration](exact-timing.mjs) of all 211,250 possible delay pairs across both schedules places the crossover at 1,698 ms under uniform, independent jitter. Change the outage duration in the lab to see when the result reverses or disappears.

## The engineering decision

The loader shares a pending script load. After a failure, another SDK call can initiate a new attempt. A quiet page may make no more calls. On a busy page, continued activity can drive repeated attempts while earlier operations remain queued.

I followed the [maintainer's suggestion to handle load explicitly](https://github.com/userflow/userflow.js/pull/20#discussion_r1862319748). The [optional integration](proposal/README.md) retries explicit load errors with jitter, waits for identity and limits outstanding optional events to 64. Unknown tracking outcomes are never replayed automatically. The default SDK bundle stays untouched.

| Persistent failure test | Script insertions | Peak outstanding events | Pending at 16 s |
|---|---:|---:|---:|
| Direct calls to the public loader | 100 | 1,000 | 1,000 |
| Load once and skip early events | 1 | 0 | 0 |
| Bounded retries and buffer | 3 | 64 | 0 |

Stress input of 1,000 calls over 10 seconds. Each script insertion fails after 100 ms. **No events succeed in this test.** The buffer makes loss explicit and bounds work. Script insertions are local attempts, not measured HTTP traffic.

## Checks you can inspect

| Question | Evidence |
| --- | --- |
| Does a second script tag actually cause another HTTP request? | [Local browser test](browser-check). In Chrome 156 on Linux, a 503 followed by a 200 at the same URL resulted in two requests and one identification. A permanent 503 stopped at three requests. Both module and classic scripts passed in two fresh runs. The server and hosted runtime stand-in were local. |
| Can events expire while a batch is being sent? | [Regression test](proposal/optional-telemetry.test.ts). The first submission starts at 1,999 ms and takes 5 ms of synchronous work. The next two events expire without reaching the SDK. |
| What if a callback arrives after logout? | [Integration notes](proposal/README.md). Closing prevents further dispatch from this instance. An outstanding SDK operation can still update shared identity. The example requires a fresh page when switching accounts. |
| Does a retry reach the network in Safari? | [Module retry check](browser-check/module-retry.mjs). Not with the same URL. In Safari on iOS 27.2 a module script that failed with 503 stayed failed: three attempts, one request. Chrome 159 requested it again. A fresh URL per retry (`?retry=1`) recovered in both. The loader serves the module build to Safari 14+ and Chrome on iOS 100+, so the adapter now gives each retry its own URL. |
| What does the user see? | [Before/after demo](impact). Two phones, the same 503. The shipped loader shows nothing after 3 s. The recovery layer retries on `?retry=1` and the stand-in guide appears at about 0.9 s, in Chrome and in Safari on the iOS simulator. |
| How much code reaches existing users? | The [draft PR](https://github.com/Androkzn/Androkzn/pull/1/files) adds a host example and tests. The three SDK JavaScript bundles were byte-identical in a local before/after build. CI runs 27 Jest tests, strict TypeScript checks and the build on every PR update. |

## Try it

- [Open the demo](https://androkzn.github.io/Androkzn/). The browser reruns the model automatically. Keep the outage at 750 ms and switch **Time on screen** from 2.0 s to 1.1 s. The result reverses. **Verify again** reruns the same inputs and compares the result with the last run and the saved reference. Expand **How does the public loader handle a failure?** to see a separate browser test of the loader.
- [Open the user-impact demo](https://androkzn.github.io/Androkzn/impact/) on a phone or desktop. Both phones get the same failed script request. **Replay** reruns it. To run it locally, serve this directory over `http://127.0.0.1:8080` and open `/impact/`. Safari blocks some ports, such as 4190.
- [Download the standalone HTML](https://github.com/Androkzn/Androkzn/raw/refs/heads/main/labs/userflow-sdk/Userflow-Startup-Lab.html) and open it locally in a modern browser. Select **Recovery**, **Queue pressure** or **Retry waves**. No account or external requests are required.
- [Download the reproducible study](https://github.com/Androkzn/Androkzn/raw/refs/heads/main/labs/userflow-sdk/Userflow-Startup-Study.zip) or run the following in this directory with Node 24. No dependency installation is required.

```sh
node lab/check.mjs
node lab/build.mjs
node lab/build-live.mjs
node verify-model.mjs
node exact-timing.mjs
node verify-adapter.mjs
```

These commands regenerate the [standalone HTML](Userflow-Startup-Lab.html) and [live engine](live), verify all 49 slider positions across seven outages, enumerate the jitter combinations and exercise 1,000 synthetic sessions with mixed faults. To test actual HTTP requests on your machine, see the [local server instructions](browser-check/README.md).

The [17 lab checks](out/results.json) are separate from Jest. The [startup patch](out/01-startup-example.patch) matches the example and tests in the draft PR. A [separate History API experiment](out/02-history-guard.patch) is excluded from the PR. The hosted runtime, real guide visibility and business impact still need validation in staging.

Independent study by Andrei Tekhtelev, built with AI assistance. The selected [upstream source](upstream/src) is included under [Userflow's MIT license](upstream/LICENSE). This project is unaffiliated with Userflow.
