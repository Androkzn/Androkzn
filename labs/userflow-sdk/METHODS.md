# When an SDK loads late

Independent integration study for Userflow.js by Andrei Tekhtelev. Built with AI assistance. No customer data, token or live endpoint is needed. Start with the [live demo](https://guide-timing-lab.androkzn.chatgpt.site) or open Userflow-Startup-Lab.html in a modern browser. The three experiments can be rerun independently inside the page.

## Reproduce

Use Node 24 from this directory. No npm install. The test runner strips TypeScript types at runtime. TypeScript and Jest run separately in the [review branch workflow](https://github.com/Androkzn/Androkzn/actions/runs/50433086927).

```sh
node lab/check.mjs
node lab/build.mjs
node lab/build-live.mjs
node verify-model.mjs
node exact-timing.mjs
node verify-adapter.mjs
```

The first command verifies two source blobs, runs the deterministic experiments and assertions, and replaces out/results.json. The two build commands embed the source and saved results into standalone HTML and the live browser engine. Node 24 may print an experimental warning about stripping TypeScript types. The lab uses the original loader implementation in a function scope with injected browser primitives. A separate one-line variant is used only in the navigation test. No third-party CDN code runs.

## Browser verification

The [live page](live/index.html) runs the same seeded calculations in a worker with a main-thread fallback. The chart also retains individual readiness times to show the count at any selected cutoff. The comparison checks the saved Node summaries for the selected scenario. A match confirms reproducibility within the model. Node and the browser use the same underlying experiment.

A separate check in [engine.js](live/engine.js) runs the pinned loader in a detached HTML document. It verifies one shared script element, cleanup after a synthetic error, a warning, one queued event remaining, and a new explicit attempt that resolves on a synthetic load event. The URL overrides point to about:blank. There is no network failure injection into a live customer page, no CDN download and no assumption about the private runtime draining the queue.

## Independent cross-checks

- [Timing and UI data](verify-model.mjs) computes expected readiness times directly with integer arithmetic, including the same pseudorandom generator. It checks both engine paths twice in Node. Seven outage durations × 49 cutoffs × two schedules × two paths × two runs give 2,744 count comparisons. This tests the numbers driving the chart. Rendering and controls need their own browser check.
- [All delay pairs](exact-timing.mjs) removes the dependence on a particular seed. For a 750 ms outage there are 31,250 short-wait pairs and 180,000 longer-wait pairs. If the integer waits are uniform and independent, short waits give 54.8% ready by both cutoffs. Longer waits give 0% by 1.1 s and 96.0994% by 2 s. The first lead for longer waits occurs at 1,698 ms. With the fixed sample of 1,000 sessions per schedule the respective figures are 55.2%, 0% and 96.0%. The conclusion depends on the timing assumptions.
- [Adapter stress test](verify-adapter.mjs) injects synchronous errors, rejections, hangs, event bursts and repeated closes across 1,000 seeded virtual sessions. It checks queue and concurrency limits, ordering, teardown, bounded attempts and settlement. All 366,572 local event promises settled in this run. The stub received 20,084 dispatches. Neither figure measures delivery to a real backend.
- [Same-URL HTTP test](browser-check/README.md) runs the pinned loader and proposed integration against a local server. Chrome 156 on Linux matched six scenarios in each of two fresh runs. With a 503 followed by a 200, both classic and module script paths made two HTTP requests and initialized and identified once. An always-failing 503 produced three requests and no identification. The full hosted SDK, CDN, caching and other browser engines remain untested.
- [Module retry check](browser-check/module-retry.mjs) found one engine difference. In Safari on the iOS 27.2 simulator, a module script that failed with 503 failed again at once on two more same-URL attempts, without reaching the server. Classic scripts and Chrome 159 recovered on the second request. A fresh URL per retry recovered in both browsers. The adapter therefore sets `?retry=N` on the configured or default script URLs before each retry, and a loader test confirms that each `load()` reads those URLs again. Whether the production CDN caches query variants, and Safari on macOS, remain untested.

## Why this case

The public package queues API calls until a second script arrives. Its shared load promise prevents concurrent duplicate script loads. A failed load clears that promise, allowing a later call to try again. The separate queued method promises are still waiting. If no more calls arrive, there is no timer in this loader to schedule a retry. For a busy page, the event rate and failure latency may effectively drive retries.

The design question is who owns recovery and how much optional work is appropriate before readiness. I would start with a reference integration and a test of the public contract, keep the current defaults and measure in staging. If no pre-ready event matters, waiting for load and skipping pre-ready telemetry is cheaper.

## Evidence and limits

- **Baseline.** The MIT source is pinned to [5517ad8](https://github.com/userflow/userflow.js/tree/5517ad8de8c0a3bce44ebce62ea670e86380e571). Only selected upstream files are included. The main loader and browser detection files are checked against the corresponding Git blob IDs. The public [installation snippet](https://help.userflow.com/docs/userflowjs-installation) was separately cross-checked for the persistent error case. The rerunnable lab uses the pinned TypeScript.
- **Controlled failure.** Each script append schedules success or failure after 100 ms, or never finishes in the stall case. The observer attaches a rejection handler to the same pending load promise so the test can continue. No queue entries are removed by that observer. Count attempts as script insertions. The test does not measure HTTP requests, bytes, retained heap, billing or CPU. The 100 events/s case is a stress input, not a typical customer rate.
- **Direct calls.** Use this comparison only during continuous failure or a stall. The loader never hands off to its private runtime in those cases. The 1,002 queued items are one init, one identify and 1,000 track calls. Data is sampled six seconds after ten seconds of input.
- **Successful handoff.** For load-first and adapter tests the real loader receives an onload callback after the stub installs init, identify, track and reset. The stub models 20 ms to identify and 5 ms to resolve track. It does not implement the closed SDK, send events or render a guide. Direct-call recovery is deliberately excluded because the runtime's queue-draining behavior was not tested.
- **Recovery.** A request that starts before the outage ends fails even if its callback lands after recovery. The two retry schedules use matched seeds for 1,000 synthetic sessions per duration. Clocks start together. No latency variance beyond retry jitter. p95 includes only sessions reaching identity. Readiness by deadline includes all 1,000. An event at exactly 2 s is stale, while a session ready at exactly 2 s counts as ready by that deadline. Hence the wider policy at 750 ms has 960 ready at 2 s and 959 accepted early events.
- **Retry waves.** Two candidate schedules share the same expected delay up to rounding. Initial requests are excluded from the retry histogram. Each starts with 1,000 simultaneous initial requests and makes 2,000 retries. Counts depend on seed, network model and bin size.
- **Loss.** No delivery is claimed on permanent failure. Adapter results describe optional local work. Unknown outcomes are never replayed. Neither close nor a local timeout cancels a script or SDK operation. This example is for a page bound to one authenticated identity. See [the integration notes](proposal/README.md).

## Review units

1. **01-startup-example.patch** adds a load contract test and the optional host example. No changes to the default SDK production bundle. The example lives in proposal/telemetry.ts. The application must choose the telemetry that can be skipped. The user-interface path should never await optional analytics.
2. **02-history-guard.patch** is a separate candidate for independent bundle evaluations in the same window. It checks the existing marker before wrapping pushState and replaceState. In the Node EventTarget and history fixture, evaluating two loader copies followed by one history call generated two local notifications before the change and one after it. Ordinary module imports typically share a cache. No conclusion about duplicate analytics or network activity follows. If someone replaces the methods later, the global marker can become stale. Verify this with the owning router before adoption.

Both patches were checked with git apply --check against the pinned files. They are proposals. No upstream PR was opened. The [startup PR](https://github.com/Androkzn/Androkzn/pull/1) targets a pinned copy in my repository. Its [CI run](https://github.com/Androkzn/Androkzn/actions/runs/50433086927) passed the original 12 tests and 12 additional Jest tests, strict type checks on the proposed integration and tests, and a build. The History API patch is outside that CI run. The startup example still needs testing with the real hosted runtime in staging.

## Staging decision

First measure the fraction of eligible visits with a guide visible before the target disappears. Define the denominator in the host, independent of whether the SDK loaded. Establish eligibility in a known fixture with a published staging flow. Record eligibility, load outcome, identification, first visible guide, target exit, host task completion and interaction latency. Use an independent browser assertion to see the guide. No invented SDK callback is needed.

Compare the current integration with explicit load only, bounded retries and optional buffering. Match cohorts on route and network profile. Include quiet sessions with no follow-on event, navigation away, a blocked script, logout and a stalled identity. Confirm a healthy path with a real account before an opt-in rollout. Stop or revert the host flag if host responsiveness, duplicate events or guidance timing worsen. Measure activation separately before claiming a business lift.

## Primary sources

- [Loader implementation](https://github.com/userflow/userflow.js/blob/5517ad8de8c0a3bce44ebce62ea670e86380e571/src/userflow.ts#L206-L321) and [2022 introduction of load()](https://github.com/userflow/userflow.js/commit/f6aede1babce233a57a6518559b9e3d5e54a3e94).
- [2024 warning-level change](https://github.com/userflow/userflow.js/commit/afaab46d9f59275d32f6963506e62c3a196a4fed), [monitoring rationale](https://github.com/userflow/userflow.js/pull/20#discussion_r1862220605) and [maintainer's explicit-load suggestion](https://github.com/userflow/userflow.js/pull/20#discussion_r1862319748).
- [History patch review](https://github.com/userflow/userflow.js/pull/16#discussion_r1681281864), [shell guidance](https://help.userflow.com/docs/using-userflow-in-angular-and-shell-micro-frontend-applications) and [JavaScript reference](https://docs.userflow.com/docs/userflow-js).
- [Performance troubleshooting](https://help.userflow.com/docs/troubleshooting-userflow-js-performance). The company describes broad trackers and layout work as frequent causes. The frequency of startup failures in production remains unknown.
