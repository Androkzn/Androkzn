# Small gyms/studios vs large clubs & chains: how attractive is an integrated coach + member + SDK platform

Research date: 2026-12-20. Method note: all direct page fetches (athletechnews.com, gymdesk.com, europeactive.eu) were blocked by the session network policy, so findings below come from search-engine result summaries of the cited pages. Figures should be spot-checked against the originals before publication. Many sources are vendor blogs (PushPress, Zenoti, ABC, Mindbody competitors) and are flagged as such.

## 1. Segment structure (US, Europe/UK, Russia): independents vs chains, tech budgets, app ownership

### Takeaway
Independents are still roughly half of all sites in the US and UK, but chains hold the majority of members and revenue; Europe is consolidating fast (top-20 operators ~21M of 75.5M members). Russia is extremely fragmented (~77% of fitness businesses registered as sole proprietors). A "branded app" for small operators is typically bought as an ~$80-100/month add-on to their club-management software (CMS), not built in-house.

### Cited Findings
- US: 81 million Americans were members of a gym/studio/fitness facility in 2025, an all-time high (HFA 2026 US Consumer Report; annual online survey of 18,000 US residents) — [HFA](https://www.healthandfitness.org/81-million-americans-were-members-of-a-fitness-facility-in-2025-new-hfa-report-finds/)
- US has ~55,300 health club and studio locations (HFA data); IBISWorld counts 107,878 businesses in a broader category — [Market Intelligence Tools](https://marketintelligencetools.com/reports/gym-statistics/)
- Independent clubs' share of US facilities fell to 45% in 2024 while their membership rose ~1% (2025 HFA Global Report, seen via a user-uploaded Scribd copy, unverified against HFA directly) — [Scribd copy of 2025 HFA Global Report](https://www.scribd.com/document/1029934391/2025-HFA-Global-Report); Mordor Intelligence instead puts independents at ~66% of the (global) club market in 2025-26, different scope/definition — [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/health-and-fitness-club-market)
- IBISWorld: US industry has low market-share concentration; Life Time is the largest business; HVLP group named as Crunch, Planet Fitness, PureGym, EoS — [IBISWorld](https://www.ibisworld.com/united-states/industry/gym-health-fitness-clubs-in-the-us/1655/)
- Europe (EuropeActive/Deloitte European Health & Fitness Market Report 2026, covering 2025, published 15 Apr 2026): 75.5M members at end-2025 (vs 71.4M in 2024); revenue ~EUR 39.1bn, +9% YoY; Basic-Fit largest operator by clubs (2,151); top-20 operators served 21M members; 27 M&A transactions moved 936 clubs (2024: 30 deals, 669 clubs). Some secondary sources mislabel the editions — [Athletech News](https://athletechnews.com/european-fitness-market-2025-more-members-more-revenue/); [EuropeActive press](https://www.europeactive.eu/blog/press-corner-4/strong-growth-in-members-and-revenues-for-european-health-fitness-market-in-2025-140); [SGI Europe](https://www.sgieurope.com/consumer/report-europes-fitness-market-breaks-records-in-2025/120714.article)
- UK (Leisure DB 2025): >7,200 gyms; top-10 private operators run 1,429 clubs = ~30% of private clubs but ~62% of private membership and ~60% of market value; PureGym 422 UK sites, The Gym Group 244 — [ukactive / summaries](https://ukactive.com/news/the-uk-health-fitness-market-report-2025-a-game-changer-for-the-sector/); [membership.quest summary](https://membership.quest/uk-fitness-market)
- UK independents run roughly half of ~4,982 private-sector gym sites and account for a disproportionate share of closures (secondary citation of 2026 State of the UK Fitness Industry report) — [membership.quest](https://membership.quest/uk-fitness-market)
- Russia: FitnessData counts >14,600 fitness centers and studios at end-2025 (14.4k at H1 2025, +2.9% YoY); NFS (National Fitness Community) counts 10,429 clubs (+7%); Kontur.Focus: 6.7k registered legal entities (May 2025, +12.3%), and sole proprietors (IP) = 77.35% of market participants vs 22.65% legal entities. H1 2025 market size RUB 150.5bn (+23.9% YoY, FitnessData); NFS estimates 2025 club revenue >RUB 217bn (+16%) — [Kommersant](https://www.kommersant.ru/doc/7972484); [Kontur](https://kontur.ru/press/news/56355-rossijskaya_fitnes_industriya_nabiraet_massu)
- Russia chains: DDX Fitness led openings among chains, 157 clubs in 55 cities (FitnessData) — [Kommersant](https://www.kommersant.ru/doc/7972484); top-7 chain ranking (May 2026) — [Monocle](https://monocle.ru/2026/05/13/kuda-poyti-na-fitnes-top-7-setey-po-kolichestvu-klubov/)
- Russia CMS/app pricing: Mobifitness branded client app from ~RUB 2,870/month with free development/design, ~5 days to build; coach tariffs free up to 3 trainers, RUB 690-1,290/month per location; claimed footprint conflicts (4,000+ clubs in 250+ cities per review site vs "100+ clubs" on vendor CRM page). 1C:Fitness Club is used by Crocus Fitness, Alex Fitness and federal chains — [Mobifitness](https://mobifitness.ru/app/); [PickTech](https://picktech.ru/product/mobifitness/)
- Small-operator branded app pricing (US): PushPress branded app add-on ~$97/month (Pro $159, Max $229; Grow CRM $329); Glofox tiers reported at ~$275/$375/$625 with branded app bundled only at top tier; Wodify Essentials $199/month, branded app reported ~$79/month + $99/yr Apple fee (sources are competitor blogs, figures conflict) — [PushPress on Glofox pricing](https://www.pushpress.com/blog/glofox-pricing); [PushPress vs Wodify](https://www.pushpress.com/blog/wodify-pricing)
- Mindbody removed public pricing (as of Apr 2026); plans cited from ~$79-$129 up to ~$599/month per location — [Gymdesk review](https://gymdesk.com/blog/mindbody-review); [orhuk](https://orhuk.com/blog/mindbody-alternatives-2026-gym-owners-guide)

### Inferences
- Small operators' realistic software budget is in the ~$100-600/month per location range all-in (CMS + app), meaning an extra module must price in tens to low hundreds of dollars per month, not thousands.
- Most small gyms that "have an app" have their CMS vendor's white-label shell (PushPress, Glofox, Wodify, Mobifitness), so an SDK pitched to them must plug into those shells or be a standalone coach/member app; few small gyms have their own codebase to embed an SDK into.
- The SDK-embedding pitch fits mid-size/large chains (own apps, own dev teams) much better; standalone apps fit independents and individual coaches.

### Gaps
- No reliable source found for per-location tech spend as % of revenue, nor for the % of clubs with a custom app vs CMS-branded vs none (US, EU or CIS).
- No verified chain-vs-independent split for Russia; the 77% sole-proprietor figure is a proxy for fragmentation.

## 2. Small gyms/studios: decision makers, price sensitivity, all-in-one preference, purchase drivers, onboarding tolerance

### Takeaway
The owner (often owner-operator-coach) decides; they are price- and complexity-sensitive, churn vendors over opaque add-on pricing, and report that tech implementation itself is a pain. Retention and differentiation are the key purchase drivers. Small operators broadly prefer one simple system over stitching tools, but they punish "bloat" that is priced in.

### Cited Findings
- McCrindle/Hapana survey of 324 US studio owners/managers (2024): 57% agree implementing technology creates operational challenges; 3 in 5 say recruiting/retaining qualified staff is a challenge — [McCrindle/Hapana report PDF](https://mccrindle.com.au/app/uploads/2024/11/Hapana_BoutiquesFitnessStudios_Visual-Report_McCrindle.pdf)
- Studio retention: HFA 2025 benchmarking median annual retention 66.4% (cited by consultancy); most cancellations happen in the first 60 days; structured onboarding linked to higher retention — [Limitless Studio](https://www.yourlimitlessstudio.com/articles/fix-retention); a single HFA Show 2025 speaker (Studio Grow) claimed much worse boutique retention (~7.5% monthly loss) — [Athletech News](https://athletechnews.com/boutique-fitness-is-evolving-can-studios-keep-up/)
- Zenoti survey (>1,000 US fitness/wellness consumers): 64% stopped visiting businesses they liked due to rising costs; 73% would pay extra for a more personalized experience — [Men's Journal](https://www.mensjournal.com/health-fitness/survey-why-fitness-studios-are-losing-members-2025)
- Owners leaving Mindbody cite confusing add-on structures, per-location pricing (two-location studio pays ~double before add-ons), 12-month+ contracts, and data export tied to cancellation; frequently switch to Glofox, WellnessLiving, Momence, Mariana Tek, Arketa, Vibefam; Gymdesk chosen for flat published pricing; Zen Planner and TeamUp price by active members — [orhuk](https://orhuk.com/blog/mindbody-alternatives-2026-gym-owners-guide); [Vibefam](https://vibefam.com/mindbody-reviews-reddit-2026/) (competitor-authored)
- Migration friction: switching costs more than demos suggest; one guide estimates ~$500 for migration; some vendors (WellnessLiving) offer free switching — [techandtrends](https://techandtrends.com/mindbody-alternatives/)
- Vendor positioning on all-in-one: Zenoti claims one platform costs less than 4-5 point tools (vendor claim); ABC says best-of-breed works only if tools truly integrate and someone maintains connections; ATN Innovation Summit panel framed modern "all-in-one" as core plus what you can connect via open API — [Zenoti](https://www.zenoti.com/thecheckin/streamline-all-in-one-gym-management-software); [ABC Fitness](https://abcfitness.com/abc-articles/gym-tech-stack-tool-sprawl/); [Athletech News](https://athletechnews.com/all-in-one-fitness-software-isnt-enough-anymore-open-api-atn-innovation-summit/)
- Glofox studios can enable Trainerize (coaching/workouts/nutrition) via a sync integration and upgrade with a coupon — ABC is bundling coaching into the small-studio CMS — [ABC Fitness press](https://abcfitness.com/press-release/abc-fitness-enhances-member-experiences-in-and-out-of-the-gym-through-a-powerful-integration-of-abc-glofox-and-abc-trainerize-platforms/)

### Inferences
- For small gyms an "everything platform" is attractive only if it replaces tools (or is free/cheap to add) and is configurable to show only what they use; a big feature list with big price is a liability.
- Floor-map + equipment QR is high-effort onboarding for an owner; must be done in <1 hour (photo/template-driven) or offered as a done-for-you service.
- The strongest small-gym hooks: retention in first 60 days (guided plan, navigation, coach visibility), PT/nutrition upsell revenue, and differentiation vs HVLP chains ("personal coaching at budget-gym price").

### Gaps
- No vendor-neutral survey quantifying all-in-one vs best-of-breed preference among small operators.
- No data on onboarding time tolerance (hours/days) for small gyms.

## 3. Large chains: procurement, build vs buy, existing stacks, requirements, lock-in concerns, examples of licensing third-party modules

### Takeaway
Large chains mostly build/own their member app (Basic-Fit, PureGym, Planet Fitness) and buy capabilities as partner integrations through gated APIs from incumbents (EGYM, Technogym, ABC). Incumbents are rapidly bundling exactly the features in scope (EGYM workout tracking + equipment mapping in ABC apps; MyFitnessPal food diaries visible to trainers in ABC Trainerize). Enterprise buyers expect ISO 27001 / GDPR / partner-API onboarding.

### Cited Findings
- Basic-Fit runs its own app with training plans, nutrition tips and recipes; nutrition products via NXT Level — [Google Play](https://play.google.com/store/apps/details?id=com.basicfit.trainingApp)
- PureGym developed its app in-house; added nutrition, mindfulness and PT online training connection in 2020 — [Health Club Management](https://www.healthclubmanagement.co.uk/health-club-management-features/App-analysis-PureGym/34592)
- Planet Fitness's in-app home workouts powered by iFit (content/tech partner) — [Riseapps](https://riseapps.co/digital-strategies-to-boost-your-fitness-chain/)
- ABC Fitness + EGYM global partnership (Apr 2025): EGYM is exclusive workout tracking/analysis tech across ABC Trainerize, Ignite and Glofox; ABC becomes EGYM's sole preferred member management system; features include BioAge and equipment mapping to generate plans based on available machines (described partly as planned) — [ABC Fitness press](https://abcfitness.com/press-release/abcfitness-egym-partnership/); [Athletech News](https://athletechnews.com/abc-fitness-egym-align-on-delivering-personalized-fitness/)
- ABC acquired Trainerize in Sept 2020 (workouts, PT, nutrition, lifestyle coaching); sold as an add-on module to ABC clients and standalone with other CMSs — [Business Wire](https://www.businesswire.com/news/home/20200915005117/en/ABC-Financial-Acquires-Trainerize-Accelerating-a-Mobile-First-Total-Fitness-Experience-for-Workouts-Personal-Training-Nutrition-and-Lifestyle-Coaching)
- ABC + MyFitnessPal (Mar 2025): gyms/trainers can view clients' food diaries; expanded Sept 2025 into Trainerize, members opt in to share diaries with coaches, trainers earn side income promoting MyFitnessPal Premium; >200,000 US clients of Trainerize coaches track nutrition in MyFitnessPal (past 12 months) — [GlobeNewswire](https://www.globenewswire.com/news-release/2025/09/15/3150072/0/en/ABC-Fitness-and-MyFitnessPal-Expand-Integration-to-Deliver-Powerful-Nutrition-Insights-to-Trainers-and-Members.html)
- Snap Fitness reportedly partnered with Spren for smartphone body-composition scans and AI nutrition coaching across 1,100+ gyms; Equinox reportedly expanded Function Health lab-testing partnership (both from one blog, unverified) — [Sahha blog](https://sahha.ai/blog/connected-fitness-gym-tech/)
- EGYM Gym API: approval required; per-gym access token; Equipment Vendor API uses OAuth2 client credentials issued per partner per gym — [EGYM developer docs](https://developer.egym.com/equipment/partner-api)
- Technogym mywellness Enterprise API: partner platforms create/update users and retrieve behavioural data; development ends only after Technogym Professional Services tests and signs off (gated) — [Technogym Open Platform docs](https://openplatformdocs.mywellness.com/)
- Perfect Gym (enterprise/chain CMS) markets ISO 27001-certified measures and GDPR compliance; SOC 2 not confirmed — [Perfect Gym](https://www.perfectgym.com/en); [vioscale](https://www.vioscale.ai/software/perfect-gym)
- Hapana white-label app: club's logo/colors/name in App Store/Google Play; requires club's own Apple Developer account — [Hapana](https://www.hapana.com/platform/branded-app)
- M&A consolidation (936 clubs changed hands in Europe in 2025) and reported Planet Fitness interest in Basic-Fit (2025 report) indicate chain-level stack decisions are centralized and can change with ownership — [Athletech News](https://athletechnews.com/european-fitness-market-2025-more-members-more-revenue/); [Health Club Management](https://www.healthclubmanagement.co.uk/health-club-management-news/Planet-Fitness-is-targeting-Basic-Fit-for-a-takeover-Rene-Moos-Colleen-Keating-Fitness-Franchising/356292)

### Inferences
- Chains are unlikely to adopt the whole "everything" bundle; they will cherry-pick modules that their incumbents lack and that can sit inside their own app: per-machine settings memory, floor navigation, live HR coach view, AI meal-photo + coach reports. Feature overlap with EGYM/Technogym (equipment-linked tracking) and ABC/Trainerize/MyFitnessPal (nutrition-to-coach) is now significant and must be addressed head-on (integrate with them, don't replace them).
- Enterprise readiness checklist implied by peers: modular SDK, white-label/no vendor branding, SSO/identity federation with chain's member ID, data export and chain ownership of member data, GDPR DPA + EU hosting, ISO 27001 (SOC 2 for US), SLAs, and connectors to ABC/EGYM/Technogym/Perfect Gym/Exerp.
- Sales cycle: partner-approval-gated APIs and pilot-then-rollout behavior suggest long (multi-quarter) cycles; a pilot at a few sites is the realistic entry.

### Gaps
- No public data on chain procurement cycle length, RFP requirements or SLA norms; no confirmed public example of Virgin Active, David Lloyd, Anytime Fitness or DDX/Spirit/World Class licensing a third-party in-app coaching/nutrition SDK module.
- SSO and data-ownership terms of EGYM/Technogym/ABC not publicly documented.

## 4. Is an "everything platform" an asset or liability per segment? Vendor strategies

### Takeaway
The market's direction is "integrated suite, sold modularly": ABC (Glofox + Trainerize + EGYM + MyFitnessPal), Mindbody, PushPress all sell a core plus priced add-ons; small buyers resent opaque add-on bundles, chains resent lock-in. Breadth is an asset only when modular.

### Cited Findings
- PushPress: core tiers plus separately priced branded app ($97) and Grow CRM ($329) add-ons; Glofox bundles branded app only at top tier — [PushPress](https://www.pushpress.com/blog/glofox-pricing)
- Mindbody criticized for confusing add-on structure and per-location pricing; alternatives win with flat or active-member pricing (TeamUp, Zen Planner, Gymdesk) — [orhuk](https://orhuk.com/blog/mindbody-alternatives-2026-gym-owners-guide)
- ATN Innovation Summit: "all-in-one isn't enough anymore" — need open API to work with tools outside the suite — [Athletech News](https://athletechnews.com/all-in-one-fitness-software-isnt-enough-anymore-open-api-atn-innovation-summit/)
- ABC article on tool sprawl: best-of-breed only works with genuine integration and maintenance — [ABC Fitness](https://abcfitness.com/abc-articles/gym-tech-stack-tool-sprawl/)
- 57% of studio owners say implementing tech creates operational challenges — [McCrindle/Hapana](https://mccrindle.com.au/app/uploads/2024/11/Hapana_BoutiquesFitnessStudios_Visual-Report_McCrindle.pdf)

### Inferences
- Small gyms: asset if it replaces 2-3 tools (coaching app, nutrition app, messaging) at one flat price and is simple; liability if it adds a second system next to their CMS with duplicate member records.
- Large chains: liability as a monolith (overlap, lock-in, security surface); asset as a catalog of independent SDK modules with open APIs.
- Independent coaches (multi-club, home-gym clients) are a third segment where the whole bundle is most valuable, since they have no CMS and need schedule + plans + nutrition visibility in one place.

### Gaps
- No buyer survey quantifying preference for modular vs bundled pricing.

## 5. Monetization: premium tiers, PT, nutrition coaching, hybrid/home

### Takeaway
Non-dues revenue is ~a quarter of club revenue; PT participation is meaningful (~23% of members use a trainer) and growing, which is the main economic lever; nutrition coaching revenue data is anecdotal.

### Cited Findings
- HFA 2025 benchmarking: dues 76.5% of club revenue, non-dues 23.5% (PT, wellness, ancillary); heavier non-dues reliance not translating into stronger margins — [SGB](https://sgbonline.com/exec-study-finds-fitness-clubs-delivering-profitable-growth-post-pandemic/)
- PT historically ~8-10% of total revenue (median) for leading club companies (IHRSA Profiles of Success, older) — [HFA](https://www.healthandfitness.org/improve-your-club/personal-training-usage-continues-to-grow-among-health-club-members/); claims that PT = 47% of gym revenue (Fortune Business Insights via ABC) contradict HFA benchmarks and look unreliable — [ABC Fitness](https://abcfitness.com/abc-articles/fitness-industry-statistics/)
- HFA 2025 consumer report: 22.6% of club members work with a personal trainer; 32.3% do small-group training — [HFA](https://healthandfitness.org/publications/ihrsa-fitness-training-user-report)
- 73% of consumers would pay extra for a more personalized experience (Zenoti survey) — [Men's Journal](https://www.mensjournal.com/health-fitness/survey-why-fitness-studios-are-losing-members-2025)
- Nutrition: ABC/MyFitnessPal model monetizes via trainer affiliate income on MyFitnessPal Premium; IHRSA session anecdote of an operator calling nutrition coaching one of his most lucrative non-dues streams — [GlobeNewswire](https://www.globenewswire.com/news-release/2025/09/15/3150072/0/en/ABC-Fitness-and-MyFitnessPal-Expand-Integration-to-Deliver-Powerful-Nutrition-Insights-to-Trainers-and-Members.html); [HFA](https://www.healthandfitness.org/improve-your-club/vital-behaviors-to-skyrocket-the-success-of-your-health-club/)

### Inferences
- Best ROI story for clubs: convert more members to PT/hybrid coaching (remote + home-gym plans + nutrition oversight) and reduce early churn; for chains, a "premium tier" (e.g., coach-in-app with nutrition reports) above HVLP base dues.
- Pricing models that fit: per-active-coach or per-coached-member for small gyms; per-member-per-month or per-site license with module selection for chains; revenue share on coaching upsells as an option.

### Gaps
- No reliable industry data on nutrition-coaching revenue per club or adoption of hybrid/home memberships at clubs.
