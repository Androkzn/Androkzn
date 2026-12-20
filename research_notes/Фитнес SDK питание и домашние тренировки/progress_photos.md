# AI-guided progress photos and visual body tracking: competitors and benchmarks (as of Dec 2026)

Method note: research was done via web search (Dec 2026). PubMed and insider.fitt.co could not be fetched directly from this session (network allowlist), so some study details come from search-result abstracts and secondary summaries; these are flagged. Many sources are vendor marketing or competitor blogs (e.g., GainFrame, Kahunas), and are flagged as such.

## 1. Progress-photo features in coaching platforms and consumer apps: who uses pose/ghost overlays or AI alignment?

### Takeaway
Progress photos are table stakes in coaching platforms (Trainerize, Everfit, TrueCoach, Kahunas, HubFit) and in trackers (Hevy, MacroFactor). Most offer only capture plus side-by-side comparison. Alignment help is usually limited to a static "ghost" of the previous photo or simple guide lines. True AI guidance (live pose detection with auto-shutter, distance and framing correction) shows up mainly in small standalone apps and in B2B body-scan SDKs (3DLOOK), not in the big coaching platforms. That leaves a gap for a coach-integrated, AI-guided capture flow.

### Cited Findings
**Coaching platforms**
- Trainerize: its blog says the mobile app lets users take front, side and back photos "with guiding lines" so they can be compared side by side. It also describes a coach hub to review, comment on and celebrate client photos — [Trainerize blog](https://www.trainerize.com/blog/how-to-pose-for-progress-pictures); [Trainerize client progress tracker](https://www.trainerize.com/blog/client-progress-tracker/)
- Trainerize users asked on the ABC Trainerize ideas board for side-by-side comparison on desktop. The undated thread says it worked on mobile but not desktop, so coach-side web tooling has lagged — [ABC Trainerize ideas forum](https://ideas.abcfitness.com/forums/167887-coach-trainer-abc-trainerize/suggestions/37696717-ability-to-do-side-by-side-progress-photos-from-co?page=2)
- Everfit has a progress photos feature (help article). Comparison sites say Everfit's tracking covers photos, body metrics and check-in forms, and that its Starter tier is free for up to 5 active clients — [Everfit help: Progress Photos](https://help.everfit.io/en/articles/2836175-progress-photos); [Kahunas blog, Everfit vs TrueCoach (vendor-authored)](https://kahunas.io/blog/everfit-vs-truecoach)
- Kahunas is described as offering photo overlay comparisons that layer front and side views over time. This comes from a Kahunas-hosted or affiliated comparison, so it is self-reported. Pricing is cited from about $15/mo (3 seats at $5/seat) — [Coachway: Everfit vs Kahunas](https://coachway.io/articles/everfit-vs-kahunas/); [Kahunas blog](https://kahunas.io/blog/online-coaching-platform-for-personal-trainers)
- TrueCoach includes progress pictures and habits on every plan. No documented side-by-side or overlay comparison was found — [Scraler: Everfit vs TrueCoach 2026](https://scraler.com/blog/everfit-vs-truecoach)
- HubFit and WeStrive document progress photo capture and comparison in their help centers — [HubFit](https://hubfit.com/help/academy/client-management/capture-progress-photos); [WeStrive](https://intercom.help/westrive/en/articles/9062537-how-do-i-compare-progress-photos)
- PT Distinction: no specific documentation was found in this pass (see Gaps).

**Workout and nutrition trackers**
- Hevy (Measures): take or import photos, one photo per day, backdating, comparison, and an overlay for matching the previous camera position. Photos are private unless the user shares them outside the app — [Hevy](https://www.hevyapp.com/?p=10748); [GainFrame Hevy review (competitor blog)](https://gainframe.app/blog/hevy-app-review/)
- MacroFactor: photos and body metrics feature (launched around May 2023), with up to 3 photo views and 21 body metrics, a gallery to flip between front, side and back from the same day, and before/after compare and share. A competitor review says it has no AI analysis and minimal comparison tools — [MacroFactor body metrics](https://macrofactor.com/body-metrics/); [MacroFactor May 2023 update](https://macrofactor.com/mm-may-2023/); [GainFrame review (competitor)](https://gainframe.app/blog/macrofactor-workouts-review/)
- Fitbod: no progress-photo feature was found in the search results — [GainFrame Fitbod vs Hevy](https://gainframe.app/blog/fitbod-vs-hevy/)

**Standalone progress-photo apps (the closest analogues to "AI guides you to pose")**
- Fitness Camera: Progress Photo (Android) has an "AI pose guide" that overlays the last shot as a ghost, an auto pose-match shutter, body-part albums and measurement tracking — [Google Play](https://play.google.com/store/apps/details?id=com.fitnesscamera&hl=en_GB)
- Check-In: Physique (iOS) shows the previous check-in as a semi-transparent guide in the camera that can be toggled, plus side-by-side comparison — [App Store](https://apps.apple.com/us/app/check-in-physique/id6761781961)
- Other apps with ghost overlays and before/after exports: AlignShot, Metamorph, ProgressLens AI, GainFrame (also has a free web tool with side-by-side, wipe and ghost modes), SnapProgress, Progress Pics — [AlignShot](https://apps.apple.com/us/app/alignshot-overlay-camera/id6754617984); [Metamorph guide](https://tinyideas.net/metamorph/blog/how-to-take-consistent-progress-photos/); [ProgressLens](https://progresslensai.com/guides/progress-photos); [GainFrame compare tool](https://gainframe.app/tools/progress-photo-compare/); [SnapProgress](https://apps.apple.com/us/app/-/id6745906297); [Progress Pics](https://apps.apple.com/us/app/-/id6758867697)
- Best-practice guidance from these vendors is consistent: fix distance, angle, lighting and time of day; use a relaxed baseline pose; use the ghost to check framing ("doubled shoulders/hips" means pose or scale mismatch) — [GainFrame](https://gainframe.app/tools/progress-photo-compare/); [Gymnote+](https://www.gymnoteplus.com/blog/how-to-take-progress-photos)

**B2B capture SDK with real-time pose validation**
- 3DLOOK FitXpress offers an SDK for guided photo capture (web and mobile) plus an API. The vendor says pose and framing validation runs in the capture layer and launched "AI-powered real-time pose validation" for FitXpress. A scan takes under 45 s and returns 80+ measurements plus BMI, BMR and body fat % — [3DLOOK FitXpress for digital fitness](https://3dlook.ai/fitxpress/for-connected-and-digital-fitness/); [FITT Insider press release title](https://insider.fitt.co/press-release/3dlook-launches-ai-powered-real-time-pose-validation-for-fitxpress/); [Athletech News](https://athletechnews.com/3dlook-launches-ai-body-scanning-tech-for-fitness-apps)

### Inferences
- In coaching platforms, the progress-photo feature is basically a file upload plus compare. None of the major coach platforms found here advertise live AI pose guidance, auto-capture or automatic alignment and normalization of photos. A "Simply Health-style" guided capture would stand out within the coach-platform category, but not against standalone consumer apps, where ghost overlays are common.
- Defensible differentiation is the combination: AI-guided consistent capture, auto-aligned comparisons, and a coach review workflow (comments, check-in cadence) tied to nutrition and workout data, delivered as an SDK to clubs.

### Gaps
- PT Distinction and ProgressPic, "Progress (body)" and Bodyshot specifics were not verified in this pass.
- Whether Trainerize, Everfit or Kahunas have added AI capture guidance in 2026 was not confirmed. Their help centers should be checked directly.

## 2. Smartphone 3D/AI body scanning and device scanners: vendors, pricing, SDKs, accuracy evidence

### Takeaway
Several vendors sell smartphone body-composition scanning as an SDK or API (Prism Labs, 3DLOOK, Bodygram, Spren). Published pricing runs from about $0.25 to $2 per active user per month (Prism) to $1,000+/month minimums (3DLOOK). Independent 2022–2026 studies show smartphone scans are highly repeatable (good for trends) but individually inaccurate for body-fat % (bias of about 1–2 percentage points, RMSE around 3 points, wide limits of agreement). Gym hardware (InBody, Evolt, Styku, Fit3D) costs $4k–$24k plus software. Consumer hardware has a poor track record: Naked Labs shut down in Oct 2023 and Amazon Halo in Jul 2023.

### Cited Findings
**Prism Labs (SDK)**
- Published SDK pricing per monthly active user (unique user who scans at least once a month, unlimited scans):
  - Startup: $500/mo minimum, $2.00/user for the first 250 users, cheaper with volume
  - Scale Up: $5,000/mo minimum
  - Enterprise: $15,000/mo minimum, $0.25/user
  - Pricing page is undated
  — [Prism pricing](https://www.prismlabs.tech/pricing-md); [Prism developers](https://www.prismlabs.tech/developers)
- iOS, Android and web SDKs. Claimed accuracy is "±3.5% body composition." Prism also powers Fit3D's SNAP tablet scanner — [Prism developers](https://www.prismlabs.tech/developers); [Fit3D/Prism SNAP press release](https://insider.fitt.co/press-release/fit3d-and-prism-labs-announce-revolutionary-snap-body-scanner-for-tablets/)

**3DLOOK FitXpress (SDK + API)**
- Fitness pages advertise plans "starting at $1,000/month" with no integration fee. The pricing page is volume-tiered — [3DLOOK FitXpress](https://3dlook.ai/fitxpress/for-connected-and-digital-fitness/); [3DLOOK pricing](https://3dlook.ai/pricing/)
- Accuracy claims (internal, vendor): about 96–97% accuracy, 1.5–2.0 cm typical error per measurement. No independent study was found — [3DLOOK accuracy post](https://3dlook.ai/?p=44386)
- Also targets telehealth and weight loss (GLP-1) programs — [3DLOOK telehealth](https://3dlook.ai/fitxpress/for-telehealth-and-weight-loss/)

**Bodygram (API + Headless SDK)**
- Inputs are stats only, or stats plus front and right-side photos. Photo mode returns measurements, a 3D avatar, body fat %, skeletal muscle mass and posture — [Bodygram platform docs](https://docs.bodygram.com/platform)
- The Headless SDK runs in the browser; the API key stays server-side and short-lived scan tokens go to the client — [Bodygram headless integration](https://docs.bodygram.com/headless/platform-integration)
- Self-serve tier allows up to 20 scans/month; Enterprise is usage-priced (not published) — [Bodygram platform](https://www.bodygram.com/en/platform)

**Spren (B2B for gyms)**
- June 26, 2025: Snap Fitness (Lift Brands, 1,100+ clubs) partnered with Spren for smartphone body-composition scans (fat, muscle, metabolic rate, under 2 minutes, no new hardware) plus 24/7 AI nutrition and workout coaching. Trainers can create custom AI personas — [Athletech News](https://athletechnews.com/snap-fitness-taps-spren-for-ai-coaches-body-scans/); [FITT Insider press release](https://insider.fitt.co/press-release/snap-fitness-and-spren-partner-for-ai-body-composition-scanning-and-personalized-nutrition/)
- Spren cites a validation study at Pennington Biomedical. Athletech News coverage reports medical experts questioning the accuracy of such tools — [FITT Insider (Spren accuracy PR)](https://insider.fitt.co/press-release/spren-achieves-gold-standard-body-composition-accuracy-using-only-your-phone-camera/); [Athletech News](https://athletechnews.com/ai-powered-body-composition-scans-can-they-actually-monitor-health-risk/)
- Engagement data (vendor): less engaged users scan about every 14 days, engaged cohorts about every 4 days — [Athletech News](https://athletechnews.com/snap-fitness-taps-spren-for-ai-coaches-body-scans/)
- Spren partnership page for gyms — [Spren partnerships](https://www.spren.com/partnerships)

**Zing (consumer app)**
- The AI body scan claims to "closely mirror DEXA precision," with a model trained on thousands of DEXA scans. The help center notes lighting, clothing, posture and instruction-following affect accuracy. No independent validation was found — [Zing help: Body Scan](https://zingcoach.zendesk.com/hc/en-us/articles/15325477532316-Body-Scan); [App Store](https://apps.apple.com/bh/app/zing-ai-personal-trainer/id1552207792)

**Device-based gym scanners**
- InBody 770 lists at about $23,705. Styku hardware is about $9,500 plus $199–349/mo for the platform; another source says $4–6k (the sources conflict). Fit3D software is $83/mo, hardware price unpublished. Evolt pricing is quote-only — [Pelaris comparison 2026](https://pelaris.io/blog/best-body-scan-and-composition-tools-compared/); [ProspyrMed 2026](https://prospyrmed.com/blog/post/best-body-composition-scanners); [Styku review](https://healthcarediscovery.ai/styku-3d-body-scanner-commercial-gym/)
- Gyms resell scans at about $25–50 each. For example, one gym charges $45 (member) and $50 (non-member) for an Evolt 360 scan — [Owens Gym](https://owensgym.com/evolt-360); [Pelaris](https://pelaris.io/blog/best-body-scan-and-composition-tools-compared/)

**Defunct consumer products (lessons)**
- Naked Labs (home 3D-scanning mirror) ended services on Oct 31, 2023. The hardware is no longer sold or supported — [Naked Labs site](https://nakedlabs.com/shop/naked); [BBB complaints](https://www.bbb.org/us/ca/redwood-city/profile/advertising/naked-labs-1116-897055/complaints)
- Amazon Halo was shut down effective Jul 31, 2023, with refunds for purchases in the prior 12 months. Its body scan required users to strip to minimal clothing for a phone camera. It drew privacy criticism, including a letter from Sen. Klobuchar to HHS, and Amazon said scans stayed only on the capturing device. Amazon cited a "crowded segment" and the economy, not privacy, as the reason for closing — [TechCrunch](https://techcrunch.com/2023/04/26/amazon-closing-halo-health-division-lays-off-staff-while-offering-hardware-refunds/); [GeekWire](https://www.geekwire.com/2023/amazons-halo-disappears-tech-giant-discontinues-health-devices-and-service-promises-refunds/); [SlashGear](https://www.slashgear.com/1269468/amazon-halo-discontinued-as-controversial-health-business-struggles)

**Accuracy evidence (independent / academic)**
- 2026, *Clinical Nutrition ESPEN* (57 healthy adults; MeThreeSixty, Bodygram, ZOZO Fit vs DXA):
  - Repeatability was excellent (ICC 0.98–0.99; CV ≤ 4.1%).
  - All apps significantly underestimated BF%: bias −1.2 pp (ZOZO Fit) to −2.1 pp (Bodygram).
  - Best performer ZOZO Fit (multi-image) had RMSE 2.95% and CCC 0.90.
  - None was equivalent within ±2% of DXA, and limits of agreement were wide (ZOZO about −5.9 to +8.4 pp per a secondary analysis).
  - The authors concluded: "excellent repeatability but low accuracy," and the apps are not interchangeable.
  — [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2405457726004882); [PubMed 42303133](https://pubmed.ncbi.nlm.nih.gov/42303133/); [Contura blog (secondary)](https://getcontura.com/blog/smartphone-body-scan-accuracy/)
- 2022, *npj Digital Medicine*: multi-site validation of smartphone "visual body composition" against DXA supported the validity of %BF estimation — [Nature npj Digit Med](https://www.nature.com/articles/s41746-022-00628-3)
- 2022, *Sensors*: a single-image ML model correlated with DXA %BF (R² = 0.88) — [Sensors 2022](https://doi.org/10.3390/s22218365)
- Graybeal/Tinsley-affiliated study: 2D smartphone image %BF and FFM agreed better with criterion than a Tanita BIA scale — [Obesity Research & Clinical Practice](https://www.sciencedirect.com/science/article/abs/pii/S1871403X21001575)
- Cambridge (2024): a 3D body-shape app trained on imaging of more than 12,000 adults predicted body fat accurately. It was a research prototype — [Jesus College Cambridge](https://www.jesus.cam.ac.uk/articles/body-fat-accurately-predicted-ai-powered-smartphone-app); [PMC: 3D body shape prediction](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11500346/)
- 2026 medRxiv preprint (n = 195 held-out) reports strong agreement with DXA for a smartphone computer-vision model. It is not peer-reviewed — [medRxiv](https://www.medrxiv.org/content/10.64898/2026.06.15.26355736v1.full)

### Inferences
- The evidence supports positioning smartphone photos as a trend and consistency tool (high repeatability) rather than a diagnostic body-fat measurement. For a coach product, "consistent visual progress + optional estimated metrics with a disclaimer" is safer than a "DEXA-accurate" claim.
- Capture consistency (pose, distance, lighting, clothing) is the main lever for both repeatability and accuracy, and it is exactly what Simply Health's AI guidance targets. Repeatability findings suggest guided capture plus trend lines is where the value lies.
- Build vs buy: body-composition numbers could be licensed from Prism ($0.25–2/MAU) or 3DLOOK ($1k+/mo), while guided capture and alignment are built in-house. The Snap Fitness × Spren deal shows clubs will adopt app-based scans that need no hardware. That is the same "no hardware, SDK in an existing app" story as the user's SDK.

### Gaps
- MeThreeSixty standalone pricing and SDK status, and current Styku, Evolt and Fit3D 2026 list prices, were not confirmed.
- No independent validation was found for Zing, Spren (beyond its own Pennington claim), Prism or 3DLOOK.
- Spren's 2026 status or its results at Snap Fitness were not found.

## 3. On-device pose estimation for guiding capture: feasibility and privacy

### Takeaway
All three mainstream options (Apple Vision body pose, Google ML Kit Pose Detection, MediaPipe Pose Landmarker) run on-device in real time on phones. They can drive a live overlay ("step back", "turn 90°", "arms out") and an auto-shutter without uploading frames, which is a strong privacy argument. A cross-platform React Native SDK would likely use ML Kit or MediaPipe (both iOS and Android) or a native split (Vision on iOS).

### Cited Findings
- Apple Vision `VNDetectHumanBodyPoseRequest` detects body pose and returns joints via `VNHumanBodyPoseObservation` — [Apple docs](https://developer.apple.com/documentation/vision/vndetecthumanbodyposerequest.md)
- MediaPipe Pose Landmarker (Swift/ObjC, also Android/web) supports image, video and live-stream modes for camera input — [MediaPipe PoseLandmarker docs](https://developers.google.com/edge/api/mediapipe/swift/vision/Classes/PoseLandmarker)
- ML Kit Pose Detection ships a base SDK (about 45 FPS on iPhone X) and an "Accurate" SDK (about 29 FPS on iPhone X). Stream mode tracks the most prominent person. Accuracy depends on image quality and resolution — [ML Kit iOS docs (JP)](https://developers.google.com/ml-kit/vision/pose-detection/ios?hl=ja); [ML Kit iOS docs](https://developers.google.com/ml-kit/vision/pose-detection/ios?authuser=8)
- Fitness Camera's "auto pose-match shutter" is an existing consumer use of this pattern — [Google Play](https://play.google.com/store/apps/details?id=com.fitnesscamera&hl=en_GB)
- Privacy angle: some app policies disclose derived pose keypoints (nose, shoulders, hips, ankles, face) as a separate data category, so derived landmarks should be covered in privacy notices — [daftei blog summary of app policies](https://daftei.com/blog/posts/ai-fitness-coach-progress-photo-privacy/); [FlexScan privacy policy](https://flexscan.app/legal/privacy)

### Inferences
- Guided capture needs no cloud. Pose estimation on-device plus storing only the final user-approved photo minimizes data. Optional on-device background removal or blur, and face cropping, are feasible add-ons.
- A ghost of the previous photo combined with live keypoint matching (shoulder and hip alignment, distance from body height in frame) is a clear technical step up from the static overlays most competitors use.

### Gaps
- No head-to-head benchmark of Vision vs ML Kit vs MediaPipe on 2025–2026 devices was found. React Native wrapper maturity was not assessed.

## 4. Privacy and sensitivity: legal status, app store policy, body image risks, competitor practices

### Takeaway
In the EU, body progress photos processed to track fitness are widely treated as health data (GDPR Art. 9 special category). They become biometric data only if used for unique identification (e.g., face recognition). That generally means explicit consent, purpose limitation and limited retention. Apple bars storing personal health information in iCloud (Guideline 5.1.3(ii)). Amazon Halo's minimal-clothing scan drew regulatory and political criticism. Body-image and eating-disorder risk from photo self-monitoring is plausible but evidenced only indirectly.

### Cited Findings
- GDPR: photos are special-category biometric data only when processed by specific technical means allowing unique identification (Recital 51). Practitioner guidance treats fitness progress photos as Art. 9 health data, requiring explicit consent. Note these are practitioner and vendor sources, not regulator guidance — [VeraSafe](https://verasafe.com/blog/gdpr-and-photographs-understanding-special-categories-of-personal-data/); [Socra: GDPR for personal trainers](https://socra.fit/en/blog/gdpr-for-personal-trainers); [Athleex: client data privacy 2026](https://athleex.com/en/blog/client-data-privacy-fitness)
- Retention: guidance says there is no reason to keep former clients' progress photos for years. Disclosed practices vary (some apps never store photos, others keep them until account deletion) — [Socra](https://socra.fit/en/blog/gdpr-for-personal-trainers); [MoveMate privacy policy](https://movemate.app/privacy-policy); [FlexScan privacy](https://flexscan.app/legal/privacy)
- Apple App Review Guideline 5.1.3(ii): apps "may not store personal health information in iCloud" and may not use or disclose health data to third parties for ads and similar purposes. Developers dispute whether private CloudKit counts — [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/); [Apple dev forum thread](https://developer.apple.com/forums/thread/844150); [HealthKit privacy](https://developer.apple.com/documentation/healthkit/protecting-user-privacy.md)
- Bodygram's API does not store photos beyond scanning (third-party listing). Hevy keeps photos private unless the user shares them. Amazon Halo kept scans only on the device — [Jentic Bodygram listing](https://jentic.com/apis/bodygram.com/bodygram.md); [Hevy](https://www.hevyapp.com/?p=10748); [TechCrunch](https://techcrunch.com/2023/04/26/amazon-closing-halo-health-division-lays-off-staff-while-offering-hardware-refunds/)
- Body image and eating disorders: no study specifically on fitness progress photos was found. Related research:
  - Adolescent girls: more investment in selfies, likes monitoring and photo editing was associated with more body and eating concerns (cross-sectional) — [Univ. of Melbourne study PDF](https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/4a0c20c0-7ce4-5826-98f3-2d68148085a9/content)
  - Photo editing has been linked to anorexia nervosa risk in children and adolescents — [PMC11536783](https://pmc.ncbi.nlm.nih.gov/articles/PMC11536783/)
  - Young adults: 27.6% of frequent photo editors showed elevated ED risk — [Nutrients 2025](https://doi.org/10.3390/nu17020219)
  - MyFitnessPal self-monitoring was perceived as helpful for weight loss but harmful when obsessive or with poor body image. Reverse causality is possible — [ScienceDirect, Body Image](https://www.sciencedirect.com/science/article/abs/pii/S1740144521001194)

### Inferences
Suggested design safeguards (not sourced as competitor practice unless cited above):
- Explicit opt-in consent per data use, including coach access.
- On-device guidance.
- An encrypted private "vault" with an optional app lock.
- Optional face blur or crop and clothing guidance.
- Coach access revocable by the member.
- Club or admin roles that cannot see photos by default. This is important for the SDK-for-clubs model.
- Auto-delete after the coaching relationship ends.
- No social sharing by default, and no beautify or edit filters (given the editing–ED link).
- Age gating for under-18 users.
- Avoid storing photos in iCloud or CloudKit, given Apple Guideline 5.1.3(ii).
- An optional mode that shows only metrics or trends instead of the images.
- Since Halo's body scan triggered a US Senate letter, a privacy-first message ("photos never leave your phone unless you share with your coach") can be a positioning asset.

### Gaps
- Regulator-issued guidance (EDPB or national DPA) specific to fitness progress photos was not found. US state laws (Illinois BIPA, Washington My Health My Data Act) were not researched in this pass and are relevant if face geometry or health data is processed.
- Google Play's health-app policy specifics were not checked.
- How Trainerize, Everfit and Kahunas handle photo encryption and retention was not documented.

## 5. Evidence that visual progress tracking improves adherence, retention or satisfaction

### Takeaway
Evidence is weak and mostly vendor-reported. Clubs and vendors claim body scans drive engagement. Small RCTs of avatar and visual feedback show acceptability and some motivation benefit but no robust weight-loss or adherence effect. A visual-tracking feature should be framed as an engagement and coaching-conversation tool, not as a clinically proven outcome driver.

### Cited Findings
- 2022 JMIR Formative RCT feasibility study: personalized avatars as an add-on to an adult weight-loss program were rated acceptable and "may promote engagement and motivation." Weight loss was similar at T1, with greater loss in the avatar arm from T1 to T2. It was a feasibility study, not powered for efficacy — [PMC9582922](https://pmc.ncbi.nlm.nih.gov/articles/PMC9582922/)
- A systematic review of avatar technology found differences in weight loss or maintenance not statistically or clinically significant, and limited evidence on adherence (per search abstract) — [ResearchGate: VR-enhanced interventions meta-analysis](https://www.researchgate.net/publication/390493947_Virtual_reality-enhanced_interventions_to_improve_weight_control_and_body_image_in_overweight_and_obese_adults_a_systematic_review_and_meta-analysis)
- A registered trial (NCT07541872) compares 3D-avatar visual weight-loss feedback against numeric feedback on satisfaction, confidence and commitment. No results were found — [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT07541872)
- An earlier RCT tested whether images of a personalised future body shape help weight loss — [ResearchGate](https://www.researchgate.net/publication/316230966_Do_images_of_a_personalised_future_body_shape_help_with_weight_loss_A_randomised_controlled_study)
- Industry claims:
  - A 2016 trade article reported a club saying Styku 3D scanning keeps members engaged (anecdotal) — [American Spa](https://www.americanspa.com/training-group-exercise/how-3d-body-scanning-helps-some-health-clubs-keep-members-engaged)
  - Evolt markets its scanner as bringing members back to the gym (vendor) — [Evolt](https://evolt.health/article/the-evolt-360-body-scanner-can-help-get-members-back-through-your-gym-doors)
  - Spren reports scan frequency every 4 to 14 days by cohort (vendor) — [Athletech News](https://athletechnews.com/snap-fitness-taps-spren-for-ai-coaches-body-scans/)
- Coaching-platform content (Trainerize) promotes before/after photos as a client motivation tool, but cites no quantitative data — [Trainerize blog](https://www.trainerize.com/blog/?p=3590)

### Inferences
- Coaches use progress photos because scale weight misleads during recomposition. The value proposition is "the coach sees the change the scale hides." This is a qualitative argument; pair it with in-product A/B measurement (check-in completion, churn) to generate proprietary evidence.

### Gaps
- No independent, quantitative study was found linking progress photos or body scans to gym membership retention or coaching-client churn.
