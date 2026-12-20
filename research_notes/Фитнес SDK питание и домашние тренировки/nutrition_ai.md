# Nutrition tracking with AI meal recognition and coach-side nutrition oversight (benchmarks for the Simply Health nutrition module)

Research date: 2026-12-20. Note: many figures come from vendor marketing or third-party blogs; where they could not be checked against a primary source, this is said next to the figure. Two hosts were blocked from this session (www.mycallie.app, passio.gitbook.io), so those pages could not be opened and their contents are known only from search snippets.

## Q1. Consumer AI photo calorie apps: features, accuracy, pricing, scale

### Takeaway
Photo-based logging is now standard in leading consumer apps (MyFitnessPal Meal Scan, Cal AI, Lose It! Snap It, Cronometer, MacroFactor, Foodvisor, Lifesum, SnapCalorie). Yazio is the exception: one review says it has no photo logging. Cal AI showed how big the "speed over accuracy" segment can be: over 15M downloads, roughly $30–40M annual revenue, and an acquisition by MyFitnessPal (announced 2 March 2026). The independent evidence says photo-only estimates are typically 15–36% off per meal and tend to under-count, especially for mixed dishes and large portions. Accuracy improves sharply when the user adds ingredients and amounts.

### Cited Findings
**Scale and market events**
- MyFitnessPal acquired Cal AI after almost a year of talks. Terms were not disclosed. Cal AI reached more than 15M downloads and more than $30M annual revenue in under two years. The team of about 7 was retained, including CEO Zach Yadegari. — [TechCrunch, 2 Mar 2026](https://techcrunch.com/2026/03/02/myfitnesspal-has-acquired-cal-ai-the-viral-calorie-app-built-by-teens); [Athletech News](https://athletechnews.com/myfitnesspal-cal-ai-acquisition)
- Other outlets put Cal AI's annual sales at about $40M. — [Dealroom](https://dealroom.co/news/126418-myfitnesspal-acquires-teen-built-cal-ai-after-40m-in-annual-sales/). One secondary source says the deal closed in "late 2025", which conflicts with the March 2026 announcement. — [Let's Data Science](https://letsdatascience.com/news/cal-ai-sells-to-myfitnesspal-after-rapid-growth-f789c949)
- MFP CEO Mike Fisher said Cal AI serves users who want speed over accuracy, while MFP serves users who want the reverse. Cal AI runs independently, and MFP has no plan to replace its own Meal Scan with it. — [TechCrunch](https://techcrunch.com/2026/03/02/myfitnesspal-has-acquired-cal-ai-the-viral-calorie-app-built-by-teens)
- Appfigures estimated about $2M in consumer spending on Cal AI in February 2025. — [Appfigures](https://appfigures.com/resources/insights/20250228/4-this-is-where-ai-shines-(and-generates-millions)). One case study claims $5.7M in January 2026 (single unverified secondary source). — [Superframeworks](https://superframeworks.com/case-study/cal-ai)
- Bloomberg Law reports that MFP plans to offer AI meal plans after quietly buying a startup. — [Bloomberg Law](https://news.bloomberglaw.com/tech-and-telecom-law/myfitnesspal-to-offer-ai-meal-plans-after-quietly-buying-startup)

**Features and pricing**
- MyFitnessPal: most 2026 sources list Premium at $79.99/yr or $19.99/mo and Premium+ at $99.99/yr or $24.99/mo on the US App Store. Some say the web price is lower ($49.99/yr). — [Macrocodex](https://macrocodex.app/knowledge/macrocodex/myfitnesspal-cost/); [calorix](https://calorix.ai/compare/myfitnesspal-premium-price/)
- Cronometer launched Photo Logging in September 2025 for Gold subscribers only. It suggests ingredients the photo may miss, such as oil or butter, and positions itself as "verified" data. — [PR Newswire](https://www.prnewswire.com/news-releases/cronometer-launches-premium-photo-logging-fast-verified-nutrition-tracking-for-real-life-302549752.html); [Cronometer blog](https://cronometer.com/blog/photo-logging/)
- MacroFactor launched AI photo and text logging in beta in April 2025. It is grounded in its own food database rather than relying purely on an LLM, splits meals into ingredients, and returns editable entries before they are logged. — [MacroFactor](https://macrofactor.com/ai-food-logging/); [MacroFactor annual report 2025](https://macrofactor.com/annual-report-2025/); [Amy Food Journal review](https://www.amyfoodjournal.com/blog/macrofactor-review)
- Lose It! Snap It launched as a beta in 2016. It is now Premium-only and works only when the device language is English. — [TechCrunch 2016](https://techcrunch.com/2016/09/29/lose-it-launches-snap-it-to-let-users-count-calories-in-food-photos/); [Lose It help](https://loseit.zendesk.com/hc/en-us/articles/47771695186580-How-to-Use-Snap-It). A non-authoritative privacy review says the photos go to a third-party classifier. — [Self-Hosted Nutrition](https://selfhostednutrition.org/privacy/lose-it-snap-it-cloud-photos/)
- Foodvisor: Premium is about $14.99/mo or $83.99/yr, and the free tier has no photo AI. Sources disagree on whether dietitian access still exists. — [nutriscan review](https://nutriscan.app/blog/posts/foodvisor-pricing-2026-free-vs-premium-coaching-a7ea4512a0)
- Lifesum offers photo, voice, text and barcode logging and markets itself as an "AI Nutrition Coach". — [App Store](https://apps.apple.com/us/app/lifesum-diet-macro-tracker/id286906691?mt=8). SnapCalorie is camera-first, with annual tiers of roughly $39.99–$149. — [App Store](https://apps.apple.com/us/app/-/id1574239307). One review says Yazio has no AI photo logging. — [Welling](https://www.welling.ai/articles/best-ai-nutrition-coach-apps-features-accuracy-and-results)

**Accuracy evidence**
- A 2024 *Nutrients* study compared four nutrition-care apps. AI food image recognition gave "large discrepancies" in energy estimates, particularly for mixed dishes. — [Nutrients 2024, doi:10.3390/nu16152573](https://doi.org/10.3390/nu16152573)
- A narrative review reports AI image-based energy errors of about 8–18% against weighed records, and portion-size errors of 10–25% depending on imaging conditions. — [Frontiers in Nutrition 2025](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1518466/full); see also [AI in dietary assessment review (OUP)](https://academic.oup.com/gpn/article/1/1/woag001/8525112)
- 2025 controlled study on 52 standardized photos (attributed by secondary sources to Fridolfsson et al., *Curr Dev Nutr*): mean error was about 35.8% for GPT-4o and Claude 3.5 Sonnet and about 64.2% for Gemini 1.5 Pro, with under-estimation growing as portions got larger. I did not verify this against the primary paper. — [calorix summary](https://calorix.ai/blog/can-chatgpt-count-calories/); [fitia](https://fitia.app/learn/article/ai-calorie-photo-apps-accuracy-2026/)
- 2025 study of GPT-5 on 195 dishes: error was 30.5% from the photo alone, 24.4% with a short description, and 13.9% with ingredients and amounts. These figures come from secondary summaries. — [Nourli](https://nourli.health/ai-vs-manual-calorie-tracking)
- A "2026 NIH preliminary study" reportedly tested the photo features of MFP, Lose It!, Cal AI and Appediet on 102 weighed meals and found under-counts of 252–345 kcal per meal (about one third). I found no primary NIH or journal source for this. — [calorix](https://calorix.ai/blog/how-accurate-are-ai-calorie-apps/)
- A 2026 arXiv preprint on general-purpose LLMs estimating intake from meal photos in a feeding trial reports, per its title, "small average error, wide individual error". — [arXiv 2610.26538](https://arxiv.org/pdf/2610.26538)
- A 2025 study found that ChatGPT identified the foods in 114 meal photos with about 93% precision. Identifying the food is much easier than estimating the portion. — [calorix summary](https://calorix.ai/blog/can-chatgpt-count-calories/)

### Inferences
- The "not super accurate" state of Simply Health's AI is in line with the market. Cal AI shows that users pay for speed. Coaches, however, need trend reliability and consistency more than per-meal precision, so a confirm-and-edit step and portion prompts (weight, hand size, reference object) matter more than the choice of model.
- Under-counting is systematic, and larger portions make it worse. A coach dashboard should label estimates as estimates and could show confidence levels.
- Adding text or voice ingredient detail roughly halves the error. A "photo + one-line description" flow is a cheap accuracy lever.

### Gaps
- No independent validation of SnapCalorie, Foodvisor, Lifesum or Cal AI by name, apart from the unverified NIH-2026 snippet.
- Primary-paper figures for the Fridolfsson 2025 and GPT-5 2025 studies were not verified (the aggregator page at mycallie.app was blocked).
- Nutrola, Welling, Calorie Mama and Fastic: no specific data collected.
- CIS consumer apps (e.g., FatSecret RU, local AI calorie apps): not covered by the searches.

## Q2. Coach-side nutrition oversight in coaching platforms

### Takeaway
In 2026, coaching platforms are rapidly adding AI photo logging that feeds coach dashboards. Everfit MacroSnap (July 2026) is the closest direct benchmark: AI photo, barcode and label logging, shown in real time on the coach dashboard, included free in paid coach plans. Trainerize offers it only through its FitMetrics add-on, and its nutrition coaching otherwise costs extra and depends on MFP integration or manual logs. Dietitian-practice tools (Healthie, Nutrium, Practice Better, That Clean Life) focus on clinical notes and meal plans, and AI photo recognition is weak or absent in them. Workout-plus-nutrition in one system is quickly becoming table stakes. The differentiators left are accuracy, coach review workflow, alerts or adherence analytics, and embeddability.

### Cited Findings
- **Everfit MacroSnap** (launched July 2026): identifies food and calculates macros from a photo, plus barcode or nutrition-label scan. It returns calories, protein, carbs, fat and ingredients. Meals appear in real time on the coach dashboard and are stored in Everfit, so no MFP is needed. It is free for coaches on any paid Everfit plan, and a client subscription covers all the client's Everfit workspaces. Everfit claims clients log "3.4x more consistently" (vendor claim). — [Business Wire](https://www.businesswire.com/news/home/20260715109376/en/); [Everfit MacroSnap](https://everfit.io/macrosnap/); [Everfit blog](https://blog.everfit.io/ai-food-scanner-for-fitness-coaches); [Everfit coach page](https://everfit.io/macrosnap-coach/)
- **ABC Trainerize**: native meal tracking lets clients attach a meal photo as a visual record, with no auto-calculation. AI photo macro analysis comes through **FitMetrics**, an add-on for paid ABC Trainerize customers that logs into the Trainerize meal history. — [Trainerize FitMetrics](https://www.trainerize.com/features/fitmetrics/); [Trainerize nutrition](https://www.trainerize.com/nutrition-coaching/); [Trainerize blog](https://www.trainerize.com/blog/introducing-trainerize-nutrition-coaching/)
- A competitor (FitBudd) claims Trainerize nutrition costs an extra $20–45/mo and has a 1,400 kcal minimum in its meal plans. This is unverified. — [FitBudd](https://www.fitbudd.com/insights/best-nutrition-meal-planning-software-for-coaches?c84a98fb_page=7)
- Trainerize's ideas forum has user requests for AI that calculates macros from food photos, which shows demand. — [ABC ideas forum](https://ideas.abcfitness.com/forums/167887-coach-trainer-abc-trainerize/suggestions/48128330-use-ai-to-calculate-macros-and-calories-through-fo)
- QuickCoach includes photo scanning in its standard Pro plan. — [QuickCoach](https://www.quickcoach.fit/quickcoach-nutrition-habit-tracking-update.html). Trainerfu publishes a 2026 "best AI nutrition software for trainers" list (vendor content). — [Trainerfu](https://www.trainerfu.com/blog/best-ai-nutrition-software-for-personal-trainers-in-2026/)
- **Kahunas** offers training and nutrition plans, check-ins, trend graphs and a branded app (up to 60 days to publish). It has 4.6 stars on Capterra from about 3,200 reviews and costs about $35–99/mo. Complaints include slow check-in and video uploads. — [Capterra](https://www.capterra.com/p/10028886/Kahunas/); [Software Advice](https://www.softwareadvice.com/product/527646-Kahunas/)
- **Healthie**: its client app has food photo logging with real-time practitioner feedback (photo journal model). — [Practice Better blog](https://practicebetter.io/blog/the-6-best-nutritionist-software-tools-for-2026). **Practice Better**: one comparison says it has no AI photo recognition, and meal planning runs through the **That Clean Life** integration. — [Ona](https://ona.health/blog/post/best-nutrition-dietitian-software); [Scraler](https://scraler.com/blog/nutrition-coaching-software). **Nutrium** is positioned around clinical nutrient analysis, body composition and client food logging. — [Ona](https://ona.health/blog/post/best-ehr-dietitians-nutritionists)
- Practice Better pricing is reported inconsistently: Free, then $35/$69/$99/$155, versus $25/$59/$99 elsewhere. — [Ona](https://ona.health/blog/post/dietitian-practice-management-software); [promealplan](https://www.promealplan.com/en/blog/dietitian-practice-management-software)

### Inferences
- Everfit has set the benchmark: AI photo, barcode and label logging, a real-time coach feed, and no third-party app, at no extra cost to coaches. A new module must at least match this. Possible differentiation:
  - a coach review and correct loop, where the coach's corrections feed back into the model and the client's personal food memory
  - adherence and alert rules (e.g., protein under target 3 days in a row)
  - nutrition data linked to the workout plan, such as training-day versus rest-day macros and pre- or post-session fuel
  - AI-guided progress photos (unique to Simply Health)
  - delivery through an SDK inside club apps, which Everfit and Trainerize do not offer as white-label SDKs (based on the sources seen)
- Pairing training data with meal logs in one system is already done by Everfit, Trainerize and Kahunas. The integration itself is not unique. The SDK delivery model and the in-gym context (QR equipment, floor maps) are.

### Gaps
- Precision Nutrition ProCoach, TrueCoach, PT Distinction, and the MacroFactor or Carbon coach features: no sources retrieved. In particular, it is unclear whether ProCoach has photo logging; it is habit-based, from background knowledge (unverified).
- No vendor confirmed automated compliance alerts or weekly macro reports in detail.
- No CIS coaching platforms with nutrition were researched.

## Q3. Embeddable nutrition and food-recognition APIs/SDKs (build vs buy; competing as an SDK)

### Takeaway
Several B2B vendors already sell food recognition as an SDK or API. Passio Nutrition AI is mobile-SDK-first with token-based pricing (third-party figures say $25/mo and $300/mo tiers). LogMeal charges per image in credits. FatSecret Platform API has a free basic tier and image recognition as a paid Premier add-on. Nutritionix and Edamam are mainly database or NLP APIs. Buying recognition is cheap; the defensible value is in the coach workflow and data layer. Passio is also a potential competitor if the platform markets "nutrition-in-an-SDK" to clubs.

### Cited Findings
- **Passio**: pricing is token-based. Each API call consumes tokens against a monthly allowance, and the mobile SDK is included in Nutrition Hub products. Exact tiers were not visible; a directory lists Starter at $25/mo and Growth at $300/mo (unverified). — [Passio cost breakdown](https://www.passio.ai/cost-breakdown); [Passio docs (search snippet)](https://passio.gitbook.io/nutrition-ai/getting-started/token-system-and-pricing); [aichief directory](https://aichief.com/ai-development-tools/passio/)
- **LogMeal**: recognition including portion estimation costs 1 credit per image. Plan names are Analyse, Monitor, Recommend and Custom, with a limit of 20 images per day per end user. An older listing gave €149+/mo. — [nutriscan API compare](https://nutriscan.app/api/compare/best-nutrition-apis); [geekflare](https://geekflare.com/dev/food-api-solutions/)
- **FatSecret Platform API**: Basic is free (about 5,000 calls/day). Premier is priced by quote, and image recognition is a Premier add-on billed in tiers of 25k inputs. — [apis.io](https://apis.io/providers/fatsecret/); [nutriscan](https://nutriscan.app/api/compare/best-nutrition-apis)
- **Nutritionix**: no public pricing and no photo recognition. Older figures range from $299–1,850/mo. — [nutriscan](https://nutriscan.app/api/compare/best-nutrition-apis); [ymove](https://ymove.app/nutrition-api/top-nutrition-apis)
- A guide on accuracy, cost and privacy trade-offs of food-image APIs for health apps. — [foodashi](https://foodashi.com/blog/food-image-recognition-app/)

### Inferences
- Since general multimodal LLMs reach about 93% food identification but weak portion estimates, the moat is not recognition. It is:
  - a verified nutrient database, possibly regional (CIS and local dishes)
  - portion UX
  - personal history ("your usual breakfast")
  - coach correction
- Being SDK-first for clubs is a different market from Passio. Passio sells to app developers; this product would sell a full coach-to-member workflow. Still, any club evaluating it might ask "why not Passio + Trainerize?".

### Gaps
- Edamam, Spoonacular, Foodvisor API and Calorie Mama API pricing and accuracy were not retrieved.
- No independent accuracy benchmark for vendor APIs was found.
- Passio's official tier table was not accessible (passio.gitbook.io blocked).

## Q4. Regulatory and ethical: scope of practice, eating-disorder risk, health data

### Takeaway
In the US, trainers may give general, evidence-based nutrition guidance but not individualized diet prescriptions or medical nutrition therapy, and state licensure laws differ: licensure is reported to be required in 37 states plus DC and Puerto Rico. Calorie tracking is associated with disordered-eating symptoms, especially when people track for weight or shape reasons. Causation is not proven, but the risk is real enough to need product safeguards. Health and nutrition data needs special-category handling under GDPR and likely under Russia's 152-FZ.

### Cited Findings
- **NSCA**: addressing misinformation and giving general nutrition advice for performance, weight and disease prevention is within a trainer's scope. Clients with disease states that have a dietary component (e.g., cardiovascular disease) should be referred to a dietitian. — [NSCA excerpt](https://www.nsca.com/certification/nsca-cpt/essentials-of-personal-training--3rd-edition/excerpts/personal-trainers-and-nutrition-advice/)
- **ACE**: individualized nutrition recommendations and medical nutrition therapy are outside a fitness professional's scope. Regulation varies by state; a few states (e.g., Arizona, Colorado, New Jersey) reportedly lack such rules. — [ACE](https://www.acefitness.org/education-and-resources/professional/expert-articles/6248/nutrition-scope-of-practice-what-you-can-do-as-a-personal-trainer); [IDEA Fit](https://www.ideafit.com/the-elephant-in-the-room-nutrition-scope-of-practice)
- Licensure is reported as required in 37 states plus DC and Puerto Rico (secondary source). Statutes define practice as including "assessing nutritional needs" and "providing nutrition counseling". — [Dr John Rusin](https://drjohnrusin.com/nutrition-scope-of-practice-personal-trainers/); [NFPT](https://nfpt.com/?p=5016)
- **Russia**: Article 10 of 152-FZ classifies health data as a special category of personal data. Medical secrecy falls under 323-FZ. Key amendments to the personal-data law took effect from 30 May 2025 (details not retrieved). — [h-cons](https://h-cons.ru/stati/kak-rabotat-s-personalnymi-dannymi-paczientov); [Sovcombank journal](https://journal.sovcombank.ru/biznesu/zakon-o-personalnih-dannih-152-fz)
- **Eating-disorder risk evidence**:
  - Simpson & Mazzeo 2017 (n=493 students): calorie-tracker users showed higher eating concern and dietary restraint, controlling for BMI. — [PubMed 28214452](https://pubmed.ncbi.nlm.nih.gov/28214452/)
  - Levinson et al. 2017 (n=105 ED patients): MyFitnessPal was widely used and perceived as contributing to symptoms (about 75% in a clinical sample). — [PubMed 28843591](https://pubmed.ncbi.nlm.nih.gov/28843591/)
  - MFP use in men was associated with ED symptoms. — [PubMed 30772765](https://pubmed.ncbi.nlm.nih.gov/30772765/)
  - 2021 study (n=1,357): weight or shape motives for tracking were linked to more reported ED symptoms than health motives. — [PMC8485346](https://pmc.ncbi.nlm.nih.gov/articles/PMC8485346)
  - A systematic review found higher disordered eating among young-adult app users and frequent users. — [PubMed 39671845](https://pubmed.ncbi.nlm.nih.gov/39671845/)
  - A longitudinal study is under way (Tracking-EAT). — [J Eat Disord 2024](https://jeatdisord.biomedcentral.com/counter/pdf/10.1186/s40337-024-01069-x.pdf)

### Inferences
- Product guardrails to design in:
  - present coach nutrition features as "guidance and accountability", not "diet prescription"
  - a referral flag for medical conditions
  - optional macro-only or "habits" modes that hide calorie numbers
  - minimum-intake alerts to the coach
  - ED screening or opt-out
  - no public leaderboards on weight or calories
  - age gating
- Meal photos and progress (body) photos are sensitive data. Body photos especially need explicit consent and per-coach access scopes; club managers should probably not see them by default. Under GDPR, health data is Art. 9 special-category data (background knowledge, not retrieved here). In Russia, special-category handling and data localization apply (localization is background knowledge, not retrieved here).

### Gaps
- UK (HCPC-protected title "dietitian", Association for Nutrition registration), EU member-state rules and Russian rules on who may give nutrition consultations were not retrieved with sources.
- No retrieved sources cover GDPR Art. 9, HIPAA applicability to coaching apps, or Russian data-localization rules.

## Q5. Evidence that combined training + nutrition improves outcomes or retention

### Takeaway
Meta-analyses consistently show that diet plus exercise produces more weight loss than exercise alone (about 2.9 kg more) and modestly more than diet alone at 12 months or later (about 1.1–1.7 kg). This supports a combined coaching offer for body-composition goals. No independent evidence was found that bundling nutrition into coaching apps improves client retention; such claims are vendor marketing only.

### Cited Findings
- **2024 SR/MA**: combined exercise and diet reduced body weight by about 2.85 kg more than exercise alone, with the effect holding for programs longer than 12 weeks. — [PubMed 40619882](https://pubmed.ncbi.nlm.nih.gov/40619882/) (identified via search summary; verify the details)
- **Johns et al. 2014**: physical-activity-only programs are less effective than combined behavioral weight-management programs short- and long-term. Combined programs beat diet-only by about 1.72 kg at 12 months. — [PubMed 25257365](https://pubmed.ncbi.nlm.nih.gov/25257365/); [PMC4180002](https://pmc.ncbi.nlm.nih.gov/articles/PMC4180002)
- **Wu et al. 2009**: diet plus exercise gave about 1.14 kg more loss than diet alone in RCTs of 6 months or longer. — [PubMed 19175510](https://pubmed.ncbi.nlm.nih.gov/19175510/)
- Curioni & Lourenço 2005: the combined approach gave 20% greater initial loss, but the 1-year difference was not significant. — [PubMed 15925949](https://pubmed.ncbi.nlm.nih.gov/15925949/)
- Postmenopausal women (2018): about 1.22 kg more loss with added exercise. — [PubMed 29533366](https://pubmed.ncbi.nlm.nih.gov/29533366/)
- Vendor claims (not independent): Everfit says MacroSnap clients log 3.4x more consistently. — [Everfit blog](https://blog.everfit.io/ai-food-scanner-for-fitness-coaches). Lose It! reports that AI logging boosts weight-loss success. — [Barchart/PR](https://www.barchart.com/story/news/31984516/lose-it-finds-ai-powered-logging-boosts-weight-loss-success-and-greater-nutritional-mindfulness)

### Inferences
- A positioning claim such as "results come from training + nutrition together; coaches see both" is evidence-backed for weight and fat-loss goals. Retention claims should be framed as hypotheses to measure in pilots.

### Gaps
- No peer-reviewed data was found on gym or coaching retention specifically tied to nutrition tracking.
- No data was found on whether lower-friction logging (photo versus manual) improves long-term adherence beyond vendor claims.
