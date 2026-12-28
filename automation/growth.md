# Growth: the "max 3 uploads a day" change

Owner, 9 Nov 2026: from 2026-11-10 at most 3 YouTube uploads a day (scripts/day-plan.mjs), because 5-6 a day (7-9 Nov)
collapsed views from hundreds to 0-15. Every Monday the `growth` job of .github/workflows/daily.yml compares the average
views per Short before (2-8 Nov) and after (10-16 Nov, then each last 7 days) with scripts/growth-compare.mjs.
Data API lifetime views: younger videos have had less time, so compare "views per day of age" too.

## Subscriber snapshots

| Date | Subscribers | Channel views | Videos |
|---|---|---|---|
| 2026-11-09 | 43 | 4558 | 106 |
| 2026-11-16 | 47 | 6055 | 134 |
| 2026-11-23 | 51 | 8784 | 159 |
| 2026-11-30 | 52 | 10500 | 189 |
| 2026-12-07 | 64 | 15176 | 248 |
| 2026-12-14 | 81 | 19040 | 320 |
| 2026-12-21 | 84 | 21513 | 393 |
| 2026-12-28 | 88 | 23350 | 432 |

## Facts review 2026-11-25

Owner, 16 Nov 2026: facts Shorts max 2 a week until 25 Nov, then compare; median under 20 views = facts off.

| Day | Views | Short |
|---|---|---|
| 2026-11-15 | 11 | Chhath: Sita ji aur Draupadi ka vrat 😱 #facts / Chhath Puja Katha / स |
| 2026-11-15 | 3 | Chhath ka arghya pehle kisne diya 😱 #facts / Karna Katha / छठ और कर्ण |
| 2026-11-15 | 1 | Chhathi Maiya ka sabse bada chamatkar 😱 #facts / Chhath Puja Katha /  |
| 2026-11-16 | 6 | Chhathi Maiya ko Chhathi kyun kehte 😱 #facts / Chhath Puja Katha / छठ |
| 2026-11-16 | 5 | Chhath: doobte Suraj ko arghya kyun 😱 #facts / Chhath Puja Katha / डू |
| 2026-11-17 | 55 | Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu Shyam Katha / बाबा  |

- 6 facts Shorts public 2026-11-15 to 2 days before 2026-11-25: median **5.5** views -> verdict **OFF: scripts/day-plan.mjs plans no facts Short from 2026-11-25 (automation/facts-review.json; to try again, set its verdict to "on" or delete it)**.

## Upload time test (A/B from 21 Nov 2026, compare after 2 weeks)

Competitor decode of 20 Nov 2026 (automation/competitor-decode-2026-11.md, 1,307 Shorts of 15 devotional channels):
05-07 h IST uploads 1.08x their channel's median, 14-16 h 1.09x, **08-10 h the weakest (0.89x)**; festival status on the
festival day at 08-11 h 0.78x; real-darshan channels win at aarti time (05:00-07:30). Two of our slots sat in that hour:

| Lane | Before (A) | From 21 Nov 2026 (B) | Where |
|---|---|---|---|
| Owner footage (the owner's own pandal darshan, 1 extra Short a day) | 09:30 IST (an owner Short already scheduled keeps it) | **07:15 IST** | automation/owner-footage.json `at` |
| Big-festival `statusday` variant | 08:30 IST (Janmotsav 20 Nov 2026) | **07:30 IST** (Dev Deepawali 24 Nov, Makar Sankranti, Basant Panchami, Mahashivratri, Phalgun Ekadashi, Holi) | status-engine STATUSDAY_AT, festivals.json |

Unchanged: bhajan / mantra 05:30-06:30, day status 06:00, status 00:30 and eve 20:00, movie 07:00. Facebook keeps its
90-minute spacing (fb.mjs moves the owner Reel off 07:15 when a 06:00 / 07:30 Reel is planned; the statusday Reel is
07:30 and a movie part moves 90 min away); the Instagram trial Reel moved 07:30 -> 09:00 (status-engine TRIAL_AT).

How to compare (review on **Mon 7 Dec 2026**, the 2 weeks 21 Nov - 4 Dec): the weekly "By format" table now has
`time test: owner HH:MM` and `time test: statusday HH:MM` rows (scripts/growth-compare.mjs timeTestKey, the IST publish
time); judge on views per day of age and the first-24-h views against the 09:30 owner Shorts (the first one: 21 Nov if
it was already scheduled) and the 08:30 Janmotsav statusday (20 Nov). Few data points (1 owner Short a day, ~2
statusday Shorts in 2 weeks): keep the new times unless they are clearly worse; YouTube says Shorts are not ranked by
upload hour, so this is a tie-breaker about when the audience is awake and searching.

## Daily darshan series

Three EXTRA Shorts a day from 1 Dec 2026 (owner, 30 Nov 2026; scripts/daily-darshan.mjs): Khatu Shyam ji 06:30 (real pandal stills), Rani Sati Dadi 08:30 and Dhandhan / Tida Gela Dadi 10:30 IST (AI picture banks). Missed (caught up the same day) or failed Shorts are listed here, newest first.

- 2026-12-23 darshanremix: catch-up, the 06:30 IST Short was missing, published at once at 13:58 IST: https://youtube.com/shorts/n9Kt4Qz7t40 (run 51277207748)
- 2026-12-23 darshanremix: FAILED (daily darshan run 51067129939; the next daily.yml trigger retries it today) (run 51067129939)
- 2026-12-22 darshanremix: FAILED (daily darshan run 50809097568; the next daily.yml trigger retries it today) (run 50809097568)

## Daily darshan series

Three EXTRA Shorts a day from 1 Dec 2026 (owner, 30 Nov 2026; scripts/daily-darshan.mjs): Khatu Shyam ji 06:30 (real pandal stills), Rani Sati Dadi 08:30 and Dhandhan / Tida Gela Dadi 10:30 IST (AI picture banks). Missed (caught up the same day) or failed Shorts are listed here, newest first.

## Daily darshan series

Three EXTRA Shorts a day from 1 Dec 2026 (owner, 30 Nov 2026; scripts/daily-darshan.mjs): Khatu Shyam ji 06:30 (real pandal stills), Rani Sati Dadi 08:30 and Dhandhan / Tida Gela Dadi 10:30 IST (AI picture banks). Missed (caught up the same day) or failed Shorts are listed here, newest first.

## Daily darshan series

Three EXTRA Shorts a day from 1 Dec 2026 (owner, 30 Nov 2026; scripts/daily-darshan.mjs): Khatu Shyam ji 06:30 (real pandal stills), Rani Sati Dadi 08:30 and Dhandhan / Tida Gela Dadi 10:30 IST (AI picture banks). Missed (caught up the same day) or failed Shorts are listed here, newest first.

## Week of 2026-12-28

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 0 (0/day) | 0 | 0 | 0 | 0 | - |
| After (max 3 a day) | 2026-11-10 to 2026-11-16 (7 d) | 0 (0/day) | 0 | 0 | 0 | 0 | - |
| Last 7 days | 2026-12-21 to 2026-12-27 (7 d) | 41 (5.9/day) | 40 | 41.8 | 11.4 | 26 | 348: Margashirsha Purnima Status 2026 🙏 / मार्गशीर्ष पूर्णिमा स् |

- Average views per Short, after vs before: **no Shorts in the after window yet** (0 vs 0).

By format, videos public 2026-12-14 to 2026-12-27 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| festival status | 7 | 218.9 | 39.8 | 348: Margashirsha Purnima Status 2026 🙏 / मार्गशीर्ष प |
| time test: statusday 07:30 | 1 | 88 | 8.7 | 88: Happy Gita Jayanti Advance Status 2026 ✨ / गीता जय |
| shyamvachan | 6 | 67.8 | 5.3 | 117: Jai Shree Shyam Suvichar Status / जय श्री श्याम सु |
| owner | 6 | 64.5 | 17.4 | 168: Baba Baidyanath Ka Shringar Darshan / बाबा बैद्यना |
| time test: owner 07:15 | 6 | 64.5 | 17.4 | 168: Baba Baidyanath Ka Shringar Darshan / बाबा बैद्यना |
| shyamsandhya | 5 | 61 | 5.6 | 192: Shyam Baba Jyot Darshan Status / श्याम बाबा ज्योत  |
| ranisati | 5 | 41.6 | 3.5 | 57: Jhunjhunu wali Rani Sati Dadi Status / झुंझुनूं वा |
| shyamkripa | 5 | 38.4 | 2.9 | 96: Khatu Wale Shyam Status / खाटू वाले श्याम स्टेटस व |
| day status | 9 | 34.2 | 7.7 | 130: Shukravar Maa Lakshmi Status / शुक्रवार माँ लक्ष्म |
| shyamdaily | 5 | 30.6 | 2.6 | 66: Khatu Naresh Status / खाटू नरेश स्टेटस वीडियो #Sho |
| evening darshan (emotional hook) | 7 | 21.1 | 5.4 | 117: Sab Chhode Sai Baba Shirdi Darshan / सब छोड़ें, सा |
| dhandhan | 5 | 18.6 | 1.6 | 37: Dhandhan Sati Dadi ji Status / धांधन सती दादी जी स |
| darshanremix | 5 | 17 | 4.6 | 55: Khatu Shyam Dhandhan Dadi Darshan Status / खाटू श् |
| noon | 1 | 11 | 0.9 | 11: Eklingji ki Kahani, Udaipur / एकलिंगजी की कहानी #S |
| evening darshan (name hook) | 7 | 9.4 | 2.4 | 22: Dwarkadhish Mandir Darshan, Dwarka / द्वारकाधीश मं |
| facts art illustrated | 7 | 9 | 1.4 | 22: Ramayan Tathya 26/60: Bharat ji ka man / रामायण तथ |
| morning darshan | 3 | 8 | 2 | 10: Bhimashankar Jyotirlinga Darshan / भीमाशंकर ज्योति |
| other | 1 | 7 | 1.4 | 7: Annapurna Devi Mandir Darshan, Kashi / अन्नपूर्णा  |
| facts ramayan | 13 | 6.9 | 1.1 | 22: Ramayan Tathya 26/60: Bharat ji ka man / रामायण तथ |
| facts 45-65 s | 13 | 6.9 | 1.1 | 22: Ramayan Tathya 26/60: Bharat ji ka man / रामायण तथ |
| facts art cinematic | 6 | 4.5 | 0.8 | 9: Ramayan Tathya 17/60: Angad ji ka pair / रामायण तथ |
| kahani | 5 | 3 | 0.3 | 11: Nanhe Namdev aur Vitthal ji ka Doodh / नामदेव और व |
| jab | 4 | 2 | 0.3 | 5: Jab Duryodhan Krishna ko baandhne chala / जब दुर्य |
| sawaal manas | 4 | 1.8 | 0.2 | 3: घर में रोज़ कलेश होता है, क्या करूँ? 🙏 मानस का जव |
| chintu | 5 | 1.2 | 0.1 | 4: Chintu ka Homework / चिंटू का होमवर्क / Chintu Kah |
| kaka | 1 | 1 | 0.3 | 1: Gopal Kaka ki Shawl / गोपाल काका की शॉल / Gopal Ka |
| sawaal gita | 3 | 0.3 | 0 | 1: आलस बहुत आता है, काम टालता हूँ? 🙏 गीता का जवाब /  |
| long | 2 | 0 | 0 | 0: Bal Krishna aur Phal Wali / फल वाली और कृष्ण / Bha |

### Retention (Shorts feed): the last 30 public Shorts, YouTube Analytics to 2026-12-28

"Kept at N s" = audienceWatchRatio at that second (share of views still watching; replays push it above 100%). Relative
retention 1.0 = like other YouTube videos of that length. "Viewed vs swiped away" is not in the API: see Studio.

| Format | Shorts (with curve) | Avg length | Avg views | Avg % viewed | Kept at 0 s | Kept at 3 s | Drop in first 3 s | End (>100 = replays) | Rel. retention at 3 s | Search % | Shorts feed % | Likes+comments+shares /100 views | Shares | Subs gained |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| darshan | 10 (2) | 25.1 s | 39.9 | 41% | 112.2% | 109.8% | 2.4 pts | 14% | 0.26 | 6.9% | 93.1% | 4.3 | 0 | 3 |
| status | 11 (1) | 19.3 s | 35.5 | 50% | 138.5% | 115.4% | 23.1 pts | 30.8% | 0.49 | 20.5% | 75.3% | 6.2 | 0 | 0 |
| facts | 3 (0) | 33 s | 8 | 32.6% | - | - | - | - | - | 9.1% | 86.4% | 12.5 | 0 | 0 |
| owner | 3 (0) | 25.7 s | 0.7 | 190.9% | - | - | - | - | - | - | - | 50 | 0 | 0 |
| katha | 1 (0) | 59 s | 2 | 82.6% | - | - | - | - | - | 0% | 0% | 0 | 0 | 0 |
| kaka | 1 (0) | 69 s | 1 | 0% | - | - | - | - | - | 100% | 0% | 0 | 0 | 0 |
| chintu | 1 (0) | 74 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |

### Shorts of the last 7 days (2026-12-21 to 2026-12-27, YouTube Analytics to 2026-12-28)

| Short | Format | Length | Views | Engaged views | Avg % viewed | Shorts feed % | Search % |
|---|---|---|---|---|---|---|---|
| Ramayan ki Kahani: Kevat ka Prem / केवट का प्रेम / Chin | chintu | 74 s | 0 | - | - | - | - |
| Shakambhari Mata Sakrai Darshan / शाकंभरी माता सकराय दर | darshan | 22 s | 0 | - | - | - | - |
| Kanha Ki Madhur Muskaan / कान्हा की मधुर मुस्कान, बाल क | owner | 20 s | 0 | - | - | - | - |
| Khatu Shyam Dhandhan Dadi Darshan Status / खाटू श्याम,  | status | 18 s | 0 | - | - | - | - |
| Ravivar Surya Dev Status / रविवार सूर्य देव स्टेटस वीडि | status | 18 s | 0 | - | - | - | - |
| Ramayan Tathya 27/60: Surasa ki pariksha / रामायण तथ्य  | facts | 32 s | 0 | - | - | - | - |
| Siddhivinayak Mandir Darshan, Mumbai / सिद्धिविनायक मंद | darshan | 43 s | 2 | 0 | 0% | - | - |
| Rani Sati Dadi Darshan, Jhunjhunu / थक गए हो? दादी जी ह | darshan | 22 s | 3 | 1 | 24.09% | - | - |
| Baba Baidyanath Ka Dugdhabhishek / बाबा बैद्यनाथ का दुग | darshan | 16 s | 72 | 8 | 66.05% | - | - |
| Shyam Baba aur Rani Sati Dadi Status / श्याम बाबा, रानी | status | 18 s | 4 | 1 | 35% | - | - |
| Sankashti Chaturthi Status 2026 🙏 / संकष्टी चतुर्थी स् | status | 19 s | 241 | 58 | 69.23% | - | - |
| Gopal Kaka ki Shawl / गोपाल काका की शॉल / Gopal Kaka Ka | kaka | 69 s | 1 | 0 | 0% | 0% | 100% |
| Mehandipur Balaji Darshan, Dausa / मेहंदीपुर बालाजी दर् | darshan | 23 s | 11 | 4 | 77.76% | 57.1% | 42.9% |
| Manmohak Bal Gopal / मनमोहक बाल गोपाल की झांकी / Jai Sh | owner | 26 s | 2 | 1 | 190.85% | - | - |
| Khatu Shyam aur Dadi ji Darshan Status / खाटू श्याम, दा | status | 20 s | 7 | 2 | 29.299999999999997% | 100% | 0% |
| Shukravar Lakshmi Mata Status / शुक्रवार लक्ष्मी माता स | status | 19 s | 28 | 14 | 23.05% | 12.5% | 87.5% |
| Ramayan Tathya 26/60: Bharat ji ka man / रामायण तथ्य 26 | facts | 32 s | 22 | 7 | 48.35% | 90% | 5% |
| Krishna aur Bhakt ki Kahani: Phal Wali / फल वाली और कृष | katha | 59 s | 2 | 1 | 82.64% | 0% | 0% |
| Sab Chhode Sai Baba Shirdi Darshan / सब छोड़ें, साईं बा | darshan | 23 s | 117 | 36 | 61.6% | 96.7% | 3.3% |
| Baba Baidyanath Ka Shringar Darshan / बाबा बैद्यनाथ का  | darshan | 17 s | 167 | 50 | 45.96% | 91.3% | 8.8% |
| Rani Sati Dadi Khatu Shyam Status / रानी सती दादी, खाटू | status | 18 s | 11 | 3 | 130.07% | 100% | 0% |
| Guruvar Vishnu ji Status / गुरुवार विष्णु जी स्टेटस वीड | status | 19 s | 44 | 14 | 10.56% | 50% | 50% |
| Khatu Shyam Dhandhan Dadi Darshan Status / खाटू श्याम,  | status | 18 s | 55 | 16 | 52.89% | 85.5% | 9.1% |
| Ramayan Tathya 25/60: Shiv ji ka dhanush / रामायण तथ्य  | facts | 35 s | 2 | 1 | 16.86% | 50% | 50% |
| Annapurna Devi Mandir Darshan, Kashi / अन्नपूर्णा देवी  | darshan | 34 s | 3 | 0 | 0% | 66.7% | 33.3% |
| Krishna Janmabhoomi Mathura Darshan / कृष्ण जन्मभूमि मथ | darshan | 33 s | 5 | 1 | 39.09% | 100% | 0% |
| Baba Baidyanath Dham Darshan / बाबा बैद्यनाथ धाम दर्शन  | darshan | 18 s | 19 | 6 | 54.63% | 100% | 0% |

- Totals: 818 views, 224 engaged views; average % viewed 50.4% (mean of the Shorts).
- Top 3 by Shorts feed share (at least 10 views): 1. Baba Baidyanath Dham Darshan / बाबा बैद्यनाथ धाम दर्शन  (100% feed, 19 views, 54.63% viewed); 2. Rani Sati Dadi Khatu Shyam Status / रानी सती दादी, खाटू (100% feed, 11 views, 130.07% viewed); 3. Sab Chhode Sai Baba Shirdi Darshan / सब छोड़ें, साईं बा (96.7% feed, 117 views, 61.6% viewed).
- **Viewed vs swiped away** is not in the YouTube Analytics API: owner, please send the Studio number (Content -> the Short -> Analytics -> Engagement) for the top 3 above.
- **Instagram / Facebook insights** are not available through the API (the token lacks the insights permission): owner, please send a screenshot of Instagram Insights (Reels: watch time, sends/reach, likes/reach of the top 3) and the Facebook Professional Dashboard (Reels plays, last 7 days).

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 148 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 81, emotional-motivational line 11, strange visual ("X क्या कर रहे हैं? 😱") 9, 😱 क्यों? 9.
- Formats: other 60, katha 29, facts 25, loop 17; deities: krishna 36, devi 28, hanuman 24, ram 22.
- Art: cinematic 37, real-photo 15, illustrated 11, cartoon-3d 5; length: <=30 s 81, 121-180 s 26, 31-60 s 21, 61-120 s 20.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9528.1x, name / plain); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle.

- Subscribers: **88** (+45 since 2026-11-09), +4 since 2026-12-21.

## Week of 2026-12-21

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 0 (0/day) | 0 | 0 | 0 | 0 | - |
| After (max 3 a day) | 2026-11-10 to 2026-11-16 (7 d) | 0 (0/day) | 0 | 0 | 0 | 0 | - |
| Last 7 days | 2026-12-14 to 2026-12-20 (7 d) | 73 (10.4/day) | 72 | 31.4 | 9.9 | 43 | 260: Happy Gita Jayanti Status 2026 ✨ / गीता जयंती स्टेटस वीडियो  |

- Average views per Short, after vs before: **no Shorts in the after window yet** (0 vs 0).

By format, videos public 2026-12-07 to 2026-12-20 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| festival status | 8 | 137.3 | 43.9 | 260: Happy Gita Jayanti Status 2026 ✨ / गीता जयंती स्टे |
| time test: statusday 07:30 | 2 | 91 | 19.2 | 95: Happy Vivah Panchami Advance Status 2026 ✨ / विवाह |
| shyamvachan | 9 | 83.6 | 11.9 | 188: Shyam Baba Anmol Vachan Status / श्याम बाबा अनमोल  |
| shyamsandhya | 8 | 77.5 | 14.4 | 317: Shyam Baba Jyot Darshan Status / श्याम बाबा ज्योत  |
| shyamdaily | 12 | 73.3 | 8.4 | 201: Haare ka Sahara Shyam Baba Status / हारे का सहारा  |
| shyamkripa | 8 | 48.5 | 6.8 | 113: Shyam Baba Kripa Status / श्याम बाबा कृपा स्टेटस व |
| day status | 10 | 43 | 10.8 | 125: Shukravar Maa Lakshmi Status / शुक्रवार माँ लक्ष्म |
| ranisati | 12 | 38.4 | 5 | 66: Dadi Maa Jhunjhunu wali Status / दादी माँ झुंझुनूं |
| vichar | 4 | 22.3 | 1.8 | 25: Jaki rahi bhavna jaisi, Prabhu murat dekhi tin tai |
| dhandhan | 12 | 20.8 | 2.8 | 31: Dhandhan Sati Dadi ji Status / धांधन सती दादी जी स |
| noon | 2 | 19.5 | 2.1 | 31: Pushkar Brahma Mandir ki Kahani / पुष्कर ब्रह्मा म |
| sawaal manas | 5 | 19 | 2.4 | 45: सब किस्मत पर छोड़ दूँ, क्या ये सही है? 🙏 मानस का  |
| owner | 1 | 19 | 17 | 19: Baba Baidyanath Dham Darshan / बाबा बैद्यनाथ धाम द |
| time test: owner 07:15 | 1 | 19 | 17 | 19: Baba Baidyanath Dham Darshan / बाबा बैद्यनाथ धाम द |
| evening darshan (emotional hook) | 7 | 14 | 2 | 41: Rani Sati Dadi Darshan, Jhunjhunu / जब कोई साथ न द |
| evening darshan (name hook) | 6 | 12.7 | 1.5 | 36: Dakshineswar Kali Mandir Darshan / दक्षिणेश्वर काल |
| morning darshan | 2 | 11 | 1 | 16: Shani Shingnapur Mandir Darshan / शनि शिंगणापुर मं |
| facts art cinematic | 6 | 9.7 | 1.5 | 28: Ramayan Tathya 11/60: Billi jitna roop / रामायण तथ |
| facts ramayan | 14 | 8.1 | 1.8 | 28: Ramayan Tathya 11/60: Billi jitna roop / रामायण तथ |
| facts 45-65 s | 14 | 8.1 | 1.8 | 28: Ramayan Tathya 11/60: Billi jitna roop / रामायण तथ |
| facts art illustrated | 8 | 7 | 2.1 | 16: Ramayan Tathya 16/60: Vair maran tak / रामायण तथ्य |
| kahani | 7 | 5.1 | 0.6 | 20: Dhanna Bhagat ki Roti aur Thakur ji / धन्ना भगत की |
| jab | 8 | 3.6 | 0.4 | 8: Jab Karn ne kavach-kundal daan kiye 😱 / जब कर्ण न |
| sawaal gita | 5 | 3 | 0.4 | 11: गुस्सा बहुत आता है, क्या करूँ? 🙏 गीता का जवाब / B |
| kalyug | 2 | 2 | 0.2 | 2: Bal Krishna ne sikhaya baant kar khana / बाल कृष्ण |
| chintu | 3 | 0 | 0 | 0: Ganesh ji aur Chanda Mama / हँसी का सबक / Chintu K |
| long | 1 | 0 | 0 | 0: Bal Ganesh aur Budhiya Maa / बुढ़िया की खीर / Bhak |

### Retention (Shorts feed): the last 30 public Shorts, YouTube Analytics to 2026-12-21

"Kept at N s" = audienceWatchRatio at that second (share of views still watching; replays push it above 100%). Relative
retention 1.0 = like other YouTube videos of that length. "Viewed vs swiped away" is not in the API: see Studio.

| Format | Shorts (with curve) | Avg length | Avg views | Avg % viewed | Kept at 0 s | Kept at 3 s | Drop in first 3 s | End (>100 = replays) | Rel. retention at 3 s | Search % | Shorts feed % | Likes+comments+shares /100 views | Shares | Subs gained |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| status | 11 (1) | 19.1 s | 14.6 | 48.9% | 123.5% | 105.9% | 17.7 pts | 35.3% | 0.4 | 16.9% | 81.7% | 3.7 | 0 | 0 |
| darshan | 7 (0) | 28.6 s | 0.4 | 0% | - | - | - | - | - | 0% | 100% | 0 | 0 | 0 |
| facts | 3 (0) | 33.7 s | 1 | 8.3% | - | - | - | - | - | 0% | 0% | 0 | 0 | 0 |
| sawaal | 4 (0) | 36.8 s | 0.3 | 0% | - | - | - | - | - | 0% | 100% | 0 | 0 | 0 |
| chintu | 3 (0) | 67 s | 0 | 0% | - | - | - | - | - | - | - | - | 0 | 0 |
| katha | 2 (0) | 62 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |

### Shorts of the last 7 days (2026-12-14 to 2026-12-20, YouTube Analytics to 2026-12-21)

| Short | Format | Length | Views | Engaged views | Avg % viewed | Shorts feed % | Search % |
|---|---|---|---|---|---|---|---|
| Ganesh ji aur Chanda Mama / हँसी का सबक / Chintu Kahani | chintu | 72 s | 0 | - | - | - | - |
| Ramayan Tathya 22/60: Sharanagat ka vrat / रामायण तथ्य  | facts | 32 s | 0 | - | - | - | - |
| माता-पिता की बात मानना क्यों ज़रूरी है? 🙏 मानस का जवाब | sawaal | 39 s | 0 | - | - | - | - |
| Jab Sab Haar Jao, Khatu Shyam ji Darshan / जब सब हार जा | darshan | 34 s | 0 | - | - | - | - |
| Baba Baidyanath Dham Darshan / बाबा बैद्यनाथ धाम दर्शन  | darshan | 21 s | 0 | - | - | - | - |
| Gyaras Khatu Shyam Status / ग्यारस खाटू श्याम स्टेटस वी | status | 27 s | 0 | - | - | - | - |
| Mokshada Ekadashi Status 2026 🙏 / मोक्षदा एकादशी स्टेट | status | 18 s | 0 | - | - | - | - |
| Kanha ka Makhan, Tiffin ka Hissa / टिफ़िन का हिस्सा / C | chintu | 75 s | 0 | - | - | - | - |
| Happy Gita Jayanti Status 2026 ✨ / गीता जयंती स्टेटस वी | status | 18 s | 0 | - | - | - | - |
| Jab Yaksh ke sawal ne Pandavon ko roka 😱 / जब यक्ष ने  | katha | 54 s | 0 | - | - | - | - |
| Ramayan Tathya 21/60: Payas ka batwara / रामायण तथ्य 21 | facts | 36 s | 2 | 1 | 16.67% | - | - |
| मोबाइल की आदत छूटती नहीं, क्या करूँ? 🙏 गीता का जवाब /  | sawaal | 41 s | 0 | - | - | - | - |
| Dhandhan Dham Dadi Darshan, Sikar / धांधन धाम दादी दर्श | darshan | 23 s | 2 | 0 | 0% | - | - |
| Saturday Shani Dev Status / शनिवार शनि महाराज स्टेटस वी | status | 18 s | 19 | 11 | 28.43% | - | - |
| Chintu ka Homework / चिंटू का होमवर्क / Chintu Kahani 1 | chintu | 54 s | 0 | - | 0% | - | - |
| Khatu Shyam Suvichar Status / खाटू श्याम सुविचार स्टेटस | status | 19 s | 7 | 6 | 48.77% | 14.3% | 71.4% |
| Ramayan Tathya 20/60: Ravan ka tej / रामायण तथ्य 20: रा | facts | 33 s | 1 | 0 | 0% | 0% | 0% |
| Ganesh ji ki katha: Budhiya ki Kheer / बुढ़िया की खीर / | katha | 70 s | 0 | - | - | - | - |
| Dhandhanwali Dadi Status / धांधनवाली दादी स्टेटस वीडियो | status | 18 s | 13 | 1 | 37.78% | 76.9% | 23.1% |
| मेरे दुख का ज़िम्मेदार कौन है? 🙏 मानस का जवाब / Bhakt  | sawaal | 33 s | 1 | 0 | 0% | 100% | 0% |
| Sab Chhode Banke Bihari Darshan / सब छोड़ें, बांके बिहा | darshan | 35 s | 1 | 0 | 0% | 100% | 0% |
| Shyam Baba Jyot Darshan Status / श्याम बाबा ज्योत दर्शन | status | 18 s | 89 | 17 | 66.81% | 100% | 0% |
| Jai Rani Sati Dadi Status / जय रानी सती दादी स्टेटस वीड | status | 18 s | 11 | 2 | 70.31% | 90.9% | 9.1% |
| Happy Gita Jayanti Advance Status 2026 ✨ / गीता जयंती स | status | 18 s | 15 | 6 | 36.02% | 13.3% | 80% |
| Shyam Baba Ashirwad Status / श्याम बाबा आशीर्वाद स्टेटस | status | 18 s | 7 | 1 | 54.09% | 57.1% | 42.9% |

- Totals: 168 views, 45 engaged views; average % viewed 27.6% (mean of the Shorts).
- Top 3 by Shorts feed share (at least 10 views): 1. Shyam Baba Jyot Darshan Status / श्याम बाबा ज्योत दर्शन (100% feed, 89 views, 66.81% viewed); 2. Jai Rani Sati Dadi Status / जय रानी सती दादी स्टेटस वीड (90.9% feed, 11 views, 70.31% viewed); 3. Dhandhanwali Dadi Status / धांधनवाली दादी स्टेटस वीडियो (76.9% feed, 13 views, 37.78% viewed).
- **Viewed vs swiped away** is not in the YouTube Analytics API: owner, please send the Studio number (Content -> the Short -> Analytics -> Engagement) for the top 3 above.
- **Instagram / Facebook insights** are not available through the API (the token lacks the insights permission): owner, please send a screenshot of Instagram Insights (Reels: watch time, sends/reach, likes/reach of the top 3) and the Facebook Professional Dashboard (Reels plays, last 7 days).

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 167 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 86, strange visual ("X क्या कर रहे हैं? 😱") 13, emotional-motivational line 13, other question 11.
- Formats: other 71, facts 30, loop 23, katha 19; deities: krishna 46, hanuman 31, shiv 28, ram 23.
- Art: cinematic 31, real-photo 24, illustrated 16, murti-darshan 2; length: <=30 s 97, 31-60 s 31, 121-180 s 29, 61-120 s 10.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun.

- Subscribers: **84** (+41 since 2026-11-09), +3 since 2026-12-14.

## Week of 2026-12-14

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 0 (0/day) | 0 | 0 | 0 | 0 | - |
| After (max 3 a day) | 2026-11-10 to 2026-11-16 (7 d) | 6 (0.9/day) | 5 | 16 | 0.6 | 2 | 32: Chhathi Maiya Status 2026 / छठी मैया स्टेटस वीडियो #Shorts |
| Last 7 days | 2026-12-07 to 2026-12-13 (7 d) | 73 (10.4/day) | 72 | 44.5 | 17.9 | 24 | 317: Shyam Baba Jyot Darshan Status / श्याम बाबा ज्योत दर्शन स्टे |

- Average views per Short, after vs before: **n/a** (16 vs 0).

By format, videos public 2026-11-30 to 2026-12-13 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| festival status | 12 | 197.3 | 24.6 | 479: Ravi Pradosh Vrat Status 2026 🙏 / रवि प्रदोष व्रत |
| shyamvachan | 3 | 136 | 82.7 | 186: Shyam Baba Anmol Vachan Status / श्याम बाबा अनमोल  |
| shyamdaily | 12 | 125.3 | 23 | 419: Khatu Naresh Status / खाटू नरेश स्टेटस वीडियो #Sho |
| shyamsandhya | 3 | 106.3 | 42.3 | 317: Shyam Baba Jyot Darshan Status / श्याम बाबा ज्योत  |
| time test: statusday 22:20 | 1 | 97 | 7.8 | 97: Dadi ji Vivah Utsav Status 🙏 / रानी सती दादी विवा |
| time test: statusday 07:30 | 1 | 87 | 41.7 | 87: Happy Vivah Panchami Advance Status 2026 ✨ / विवाह |
| long | 1 | 79 | 42.1 | 79: Sudama ke Chawal aur Shri Krishna / सुदामा के चावल |
| evening darshan (name hook) | 7 | 68.4 | 7.7 | 318: Jeen Mata Mandir Darshan, Sikar / जीण माता मंदिर द |
| shyamkripa | 3 | 65.7 | 44 | 111: Shyam Baba Kripa Status / श्याम बाबा कृपा स्टेटस व |
| morning darshan | 4 | 63.5 | 6.8 | 112: Kaal Bhairav Mandir Ujjain Darshan / काल भैरव मंदि |
| dhandhan | 12 | 55.7 | 11.7 | 171: Jai Dhandhan wali Dadi Status / जय धांधन वाली दादी |
| ranisati | 13 | 54.2 | 11.4 | 162: Rani Sati Dadi Status / रानी सती दादी स्टेटस वीडिय |
| day status | 10 | 53 | 16.3 | 113: Shani Dev Status / शनि देव स्टेटस वीडियो #Shorts |
| sawaal manas | 1 | 45 | 25.7 | 45: सब किस्मत पर छोड़ दूँ, क्या ये सही है? 🙏 मानस का  |
| evening darshan (emotional hook) | 7 | 27.9 | 4.4 | 104: Jab koi na sune: Shakambhari Mata Sakrai Darshan / |
| noon | 2 | 23 | 3.9 | 31: Pushkar Brahma Mandir ki Kahani / पुष्कर ब्रह्मा म |
| kailash | 1 | 21 | 1.9 | 21: 😱 बर्फ़ीले तूफ़ान में भी नंदी नहीं हिले! फिर महाद |
| facts art illustrated | 8 | 20.6 | 3 | 43: Ramayan Tathya 6/60: Ek baan, saat ped / रामायण तथ |
| facts ramayan | 15 | 17.5 | 2.8 | 43: Ramayan Tathya 6/60: Ek baan, saat ped / रामायण तथ |
| facts 45-65 s | 15 | 17.5 | 2.8 | 43: Ramayan Tathya 6/60: Ek baan, saat ped / रामायण तथ |
| vichar | 6 | 16 | 2.4 | 25: Jaki rahi bhavna jaisi, Prabhu murat dekhi tin tai |
| facts art cinematic | 7 | 14 | 2.5 | 28: Ramayan Tathya 3/60: Ravan naam kisne diya? / रामा |
| sawaal gita | 2 | 6 | 2.5 | 11: गुस्सा बहुत आता है, क्या करूँ? 🙏 गीता का जवाब / B |
| other | 1 | 5 | 0.4 | 5: 30 November 2026 |
| jab | 5 | 4.6 | 1.1 | 8: Jab Karn ne kavach-kundal daan kiye 😱 / जब कर्ण न |
| kahani | 6 | 4 | 0.8 | 13: Karmabai ki Khichdi aur Jagannath ji / करमाबाई की  |
| kalyug | 1 | 2 | 1.1 | 2: Bal Krishna ne sikhaya baant kar khana / बाल कृष्ण |

### Retention (Shorts feed): the last 30 public Shorts, YouTube Analytics to 2026-12-14

"Kept at N s" = audienceWatchRatio at that second (share of views still watching; replays push it above 100%). Relative
retention 1.0 = like other YouTube videos of that length. "Viewed vs swiped away" is not in the API: see Studio.

| Format | Shorts (with curve) | Avg length | Avg views | Avg % viewed | Kept at 0 s | Kept at 3 s | Drop in first 3 s | End (>100 = replays) | Rel. retention at 3 s | Search % | Shorts feed % | Likes+comments+shares /100 views | Shares | Subs gained |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| darshan | 3 (0) | 29.7 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |
| status | 20 (0) | 18.3 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |
| katha | 2 (0) | 64.5 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |
| facts | 2 (0) | 33.5 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |
| sawaal | 2 (0) | 37 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |
| kalyug | 1 (0) | 42 s | 0 | - | - | - | - | - | - | - | - | - | 0 | 0 |

### Shorts of the last 7 days (2026-12-07 to 2026-12-13, YouTube Analytics to 2026-12-14)

| Short | Format | Length | Views | Engaged views | Avg % viewed | Shorts feed % | Search % |
|---|---|---|---|---|---|---|---|
| Khatu Naresh Sandhya Darshan Status / खाटू नरेश संध्या  | status | 18 s | 0 | - | - | - | - |
| Happy Vivah Panchami Status 2026 ✨ / विवाह पंचमी स्टेटस | status | 18 s | 0 | - | - | - | - |
| Sab Chhode Somnath Mahadev Darshan / सब छोड़ें, सोमनाथ  | darshan | 35 s | 0 | - | - | - | - |
| Jab Shri Krishna rath se kood pade 😱 / जब श्रीकृष्ण रथ | katha | 67 s | 0 | - | - | - | - |
| Ramayan Tathya 15/60: Mata Sita kahan mili / रामायण तथ् | facts | 32 s | 0 | - | - | - | - |
| रिज़ल्ट का डर सताता है, क्या करूँ? 🙏 गीता का जवाब / Bh | sawaal | 41 s | 0 | - | - | - | - |
| Shyam Bhakti Suvichar Status / श्याम भक्ति सुविचार स्टे | status | 19 s | 0 | - | - | - | - |
| Teda Gela Dadi Status / टीडा गेला दादी स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |
| Rani Sati Dadi Status / रानी सती दादी स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |
| Shyam Baba Kripa Status / श्याम बाबा कृपा स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |
| Khatu Shyam Status / खाटू श्याम स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |
| Surya Dev Status / सूर्य देव स्टेटस वीडियो | status | 19 s | 0 | - | - | - | - |
| Shyam Baba Sandhya Darshan Status / श्याम बाबा संध्या द | status | 20 s | 0 | - | - | - | - |
| Kaila Devi Mandir Darshan, Karauli / कैला देवी मंदिर दर | darshan | 24 s | 0 | - | - | - | - |
| Dhanna Bhagat ki Roti aur Thakur ji / धन्ना भगत की रोटी | katha | 62 s | 0 | - | - | - | - |
| Ramayan Tathya 14/60: Kumbhakarn ki neend / रामायण तथ्य | facts | 35 s | 0 | - | - | - | - |
| सब किस्मत पर छोड़ दूँ, क्या ये सही है? 🙏 मानस का जवाब  | sawaal | 33 s | 0 | - | - | - | - |
| Bal Krishna ne sikhaya baant kar khana / बाल कृष्ण ने स | kalyug | 42 s | 0 | - | - | - | - |
| Shyam Baba Anmol Vachan Status / श्याम बाबा अनमोल वचन स | status | 18 s | 0 | - | - | - | - |
| Teda Gila Dadi Dhandhan Status / टीडा गेला दादी धांधन स | status | 18 s | 0 | - | - | - | - |
| Dadi Maa Jhunjhunu wali Status / दादी माँ झुंझुनूं वाली | status | 19 s | 0 | - | - | - | - |
| Happy Vivah Panchami Advance Status 2026 ✨ / विवाह पंचम | status | 18 s | 0 | - | - | - | - |
| Shyam Baba Mehar Status / श्याम बाबा मेहर स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |
| Sheesh ke Dani Shyam Baba Status / शीश के दानी श्याम बा | status | 18 s | 0 | - | - | - | - |
| Shani Dev Status / शनि देव स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |

- Totals: 0 views, - engaged views; average % viewed - (mean of the Shorts).
- Top 3 by Shorts feed share (at least 10 views): none yet.
- **Viewed vs swiped away** is not in the YouTube Analytics API: owner, please send the Studio number (Content -> the Short -> Analytics -> Engagement) for the top 3 above.
- **Instagram / Facebook insights** are not available through the API (the token lacks the insights permission): owner, please send a screenshot of Instagram Insights (Reels: watch time, sends/reach, likes/reach of the top 3) and the Facebook Professional Dashboard (Reels plays, last 7 days).

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 146 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 84, other question 12, रहस्य / secret 11, emotional-motivational line 7.
- Formats: other 63, facts 29, katha 26, loop 9; deities: devi 33, krishna 25, ram 24, shiv 23.
- Art: cinematic 23, real-photo 16, illustrated 11, murti-darshan 7; length: <=30 s 80, 121-180 s 29, 31-60 s 24, 61-120 s 13.
- Best: "कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga" 3.5 L (1595.6x, name / plain); "माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिय" 1.7 L (1487.5x, जब…); "Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts" 12.1 L (1335.2x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona.

- Subscribers: **81** (+38 since 2026-11-09), +17 since 2026-12-07.

## Week of 2026-12-07

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 29 (4.1/day) | 23 | 88.4 | 2.8 | 10 | 808: Choti Diwali Status 2026 / छोटी दिवाली स्टेटस वीडियो #Shorts |
| After (max 3 a day) | 2026-11-10 to 2026-11-16 (7 d) | 30 (4.3/day) | 26 | 48.7 | 2.1 | 12 | 243: Chhath Usha Arghya Status 2026 / छठ उषा अर्घ्य स्टेटस वीडियो |
| Last 7 days | 2026-11-30 to 2026-12-06 (7 d) | 55 (7.9/day) | 55 | 89.4 | 29.4 | 14 | 463: Ravi Pradosh Vrat Status 2026 🙏 / रवि प्रदोष व्रत स्टेटस वी |

- Average views per Short, after vs before: **-45%** (48.7 vs 88.4).

By format, videos public 2026-11-23 to 2026-12-06 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| festival status | 13 | 226.3 | 55.2 | 649: Happy Kartik Purnima Status 2026 ✨ / कार्तिक पूर्ण |
| shyamdaily | 6 | 152.7 | 43.6 | 417: Khatu Naresh Status / खाटू नरेश स्टेटस वीडियो #Sho |
| time test: statusday 22:20 | 1 | 87 | 15.9 | 87: Dadi ji Vivah Utsav Status 🙏 / रानी सती दादी विवा |
| morning darshan | 3 | 75.7 | 40.6 | 112: Kaal Bhairav Mandir Ujjain Darshan / काल भैरव मंदि |
| dhandhan | 6 | 72.8 | 27.6 | 164: Jai Dhandhan wali Dadi Status / जय धांधन वाली दादी |
| evening darshan (name hook) | 7 | 71.6 | 16.2 | 312: Jeen Mata Mandir Darshan, Sikar / जीण माता मंदिर द |
| ranisati | 6 | 71.5 | 25.1 | 156: Rani Sati Dadi Status / रानी सती दादी स्टेटस वीडिय |
| owner | 7 | 31.1 | 2.9 | 47: Khatu Shyam Gulab Shringar Darshan / गुलाब श्रृंगा |
| time test: owner 07:15 | 7 | 31.1 | 2.9 | 47: Khatu Shyam Gulab Shringar Darshan / गुलाब श्रृंगा |
| day status | 10 | 30.9 | 7.4 | 73: Gyaras Khatu Shyam Status / ग्यारस खाटू श्याम स्टे |
| facts art illustrated | 5 | 23.2 | 7.4 | 42: Ramayan Tathya 6/60: Ek baan, saat ped / रामायण तथ |
| evening darshan (emotional hook) | 7 | 19.4 | 4.8 | 95: Jab koi na sune: Shakambhari Mata Sakrai Darshan / |
| facts ramayan | 9 | 18 | 5.6 | 42: Ramayan Tathya 6/60: Ek baan, saat ped / रामायण तथ |
| facts 45-65 s | 10 | 17.8 | 5.2 | 42: Ramayan Tathya 6/60: Ek baan, saat ped / रामायण तथ |
| facts kyun | 1 | 16 | 1.4 | 16: Ganesh puja mein Tulsi varjit kyun? 😱 #facts / Ga |
| facts art cinematic | 5 | 12.4 | 3.1 | 28: Ramayan Tathya 3/60: Ravan naam kisne diya? / रामा |
| pov | 1 | 10 | 1 | 10: Reels ke liye time hai, maa ke phone ke liye? 👀 / |
| kailash | 3 | 8.3 | 1.9 | 21: 😱 बर्फ़ीले तूफ़ान में भी नंदी नहीं हिले! फिर महाद |
| kahani | 1 | 8 | 4.3 | 8: Karmabai ki Khichdi aur Jagannath ji / करमाबाई की  |
| vichar | 3 | 7.3 | 3.4 | 16: Patram pushpam phalam toyam yo me bhaktya… / आज का |
| noon | 2 | 6.5 | 1.2 | 10: Nathdwara Shrinath ji ki Kahani / श्रीनाथ जी नाथद् |
| time test: statusday 07:30 | 1 | 6 | 0.5 | 6: Happy Dev Deepawali Kashi Status 2026 ✨ / काशी देव |
| other | 1 | 5 | 0.8 | 5: 30 November 2026 |

### Retention (Shorts feed): the last 30 public Shorts, YouTube Analytics to 2026-12-07

"Kept at N s" = audienceWatchRatio at that second (share of views still watching; replays push it above 100%). Relative
retention 1.0 = like other YouTube videos of that length. "Viewed vs swiped away" is not in the API: see Studio.

| Format | Shorts (with curve) | Avg length | Avg views | Avg % viewed | Kept at 0 s | Kept at 3 s | Drop in first 3 s | End (>100 = replays) | Rel. retention at 3 s | Search % | Shorts feed % | Likes+comments+shares /100 views | Shares | Subs gained |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| status | 16 (2) | 19.3 s | 13.9 | 41.5% | 126.6% | 100% | 26.6 pts | 34.3% | 0.39 | 11% | 87.8% | 6.3 | 0 | 1 |
| darshan | 5 (1) | 28.8 s | 14.4 | 60.9% | 119% | 114.3% | 4.8 pts | 28.6% | 0.33 | 1.4% | 98.6% | 9.7 | 0 | 0 |
| facts | 3 (0) | 36 s | 5 | 40% | - | - | - | - | - | 0% | 93.3% | 0 | 0 | 0 |
| vichar | 4 (0) | 16 s | 2.5 | 0% | - | - | - | - | - | 0% | 100% | 20 | 0 | 0 |
| katha | 2 (0) | 49 s | 1 | 103.3% | - | - | - | - | - | - | - | 50 | 0 | 0 |

### Shorts of the last 7 days (2026-11-30 to 2026-12-06, YouTube Analytics to 2026-12-07)

| Short | Format | Length | Views | Engaged views | Avg % viewed | Shorts feed % | Search % |
|---|---|---|---|---|---|---|---|
| Rameshwaram Dham Darshan / रामेश्वरम धाम दर्शन | darshan | 25 s | 0 | - | - | - | - |
| Ramayan Tathya 9/60: Parvat do baar aaya / रामायण तथ्य  | facts | 38 s | 0 | - | - | - | - |
| Dhandhanwali Dadi WhatsApp Status / धांधनवाली दादी व्हा | status | 19 s | 0 | - | - | - | - |
| Kedarnath Jyotirlinga Darshan / केदारनाथ ज्योतिर्लिंग द | darshan | 30 s | 0 | - | - | - | - |
| Aisi vaani boliye, man ka aapa khoy / आज का विचार 🪔 सं | vichar | 16 s | 0 | - | - | - | - |
| Jai Dadi Maa Rani Sati Status / जय दादी माँ रानी सती स् | status | 19 s | 0 | - | - | - | - |
| Shyam Baba Status / श्याम बाबा स्टेटस वीडियो | status | 18 s | 0 | - | - | - | - |
| Ravi Pradosh Vrat Status 2026 🙏 / रवि प्रदोष व्रत स्टे | status | 20 s | 0 | - | - | - | - |
| Sab Chhod Dein Par Baba Shyam Darshan / सब छोड़ दें, बा | darshan | 33 s | 0 | - | - | - | - |
| Ramayan Tathya 8/60: Lakshman Rekha kisne kahi? / रामाय | facts | 34 s | 0 | - | - | - | - |
| Karmabai ki Khichdi aur Jagannath ji / करमाबाई की खिचड़ | katha | 56 s | 2 | 1 | 103.32% | - | - |
| Teda Gela Dadi Status / टीडा गेला दादी स्टेटस वीडियो | status | 19 s | 3 | 0 | 0% | - | - |
| Tulsi meethe bachan te, sukh upjat chahun or / आज का वि | vichar | 16 s | 1 | 0 | 0% | - | - |
| Rani Sati Dadi Status / रानी सती दादी स्टेटस वीडियो | status | 19 s | 3 | 1 | 10.53% | - | - |
| Khatu Shyam Status / खाटू श्याम स्टेटस वीडियो | status | 18 s | 43 | 9 | 63.580000000000005% | - | - |
| Shanivar Shani Dev Status / शनिवार शनि देव स्टेटस वीडिय | status | 18 s | 10 | 5 | 14.44% | - | - |
| Puri Jagannath Dham Darshan / पुरी जगन्नाथ धाम दर्शन | darshan | 26 s | 72 | 21 | 60.870000000000005% | 98.6% | 1.4% |
| Ramayan Tathya 7/60: Hanuman ji ki bhasha / रामायण तथ्य | facts | 36 s | 15 | 3 | 40% | 93.3% | 0% |
| Teda Gila Dadi Dhandhan Status / टीडा गेला दादी धांधन स | status | 19 s | 72 | 13 | 68.3% | 100% | 0% |
| Patram pushpam phalam toyam yo me bhaktya… / आज का विचा | vichar | 16 s | 9 | 0 | 0% | 100% | 0% |
| Dadi Maa Jhunjhunu wali Status / दादी माँ झुंझुनूं वाली | status | 18 s | 44 | 10 | 61.79% | 88.6% | 9.1% |
| Sheesh ke Dani Shyam Baba Status / शीश के दानी श्याम बा | status | 18 s | 19 | 6 | 56.31% | 73.7% | 26.3% |
| Gyaras Khatu Shyam Status / ग्यारस खाटू श्याम स्टेटस वी | status | 28 s | 5 | 3 | 14.88% | 40% | 40% |
| Utpanna Ekadashi Vrat Status 2026 🙏 / उत्पन्ना एकादशी  | status | 20 s | 24 | 4 | 83.38% | 70.8% | 29.2% |

- Totals: 322 views, 76 engaged views; average % viewed 41.2% (mean of the Shorts).
- Top 3 by Shorts feed share (at least 10 views): 1. Teda Gila Dadi Dhandhan Status / टीडा गेला दादी धांधन स (100% feed, 72 views, 68.3% viewed); 2. Puri Jagannath Dham Darshan / पुरी जगन्नाथ धाम दर्शन (98.6% feed, 72 views, 60.870000000000005% viewed); 3. Ramayan Tathya 7/60: Hanuman ji ki bhasha / रामायण तथ्य (93.3% feed, 15 views, 40% viewed).
- **Viewed vs swiped away** is not in the YouTube Analytics API: owner, please send the Studio number (Content -> the Short -> Analytics -> Engagement) for the top 3 above.
- **Instagram / Facebook insights** are not available through the API (the token lacks the insights permission): owner, please send a screenshot of Instagram Insights (Reels: watch time, sends/reach, likes/reach of the top 3) and the Facebook Professional Dashboard (Reels plays, last 7 days).

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 203 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 119, जब… 15, other question 14, रहस्य / secret 13.
- Formats: other 80, katha 39, loop 25, facts 24; deities: krishna 57, shiv 54, ram 35, hanuman 27.
- Art: cinematic 33, real-photo 19, illustrated 16, cartoon-3d 6; length: <=30 s 135, 121-180 s 30, 31-60 s 22, 61-120 s 16.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav.

- Subscribers: **64** (+21 since 2026-11-09), +12 since 2026-11-30.

## Week of 2026-11-30

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 29 (4.1/day) | 23 | 88.2 | 3.6 | 10 | 806: Choti Diwali Status 2026 / छोटी दिवाली स्टेटस वीडियो #Shorts |
| After (max 3 a day) | 2026-11-10 to 2026-11-16 (7 d) | 30 (4.3/day) | 26 | 48.6 | 3 | 12 | 243: Chhath Usha Arghya Status 2026 / छठ उषा अर्घ्य स्टेटस वीडियो |
| Last 7 days | 2026-11-23 to 2026-11-29 (7 d) | 31 (4.4/day) | 31 | 45.6 | 9.7 | 16 | 648: Happy Kartik Purnima Status 2026 ✨ / कार्तिक पूर्णिमा स्टेटस |

- Average views per Short, after vs before: **-45%** (48.6 vs 88.2).

By format, videos public 2026-11-16 to 2026-11-29 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| festival status | 14 | 239.9 | 26.5 | 956: Gopashtami Status 2026 / गोपाष्टमी स्टेटस वीडियो # |
| facts story | 1 | 60 | 4.7 | 60: Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu |
| facts 100-180 s | 1 | 60 | 4.7 | 60: Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu |
| day status | 5 | 27.6 | 6.7 | 58: Guruvar Sai Baba Status / गुरुवार साईं बाबा स्टेटस |
| time test: owner 07:15 | 9 | 24.6 | 7.9 | 47: Khatu Shyam Gulab Shringar Darshan / गुलाब श्रृंगा |
| evening darshan (name hook) | 4 | 23.5 | 7 | 36: Baba Ramdev ji Ramdevra Darshan / बाबा रामदेव जी र |
| owner | 10 | 22.9 | 7.2 | 47: Khatu Shyam Gulab Shringar Darshan / गुलाब श्रृंगा |
| movie | 5 | 20.8 | 1.7 | 59: Khatu Shyam ji ki Amar Katha Part 1 / खाटू श्याम ज |
| time test: statusday 08:30 | 1 | 20 | 2 | 20: Khatu Shyam Birthday Status 2026 / खाटू श्याम जन्म |
| facts art cinematic | 4 | 18.8 | 1.6 | 60: Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu |
| bhajan Short | 2 | 18.5 | 1.3 | 19: Usha Arghya Geet 2026 / Chhath Puja Song / Bhakti  |
| facts art illustrated | 2 | 10 | 3.7 | 16: Ganesh puja mein Tulsi varjit kyun? 😱 #facts / Ga |
| pov | 1 | 10 | 3.3 | 10: Reels ke liye time hai, maa ke phone ke liye? 👀 / |
| facts kyun | 3 | 9 | 1.4 | 16: Ganesh puja mein Tulsi varjit kyun? 😱 #facts / Ga |
| morning darshan | 2 | 8 | 2.4 | 13: Trinetra Ganesh Darshan, Ranthambore / त्रिनेत्र ग |
| time test: owner 22:19 | 1 | 8 | 0.8 | 8: Khatu Shyam Baba Safed Shringar Darshan / खाटू श्य |
| facts 45-65 s | 5 | 7 | 1.9 | 16: Ganesh puja mein Tulsi varjit kyun? 😱 #facts / Ga |
| long | 1 | 7 | 0.5 | 7: Chhath Surya Mandir, Parana aur Niyam / छठ सूर्य म |
| time test: statusday 07:30 | 1 | 6 | 1 | 6: Happy Dev Deepawali Kashi Status 2026 ✨ / काशी देव |
| facts ramayan | 2 | 4 | 2.5 | 4: Ramayan Tathya 2/60: Hanuman naam kaise pada? / रा |
| noon | 1 | 3 | 0.6 | 3: Karni Mata Mandir Deshnoke Katha / करणी माता मंदिर |
| evening darshan (emotional hook) | 5 | 2.8 | 0.9 | 8: Jab Himmat Tute, Salasar Balaji Darshan / जब हिम्म |
| kailash | 2 | 1.5 | 0.5 | 2: 😱 चाँद निकलने तक भूखे रहे मूषक जी! फिर गणेश जी ने |

### Retention (Shorts feed): the last 30 public Shorts, YouTube Analytics to 2026-11-30

"Kept at N s" = audienceWatchRatio at that second (share of views still watching; replays push it above 100%). Relative
retention 1.0 = like other YouTube videos of that length. "Viewed vs swiped away" is not in the API: see Studio.

| Format | Shorts (with curve) | Avg length | Avg views | Avg % viewed | Kept at 0 s | Kept at 3 s | Drop in first 3 s | End (>100 = replays) | Rel. retention at 3 s | Search % | Shorts feed % | Likes+comments+shares /100 views | Shares | Subs gained |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| status | 9 (2) | 19.3 s | 90 | 40.1% | 110.4% | 84.4% | 26.2 pts | 15.6% | 0.25 | 65.1% | 18.7% | 4.6 | 18 | 0 |
| darshan | 13 (1) | 21.1 s | 14.5 | 43.5% | 120% | 110% | 10 pts | 20% | 0.26 | 24.5% | 70.6% | 7.9 | 0 | 0 |
| owner | 1 (0) | 12 s | 36 | 74.5% | - | - | - | - | - | 0% | 96.4% | 8.3 | 0 | 0 |
| facts | 3 (0) | 36.3 s | 6.7 | 81.9% | - | - | - | - | - | 23.5% | 64.7% | 15 | 0 | 0 |
| pov | 1 (0) | 67 s | 10 | 42.3% | - | - | - | - | - | 0% | 0% | 30 | 2 | 0 |
| katha | 1 (0) | 101 s | 3 | 100% | - | - | - | - | - | 33.3% | 0% | 33.3 | 0 | 0 |
| kailash | 2 (0) | 58 s | 1 | 101.9% | - | - | - | - | - | - | - | 50 | 0 | 0 |

### Shorts of the last 7 days (2026-11-23 to 2026-11-29, YouTube Analytics to 2026-11-30)

| Short | Format | Length | Views | Engaged views | Avg % viewed | Shorts feed % | Search % |
|---|---|---|---|---|---|---|---|
| Sankat Mochan Hanuman Darshan / जब संकट आए… संकट मोचन स | darshan | 21 s | 0 | - | - | - | - |
| Ramayan Tathya 2/60: Hanuman naam kaise pada? / रामायण  | facts | 32 s | 0 | - | - | - | - |
| Pandal Se Darshan Tak / खाटू श्याम बाबा के दर्शन / Jai  | darshan | 31 s | 0 | - | - | - | - |
| Sunday Surya Dev Status / रविवार सूर्य नारायण स्टेटस वी | status | 19 s | 0 | - | - | - | - |
| Ambaji Mata Dham Darshan / अंबाजी माता धाम दर्शन | darshan | 21 s | 0 | - | - | - | - |
| 😱 गणेश जी हार मानने वाले थे! फिर माता पार्वती ने जो सु | kailash | 74 s | 0 | - | - | - | - |
| Shyam Baba Pandal Darshan / श्याम बाबा पंडाल दर्शन / Ja | darshan | 16 s | 5 | 0 | 0% | - | - |
| Saturday Shani Dev Status / शनिवार शनि महाराज स्टेटस वी | status | 18 s | 5 | 4 | 6.81% | - | - |
| Waqt Bura Ho, Mahakal Darshan / जब वक़्त बुरा हो… महाका | darshan | 33 s | 2 | 0 | 0% | 100% | 0% |
| Trinetra Ganesh Darshan, Ranthambore / त्रिनेत्र गणेश द | darshan | 30 s | 13 | 2 | 15.329999999999998% | 72.7% | 27.3% |
| Reels ke liye time hai, maa ke phone ke liye? 👀 / Ghar | pov | 67 s | 10 | 8 | 42.25% | 0% | 0% |
| Shyam Baba Jyot Aur Darshan / ज्योत और दर्शन / Jai Shre | darshan | 15 s | 19 | 5 | 38.53% | 100% | 0% |
| Sankashti Chaturthi Status 2026 🙏 / संकष्टी चतुर्थी स् | status | 19 s | 48 | 30 | 13.84% | 0% | 0% |
| Baba Ramdev ji Ramdevra Darshan / बाबा रामदेव जी रामदेव | darshan | 21 s | 20 | 6 | 20% | 5% | 95% |
| Ramayan Tathya 1/60: Pehla shlok kaise bana? / रामायण त | facts | 42 s | 4 | 1 | 100.48000000000002% | 0% | 100% |
| 😱 चाँद निकलने तक भूखे रहे मूषक जी! फिर गणेश जी ने जो क | kailash | 42 s | 2 | 1 | 101.9% | - | - |
| Baba Shyam Ka Darbar / बाबा श्याम का दरबार / Jai Shree  | owner | 12 s | 36 | 7 | 74.47% | 96.4% | 0% |
| Thursday Vishnu ji Status / गुरुवार श्री हरि स्टेटस वीड | status | 19 s | 47 | 9 | 93.38% | 96.3% | 3.7% |
| Sab Saath Chhod Dein, Mahadev Darshan / सब साथ छोड़ दें | darshan | 21 s | 1 | 0 | 0% | 0% | 0% |
| Ganesh puja mein Tulsi varjit kyun? 😱 #facts / Ganesh  | facts | 35 s | 16 | 6 | 63.36999999999999% | 73.3% | 13.3% |
| Karni Mata Mandir Deshnoke Katha / करणी माता मंदिर देशन | katha | 101 s | 3 | 1 | 100% | 0% | 33.3% |
| Shyam Baba Laal Shringar Darshan / लाल श्रृंगार दर्शन / | darshan | 13 s | 46 | 11 | 69.57% | 100% | 0% |
| Ganpati Bappa Status / गणपति बप्पा स्टेटस वीडियो | status | 27 s | 13 | 5 | 78.12% | 66.7% | 33.3% |
| Mehandipur Balaji Dham Darshan / मेहंदीपुर बालाजी धाम द | darshan | 20 s | 29 | 5 | 39.78% | 34.5% | 58.6% |
| Happy Dev Deepawali Kashi Status 2026 ✨ / काशी देव दीपा | status | 18 s | 6 | 3 | 17.13% | 33.3% | 0% |
| Khatu Shyam Gulab Shringar Darshan / गुलाब श्रृंगार दर् | darshan | 12 s | 47 | 9 | 206.55% | 87.9% | 3% |
| Happy Kartik Purnima Status 2026 ✨ / कार्तिक पूर्णिमा स | status | 18 s | 647 | 304 | 42.03% | 6.1% | 77.9% |
| Happy Dev Deepawali Status 2026 ✨ / देव दीपावली स्टेटस  | status | 18 s | 44 | 23 | 29.609999999999996% | 13.6% | 63.6% |
| Jab Himmat Tute, Salasar Balaji Darshan / जब हिम्मत टूट | darshan | 20 s | 7 | 1 | 45.45% | 71.4% | 0% |

- Totals: 1070 views, 441 engaged views; average % viewed 52.1% (mean of the Shorts).
- Top 3 by Shorts feed share (at least 10 views): 1. Shyam Baba Laal Shringar Darshan / लाल श्रृंगार दर्शन / (100% feed, 46 views, 69.57% viewed); 2. Shyam Baba Jyot Aur Darshan / ज्योत और दर्शन / Jai Shre (100% feed, 19 views, 38.53% viewed); 3. Baba Shyam Ka Darbar / बाबा श्याम का दरबार / Jai Shree  (96.4% feed, 36 views, 74.47% viewed).
- **Viewed vs swiped away** is not in the YouTube Analytics API: owner, please send the Studio number (Content -> the Short -> Analytics -> Engagement) for the top 3 above.
- **Instagram / Facebook insights** are not available through the API (the token lacks the insights permission): owner, please send a screenshot of Instagram Insights (Reels: watch time, sends/reach, likes/reach of the top 3) and the Facebook Professional Dashboard (Reels plays, last 7 days).

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 191 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 105, other question 13, जब… 12, emotional-motivational line 12.
- Formats: other 91, facts 34, katha 19, kailash 15; deities: shiv 54, krishna 33, ram 30, devi 22.
- Art: cinematic 34, real-photo 18, illustrated 10, murti-darshan 5; length: <=30 s 101, 31-60 s 36, 121-180 s 34, 61-120 s 20.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 8.2 L (6011.8x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?).
- New ideas in the banks (status "idea", citation to verify): facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho.

- Subscribers: **52** (+9 since 2026-11-09), +1 since 2026-11-23.

## Week of 2026-11-23

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 29 (4.1/day) | 23 | 87.3 | 5.1 | 10 | 806: Choti Diwali Status 2026 / छोटी दिवाली स्टेटस वीडियो #Shorts |
| After (max 3 a day) | 2026-11-10 to 2026-11-16 (7 d) | 30 (4.3/day) | 26 | 48.4 | 5.4 | 12 | 243: Chhath Usha Arghya Status 2026 / छठ उषा अर्घ्य स्टेटस वीडियो |

- Average views per Short, after vs before: **-45%** (48.4 vs 87.3).

By format, videos public 2026-11-09 to 2026-11-22 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| festival status | 17 | 204.5 | 45.3 | 953: Gopashtami Status 2026 / गोपाष्टमी स्टेटस वीडियो # |
| long | 5 | 53.6 | 5.3 | 175: Chhath Puja Geet 2026 Nonstop / 10 Chhath Geet / B |
| facts story | 1 | 49 | 8.6 | 49: Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu |
| facts 100-180 s | 1 | 49 | 8.6 | 49: Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu |
| bhajan Short | 4 | 42.3 | 5.3 | 110: Sandhya Arghya Geet 2026 / Chhath Puja Song / Bhak |
| day status | 2 | 31 | 7 | 55: Guruvar Sai Baba Status / गुरुवार साईं बाबा स्टेटस |
| bhajan | 1 | 27 | 2.8 | 27: Chhath Puja Song 2026 / Nahay Khay Kaddu Bhaat Gee |
| noon | 1 | 21 | 1.5 | 21: Govardhan Puja ki Katha / गोवर्धन पूजा की कथा #Sho |
| movie | 4 | 20.3 | 3.7 | 57: Khatu Shyam ji ki Amar Katha Part 1 / खाटू श्याम ज |
| time test: statusday 08:30 | 1 | 20 | 6.6 | 20: Khatu Shyam Birthday Status 2026 / खाटू श्याम जन्म |
| facts art cinematic | 6 | 12.5 | 2 | 49: Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu |
| morning darshan | 5 | 9.2 | 1 | 30: Deo Surya Mandir Darshan, Bihar / देव सूर्य मंदिर  |
| time test: owner 22:19 | 1 | 8 | 3.3 | 8: Khatu Shyam Baba Safed Shringar Darshan / खाटू श्य |
| evening darshan (name hook) | 6 | 6.2 | 0.9 | 12: Khatu Shyam Mandir Darshan, Sikar / खाटू श्याम मंद |
| facts kyun | 5 | 5.2 | 0.7 | 11: Chhath: Sita ji aur Draupadi ka vrat 😱 #facts / C |
| facts 45-65 s | 5 | 5.2 | 0.7 | 11: Chhath: Sita ji aur Draupadi ka vrat 😱 #facts / C |
| owner | 3 | 4.3 | 2.3 | 8: Khatu Shyam Baba Safed Shringar Darshan / खाटू श्य |
| time test: owner 07:15 | 2 | 2.5 | 1.9 | 3: Shyam Baba Ke Shringar Darshan / श्याम बाबा का श्र |
| evening darshan (emotional hook) | 1 | 1 | 0.6 | 1: Jab Koi Saath Na De, Baba Shyam Darshan / जब कोई स |

### Retention (Shorts feed): the last 30 public Shorts, YouTube Analytics to 2026-11-23

"Kept at N s" = audienceWatchRatio at that second (share of views still watching; replays push it above 100%). Relative
retention 1.0 = like other YouTube videos of that length. "Viewed vs swiped away" is not in the API: see Studio.

| Format | Shorts (with curve) | Avg length | Avg views | Avg % viewed | Kept at 0 s | Kept at 3 s | Drop in first 3 s | End (>100 = replays) | Rel. retention at 3 s | Search % | Shorts feed % | Likes+comments+shares /100 views | Shares | Subs gained |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| status | 13 (5) | 17.2 s | 206.2 | 36.1% | 125% | 97.2% | 27.8 pts | 31.6% | 0.41 | 55.3% | 29.2% | 4.1 | 70 | 2 |
| movie | 4 (0) | 119.5 s | 17.3 | 105.8% | - | - | - | - | - | 76.6% | 21.3% | 5.8 | 0 | 1 |
| facts | 4 (1) | 71.5 s | 16.8 | 48.7% | 110.5% | 105.3% | 5.3 pts | 5.3% | 0.32 | 67.2% | 24.6% | 4.5 | 0 | 0 |
| bhajan | 2 (0) | 89.5 s | 17.5 | 4.5% | - | - | - | - | - | 77.3% | 0% | 0 | 0 | 0 |
| darshan | 7 (0) | 20.6 s | 1.6 | 63.5% | - | - | - | - | - | 37.5% | 62.5% | 9.1 | 0 | 0 |

### Shorts of the last 7 days (2026-11-16 to 2026-11-22, YouTube Analytics to 2026-11-23)

| Short | Format | Length | Views | Engaged views | Avg % viewed | Shorts feed % | Search % |
|---|---|---|---|---|---|---|---|
| Happy Vaikuntha Chaturdashi Status 2026 ✨ / वैकुंठ चतुर | status | 18 s | 0 | - | - | - | - |
| Rani Sati Dadi Mandir Darshan / रानी सती दादी मंदिर दर् | darshan | 20 s | 0 | - | - | - | - |
| Shyam Baba Ke Shringar Darshan / श्याम बाबा का श्रृंगार | darshan | 19 s | 0 | - | - | - | - |
| Ravi Pradosh Vrat Status 2026 🙏 / रवि प्रदोष व्रत स्टे | status | 21 s | 0 | - | - | - | - |
| Jab Koi Saath Na De, Baba Shyam Darshan / जब कोई साथ न  | darshan | 21 s | 0 | - | - | - | - |
| Dwarkadhish Mandir Darshan, Dwarka / द्वारकाधीश मंदिर द | darshan | 28 s | 1 | 1 | 91.82% | - | - |
| Khatu Shyam Baba Darshan / खाटू श्याम बाबा के दर्शन / J | darshan | 23 s | 2 | 2 | 46.43% | - | - |
| Tulsi Vivah Status 2026 / तुलसी विवाह स्टेटस वीडियो | status | 16 s | 4 | 3 | 18.1% | - | - |
| Khatu Shyam Baba Safed Shringar Darshan / खाटू श्याम बा | darshan | 19 s | 8 | 2 | 52.37% | 62.5% | 37.5% |
| Khatu Shyam Birthday Status 2026 / खाटू श्याम जन्मदिन स | status | 15 s | 20 | 14 | 13.33% | 0% | 0% |
| Khatu Shyam ji ki Amar Katha Part 4 / खाटू श्याम जन्मोत | movie | 109 s | 2 | 1 | 2.66% | 0% | 100% |
| Dev Uthani Ekadashi Status 2026 / देवउठनी एकादशी स्टेटस | status | 16 s | 954 | 223 | 43.52% | 1.9% | 81.5% |
| Khatu Shyam Janmotsav Status 2026 / खाटू श्याम जन्मोत्स | status | 15 s | 134 | 54 | 10.55% | 10.4% | 75.4% |
| Khatu Shyam ji ki Amar Katha Part 3 / बर्बरीक का शीश दा | movie | 115 s | 7 | 4 | 29.07% | 0% | 83.3% |
| Guruvar Sai Baba Status / गुरुवार साईं बाबा स्टेटस वीडि | status | 16 s | 55 | 24 | 38.72% | 42.9% | 14.3% |
| Shyam Baba Janmotsav Status 2026 / श्याम बाबा जन्मोत्सव | status | 16 s | 23 | 9 | 30.86% | 21.7% | 52.2% |
| Khatu Shyam ji ki Amar Katha Part 2 / खाटू श्याम जी की  | movie | 126 s | 13 | 4 | 29.23% | 0% | 100% |
| Akshaya Navami Status 2026 / अक्षय नवमी स्टेटस वीडियो | status | 16 s | 263 | 135 | 57.2% | 6.1% | 81.8% |
| Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu Shya | facts | 121 s | 45 | 21 | 39.93% | 29.5% | 65.9% |
| Khatu Shyam ji ki Amar Katha Part 1 / खाटू श्याम जी की  | movie | 128 s | 47 | 13 | 362.16% | 31.3% | 68.8% |
| Gopashtami Status 2026 / गोपाष्टमी स्टेटस वीडियो | status | 19 s | 953 | 423 | 47.76% | 2.7% | 65.2% |
| Chhath Parana Geet 2026 / Chhathi Maiya Dhanyavad Song  | bhajan | 89 s | 16 | 5 | 5.71% | 0% | 81.3% |
| Usha Arghya Geet 2026 / Chhath Puja Song / Bhakti Geet  | bhajan | 90 s | 19 | 6 | 3.2199999999999998% | 0% | 66.7% |
| Chhathi Maiya ko Chhathi kyun kehte 😱 #facts / Chhath  | facts | 51 s | 6 | 4 | 81% | 0% | 80% |
| Chhath: doobte Suraj ko arghya kyun 😱 #facts / Chhath  | facts | 60 s | 5 | 3 | 25.53% | 0% | 0% |
| Chhathi Maiya Status 2026 / छठी मैया स्टेटस वीडियो | status | 18 s | 31 | 15 | 56.879999999999995% | 0% | 100% |

- Totals: 2608 views, 966 engaged views; average % viewed 51.7% (mean of the Shorts).
- Top 3 by Shorts feed share (at least 10 views): 1. Guruvar Sai Baba Status / गुरुवार साईं बाबा स्टेटस वीडि (42.9% feed, 55 views, 38.72% viewed); 2. Khatu Shyam ji ki Amar Katha Part 1 / खाटू श्याम जी की  (31.3% feed, 47 views, 362.16% viewed); 3. Khatu Shyam ke 5 naam ka rahasya 😱 #facts / Khatu Shya (29.5% feed, 45 views, 39.93% viewed).
- **Viewed vs swiped away** is not in the YouTube Analytics API: owner, please send the Studio number (Content -> the Short -> Analytics -> Engagement) for the top 3 above.
- **Instagram / Facebook insights** are not available through the API (the token lacks the insights permission): owner, please send a screenshot of Instagram Insights (Reels: watch time, sends/reach, likes/reach of the top 3) and the Facebook Professional Dashboard (Reels plays, last 7 days).

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 143 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 78, emotional-motivational line 15, रहस्य / secret 11, जब… 8.
- Formats: other 67, katha 26, facts 21, loop 17; deities: krishna 31, hanuman 28, shiv 27, ram 26.
- Art: cinematic 38, real-photo 10, illustrated 6, cartoon-3d 6; length: <=30 s 73, 31-60 s 33, 121-180 s 25, 61-120 s 12.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle); "जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय" 9.0 L (876.2x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau.

- Subscribers: **51** (+8 since 2026-11-09), +4 since 2026-11-16.

## Week of 2026-11-16

| Window | Dates | Uploads | Shorts | Avg views/Short | Avg views/Short/day of age | Shorts with <=15 views | Best Short |
|---|---|---|---|---|---|---|---|
| Before (3-6 a day) | 2026-11-02 to 2026-11-08 (7 d) | 29 (4.1/day) | 23 | 86.4 | 8.5 | 11 | 802: Choti Diwali Status 2026 / छोटी दिवाली स्टेटस वीडियो #Shorts |
| After (max 3 a day) | 2026-11-10 to 2026-11-15 (6 d) | 24 (4/day) | 21 | 54.6 | 30.9 | 10 | 238: Chhath Usha Arghya Status 2026 / छठ उषा अर्घ्य स्टेटस वीडियो |

- Average views per Short, after vs before: **-37%** (54.6 vs 86.4). The after window is still partial (to 2026-11-15).

By format, videos public 2026-11-02 to 2026-11-15 (facts variant / art / length, loop vs veer and the evening hook A/B are rows of their own):

| Format | Videos | Avg views | Avg views/day of age | Best |
|---|---|---|---|---|
| other | 47 | 67.4 | 18.1 | 802: Choti Diwali Status 2026 / छोटी दिवाली स्टेटस वीडि |
| long | 10 | 31.6 | 10.2 | 171: Chhath Puja Geet 2026 Nonstop / 10 Chhath Geet / B |

### What's working outside (viral radar, last 7 days; automation/viral-radar.md)

- 13 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 9, listicle 2, emotional-motivational line 1, संत / लोक देवता चमत्कार 1.
- Formats: katha 6, other 3, facts 2, darshan 1; deities: ram 7, krishna 3, devi 2, shiv 1.
- Art: real-photo 4, cinematic 2, text-card 1, murti-darshan 1; length: <=30 s 7, 31-60 s 3, 121-180 s 2, 61-120 s 1.
- Best: "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts" 31.3 L (957.8x, name / plain); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 22.9 L (869.8x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata.

- Subscribers: **47** (+4 since 2026-11-09), +4 since 2026-11-09.

## Daily darshan series

Three EXTRA Shorts a day from 1 Dec 2026 (owner, 30 Nov 2026; scripts/daily-darshan.mjs): Khatu Shyam ji 06:30 (real pandal stills), Rani Sati Dadi 08:30 and Dhandhan / Tida Gela Dadi 10:30 IST (AI picture banks). Missed (caught up the same day) or failed Shorts are listed here, newest first.
