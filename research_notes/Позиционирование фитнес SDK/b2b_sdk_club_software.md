# B2B embeddable fitness functionality: SDKs, white-label apps, club management platforms (as of Dec 2026)

Note on method: about 17 search/fetch calls. funxtion.com and onefiit.com could not be fetched (blocked by the session network), so claims about them come from search snippets only. Many prices come from third-party review sites (Capterra, coachway.io, competitor blogs) and conflict. Treat them as indicative.

## 1. Club management software and branded apps: do they offer SDKs or open APIs for workout and coaching features?

### Takeaway
The big club-management platforms sell **full branded/white-label apps** plus **booking, CRM and payment APIs**. None of the sources found offers an embeddable SDK for coach workout building, per-machine settings, gym floor maps or live coach HR monitoring that a club could drop into its own existing app. Workout and coaching come as separate apps (Trainerize, EGYM Genius, Technogym mywellness) tied to that vendor's own branded app. Consolidation is accelerating: Playlist (Mindbody, ClassPass, Booker) merged with EGYM (Netpulse) in a $7.5B deal that closed in March 2026.

### Cited Findings
**Mindbody / Playlist / EGYM**
- Mindbody sells a Branded App as an add-on. Mindbody plans start at $79/month (North America and Asia). Mindbody handles the app technically, so the business doesn't publish to the App Store or Google Play itself. — [Mindbody pricing](https://mindbodyonline.com/pricing); [Mindbody Branded App](https://www.mindbodyonline.com/business/mindbody-software/branded-apps)
- Mindbody's developer sandbox is free, with free API access under 5,000 calls per billing cycle. An aggregator instead claims 1,000 free calls/day per site and about $0.003 per overage call. These figures conflict, and Mindbody's own page is more authoritative. — [Mindbody developer docs](https://developers.mindbodyonline.com/ui/documentation/consumer-api); contradicted by [apis.io](https://apis.io/plans/mindbody/mindbody-plans-pricing/)
- Third-party developers (e.g. Fiveby5) sell branded apps through the Mindbody partner store, and pricing is by quote. — [Mindbody integrations: fiveby5](https://integrations.mindbodyonline.com/partners/fiveby5-industries-limited)
- Playlist (Mindbody, Booker, ClassPass) and EGYM announced a merger on 15 Jan 2026. It values the combined company at $7.5B and includes $785M of new equity led by Affinity Partners, with Vista, Temasek and L Catterton participating. Combined 2025 net revenue was over $800M. EGYM operates as a subsidiary. — [Fitt Insider](https://insider.fitt.co/egym-merges-with-mindbody-classpass-parent-in-7-5b-deal/); [Athletech News](https://athletechnews.com/classpass-mindbody-playlist-egym-merger-7-5-billion-deal/); [Latham & Watkins](https://www.lw.com/en/news/latham-advises-egym-on-usd7-billion-merger-with-playlist-and-additional-new-equity-investments)
- TechCrunch reported on 31 Mar 2026 that the deal had closed. — [TechCrunch](https://techcrunch.com/2026/03/31/the-company-behind-classpass-and-mindbody-just-got-a-lot-bigger-with-a-7-5b-merger/)
- Earlier rounds: EGYM raised about $200M in Sept 2024 at a valuation above $1.2B (whether that figure was pre- or post-money is unclear), and a $225M round in 2023 at €600M post-money. — [Athletech](https://athletechnews.com/egym-raises-200-million-growth-capital/); [TechCrunch 2023](https://techcrunch.com/2023/07/05/egym-the-munich-based-smart-fitness-startup-raises-225m-from-jared-kushners-affinity-partners)
- EGYM bought Netpulse, a white-label club app provider. The product is now sold as the "EGYM Branded Member App". — [Fit Tech](https://www.fittechglobal.com/fit-tech-news/eGym-buys-Netpulse/336891); [EGYM Netpulse](https://us.egym.com/en-us/netpulse)
- To get EGYM Genius AI training plans, members need the EGYM Branded Member App, at least the Basic tier, with Advanced recommended. Genius therefore pulls clubs into EGYM's own app rather than embedding into theirs. — [EGYM Genius implementation guide](https://us.egym.com/en-us/genius-implementation-guide)
- Fitness First Germany planned to roll out EGYM Genius across 220 clubs by summer 2026. EGYM claims more than 16,000 clubs on its platform. — [Health Club Management](https://www.healthclubmanagement.co.uk/health-club-management-press-releases/fitness-first-to-roll-out-egym-genius-ai-in-all-german-studios-by-summer-2026/362761)

**ABC Fitness (Glofox, Trainerize, Evo)**
- ABC Fitness acquired Glofox in 2022. Glofox pricing is by quote. One guide cites about $110/month per location plus 2.9% + $0.30 per transaction, with branded apps included. The same guide warns that setup fees, branded-app fees and API access charges can add 30–50% to the annual cost. — [CB Insights Glofox](https://www.cbinsights.com/company/glofox); [Stacked Operator guide](https://fitness.stackedoperator.com/guides/best-gym-management-software-2026)
- ABC Trainerize is a coaching and workout app. Studio Plus costs about $248/month per location on annual billing or $275 monthly, for up to 500 clients per location, with the branded app included. Studio Max is about $380 per location, Enterprise is custom, and Mindbody integration comes with the studio tiers. Older Capterra figure: $250/month. — [Trainerize blog](https://www.trainerize.com/blog/coaching-management-software-costs/); [quickcoach.fit](https://www.quickcoach.fit/trainerize-pricing-2026.html); [Capterra](https://www.capterra.com/p/140262/Trainerize/pricing/)

**Virtuagym, PerfectGym, Hapana**
- Virtuagym prices per location: Manage from €19, Coach from €39, All-in-One from €58 per month, starting at a 20-client band. A US page shows $19/$24/$39 instead, so the figures conflict. The white-label app is a separate add-on priced by quote. No information on its API was found. — [coachway.io](https://coachway.io/articles/virtuagym-pricing/); [exercise.com](https://www.exercise.com/grow/how-much-does-virtuagym-cost/)
- PerfectGym is priced per club from €179, plus a mandatory one-time onboarding fee. — [Stacked Operator](https://fitness.stackedoperator.com/guides/best-gym-management-software-2026)
- Hapana raised $7.25M in Jan 2026, led by Microequities with OIF Ventures, after $17M in mid-2024. It rebuilt its platform as "AI-enabled" and describes itself as a white-label CRM for membership payments, retention and loyalty for fitness brands. It also partners with Wexer for content. — [Hapana blog](https://www.hapana.com/blog/hapana-raises-7-25m-platform-growth); [ITBrief](https://itbrief.com.au/story/hapana-rebuilds-fitness-platform-after-usd-7-25-million); [Fit Tech](https://www.fittechglobal.com/fit-tech-features/Promotion-Trakk-Pulse-Fitness/35363)

**PushPress**
- PushPress has a separate "Train by PushPress" member workout app in the App Store. — [App Store](https://apps.apple.com/us/app/id1579588461)

**CIS**
- **Mobifitness** sells a white-label mobile app for fitness clubs, from about 2,870 ₽/month on its own site. Other sources give 1,990 ₽ (startpack) and 2,540 ₽ (picktech). — [mobifitness.ru](https://mobifitness.ru/app/); [startpack](https://startpack.ru/compare/1c-fitness-club/mobifitness); [picktech](https://picktech.ru/product/mobifitness/)
- Mobifitness integrates with 1C via an "app/widget + 1C" scheme. The integration is paid for the boxed version of 1C and free for the cloud version. Data goes from the 1C server straight to the app. — [Mobifitness docs](https://mobifitness.usedocs.com/article/49228)
- **1С:Фитнес клуб** (1C Fitness club) has its own client app from 5,250 ₽/month. The trainer app is free for small staff, and the manager app is free. — [fitness1c.ru](https://www.fitness1c.ru/mobile-application); [fitness1c.ru/rukovoditel](https://www.fitness1c.ru/rukovoditel)
- One studio estimates a custom app connector to 1C:Fitness at 100–200k ₽. This is a third-party estimate. — [march-code.ru](https://march-code.ru/blog/prilozhenie-dlya-fitnes-kluba)

**Equipment-vendor apps (de facto competitors for "per-machine settings")**
- Technogym mywellness connects to equipment by Bluetooth or QR code. Some users report that QR codes return errors. — [App Store mywellness](https://apps.apple.com/us/app/id529829006)
- Life Fitness Connect connects via NFC, Bluetooth or QR and tracks workouts automatically. — [Life Fitness support](https://support.lifefitness.com/hc/en-us/articles/25251119102487)
- Cyclops Workouts retrofits strength equipment with load sensors. Members scan a QR code to see a live rep count. — [HCM](https://www.healthclubmanagement.co.uk/health-club-management-features/Indigo-Fitness-to-roll-out-Cyclops-Workouts-Connected-Strength-System/37528)

### Inferences
- The market is organised around "platform owns the member app". Club management system (CMS) vendors earn from branded-app add-ons, so they have little incentive to ship an SDK that strengthens a club's own app. That leaves an opening for a neutral, embeddable module.
- After Playlist and EGYM merged, Mindbody, ClassPass and EGYM (smart equipment, Genius AI, Netpulse app, corporate wellness) sit under one owner. That is a strong competitor in the "coach plus training plus app" space, and also a potential acquirer or partner. Clubs on ABC, Exerp or Virtuagym may want a vendor-neutral alternative.
- Equipment-linked tracking (Technogym, Life Fitness, EGYM) only works with that brand's machines. A brand-agnostic QR/photo approach to per-machine settings fills the mixed-equipment gap, which is most clubs.
- In the CIS, the stack is 1C plus a white-label app (Mobifitness, 1C's own app). No CIS coaching or workout SDK was found.

### Gaps
- No primary-source data was found on whether Xplor Gym, Exerp, WellnessLiving, Zen Planner, TeamUp, Momence, Arbox, ClubRight, Gymdesk, Fitune, Fitbase, Renovatio or AppEvent offer workout or coaching APIs or SDKs. From general knowledge (unverified): most have public REST APIs for booking, membership and payments, not workout SDKs.
- Pricing for the EGYM Branded Member App tiers was not found.
- No public pricing for the Mindbody Branded App add-on itself was found.

## 2. Pure fitness SDK and API vendors (health data, content, motion AI, workout embedding)

### Takeaway
Embeddable B2B fitness components exist in three categories: (a) wearable/health-data aggregators, (b) workout content and training-plan SDKs (Funxtion, ONE FIIT, Wexer, Workout API), and (c) camera motion AI SDKs (KinesteX, Sency, QuickPose). None of the sources found combines coach-to-member assignment, per-machine settings, floor maps and live coach HR monitoring. The closest are Funxtion and ONE FIIT (training plans embedded into club apps) and MapYourGym (floor maps as a standalone app).

### Cited Findings
**Health data aggregators**
- **Terra:** credit-based pricing. The Quick Start plan is reported at $499/month with 100k credits, enterprise pricing is by quote, and there is no free dev plan, only a 30-day money-back guarantee. A startup accelerator offers up to $100k in credits. Terra claims 500+ sources and HIPAA, GDPR and SOC 2 Type II compliance. Apple Health data needs a native iOS app (Terra's SDK), and Samsung/Health Connect needs an Android SDK. — [Terra pricing](https://tryterra.co/pricing); [Terra community](https://tryterra.co/community/how-do-credits-work-and-can-i-get-apple-health-data-without-my-own-ios-app); [usagepricing](https://www.usagepricing.com/blueprint/terra-api)
- **Junction (ex-Vital):** no public pricing. A legacy Vital page listed $0.50/user/month with a $300 minimum. — [Sahha comparison](https://sahha.ai/compare/junction-alternatives/)
- **Thryve:** free trial up to 25 users. Start Up plan from €499/month for 500 users. — [Sahha comparison](https://sahha.ai/compare/terra-alternatives/)
- **Sahha:** from $399 flat, per the competitor page. **ROOK:** tiered by active users, not public. **Spike:** per-user pricing or enterprise $50–200k/year. Sahha claims Spike was acquired by Raintree Systems in July 2026; this is unverified and comes from a competitor. — [Sahha Spike alternatives](https://sahha.ai/compare/spike-api-alternatives/)
- Typical market range is $0.50–2 per connected user per month, per a competing source, Open Wearables. — [Open Wearables](https://openwearables.io/blog/wearable-api-integration-saas-custom-build-open-source)

**Workout and training SDKs for clubs**
- **Funxtion** has native SDKs for operators with an existing app, including automatic tracking of workout starts, completions and video plays. — [funxtion.com/sdk (snippet)](https://funxtion.com/sdk/)
- **ONE FIIT Digital** embeds guided workouts, training plans and on-demand classes into a club's existing app via API or embedded view. It is integrated with EGYM, ABC Fitness and Sport Alliance. — [onefiit.com (snippet)](https://onefiit.com/training-hub/digital)
- **Wexer** offers an API and SDK that inject its digital workout library into a club's website, app or portal. — [Wexer API](https://wexer.com/wexer-api/)
- **Workout API** offers a JS SDK (@workoutapi/sdk) with ready-made exercise views, aimed at product builders. — [workoutapi.com](https://workoutapi.com/)
- **Social+ (formerly Amity)** offers a social and community SDK for fitness apps: live rooms, challenges, kudos. — [social.plus fitness](https://socialplus.com/industries/fitness/)

**Motion and computer-vision SDKs**
- **KinesteX:** B2B custom pricing. SDK for iOS, Android and web, with a Swift SDK on GitHub. — [GitHub KinesteX](https://github.com/KinesteX/KinesteX-SDK-Swift); [toolmage](https://www.toolmage.com/en/tool/kinestex/)
- **Sency:** claims integration "within one day" (2024 article). Pricing by quote. — [Athletech](https://athletechnews.com/sency-transforms-fitness-market-ai-motion-tracking/)
- **QuickPose:** React Native plugin for rep counting and range of motion. Claims over 1M tracked sessions. — [LinkedIn QuickPose](https://uk.linkedin.com/company/quickpose)

**Gym floor maps and wayfinding (direct overlap with the floor-map feature)**
- **MapYourGym (UK):** the vendor's team measures the gym and builds an interactive 2D map. Members tap a machine to see what it is and how to use it, and during a workout the map points to the next exercise. Delivered as a standalone consumer app, not an SDK. — [mapyourgym.co.uk](https://www.mapyourgym.co.uk/); [App Store](https://apps.apple.com/gb/app/mapyourgym/id6758617601)
- **3dinteractivemaps.com** builds 3D facility maps for web, app and signage, including equipment zones and accessibility. It is an agency service. — [3dinteractivemaps](https://3dinteractivemaps.com/interactive-gym-maps/)
- **GymMaps** is a gym finder with community-maintained equipment lists, not an indoor map. — [gymmaps.app docs](https://www.gymmaps.app/docs/map)

**Live HR monitoring for coaches**
- **Myzone:** belts about £59.99 for members. A group system costs $1,500–3,500 plus an annual licence. Data goes to a trainer or owner account. — [Perform Better](https://www.performbetter.com/MyZone); [Fife Leisure](https://www.fifeleisure.org.uk/myzone/)
- **Polar Club:** real-time HR on in-gym screens. 30-day trial, price by package. — [Polar Club](https://www.polar.com/uk-en/b2b_products/club-solutions/heart-rate-sensors)

### Inferences
- Integration effort for these SDKs is quoted at "one day" for Sency, and native SDKs or webviews for Funxtion, ONE FIIT and Wexer. Clubs and their app agencies are used to integrating SDKs for content, but not for operational coaching.
- Myzone and Polar tie live HR to in-club screens and group classes, using their own hardware and apps. Live HR as a 1:1 or remote coach channel inside the club's own app is not covered. The product can use HR aggregation (Terra and others) or BLE directly instead of being hardware-bound.
- MapYourGym proves the floor-map need exists, but it requires on-site survey work by the vendor. The coach/admin self-serve editor plus SDK delivery is a clear differentiator.

### Gaps
- No pricing found for Funxtion, ONE FIIT, Wexer, Les Mills+ licensing, Fitness On Demand, Zenia or Kemtai.
- No information found on PlayBook, Uplifter or FitOn for Business. Not researched due to the tool-call budget.

## 3. Integration effort, pricing models, data ownership

### Takeaway
Branded-app and CMS pricing is **per location per month**: roughly $79–380 in the West and about 2–5k ₽ in Russia, plus setup and onboarding fees and transaction fees. Health-data APIs price **per connected user** (about $0.5–2 per user per month) or charge a monthly minimum ($300–499). Data ownership is rarely public. In the branded-app model, the vendor's platform holds the data.

### Cited Findings
- Per-location pricing: Trainerize about $248–380 per location; Virtuagym from €19–58 per location plus a quoted app add-on; PerfectGym from €179 per club plus onboarding; Glofox about $110 per location plus fees. — sources in section 1
- Hidden costs (setup, branded app, API access) add 30–50% to annual cost (Glofox, per a third-party guide). — [Stacked Operator](https://fitness.stackedoperator.com/guides/best-gym-management-software-2026)
- Per-user models: Junction $0.50 per user per month with a $300 minimum; Thryve €499 per 500 users; $0.5–2 per user is typical. — [Sahha](https://sahha.ai/compare/junction-alternatives/); [Open Wearables](https://openwearables.io/blog/wearable-api-integration-saas-custom-build-open-source)
- Custom integration of an app with 1C costs 100–200k ₽. — [march-code.ru](https://march-code.ru/blog/prilozhenie-dlya-fitnes-kluba)
- Wellhub integration access isn't self-serve: partners apply through a form, then get a bearer token for the Booking and Access Control APIs. Partners must implement two access-control models, one of them the Automated Trigger. — [Wellhub partners](https://wellhub.com/en-us/partners/integrate-with-wellhub/); [Gympass dev docs](https://developers.gympass.com/product/access-control-api/1.0/getting-started)

### Inferences
- Suggested pricing benchmark for the SDK: per location per month (familiar to clubs, comparable to Trainerize Studio at about $250) plus a per-active-member tier for large chains. It could also be a revenue share with CMS partners.
- Data ownership ("the club owns the member data, the vendor is processor") can be a positioning lever against platforms that lock members into their own apps (EGYM Genius requires EGYM's app). This needs legal verification; no public data-ownership terms were found.

### Gaps
- Data ownership terms (DPA, data export) of Mindbody, ABC, EGYM and Virtuagym were not found in the sources.
- No integration-time figures (in weeks) were found for branded-app rollouts.

## 4. Demand for embeddable modules vs full white-label; app fatigue; how clubs choose

### Takeaway
App fatigue is widely discussed in the industry, but no primary survey of it was found. Demand for embedding is visible indirectly: Funxtion, ONE FIIT and Wexer sell "embed into your existing app", and ONE FIIT is integrated with EGYM and ABC. Clubs measure app ROI through retention, with an industry average of about 66% annual retention.

### Cited Findings
- HFA 2025 benchmarking report: average annual retention 66.4% (175 companies, 17k+ facilities). Top clubs exceed 75%. Members who never used their membership hit a record low of 4.6%. — [ABC Fitness stats](https://abcfitness.com/abc-articles/fitness-industry-statistics/); [Gymdesk](https://gymdesk.com/blog/gym-management-software-improves-member-retention)
- Claimed retention lift from apps conflicts across sources: 20% (unnamed source), 2–4% (ABC Fitness), 30% for habit-tracking app users. A "72% of members more likely to stay with an app" stat circulates without an identified primary survey. — [Smart Health Clubs](https://smarthealthclubs.com/blog/100-gym-membership-retention-statistics/); [ABC Fitness](https://abcfitness.com/abc-articles/fitness-industry-statistics/)
- "App fatigue is real. Members resist downloading yet another single-purpose app" — industry guide, not a survey. — [pushnotice.io](https://pushnotice.io/blog/gym-membership-retention-strategies)
- EGYM publishes an ROI page for Genius, showing vendors sell on ROI. — [EGYM Genius ROI](https://us.egym.com/en-us/egym-genius-roi)

### Inferences
- Pitch to clubs: "one app for your member" (no second app to download) plus retention. The industry's own headline metric is retention (66% average), so the ROI calculation is straightforward: about +1–4 percentage points of retention × LTV.
- A member using a club app (booking), Myzone (HR), Trainerize or EGYM (workouts) and mywellness (equipment) is a real scenario of 3–4 apps. That is the argument for the SDK.

### Gaps
- No primary survey of the number of apps per gym member was found.
- No data was found on what share of clubs have their own (custom) app vs a branded app from their CMS. This is key for sizing the SDK market (an SDK requires the club to own its app).

## 5. Adjacent: aggregators (Wellhub/Gympass, ClassPass, Urban Sports Club): partner or competitor?

### Takeaway
The aggregators are **distribution and access** channels, not coaching tools. They integrate with clubs via booking and check-in APIs. ClassPass now belongs to the same Playlist group as Mindbody and EGYM, which makes it an indirect competitor. Wellhub and Urban Sports Club are more neutral potential partners.

### Cited Findings
- Wellhub APIs: Booking (class schedules), Access Control (check-in validation with expiry), Integration Setup (webhooks). Wellhub is integrated with CMSs such as Glofox, Momence and bsport. — [Gympass dev docs](https://developers.gympass.com/product/booking-api/1.0/getting-started); [Glofox support](https://support.glofox.com/hc/en-us/articles/46792898120980); [Momence help](https://help.momence.com/en/articles/9234710-gympass); [bsport](https://intercom.help/bsport-helpcenter/en/articles/9943521-wellhub-integration)
- One stated goal of the Playlist–EGYM merger was to expand EGYM's corporate wellness (EGYM Wellpass) into North America and Asia. — [Fitt Insider](https://insider.fitt.co/egym-merges-with-mindbody-classpass-parent-in-7-5b-deal/)

### Inferences
- Members arriving through Wellhub, Urban Sports Club or ClassPass often don't install the club's app. The SDK could also target aggregators (e.g. guided workouts inside the Wellhub app), but that is a separate, speculative partnership track.
- Playlist (ClassPass, Mindbody, EGYM) is now a vertically integrated player: corporate wellness, CMS, equipment, AI coaching and app. It is the main strategic competitor and a reference point for positioning: "vendor-neutral, works with any CMS and any equipment".

### Gaps
- Urban Sports Club and its APIs were not researched. Wellhub's 2026 financials were not checked.
