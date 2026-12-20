# In-gym member experience tech: equipment ID, per-machine settings, floor maps / navigation

Research date: 2026-12-20. Method: web search (snippets from vendor sites, app-store listings, trade press). Note: direct page fetches were blocked in this session for knowledge.egym.com, healthclubmanagement.co.uk, support.perfectgym.com and ideas.abcfitness.com, so findings from those domains rest on search snippets only. Most sources are vendor marketing; independent validation is scarce.

## 1. OEM connected-equipment ecosystems: do they store settings, guide members, work with mixed brands?

### Takeaway
The big OEMs (EGYM, Technogym, Life Fitness/Hammer Strength, Matrix, milon, gym80) all offer login-at-machine (RFID/NFC/QR/wallet) with workout tracking, and the "smart" ones (EGYM, milon) auto-set weight/seat on their own motorised machines. None of the sources found describe an indoor floor map or "go to machine X" routing, and settings memory is strongest only on each vendor's own premium connected hardware. Mixed-brand support exists only through data interoperability (FTMS Bluetooth, EGYM partner list), not for plain non-connected plate-loaded/pin machines.

### Cited Findings
- EGYM Smart Strength: members log in and machine settings adjust automatically to height, range of motion and strength level — [EGYM Smart Strength](https://egym.com/us/smart-strength); [EGYM blog](https://egym.com/us/blog/smart-strength-personalized-training)
- EGYM resistance auto-adjusts based on strength tests run every six sessions — [EGYM blog, smart strength](https://egym.com/us/blog/smart-strength-personalized-training)
- EGYM login medium: Genius implementation guide refers to an RFID medium for automatic login; UNC Charlotte describes a digital NFC pass in the EGYM Fitness App — [EGYM Genius implementation guide](https://uk.egym.com/en-gb/genius-implementation-guide); [UNC Charlotte UREC](https://urec.charlotte.edu/fitness/egym)
- EGYM Genius builds AI training plans that "adapt to goals, fitness levels and all the equipment available in your gym"; requires initial strength tests — [EGYM Genius FAQ](https://egym.com/us/blog/egym-genius-faq); [Genius onboarding guide](https://knowledge.egym.com/en/genius/egym-genius--smart-strength-onboarding-guide)
- Genius partner list reported to include Life Fitness, Matrix, Precor, Core Health & Fitness and gym80; on "Compatible EGYM Machines" plans use vendor-specific exercises, other integrated vendors get non-vendor-specific exercises (snippet only) — [EGYM Genius troubleshooting](https://knowledge.egym.com/en/genius/egym-genius--operational-questions-and-troubleshooting); [HCM: EGYM and equipment leaders reaffirm interoperability](https://www.healthclubmanagement.co.uk/health-club-management-press-releases/EGYM-and-global-fitness-equipment-leaders-reaffirm-strategic-partnerships-and-commitment-to-interoperability/356214)
- Technogym Mywellness app: connects to equipment by Bluetooth or QR code; "equipment will automatically set up with your program and your results will be automatically tracked"; members can track other manufacturers' machines supporting FTMS Bluetooth — [Mywellness App Store](https://apps.apple.com/us/app/id529829006); [Mywellness open ecosystem](https://www.mywellness.com/en-INT/open-ecosystem)
- Technogym login: university guide says log in via the QR code at top right of the equipment screen — [Newcastle Univ. Technogym app](https://ncl.ac.uk/sport/sport-and-fitness/hub/technogym-app/)
- Mywellness user reviews report QR codes nonfunctional on some strength equipment, blank pages when adding strength exercises, scanning not reaching sets page, and no way to add weights exercises manually (reviews of varying versions/dates) — [Mywellness App Store](https://apps.apple.com/us/app/id529829006)
- Life Fitness Connect app links to equipment via NFC, Bluetooth or QR; on Hammer Strength machines a QR scan shows video snippets and lets users enter sets, reps and weight — [Life Fitness Connect](https://www.lifefitness.com/en-gb/catalog/digital-solutions/life-fitness-connect); [LF digital strength integration](https://www.lifefitness.com/en-us/customer-support/education-hub/blog/digital-strength-integration)
- Life Fitness: "Connect Kit" retrofits tracking to new and existing equipment; YMCA360 partnership promises automated rep and set tracking on connected strength pieces; for 2026, members can use mobile wallets to load profile/preferences without QR codes; Digital Solutions included at no additional subscription cost with compatible equipment — [LF connect system](https://www.lifefitness.com/en-us/catalog/digital-solutions/connect-system); [LF YMCA360 partnership](https://www.lifefitness.com/en-us/about/newsroom/life-fitness-hammer-strength-and-ymca360-partnership); [LF expanding connected fitness](https://www.lifefitness.com/en-us/about/newsroom/expanding-connected-fitness-hfa); [LF digital solutions](https://www.lifefitness.com/en-us/catalog/digital-solutions)
- Life Fitness Halo Fitness Cloud: facility-side platform aggregating exerciser data across 100+ apps, recommending apps/wearables — [LF Halo press release](https://www.lifefitness.com/en-us/press-releases/life-fitness-revolutionizes-facility-management-and-exerciser-engagement-with-halo-fitness-cloud-38300)
- Life Fitness support: "scan the QR code on the machine or cardio equipment, and the app will connect and your workout will be automatically tracked" — [LF support article](https://support.lifefitness.com/hc/en-us/articles/25251119102487)
- Matrix Community 360 (formerly Workout Tracking Network), Basic/Advanced/Pro tiers; captures workout data from equipment or manual entry; operator-branded daily workouts, challenges, push notifications — [Matrix Community 360 App Store](https://apps.apple.com/us/app/matrix-community-360-basic/id1492059193); [Athletic Business: Matrix relaunch](https://www.athleticbusiness.com/industry-press-room/press-release/15289340/matrix-fitness-matrix-fitness-relaunches-digital-solutions-with-improved-interface-additional-features)
- milon circuit: "chip card system automatically sets the necessary weight for the workout" (promotional article) — [fitnessmarkt.com milon toning circuit](https://fitnessmarkt.com/magazine/article/the-milon-toning-circuit-effective-workout-for-a-toned-body)
- gym80 software (older, undated trade item): members use a transponder card/fob or 5-digit PIN to access programmes on gym80 resistance machines with integrated LCD; compatible with C-SAFE cardio of all brands — [HCM: gym80 giving feedback with software](https://www.healthclubmanagement.co.uk/health-club-management-news/gym80-giving-feedback-with-Software/137133)
- Keiser Metrics positions itself as a single source for all data including third-party apps (no Keiser–EGYM Genius link found) — [EGYM strength equipment / search snippet](https://us.egym.com/cloud/strength-equipment)

### Inferences
- OEM ecosystems solve "per-machine memory" only on their own connected machines; a typical club with mixed brands and old pin-loaded machines gets at best manual logging. A hardware-agnostic layer (QR sticker / photo / manual pick + stored settings) fills that gap.
- None of the OEM sources mention floor plans or member routing between machines; guidance is "what to do at this machine", not "where to go next". EGYM's milon/Smart Strength circuits implicitly guide by a fixed circuit order, which is the closest OEM analog to sequential routing.
- OEM digital is typically bundled "free" with hardware (Life Fitness explicitly), so the SDK cannot compete on price with OEM apps inside OEM-only clubs; its wedge is brand-neutral, coach-authored, and embeddable in the club's own app.

### Gaps
- No pricing found for EGYM Genius, Mywellness/Technogym App licensing, Matrix Community 360 tiers (pricing is quote-based).
- Could not verify Precor Preva current status, Keiser app feature set, or current gym80 digital product (2026).
- No official milon documentation on seat/lever auto-adjustment confirmed (only weight-setting claim).
- Whether Technogym strength machines store seat positions per user could not be confirmed from primary docs.

## 2. Startups/apps: QR stickers on equipment, camera recognition, per-machine settings fields

### Takeaway
QR-on-machine is mainstream at chains for *instruction videos* (Planet Fitness "Scan & Learn"), and a wave of 2025-era consumer apps (Gym AI, Gymeo, GymScan, GymVision, PhotoFit AI) identify machines from a photo, but they deliver generic how-to content, not the member's own saved settings. Mainstream loggers (Hevy, Strong, Fitbod) handle machine settings only via free-text notes; users of Trainerize repeatedly request seat-setting fields. PerfectGym (club management software) is the one found example with structured "device settings" on exercises in training plans.

### Cited Findings
- Planet Fitness: each machine has a unique QR code; scan via the scanner in the Tutorials section of the PF App for instructions; called "Scan & Learn", codes "on our equipment in most clubs"; tutorials are free features — [PF FAQ](https://www.planetfitness.com/mobileapp/FAQ); [PF welcome booklet](https://www.planetfitness.com/about-planet-fitness/welcome-booklet); [PF App Store](https://apps.apple.com/us/app/id399857015)
- PF app review complaint: machines not listed under "add an activity" (i.e., scan gives video, not logging) — [PF App Store](https://apps.apple.com/ca/app/planet-fitness/id399857015)
- QR-code vendor blogs describe gyms placing codes linking to 30–60 s setup videos and trainer plans; dynamic codes give per-sticker scan counts (promotional sources) — [QR Code Generator blog](https://www.qr-code-generator.com/blog/blog-how-fitness-centers-can-improve-customer-experience-with-qr-codes/); [Uniqode QR for gyms](https://www.uniqode.com/blog/trending-use-cases/qr-codes-for-gyms)
- Photo-recognition apps (App Store listings, 2025–2026): Gym AI (snap a machine, identify exercise; paid) — [Gym AI](https://apps.apple.com/us/app/id6763727868); Gymeo (instant machine recognition; scanning requires subscription) — [Gymeo](https://apps.apple.com/app/id6748888066); GymScan ("scan any gym equipment with your phone camera") — [GymScan](https://apps.apple.com/app/id6751796947); GymVision (claims 90+ equipment types; lets users see equipment at gyms others shared) — [GymVision](https://apps.apple.com/app/id6752872750); PhotoFit AI/ExercAIse (builds routines from equipment photos) — [PhotoFit AI](https://apps.apple.com/us/app/exercaise-ai-gym-vision/id6745973398); Gymgineer — [Gymgineer](https://apps.apple.com/app/id6755299423); GymLens — [GymLens](https://apps.apple.com/py/app/gymlens/id6744256958); FitLens AI (web) — [FitLens](https://sourceforge.net/app/fitlens-ai/web-app/)
- No independent accuracy testing of these recognition apps was found; several have low review counts — (search synthesis of above listings)
- Hevy: no dedicated seat field; help center recommends exercise notes for machine settings (e.g., seat at position X, back support at Y); notes persist with saved workouts — [Hevy help: exercise notes](https://help.hevyapp.com/hc/en-us/articles/36011779117591); [Hevy features](https://www.hevyapp.com/features/exercise-notes/)
- Strong: reportedly a "sticky note" per exercise (secondhand claim on a Bevel forum) — [Bevel feature request](https://bevel.canny.io/feature-requests/p/add-notes-to-strength-builder-workouts)
- ABC Trainerize / ABC Ignite idea forums contain multiple user requests: "Consolidate ALL requests for #SEAT_SETTINGS", "Cell for seat height or cable settings", "Equipment settings", "Add exercise comments to remember machine settings" (vote counts not retrievable) — [Trainerize: consolidate seat settings](https://ideas.abcfitness.com/forums/167887-coach-trainer-abc-trainerize/suggestions/46906420-consolidate-all-requests-for-seat-settings); [Cell for seat height](https://ideas.abcfitness.com/forums/940789-client-gym-members-abc-trainerize/suggestions/17801866-cell-for-seat-height-or-cable-settings); [ABC Ignite request](https://ideas.abcfitness.com/forums/940792-member-abc-ignite-engagement/suggestions/45972418-add-exercise-comments-to-remember-machine-settings)
- PerfectGym help article "How to add device settings to exercises of a training plan" exists (structured device settings in trainer-built plans; details not fetchable) — [PerfectGym support](https://support.perfectgym.com/hc/en-001/articles/27571296673041-How-to-add-device-settings-to-exercises-of-a-training-plan)
- Technogym also offers a separate "Equipment Setup" app (configuration tool for Technogym equipment, operator-facing) — [Equipment Setup App Store](https://apps.apple.com/us/app/-/id1100598595)
- Fitbod: multiple "gym profiles" based on available equipment; some chains preloaded (every Bannatyne club) — [Fitbod gym profile](https://fitbod.me/blog/your-gym-profile/); [Fitbod x Bannatyne](https://fitbod.me/bannatyne)

### Inferences
- Gap: nobody found ties "identify machine (QR/photo/manual)" → "load *my* last settings + today's prescribed sets/reps/supersets from my coach". PF = generic videos; photo apps = generic how-to; Hevy/Strong = free text; OEMs = only on own connected machines.
- The persistent Trainerize seat-settings requests are direct evidence of unmet demand among coaches using the market-leading PT platform.
- Photo recognition is becoming commoditised (many indie apps, 2025); per-gym recognition is easier when the coach has already registered the gym's inventory (closed-set classification), a technical advantage over open-world apps.

### Gaps
- Exercise.com, Gym Flow, Physitrack, Gymshark Training, Anytime Fitness, Basic-Fit app equipment features: no confirming sources found.
- PerfectGym device-settings feature specifics (fields, member-side display, QR linkage) not retrievable.
- No download/revenue numbers for the photo-recognition apps.

## 3. Indoor maps / navigation and equipment occupancy in gyms

### Takeaway
No mainstream gym chain app or fitness vendor found offering an indoor floor map with routing to machines; general indoor-positioning vendors (Mappedin, Pointr, Situm, ArcGIS Indoors) serve malls, airports, hospitals, campuses, and no gym deployments surfaced. Machine-level availability is mostly student prototypes or campus apps; commercial sensing (GYMetrix) is operator analytics.

### Cited Findings
- University of Washington student prototype "GymStar": gym map guiding users to specific machines or alternatives, plus area "busyness" status — [UW CSE440 GymStar](https://courses.cs.washington.edu/courses/cse440/23wi/projects/gymstar)
- Syracuse "GymIn" (2024 InventSU team): app shows occupancy and a gym layout with which machines are in use in real time; sensors tested in campus gym — [GymIn](https://akdeyhim.expressions.syr.edu/inventsu/2024-teams/gymin)
- UIUC "GymHive Tracker" (ECE445): pressure sensors under pads, live machine status, turn-ready alerts — [UIUC ECE445 project](https://courses.physics.illinois.edu/ece445/project.asp?id=12142)
- UtrackR: real-time availability of cardio equipment and a virtual queue (campus) — [UtrackR App Store](https://apps.apple.com/ng/app/utrackr/id1589267833); Illini Gym: section-level occupancy — [Illini Gym](https://apps.apple.com/am/app/illini-gym/id6476428062); Gym Occupancy: crowd-sourced gym-level occupancy — [Gym Occupancy](https://apps.apple.com/nz/app/gym-occupancy/id1388518289)
- GYMetrix: movement + load sensors on equipment for usage analytics — [Athletic Business: equipment usage tracking](https://www.athleticbusiness.com/fitness-training/equipment-usage-tracking-technologies.html)
- Mappedin targets malls, airports, stadiums, hospitals, campuses; turn-by-turn, multi-floor; positioning without beacons claimed — [Mappedin wayfinding guide](https://www.mappedin.com/resources/blog/indoor-mapping-wayfinding-software-guide)
- Pointr (now offered via Siemens): beacon-based sub-meter positioning, AI map digitisation from CAD, GeoJSON/IMDF — [Siemens Pointr](https://www.siemens.com/en-us/products/pointr-ai-mapping-indoor-location/); [Mappedin vs Pointr](https://www.mappedin.com/vs/pointr/)
- Situm: indoor positioning fusing magnetic field/BLE/WiFi, SDKs for Android/iOS/Cordova — [Situm on Microsoft AppSource](https://appsource.microsoft.com/en-us/product/web-apps/situmindoorpositioning.situm_ips_platform)
- ArcGIS Indoors app can use BLE/WiFi IPS to show position on an indoor map — [ArcGIS Indoors](https://apps.apple.com/us/app/-/id6741082549)
- Planet Fitness offers a "virtual tour" on its website (marketing tour, not in-app navigation) — [PF virtual tour](https://www.planetfitness.com/virtual-tour)

### Inferences
- Enterprise IPS vendors require venue-supplied CAD/maps and often hardware; overkill for a 500–2,000 m² gym. A coach-drawn schematic plan with equipment pins and "next station" arrows (no real positioning) is a lighter, novel approach; the QR/photo scan doubles as a "you are here" check-in.
- Equipment occupancy is an adjacent, unsolved feature; manual "machine busy → suggest alternative" via the map is a plausible extension (the UW prototype already proposed "alternatives").

### Gaps
- No evidence of any gym chain (PureGym, Basic-Fit, Anytime, 24 Hour, Equinox, Virgin Active) offering an in-app floor map with equipment locations — may exist but not found.
- No gym case study from Mappedin/Situm/Pointr/Mapsted found.

## 4. Products combining coach-created floor plan + routing + per-machine memory (closest analogs)

### Takeaway
No product was found that combines all three. Closest analogs each cover one or two pieces: EGYM/milon circuits (fixed sequence + auto settings, own hardware only), Technogym/Life Fitness apps (scan-to-login + tracking, mainly own hardware), PerfectGym (device settings in trainer plans), Planet Fitness (QR per machine → video), Trainerize/Hevy (coach plans + free-text notes), UW/Syracuse prototypes (map to machine + occupancy).

### Cited Findings
- See sections 1–3. Key anchors: EGYM auto-adjust — [EGYM](https://egym.com/us/smart-strength); milon chip card sets weight — [fitnessmarkt](https://fitnessmarkt.com/magazine/article/the-milon-toning-circuit-effective-workout-for-a-toned-body); Life Fitness QR → sets/reps/weight entry on Hammer Strength — [LF digital strength](https://www.lifefitness.com/en-us/customer-support/education-hub/blog/digital-strength-integration); PF Scan & Learn — [PF FAQ](https://www.planetfitness.com/mobileapp/FAQ); PerfectGym device settings — [PerfectGym](https://support.perfectgym.com/hc/en-001/articles/27571296673041-How-to-add-device-settings-to-exercises-of-a-training-plan); UW map prototype — [GymStar](https://courses.cs.washington.edu/courses/cse440/23wi/projects/gymstar)

### Inferences
- Positioning angle: "brand-agnostic smart-equipment experience without buying smart equipment" — deliver EGYM-like 'machine knows me' via software (QR sticker/photo/manual) on any equipment, plus a coach-authored map and sequencing that no OEM offers.
- Competitive threat: OEMs moving to wallet/NFC login (Life Fitness 2026) and EGYM's interoperability push could extend to non-connected equipment; PerfectGym/ABC (Trainerize) could add structured settings fields cheaply. The map + routing + coach ordering rules is the hardest-to-copy component.

### Gaps
- Exhaustive search for small startups (e.g., EU/Asia) combining maps + settings not possible within this budget; a targeted check of Product Hunt / Crunchbase recommended.

## 5. Member pain points and retention evidence

### Takeaway
Not knowing how to use equipment is one of the top cited gym anxieties (15–60% depending on survey), and early drop-off is severe (~half of new members gone within 6 months; figures largely from vendor sources). Structured onboarding/programming correlates with much better retention, but the strongest figures trace to vendor/consultant claims, not peer-reviewed studies.

### Cited Findings
- PureGym survey (800+ members): ~60% most worried about not knowing how to use machines — [PureGym gym fear report](https://www.puregym.com/blog/gym-fear-intimidation-report/)
- Musclebooster US survey (1,000 adults): 43% cited not knowing how to use equipment — [Musclebooster gymtimidation US](https://musclebooster.welltech.com/gymtimidation-us)
- YouGov UK: 37% of gymgoers confused about how to use equipment — [YouGov gym bugbears](https://yougov.com/en-gb/articles/45614-what-are-most-common-gym-bugbears)
- Fitness First 2023 survey: 15.1% unsure how to use machines — [Fitness First gymtimidation](https://www.fitnessfirst.co.uk/blog/gymtimidation-what-is-gym-anxiety)
- Virgin Active (2,000 people): ~26% avoided gyms because unsure how to operate equipment or worried no one would help — [Leisure Opportunities](https://www.leisureopportunities.co.uk/news/‘Gymtimidation’-holding-back-potential-members/317987)
- Les Mills: 42% of new members quit within 30 days (2019 article); 63% stop attending within three months (later piece); "half of new joiners leave within first six months" (2024 study with Iowa State); habit formed in 3–6 weeks decides retention — [Les Mills: boosting new member attendance](https://www.lesmills.com/us/articles/the-secret-to-boosting-new-member-attendance-200-this-january); [Les Mills: nail onboarding](https://www.lesmills.com/us/articles/how-to-nail-new-member-onboarding); [Les Mills: keep new members keen](https://www.lesmills.com/uk/clubs-and-facilities/research-insights/acquisition-retention/how-to-keep-new-members-keen/)
- Les Mills 2024: 3+ classes/week members stay 50% longer — [Les Mills: keep new members keen](https://lesmills.com/clubs-and-facilities/research-insights/acquisition-retention/how-to-keep-new-members-keen)
- Onboarding claim attributed to retention consultant Paul Bedford: 87% of well-onboarded members active at 6 months vs 60% with minimal onboarding (original report not located) — [GymMaster onboarding blog](https://www.gymmaster.com/blog/gym-onboarding-process-to-boost-member-retention/); [Glofox retention](https://www.glofox.com/blog/increase-gym-member-retention)
- Forgetting settings: user-generated feature requests for seat/machine settings fields in Trainerize/ABC Ignite, and Hevy's guidance to use notes for seat positions (see section 2) — [Trainerize forum](https://ideas.abcfitness.com/forums/167887-coach-trainer-abc-trainerize/suggestions/46906420-consolidate-all-requests-for-seat-settings); [Hevy help](https://help.hevyapp.com/hc/en-us/articles/36011779117591)

### Inferences
- The product's "no thinking needed" promise (where to go, which machine, which settings) maps directly onto the top gymtimidation driver (equipment confusion) and the critical first 3–6 weeks; this is the strongest retention-based pitch to club operators.
- Survey figures are inconsistent and mostly from chains/vendors; the pitch should cite ranges, not a single number.

### Gaps
- No controlled study found showing that in-gym navigation or saved machine settings specifically improve retention.
- Health & Fitness Association (HFA) and Retention Guru primary data not retrieved.
- Reddit r/gym / r/fitness threads on forgetting settings not sampled (would add qualitative colour).
