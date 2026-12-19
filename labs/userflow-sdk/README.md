# Can guidance arrive before the user moves on?

[**Run the live experiment**](https://guide-timing-lab.androkzn.chatgpt.site) · [One-page summary](Userflow-Guide-Timing.pdf) · [Source for the live demo](live)

Imagine opening the **Invite a teammate** screen just as the onboarding script fails to load. If the guide becomes available after you leave, a successful retry still missed its chance to help.

I built a small experiment around the [public Userflow.js loader](https://github.com/userflow/userflow.js/blob/5517ad8de8c0a3bce44ebce62ea670e86380e571/src/userflow.ts#L244-L321). With the same three attempts, **the better retry schedule changed at about 1.7 seconds** in one simulated outage.

[Technical brief](Userflow-Startup-Brief.pdf) · [TypeScript example](proposal/telemetry.ts) · [Methods and tests](METHODS.md)

![Cumulative readiness in a 750 ms simulated outage. At 1.1 seconds, short waits lead by 55.2 percentage points. At 2 seconds, longer waits lead by 40.8 points.](readiness.png)

**What the chart measures.** Each schedule ran against 1,000 synthetic sessions. The loader source is real. Network timing and the identity response are simulated. A session counts as ready once the test double resolves identification. The experiment does not measure guide impressions, conversions or Userflow production traffic.

## The product decision

Before choosing a retry policy, I would measure **the share of eligible visits where guidance appears while the user is still on the relevant screen**. Count eligibility independently in the host app so failed loads stay in the denominator. Then check whether users completed the task and whether the host app stayed responsive.

The 1.7-second crossover depends on the test inputs. Change the outage duration in the lab to see when the result reverses or disappears.

## The engineering decision

The loader shares a pending script load. After a failure, another SDK call can initiate a new attempt. A quiet page may make no more calls. On a busy page, continued activity can drive repeated attempts while earlier operations remain queued.

I followed the [maintainer's suggestion to handle load explicitly](https://github.com/userflow/userflow.js/pull/20#discussion_r1862319748). The [optional integration](proposal/README.md) retries explicit load errors with jitter, waits for identity and limits outstanding optional events to 64. Unknown tracking outcomes are never replayed automatically. The default SDK bundle stays untouched.

| Persistent failure test | Script insertions | Peak outstanding events | Pending at 16 s |
|---|---:|---:|---:|
| Direct calls to the public loader | 100 | 1,000 | 1,000 |
| Load once and skip early events | 1 | 0 | 0 |
| Bounded retries and buffer | 3 | 64 | 0 |

Stress input of 1,000 calls over 10 seconds. Each script insertion fails after 100 ms. **No events succeed in this test.** The buffer makes loss explicit and bounds work. Script insertions are local attempts, not measured HTTP traffic.

## Try it

- [Open the demo](https://guide-timing-lab.androkzn.chatgpt.site). The browser reruns the model automatically. Keep the outage at 750 ms and switch **Time on screen** from 2.0 s to 1.1 s. The result reverses. **Verify again** reruns the same inputs and compares the result with the last run and the saved reference. Expand **How does the public loader handle a failure?** to see a separate browser test of the loader.
- [Download the standalone HTML](https://github.com/Androkzn/Androkzn/raw/refs/heads/main/labs/userflow-sdk/Userflow-Startup-Lab.html) and open it locally in a modern browser. Select **Recovery**, **Queue pressure** or **Retry waves**. No account or external requests are required.
- [Download the reproducible study](https://github.com/Androkzn/Androkzn/raw/refs/heads/main/labs/userflow-sdk/Userflow-Startup-Study.zip) or run the following in this directory with Node 24. No dependency installation is required.

```sh
node lab/check.mjs
node lab/build.mjs
```

In the GitHub checkout, run `node verify-model.mjs` for an independent timing check across all 49 slider positions and seven outage durations. The offline archive contains the original standalone lab.

The [17 local checks](out/results.json) cover recovery, deadlines, stale events, ambiguous outcomes, logout and a separate navigation experiment. [Review the loader test and example](out/01-startup-example.patch) or the [independent History API guard](out/02-history-guard.patch). Both patches passed an application check against the pinned source. The upstream Jest suite and integration with the full hosted runtime still need validation in staging.

Independent study by Andrei Tekhtelev, built with AI assistance. The selected [upstream source](upstream/src) is included under [Userflow's MIT license](upstream/LICENSE). This project is unaffiliated with Userflow.
