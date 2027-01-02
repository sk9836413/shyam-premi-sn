# Viral Radar

Which devotional Shorts are TRULY viral in India each week, and why (scripts/viral-radar.mjs, workflow
.github/workflows/viral-radar.yml, owner 15 Nov 2026). Per-run data: automation/viral-radar/<date>.json.

- Filter: views >= 1.0 L (or >= 30k within 3 days) AND >= 5x the median of the
  channel's other recent Shorts (min 3); likely reuploads (tiny / new channel, random topics, spammy title) skipped.
- Quota: sweep (Monday) 8 searches ~838 units, other days 2 searches ~212 units;
  ~2110 units a week, never more than 900 a day (the project has 10,000/day shared with ~1,600 per upload).
- Ideas go into the banks as "status": "idea" with a citation to verify (`node scripts/topic-banks.mjs promote`).
  Our own words only: titles and scripts of other channels are never copied.

## Week of 2027-01-02

Runs: 2026-12-27 daily, 2026-12-28 sweep, 2026-12-29 daily, 2026-12-30 daily, 2026-12-31 daily, 2027-01-01 daily, 2027-01-02 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9533 | 5.1 d | 26 s | name / plain | darshan | shiv | murti-darshan: giant stone foot of a statue, monk prostrate  |
| 2 | [Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna Love Story](https://youtube.com/shorts/jv-ZmUAWaC4) | @priyasuneel ki duniya 😍 | 36.1 L | 5184.7 | 7.2 d | 21 s | emotional-motivational line | katha | krishna | cinematic: two figures by a campfire, crying woman, dusk vil |
| 3 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.4 | 7 d | 26 s | जब… | katha | hanuman | cinematic: monkey-Hanuman hugging a Shivling by a waterfall, |
| 4 | [हनुमान जी की कृपा मिलने वाली है 🙏 नाम का पहला अक्षर देखिए / Jai Hanum](https://youtube.com/shorts/drJv6EtY-gI) | Bhakti 555 Shakti | 29.8 L | 2735.1 | 6.4 d | 37 s | listicle | veer | hanuman | illustrated: cartoon Hanuman in a sunburst, big Hindi number |
| 5 | [राधे कृष्णा की जोड़ी 💕😎 #love #viral #laddugopal #radhakrishna #bhak](https://youtube.com/shorts/vkMxrPJYGtc) | 🕉️ देव स्वर संसार 🎵 | 18.9 L | 2644.7 | 5.1 d | 21 s | name / plain | other | krishna | cinematic: two child Radha-Krishna figures, petals falling,  |
| 6 | [जहां पर कृपा राम कीही #song #nature 🙏🔱🌺💝🌹🙏🔱🙏💖🌹💞💝](https://youtube.com/shorts/YUcvUFMDFQ4) | Shiva Kumar342 | 36.9 L | 2166 | 4 d | 21 s | strange visual ("X क्या कर रहे हैं? 😱") | loop | ram | cinematic: Ram statue standing in water, fish and lotus over |
| 7 | [नन्हे भक्त की अनोखी भक्ति… #mahadev #bholenath #harharmahadev #mahakal](https://youtube.com/shorts/iTTLDO79zyA) | Chauhan Lakshank | 25.8 L | 1953.6 | 3.6 d | 15 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | cinematic: AI cinematic: baby elephant pours flowers over a  |
| 8 | [har har Mahadev 💐💐💐💐😍🌺🌺🌹🌹🌺🌺😍](https://youtube.com/shorts/PZuKRFKiz0o) | ai studio 0001 | 37.2 L | 1659.7 | 6.9 d | 10 s | name / plain | loop | shiv | cinematic: centre Shiv with two women in red saree, Himalaya |
| 9 | [जब शक्ति ने छुआ महादेव का त्रिशूल, तो पूरी सृष्टि ने देखी शिवशक्ति की ](https://youtube.com/shorts/CdnRc0grUYs) | गीत भक्ति धारा | 11.5 L | 1597.8 | 3.9 d | 25 s | जब… | katha | shiv | cinematic: child Ganesh holding a trishul, Shiva behind him  |
| 10 | [जब बाली ने हनुमान जी को ललकारा! 😱🚩 / Bali vs Hanuman](https://youtube.com/shorts/Ni0DdpkwQDw) |  Dev Aagman | 19.9 L | 1439.1 | 5 d | 150 s | जब… | katha | hanuman | cinematic: three vertical panels: Hanuman face to face with  |

### What's working

- 126 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 58, other question 13, जब… 10, strange visual ("X क्या कर रहे हैं? 😱") 10.
- Formats: other 44, katha 30, facts 18, loop 16; deities: ram 28, shiv 26, krishna 20, hanuman 17.
- Art: cinematic 39, illustrated 15, real-photo 13, cartoon-3d 4; length: <=30 s 58, 31-60 s 25, 61-120 s 24, 121-180 s 19.
- Best: "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9533x, name / plain); "Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna " 36.1 L (5184.7x, emotional-motivational line); "जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Ha" 13.3 L (4768.4x, जब…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle, facts:radar-rameshwaram-hanuman-shivling, facts:radar-omkareshwar-om-aakar, facts:radar-ganesh-vakratund-kyon, kailash:radar-ganesh-pathshala-pehla-din, pov:radar-bade-jo-karte, facts:radar-krishna-mitti-brahmand, facts:radar-ahilya-charan-shila, kailash:radar-parvati-pehli-jhaadu, pov:radar-intezaar-dhairya, facts:radar-shani-pair-kyun-toota, facts:radar-durga-aankh-aakhir-mein, facts:radar-garud-ghamand-toda, kailash:radar-bijli-gul-kailash, facts:radar-girnar-dattatreya, facts:radar-janjgir-adhoora-mandir, facts:radar-ulti-hanuman-murti, kailash:radar-purana-diya-kailash, pov:radar-akhir-mein-kya-saath, facts:radar-kagbhushundi-kaun, facts:radar-akshauhini-kya, facts:radar-ram-janm-yagya, kailash:radar-atithi-bhikshu-kailash, pov:radar-ghalatfehmi-kshama, facts:radar-shiv-teesri-aankh, facts:radar-shiv-pashupati-naam, facts:radar-somvar-vrat-kyun, kailash:radar-mor-mushak-rooth, pov:radar-raat-mujhe-yaad.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Bengali Bhomra By Sanchita: "Cute Hanuman Ji Making With Super Clay #hanumanji #hanuman #" 37.5 L (channel median 27.3 L)
- Krishna Marg: "जब नंदी ने स्कूल जाने से महादेव और माता पार्वती को मना कर दि" 5.9 L (channel median 1.2 L)
- Priyansh Shukla: "जब महाभारत में श्री कृष्ण ने दुल्हन बनकर की थी शादी! 😱  #fa" 1.7 L (channel median 7.5 L)
- Parthona VFX: "Radha Krishna Holi special" 18.7 L (channel median 5.1 L)
- video maker: "artist meking #mata rani mitti murti meking #* shorts video�" 16.7 L (channel median 8.0 L)
- Divy Aradhna Bhakti: "Durga Mata Chalisa Superfast With Lyrics 3 Minutes | दुर्गा " 3.6 L (channel median 100k)
- Jyoti Official Club: "Mahima mata rani ki 🌺🙏#shorts #ytshorts #bhakti #entertain" 1.3 L (channel median 40k)
- Decent Bhaskar: "महाभारत के इन सबूतों को देखकर आपके होश उड़ जायेंगे 😱 #shorts" 3.2 L (channel median 2.2 L)

## Week of 2027-01-01

Runs: 2026-12-26 daily, 2026-12-27 daily, 2026-12-28 sweep, 2026-12-29 daily, 2026-12-30 daily, 2026-12-31 daily, 2027-01-01 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9533 | 5.1 d | 26 s | name / plain | darshan | shiv | murti-darshan: giant stone foot of a statue, monk prostrate  |
| 3 | [Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna Love Story](https://youtube.com/shorts/jv-ZmUAWaC4) | @priyasuneel ki duniya 😍 | 36.1 L | 5184.7 | 7.2 d | 21 s | emotional-motivational line | katha | krishna | cinematic: two figures by a campfire, crying woman, dusk vil |
| 4 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.4 | 7 d | 26 s | जब… | katha | hanuman | cinematic: monkey-Hanuman hugging a Shivling by a waterfall, |
| 5 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 6 | [हनुमान जी की कृपा मिलने वाली है 🙏 नाम का पहला अक्षर देखिए / Jai Hanum](https://youtube.com/shorts/drJv6EtY-gI) | Bhakti 555 Shakti | 29.8 L | 2735.1 | 6.4 d | 37 s | listicle | veer | hanuman | illustrated: cartoon Hanuman in a sunburst, big Hindi number |
| 7 | [राधे कृष्णा की जोड़ी 💕😎 #love #viral #laddugopal #radhakrishna #bhak](https://youtube.com/shorts/vkMxrPJYGtc) | 🕉️ देव स्वर संसार 🎵 | 18.9 L | 2644.7 | 5.1 d | 21 s | name / plain | other | krishna | cinematic: two child Radha-Krishna figures, petals falling,  |
| 8 | [जहां पर कृपा राम कीही #song #nature 🙏🔱🌺💝🌹🙏🔱🙏💖🌹💞💝](https://youtube.com/shorts/YUcvUFMDFQ4) | Shiva Kumar342 | 36.9 L | 2166 | 4 d | 21 s | strange visual ("X क्या कर रहे हैं? 😱") | loop | ram | cinematic: Ram statue standing in water, fish and lotus over |
| 9 | [har har Mahadev 💐💐💐💐😍🌺🌺🌹🌹🌺🌺😍](https://youtube.com/shorts/PZuKRFKiz0o) | ai studio 0001 | 37.2 L | 1659.7 | 6.9 d | 10 s | name / plain | loop | shiv | cinematic: centre Shiv with two women in red saree, Himalaya |
| 10 | [जब शक्ति ने छुआ महादेव का त्रिशूल, तो पूरी सृष्टि ने देखी शिवशक्ति की ](https://youtube.com/shorts/CdnRc0grUYs) | गीत भक्ति धारा | 11.5 L | 1597.8 | 3.9 d | 25 s | जब… | katha | shiv | cinematic: child Ganesh holding a trishul, Shiva behind him  |

### What's working

- 120 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 58, other question 11, strange visual ("X क्या कर रहे हैं? 😱") 10, जब… 9.
- Formats: other 40, katha 31, facts 19, loop 16; deities: ram 30, hanuman 22, krishna 21, devi 13.
- Art: cinematic 36, illustrated 15, real-photo 10, cartoon-3d 3; length: <=30 s 57, 61-120 s 24, 31-60 s 21, 121-180 s 18.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9533x, name / plain); "Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna " 36.1 L (5184.7x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle, facts:radar-rameshwaram-hanuman-shivling, facts:radar-omkareshwar-om-aakar, facts:radar-ganesh-vakratund-kyon, kailash:radar-ganesh-pathshala-pehla-din, pov:radar-bade-jo-karte, facts:radar-krishna-mitti-brahmand, facts:radar-ahilya-charan-shila, kailash:radar-parvati-pehli-jhaadu, pov:radar-intezaar-dhairya, facts:radar-shani-pair-kyun-toota, facts:radar-durga-aankh-aakhir-mein, facts:radar-garud-ghamand-toda, kailash:radar-bijli-gul-kailash, facts:radar-girnar-dattatreya, facts:radar-janjgir-adhoora-mandir, facts:radar-ulti-hanuman-murti, kailash:radar-purana-diya-kailash, pov:radar-akhir-mein-kya-saath, facts:radar-kagbhushundi-kaun, facts:radar-akshauhini-kya, facts:radar-ram-janm-yagya, kailash:radar-atithi-bhikshu-kailash, pov:radar-ghalatfehmi-kshama.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Kaalchakra Edits: "कैसे श्रीकृष्ण ने बचाई भीम की जान?  | Kaalchakra Edits | #sa" 4.0 L (channel median 2.8 L)
- Priyansh Shukla: "जब महाभारत में श्री कृष्ण ने दुल्हन बनकर की थी शादी! 😱  #fa" 1.6 L (channel median 7.5 L)
- Bengali Bhomra By Sanchita: "Cute Hanuman Ji Making With Super Clay #hanumanji #hanuman #" 37.5 L (channel median 27.3 L)
- Krishna Marg: "जब नंदी ने स्कूल जाने से महादेव और माता पार्वती को मना कर दि" 5.9 L (channel median 1.2 L)
- Parthona VFX: "Radha Krishna Holi special" 18.7 L (channel median 5.1 L)
- video maker: "artist meking #mata rani mitti murti meking #* shorts video�" 16.7 L (channel median 8.0 L)
- Divy Aradhna Bhakti: "Durga Mata Chalisa Superfast With Lyrics 3 Minutes | दुर्गा " 3.6 L (channel median 100k)
- Jyoti Official Club: "Mahima mata rani ki 🌺🙏#shorts #ytshorts #bhakti #entertain" 1.3 L (channel median 40k)

## Week of 2026-12-31

Runs: 2026-12-25 daily, 2026-12-26 daily, 2026-12-27 daily, 2026-12-28 sweep, 2026-12-29 daily, 2026-12-30 daily, 2026-12-31 daily; quota used 2345 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9533 | 5.1 d | 26 s | name / plain | darshan | shiv | murti-darshan: giant stone foot of a statue, monk prostrate  |
| 3 | [Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna Love Story](https://youtube.com/shorts/jv-ZmUAWaC4) | @priyasuneel ki duniya 😍 | 36.1 L | 5184.7 | 7.2 d | 21 s | emotional-motivational line | katha | krishna | cinematic: two figures by a campfire, crying woman, dusk vil |
| 4 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.4 | 7 d | 26 s | जब… | katha | hanuman | cinematic: monkey-Hanuman hugging a Shivling by a waterfall, |
| 5 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 6 | [हनुमान जी की कृपा मिलने वाली है 🙏 नाम का पहला अक्षर देखिए / Jai Hanum](https://youtube.com/shorts/drJv6EtY-gI) | Bhakti 555 Shakti | 29.8 L | 2735.1 | 6.4 d | 37 s | listicle | veer | hanuman | illustrated: cartoon Hanuman in a sunburst, big Hindi number |
| 7 | [राधे कृष्णा की जोड़ी 💕😎 #love #viral #laddugopal #radhakrishna #bhak](https://youtube.com/shorts/vkMxrPJYGtc) | 🕉️ देव स्वर संसार 🎵 | 18.9 L | 2644.7 | 5.1 d | 21 s | name / plain | other | krishna | cinematic: two child Radha-Krishna figures, petals falling,  |
| 8 | [जहां पर कृपा राम कीही #song #nature 🙏🔱🌺💝🌹🙏🔱🙏💖🌹💞💝](https://youtube.com/shorts/YUcvUFMDFQ4) | Shiva Kumar342 | 36.9 L | 2166 | 4 d | 21 s | strange visual ("X क्या कर रहे हैं? 😱") | loop | ram | cinematic: Ram statue standing in water, fish and lotus over |
| 9 | [har har Mahadev 💐💐💐💐😍🌺🌺🌹🌹🌺🌺😍](https://youtube.com/shorts/PZuKRFKiz0o) | ai studio 0001 | 37.2 L | 1659.7 | 6.9 d | 10 s | name / plain | loop | shiv | cinematic: centre Shiv with two women in red saree, Himalaya |
| 10 | [जब शक्ति ने छुआ महादेव का त्रिशूल, तो पूरी सृष्टि ने देखी शिवशक्ति की ](https://youtube.com/shorts/CdnRc0grUYs) | गीत भक्ति धारा | 11.5 L | 1597.8 | 3.9 d | 25 s | जब… | katha | shiv | cinematic: child Ganesh holding a trishul, Shiva behind him  |

### What's working

- 114 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 52, other question 11, strange visual ("X क्या कर रहे हैं? 😱") 10, listicle 10.
- Formats: other 34, katha 29, facts 22, loop 15; deities: ram 24, hanuman 19, krishna 19, devi 15.
- Art: cinematic 34, illustrated 15, real-photo 9, murti-darshan 2; length: <=30 s 56, 61-120 s 21, 121-180 s 20, 31-60 s 17.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9533x, name / plain); "Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna " 36.1 L (5184.7x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle, facts:radar-rameshwaram-hanuman-shivling, facts:radar-omkareshwar-om-aakar, facts:radar-ganesh-vakratund-kyon, kailash:radar-ganesh-pathshala-pehla-din, pov:radar-bade-jo-karte, facts:radar-krishna-mitti-brahmand, facts:radar-ahilya-charan-shila, kailash:radar-parvati-pehli-jhaadu, pov:radar-intezaar-dhairya, facts:radar-shani-pair-kyun-toota, facts:radar-durga-aankh-aakhir-mein, facts:radar-garud-ghamand-toda, kailash:radar-bijli-gul-kailash, facts:radar-girnar-dattatreya, facts:radar-janjgir-adhoora-mandir, facts:radar-ulti-hanuman-murti, kailash:radar-purana-diya-kailash, pov:radar-akhir-mein-kya-saath.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Kaalchakra Edits: "कैसे श्रीकृष्ण ने बचाई भीम की जान?  | Kaalchakra Edits | #sa" 4.0 L (channel median 2.8 L)
- Priyansh Shukla: "जब महाभारत में श्री कृष्ण ने दुल्हन बनकर की थी शादी! 😱  #fa" 1.6 L (channel median 7.5 L)
- Bengali Bhomra By Sanchita: "Cute Hanuman Ji Making With Super Clay #hanumanji #hanuman #" 37.5 L (channel median 27.3 L)
- Krishna Marg: "जब नंदी ने स्कूल जाने से महादेव और माता पार्वती को मना कर दि" 5.9 L (channel median 1.2 L)
- Parthona VFX: "Radha Krishna Holi special" 18.7 L (channel median 5.1 L)
- video maker: "artist meking #mata rani mitti murti meking #* shorts video�" 16.7 L (channel median 8.0 L)
- Divy Aradhna Bhakti: "Durga Mata Chalisa Superfast With Lyrics 3 Minutes | दुर्गा " 3.6 L (channel median 100k)
- Jyoti Official Club: "Mahima mata rani ki 🌺🙏#shorts #ytshorts #bhakti #entertain" 1.3 L (channel median 40k)

## Week of 2026-12-30

Runs: 2026-12-24 daily, 2026-12-25 daily, 2026-12-26 daily, 2026-12-27 daily, 2026-12-28 sweep, 2026-12-29 daily, 2026-12-30 daily; quota used 2361 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9533 | 5.1 d | 26 s | name / plain | darshan | shiv | murti-darshan: giant stone foot of a statue, monk prostrate  |
| 3 | [Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna Love Story](https://youtube.com/shorts/jv-ZmUAWaC4) | @priyasuneel ki duniya 😍 | 36.1 L | 5184.7 | 7.2 d | 21 s | emotional-motivational line | katha | krishna | cinematic: two figures by a campfire, crying woman, dusk vil |
| 4 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.4 | 7 d | 26 s | जब… | katha | hanuman | cinematic: monkey-Hanuman hugging a Shivling by a waterfall, |
| 5 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 6 | [हनुमान जी की कृपा मिलने वाली है 🙏 नाम का पहला अक्षर देखिए / Jai Hanum](https://youtube.com/shorts/drJv6EtY-gI) | Bhakti 555 Shakti | 29.8 L | 2735.1 | 6.4 d | 37 s | listicle | veer | hanuman | illustrated: cartoon Hanuman in a sunburst, big Hindi number |
| 7 | [राधे कृष्णा की जोड़ी 💕😎 #love #viral #laddugopal #radhakrishna #bhak](https://youtube.com/shorts/vkMxrPJYGtc) | 🕉️ देव स्वर संसार 🎵 | 18.9 L | 2644.7 | 5.1 d | 21 s | name / plain | other | krishna | cinematic: two child Radha-Krishna figures, petals falling,  |
| 8 | [जहां पर कृपा राम कीही #song #nature 🙏🔱🌺💝🌹🙏🔱🙏💖🌹💞💝](https://youtube.com/shorts/YUcvUFMDFQ4) | Shiva Kumar342 | 36.9 L | 2166 | 4 d | 21 s | strange visual ("X क्या कर रहे हैं? 😱") | loop | ram | cinematic: Ram statue standing in water, fish and lotus over |
| 9 | [har har Mahadev 💐💐💐💐😍🌺🌺🌹🌹🌺🌺😍](https://youtube.com/shorts/PZuKRFKiz0o) | ai studio 0001 | 37.2 L | 1659.7 | 6.9 d | 10 s | name / plain | loop | shiv | cinematic: centre Shiv with two women in red saree, Himalaya |
| 10 | [जब शक्ति ने छुआ महादेव का त्रिशूल, तो पूरी सृष्टि ने देखी शिवशक्ति की ](https://youtube.com/shorts/CdnRc0grUYs) | गीत भक्ति धारा | 11.5 L | 1597.8 | 3.9 d | 25 s | जब… | katha | shiv | cinematic: child Ganesh holding a trishul, Shiva behind him  |

### What's working

- 130 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 64, listicle 11, other question 11, emotional-motivational line 9.
- Formats: other 46, katha 33, facts 19, loop 15; deities: devi 32, ram 25, hanuman 19, krishna 17.
- Art: cinematic 35, real-photo 14, illustrated 11, cartoon-3d 3; length: <=30 s 64, 121-180 s 23, 31-60 s 22, 61-120 s 21.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9533x, name / plain); "Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna " 36.1 L (5184.7x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle, facts:radar-rameshwaram-hanuman-shivling, facts:radar-omkareshwar-om-aakar, facts:radar-ganesh-vakratund-kyon, kailash:radar-ganesh-pathshala-pehla-din, pov:radar-bade-jo-karte, facts:radar-krishna-mitti-brahmand, facts:radar-ahilya-charan-shila, kailash:radar-parvati-pehli-jhaadu, pov:radar-intezaar-dhairya, facts:radar-shani-pair-kyun-toota, facts:radar-durga-aankh-aakhir-mein, facts:radar-garud-ghamand-toda, kailash:radar-bijli-gul-kailash.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त || भैंस को ये " 1.5 L (channel median 88k)
- Kaalchakra Edits: "कैसे श्रीकृष्ण ने बचाई भीम की जान?  | Kaalchakra Edits | #sa" 4.0 L (channel median 2.8 L)
- Priyansh Shukla: "जब महाभारत में श्री कृष्ण ने दुल्हन बनकर की थी शादी! 😱  #fa" 1.6 L (channel median 7.5 L)
- Bengali Bhomra By Sanchita: "Cute Hanuman Ji Making With Super Clay #hanumanji #hanuman #" 37.5 L (channel median 27.3 L)
- Krishna Marg: "जब नंदी ने स्कूल जाने से महादेव और माता पार्वती को मना कर दि" 5.9 L (channel median 1.2 L)
- Parthona VFX: "Radha Krishna Holi special" 18.7 L (channel median 5.1 L)
- video maker: "artist meking #mata rani mitti murti meking #* shorts video�" 16.7 L (channel median 8.0 L)
- Divy Aradhna Bhakti: "Durga Mata Chalisa Superfast With Lyrics 3 Minutes | दुर्गा " 3.6 L (channel median 100k)

## Week of 2026-12-29

Runs: 2026-12-23 daily, 2026-12-24 daily, 2026-12-25 daily, 2026-12-26 daily, 2026-12-27 daily, 2026-12-28 sweep, 2026-12-29 daily; quota used 2361 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9533 | 5.1 d | 26 s | name / plain | darshan | shiv | murti-darshan: giant stone foot of a statue, monk prostrate  |
| 3 | [Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna Love Story](https://youtube.com/shorts/jv-ZmUAWaC4) | @priyasuneel ki duniya 😍 | 36.1 L | 5184.7 | 7.2 d | 21 s | emotional-motivational line | katha | krishna | cinematic: two figures by a campfire, crying woman, dusk vil |
| 4 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 5 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.4 | 7 d | 26 s | जब… | katha | hanuman | cinematic: monkey-Hanuman hugging a Shivling by a waterfall, |
| 6 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 7 | [हनुमान जी की कृपा मिलने वाली है 🙏 नाम का पहला अक्षर देखिए / Jai Hanum](https://youtube.com/shorts/drJv6EtY-gI) | Bhakti 555 Shakti | 29.8 L | 2735.1 | 6.4 d | 37 s | listicle | veer | hanuman | illustrated: cartoon Hanuman in a sunburst, big Hindi number |
| 8 | [राधे कृष्णा की जोड़ी 💕😎 #love #viral #laddugopal #radhakrishna #bhak](https://youtube.com/shorts/vkMxrPJYGtc) | 🕉️ देव स्वर संसार 🎵 | 18.9 L | 2644.7 | 5.1 d | 21 s | name / plain | other | krishna | cinematic: two child Radha-Krishna figures, petals falling,  |
| 9 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 10 | [जहां पर कृपा राम कीही #song #nature 🙏🔱🌺💝🌹🙏🔱🙏💖🌹💞💝](https://youtube.com/shorts/YUcvUFMDFQ4) | Shiva Kumar342 | 36.9 L | 2166 | 4 d | 21 s | strange visual ("X क्या कर रहे हैं? 😱") | loop | ram | cinematic: Ram statue standing in water, fish and lotus over |

### What's working

- 138 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 81, listicle 10, strange visual ("X क्या कर रहे हैं? 😱") 8, other question 8.
- Formats: other 52, katha 33, facts 20, loop 17; deities: ram 34, krishna 32, devi 20, hanuman 18.
- Art: cinematic 36, illustrated 9, real-photo 8, cartoon-3d 3; length: <=30 s 77, 31-60 s 23, 61-120 s 20, 121-180 s 18.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9533x, name / plain); "Jodi Ho To Aisi Ho, Radhe Shyam Jaisi Ho ❤️ / Radha Krishna " 36.1 L (5184.7x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle, facts:radar-rameshwaram-hanuman-shivling, facts:radar-omkareshwar-om-aakar, facts:radar-ganesh-vakratund-kyon, kailash:radar-ganesh-pathshala-pehla-din, pov:radar-bade-jo-karte, facts:radar-krishna-mitti-brahmand, facts:radar-ahilya-charan-shila, kailash:radar-parvati-pehli-jhaadu, pov:radar-intezaar-dhairya.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "When You Marry Krishna 😂❤️ | Radha Krishna Husband Wife Com" 77.8 L (channel median 17.9 L)
- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त || भैंस को ये " 1.5 L (channel median 88k)
- Kaalchakra Edits: "कैसे श्रीकृष्ण ने बचाई भीम की जान?  | Kaalchakra Edits | #sa" 4.0 L (channel median 2.8 L)
- Priyansh Shukla: "जब महाभारत में श्री कृष्ण ने दुल्हन बनकर की थी शादी! 😱  #fa" 1.6 L (channel median 7.5 L)
- Bengali Bhomra By Sanchita: "Cute Hanuman Ji Making With Super Clay #hanumanji #hanuman #" 37.5 L (channel median 27.3 L)
- Krishna Marg: "जब नंदी ने स्कूल जाने से महादेव और माता पार्वती को मना कर दि" 5.9 L (channel median 1.2 L)
- Parthona VFX: "Radha Krishna Holi special" 18.7 L (channel median 5.1 L)

## Week of 2026-12-28

Runs: 2026-12-22 daily, 2026-12-23 daily, 2026-12-24 daily, 2026-12-25 daily, 2026-12-26 daily, 2026-12-27 daily, 2026-12-28 sweep; quota used 2361 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9533 | 5.1 d | 26 s | name / plain | darshan | shiv | murti-darshan: giant stone foot of a statue, monk prostrate  |
| 3 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 4 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.4 | 7 d | 26 s | जब… | katha | hanuman | cinematic: monkey-Hanuman hugging a Shivling by a waterfall, |
| 5 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 6 | [हनुमान जी की कृपा मिलने वाली है 🙏 नाम का पहला अक्षर देखिए / Jai Hanum](https://youtube.com/shorts/drJv6EtY-gI) | Bhakti 555 Shakti | 29.8 L | 2735.1 | 6.4 d | 37 s | listicle | veer | hanuman | illustrated: cartoon Hanuman in a sunburst, big Hindi number |
| 7 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 8 | [जहां पर कृपा राम कीही #song #nature 🙏🔱🌺💝🌹🙏🔱🙏💖🌹💞💝](https://youtube.com/shorts/YUcvUFMDFQ4) | Shiva Kumar342 | 36.9 L | 2166 | 4 d | 21 s | strange visual ("X क्या कर रहे हैं? 😱") | loop | ram | cinematic: Ram statue standing in water, fish and lotus over |
| 9 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 45.4 L | 2065.3 | 5.1 d | 11 s | name / plain | other | krishna | cinematic: three vertical panels: smiling Radha in red-gold  |
| 10 | [har har Mahadev 💐💐💐💐😍🌺🌺🌹🌹🌺🌺😍](https://youtube.com/shorts/PZuKRFKiz0o) | ai studio 0001 | 37.2 L | 1659.7 | 6.9 d | 10 s | name / plain | loop | shiv | cinematic: centre Shiv with two women in red saree, Himalaya |

### What's working

- 133 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 71, strange visual ("X क्या कर रहे हैं? 😱") 9, listicle 9, other question 9.
- Formats: other 56, facts 23, katha 22, loop 14; deities: hanuman 31, krishna 28, devi 20, ram 19.
- Art: cinematic 33, illustrated 10, real-photo 9, cartoon-3d 4; length: <=30 s 69, 121-180 s 23, 61-120 s 21, 31-60 s 20.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9533x, name / plain); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle, facts:radar-rameshwaram-hanuman-shivling, facts:radar-omkareshwar-om-aakar, facts:radar-ganesh-vakratund-kyon, kailash:radar-ganesh-pathshala-pehla-din, pov:radar-bade-jo-karte.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Bengali Bhomra By Sanchita: "How To Make Hanuman Ji With Clay #hanuman #hanumanji #shorts" 22.5 L (channel median 27.4 L)
- Priyansh Shukla: "जब एक भक्त ने भगवान श्री कृष्ण की तरफ फेंक दी थी ईंट! 😱 #fa" 3.8 L (channel median 7.5 L)
- Yogendra Vrindavan 🌸: "श्री कृष्ण नगरी प्रेम मंदिर Vrindavan 🦚🖇️" 2.5 L (channel median 74k)
- @itsakshaya: "When You Marry Krishna 😂❤️ | Radha Krishna Husband Wife Com" 77.8 L (channel median 17.9 L)
- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त || भैंस को ये " 1.5 L (channel median 88k)
- Kaalchakra Edits: "कैसे श्रीकृष्ण ने बचाई भीम की जान?  | Kaalchakra Edits | #sa" 4.0 L (channel median 2.8 L)
- Krishna Marg: "जब नंदी ने स्कूल जाने से महादेव और माता पार्वती को मना कर दि" 5.9 L (channel median 1.2 L)

## Week of 2026-12-27

Runs: 2026-12-21 sweep, 2026-12-22 daily, 2026-12-23 daily, 2026-12-24 daily, 2026-12-25 daily, 2026-12-26 daily, 2026-12-27 daily; quota used 2361 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har Har Mahadev](https://youtube.com/shorts/X42Y9ymar24) | SimmarBhaktiSagar | 9.3 L | 9528.1 | 4.1 d | 26 s | name / plain | darshan | shiv | real-photo: wide shot, devotee bowing before a giant stone f |
| 3 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 4 | [जब मौत के मुंह में था बजरंगी, तब प्रकट हुए महादेव! 😱🔱 / Har Har Maha](https://youtube.com/shorts/eSiLo9grSdI) | jungalstorys | 13.3 L | 4768.1 | 6 d | 26 s | जब… | katha | hanuman | cinematic: wide shot, monkey in orange hugging a Shivling in |
| 5 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 6 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 7 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 45.4 L | 2065.3 | 5.1 d | 11 s | name / plain | other | krishna | cinematic: three vertical panels: smiling Radha in red-gold  |
| 8 | [har har Mahadev 💐💐💐💐😍🌺🌺🌹🌹🌺🌺😍](https://youtube.com/shorts/PZuKRFKiz0o) | ai studio 0001 | 37.2 L | 1659.7 | 6.9 d | 10 s | name / plain | loop | shiv | cinematic: centre Shiv with two women in red saree, Himalaya |
| 9 | [Ramayan #ram](https://youtube.com/shorts/kHMbl0OGJiY) | Vickysaw | 21.6 L | 1429.4 | 6.8 d | 15 s | name / plain | other | ram | cinematic: Ram, Sita, Lakshman by a pool with fish under the |
| 10 | [जब शक्ति ने छुआ महादेव का त्रिशूल, तो पूरी सृष्टि ने देखी शिवशक्ति की ](https://youtube.com/shorts/CdnRc0grUYs) | गीत भक्ति धारा | 10.3 L | 1423.8 | 2.9 d | 25 s | जब… | katha | shiv | cinematic: child Ganesh holding a golden trident taller than |

### What's working

- 148 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 81, emotional-motivational line 11, strange visual ("X क्या कर रहे हैं? 😱") 9, 😱 क्यों? 9.
- Formats: other 60, katha 29, facts 25, loop 17; deities: krishna 36, devi 28, hanuman 24, ram 22.
- Art: cinematic 37, real-photo 15, illustrated 11, cartoon-3d 5; length: <=30 s 81, 121-180 s 26, 31-60 s 21, 61-120 s 20.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "ॐ नमः शिवाय 🙏✨ सुबह-सुबह महादेव के दर्शन करें 🕉️🔱 / Har H" 9.3 L (9528.1x, name / plain); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp, facts:radar-shiv-trishul-kisne, kailash:radar-dwar-par-taala, pov:radar-darshan-reel-pehle.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "Radha Krishna Dance on AEROPLANE Song! ✈️😍 | Trending Dance" 30.7 L (channel median 20.1 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 5.4 L (channel median 1.8 L)
- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त ||सृष्टि के सा" 88k (channel median 88k)
- Bengali Bhomra By Sanchita: "How To Make Hanuman Ji With Clay #hanuman #hanumanji #shorts" 22.5 L (channel median 27.4 L)
- Priyansh Shukla: "जब एक भक्त ने भगवान श्री कृष्ण की तरफ फेंक दी थी ईंट! 😱 #fa" 3.8 L (channel median 7.5 L)
- Yogendra Vrindavan 🌸: "श्री कृष्ण नगरी प्रेम मंदिर Vrindavan 🦚🖇️" 2.5 L (channel median 74k)
- Kaalchakra Edits: "कैसे श्रीकृष्ण ने बचाई भीम की जान?  | Kaalchakra Edits | #sa" 4.0 L (channel median 2.8 L)

## Week of 2026-12-26

Runs: 2026-12-20 daily, 2026-12-21 sweep, 2026-12-22 daily, 2026-12-23 daily, 2026-12-24 daily, 2026-12-25 daily, 2026-12-26 daily; quota used 2361 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्राउंड वाटर ](https://youtube.com/shorts/tztDWPV9eeo) | Rohit Sharma Universe | 8.2 L | 205506 | 4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: underwater AI scene: fish around a glowing flame, |
| 2 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 3 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 4 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 22.5 L | 3482.9 | 5.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | cinematic: goldfish with a lit wick underwater, big fish at  |
| 5 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 6 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 45.4 L | 2065.3 | 5.1 d | 11 s | name / plain | other | krishna | cinematic: three vertical panels: smiling Radha in red-gold  |
| 7 | [Ramayan #ram](https://youtube.com/shorts/kHMbl0OGJiY) | Vickysaw | 21.6 L | 1429.4 | 6.8 d | 15 s | name / plain | other | ram | cinematic: Ram, Sita, Lakshman by a pool with fish under the |
| 8 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.5 L | 1387.9 | 6.6 d | 51 s | 😱 क्यों? | facts | ram | illustrated: huge Hindi question across the top with a red ' |
| 9 | [शिव पार्वती जी का प्रेम वो अटूट बंधन है, जिसे न समय मिटा सकता है, न जन](https://youtube.com/shorts/0asOv2EZGFs) | Shalini ki bhakti  | 2.0 L | 1383.6 | 7 d | 21 s | emotional-motivational line | other | shiv | cinematic: Parvati in red saree, Shiv and an old sage in a m |
| 10 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 17.0 L | 1329.5 | 7.1 d | 21 s | जब… | loop | shiv | cartoon-3d: cute 3D baby Shiv and Parvati in a cockpit, snow |

### What's working

- 149 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 76, emotional-motivational line 17, other question 13, 😱 क्यों? 10.
- Formats: other 66, facts 29, katha 24, loop 15; deities: krishna 37, ram 30, devi 28, hanuman 24.
- Art: cinematic 31, illustrated 17, real-photo 15, cartoon-3d 4; length: <=30 s 81, 121-180 s 31, 31-60 s 22, 61-120 s 15.
- Best: "जहां पर कृपा राम की हुई 🙏 हनुमान जी की अद्भुत भक्ति#अंडरग्र" 8.2 L (205506x, strange visual ("X क्या कर रहे हैं? 😱")); "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun, facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho, facts:radar-bakasur-bhojan, facts:radar-kamdev-bhasm-shiv, facts:radar-ganesh-vahan-mooshak, kailash:radar-jhoola-dor-tooti, pov:radar-naye-saal-sankalp.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Bengali Bhomra By Sanchita: "Ram Ji Making With Super Clay #ramayan #ramayana #ram #short" 46.8 L (channel median 27.2 L)
- The Vedic Variable: "Mahabharat mein Airavat haathi ke 4 daant the" 2.1 L (channel median 1.1 L)
- Nirmal Mahato Verse: "अभिमन्यु वध का सबसे दर्दनाक दृश्य: 💔 Shri Krishna 1993 vs M" 1.2 L (channel median 1.1 L)
- @itsakshaya: "Radha Krishna Dance on AEROPLANE Song! ✈️😍 | Trending Dance" 30.7 L (channel median 20.1 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 5.4 L (channel median 1.8 L)
- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त ||सृष्टि के सा" 88k (channel median 88k)
- Priyansh Shukla: "जब एक भक्त ने भगवान श्री कृष्ण की तरफ फेंक दी थी ईंट! 😱 #fa" 3.8 L (channel median 7.5 L)
- Yogendra Vrindavan 🌸: "श्री कृष्ण नगरी प्रेम मंदिर Vrindavan 🦚🖇️" 2.5 L (channel median 74k)

## Week of 2026-12-25

Runs: 2026-12-19 daily, 2026-12-20 daily, 2026-12-21 sweep, 2026-12-22 daily, 2026-12-23 daily, 2026-12-24 daily, 2026-12-25 daily; quota used 2345 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 2 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 3 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 20.9 L | 3233.7 | 1.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | hanuman | cinematic: goldfish with a lit wick in its mouth underwater, |
| 4 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 5 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 45.4 L | 2065.3 | 5.1 d | 11 s | name / plain | other | krishna | cinematic: three vertical panels: smiling Radha in red-gold  |
| 6 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.5 L | 1387.9 | 6.6 d | 51 s | 😱 क्यों? | facts | ram | illustrated: huge Hindi question across the top with a red ' |
| 7 | [शिव पार्वती जी का प्रेम वो अटूट बंधन है, जिसे न समय मिटा सकता है, न जन](https://youtube.com/shorts/0asOv2EZGFs) | Shalini ki bhakti  | 2.0 L | 1383.6 | 7 d | 21 s | emotional-motivational line | other | shiv | cinematic: Parvati in red saree, Shiv and an old sage in a m |
| 8 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 17.0 L | 1329.5 | 7.1 d | 21 s | जब… | loop | shiv | cartoon-3d: cute 3D baby Shiv and Parvati in a cockpit, snow |
| 9 | [जहाँ कृपा श्री राम जी की होती है, वहाँ हर मुश्किल आसान हो जाती है। ❤️�](https://youtube.com/shorts/Bu7fsaI0pf4) | Divya_Bhakti1 | 23.0 L | 1266.9 | 5.8 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | ram | cinematic: a carp holds a lit match to a diya before a Ram m |
| 10 | [हनुमान जी को चांद पर क्यों बैठना पड़ा? 😱 जानिए रहस्यमयी कथा!#hanuman ](https://youtube.com/shorts/vU_50azncog) | Factrox | 14.5 L | 998.8 | 5.7 d | 55 s | 😱 क्यों? | facts | hanuman | cinematic: Hanuman on a glowing crescent moon, big two-line  |

### What's working

- 143 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 72, emotional-motivational line 16, other question 11, 😱 क्यों? 9.
- Formats: other 58, facts 31, katha 24, loop 15; deities: krishna 37, devi 29, ram 24, hanuman 21.
- Art: cinematic 28, illustrated 16, real-photo 16, cartoon-3d 4; length: <=30 s 76, 121-180 s 32, 31-60 s 20, 61-120 s 15.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain); "Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Und" 20.9 L (3233.7x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun, facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir, facts:radar-ahobilam-nau-narsimha, facts:radar-diya-mukh-disha, facts:radar-siddhivinayak-anjane-raaz, kailash:radar-baghambar-kahan-gaya, pov:radar-sawaal-poochho.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 4.2 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 3.4 L (channel median 78k)
- Bengali Bhomra By Sanchita: "Ram Ji Making With Super Clay #ramayan #ramayana #ram #short" 46.8 L (channel median 27.2 L)
- The Vedic Variable: "Mahabharat mein Airavat haathi ke 4 daant the" 2.1 L (channel median 1.1 L)
- Nirmal Mahato Verse: "अभिमन्यु वध का सबसे दर्दनाक दृश्य: 💔 Shri Krishna 1993 vs M" 1.2 L (channel median 1.1 L)
- @itsakshaya: "Radha Krishna Dance on AEROPLANE Song! ✈️😍 | Trending Dance" 30.7 L (channel median 20.1 L)
- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त ||सृष्टि के सा" 88k (channel median 88k)
- Priyansh Shukla: "जब एक भक्त ने भगवान श्री कृष्ण की तरफ फेंक दी थी ईंट! 😱 #fa" 3.8 L (channel median 7.5 L)

## Week of 2026-12-24

Runs: 2026-12-18 daily, 2026-12-19 daily, 2026-12-20 daily, 2026-12-21 sweep, 2026-12-22 daily, 2026-12-23 daily, 2026-12-24 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 2 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 3 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 20.9 L | 3233.7 | 1.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | hanuman | cinematic: goldfish with a lit wick in its mouth underwater, |
| 4 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 5 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 45.4 L | 2065.3 | 5.1 d | 11 s | name / plain | other | krishna | cinematic: three vertical panels: smiling Radha in red-gold  |
| 6 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.5 L | 1387.9 | 6.6 d | 51 s | 😱 क्यों? | facts | ram | illustrated: huge Hindi question across the top with a red ' |
| 7 | [शिव पार्वती जी का प्रेम वो अटूट बंधन है, जिसे न समय मिटा सकता है, न जन](https://youtube.com/shorts/0asOv2EZGFs) | Shalini ki bhakti  | 2.0 L | 1383.6 | 7 d | 21 s | emotional-motivational line | other | shiv | cinematic: Parvati in red saree, Shiv and an old sage in a m |
| 8 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 17.0 L | 1329.5 | 7.1 d | 21 s | जब… | loop | shiv | cartoon-3d: cute 3D baby Shiv and Parvati in a cockpit, snow |
| 9 | [जहाँ कृपा श्री राम जी की होती है, वहाँ हर मुश्किल आसान हो जाती है। ❤️�](https://youtube.com/shorts/Bu7fsaI0pf4) | Divya_Bhakti1 | 23.0 L | 1266.9 | 5.8 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | ram | cinematic: a carp holds a lit match to a diya before a Ram m |
| 10 | [हनुमान जी को चांद पर क्यों बैठना पड़ा? 😱 जानिए रहस्यमयी कथा!#hanuman ](https://youtube.com/shorts/vU_50azncog) | Factrox | 14.5 L | 998.8 | 5.7 d | 55 s | 😱 क्यों? | facts | hanuman | cinematic: Hanuman on a glowing crescent moon, big two-line  |

### What's working

- 149 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 78, emotional-motivational line 16, 😱 क्यों? 10, other question 10.
- Formats: other 62, facts 29, katha 24, loop 16; deities: krishna 38, devi 37, ram 24, hanuman 20.
- Art: cinematic 26, real-photo 18, illustrated 17, cartoon-3d 4; length: <=30 s 78, 121-180 s 32, 31-60 s 23, 61-120 s 16.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain); "Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Und" 20.9 L (3233.7x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun, facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye, facts:radar-krishna-mathura-kyon-chhodi, facts:radar-annapurna-rasoi-pehla-bhog, facts:radar-lok-kitne-kahan, kailash:radar-itna-pyaar-kyon, pov:radar-maa-ki-god-mandir.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 4.2 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 3.4 L (channel median 78k)
- Bengali Bhomra By Sanchita: "Ram Ji Making With Super Clay #ramayan #ramayana #ram #short" 46.8 L (channel median 27.2 L)
- The Vedic Variable: "Mahabharat mein Airavat haathi ke 4 daant the" 2.1 L (channel median 1.1 L)
- Nirmal Mahato Verse: "अभिमन्यु वध का सबसे दर्दनाक दृश्य: 💔 Shri Krishna 1993 vs M" 1.2 L (channel median 1.1 L)
- @itsakshaya: "Radha Krishna Dance on AEROPLANE Song! ✈️😍 | Trending Dance" 30.7 L (channel median 20.1 L)
- Sandhya Jaiswal : "दुर्गा माँ और काली लड़की || माता रानी और भक्त ||सृष्टि के सा" 88k (channel median 88k)

## Week of 2026-12-23

Runs: 2026-12-17 daily, 2026-12-18 daily, 2026-12-19 daily, 2026-12-20 daily, 2026-12-21 sweep, 2026-12-22 daily, 2026-12-23 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 2 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 99.4 L | 4809.4 | 6.6 d | 15 s | name / plain | other | krishna | cinematic: triptych: Radha seated on a rock by water, Krishn |
| 3 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 20.9 L | 3233.7 | 1.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | hanuman | cinematic: goldfish with a lit wick in its mouth underwater, |
| 4 | [जय श्री राम 🚩 #viralvideo #shortvideo #trending #](https://youtube.com/shorts/o06oL2kGBns) | Narayan soni 2021 | 10.9 L | 2220.3 | 2.3 d | 29 s | name / plain | other | hanuman | cinematic: muscular warrior seen from behind vs green sea mo |
| 5 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 45.4 L | 2065.3 | 5.1 d | 11 s | name / plain | other | krishna | cinematic: three vertical panels: smiling Radha in red-gold  |
| 6 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.5 L | 1387.9 | 6.6 d | 51 s | 😱 क्यों? | facts | ram | illustrated: huge Hindi question across the top with a red ' |
| 7 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 17.0 L | 1329.5 | 7.1 d | 21 s | जब… | loop | shiv | cartoon-3d: cute 3D baby Shiv and Parvati in a cockpit, snow |
| 8 | [जहाँ कृपा श्री राम जी की होती है, वहाँ हर मुश्किल आसान हो जाती है। ❤️�](https://youtube.com/shorts/Bu7fsaI0pf4) | Divya_Bhakti1 | 23.0 L | 1266.9 | 5.8 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | ram | cinematic: a carp holds a lit match to a diya before a Ram m |
| 9 | [जय हनुमान ज्ञान गुण सागर 🙏 समुद्र में गिरे प्रभु श्रीराम को बचाने दौड](https://youtube.com/shorts/AZc8uzdyFLA) | Siba Singh | 13.5 L | 906.9 | 3.2 d | 91 s | name / plain | veer | hanuman | cinematic: single Hanuman mid-air with red cape and lightnin |
| 10 | [Agar Ramayana aur Mahabharata ke Sabhi Yoddha Ek Saath Ladte? (Part 1)](https://youtube.com/shorts/i6yNVjzWEik) | Leela Gatha Studio (लीला गाथा स्टूडियो) | 16.8 L | 902.1 | 6.7 d | 159 s | series EP / Part | series | other | illustrated: split-screen warriors on two sides, lightning d |

### What's working

- 152 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 91, emotional-motivational line 12, strange visual ("X क्या कर रहे हैं? 😱") 9, 😱 क्यों? 8.
- Formats: other 63, katha 28, facts 24, loop 23; deities: krishna 51, ram 31, devi 23, hanuman 21.
- Art: cinematic 27, real-photo 16, illustrated 15, cartoon-3d 3; length: <=30 s 94, 121-180 s 27, 31-60 s 19, 61-120 s 12.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 99.4 L (4809.4x, name / plain); "Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Und" 20.9 L (3233.7x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun, facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat, facts:radar-gajendra-pukar, facts:radar-markandeya-kaal, kailash:radar-pair-fisla-nadi, pov:radar-ruthe-kaun-manaye.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "Radha's Fainting Prank on Krishna! 😂😱 Poor Kanha! ❤️ #Shor" 58.3 L (channel median 15.8 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 5.0 L (channel median 9.6 L)
- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 4.2 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 3.4 L (channel median 78k)
- Bengali Bhomra By Sanchita: "Ram Ji Making With Super Clay #ramayan #ramayana #ram #short" 46.8 L (channel median 27.2 L)
- The Vedic Variable: "Mahabharat mein Airavat haathi ke 4 daant the" 2.1 L (channel median 1.1 L)
- Nirmal Mahato Verse: "अभिमन्यु वध का सबसे दर्दनाक दृश्य: 💔 Shri Krishna 1993 vs M" 1.2 L (channel median 1.1 L)

## Week of 2026-12-22

Runs: 2026-12-16 daily, 2026-12-17 daily, 2026-12-18 daily, 2026-12-19 daily, 2026-12-20 daily, 2026-12-21 sweep, 2026-12-22 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 2 | [Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Underwater Ra](https://youtube.com/shorts/CbIUxSEK4ic) | Cinematic Time Machine | 20.9 L | 3233.7 | 1.4 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | hanuman | cinematic: goldfish with a lit wick in its mouth underwater, |
| 3 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 60.7 L | 2938.1 | 4.6 d | 15 s | name / plain | loop | krishna | cinematic: two panels: Radha seated on a rock, Krishna splas |
| 4 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 37.6 L | 1713.3 | 3.1 d | 11 s | name / plain | loop | krishna | cinematic: Radha laughing in red lehenga, blue-faced Krishna |
| 5 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 6 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.4 L | 1371.8 | 4.6 d | 51 s | 😱 क्यों? | facts | ram | illustrated: two-line Hindi question in a red band, Ram with |
| 7 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 17.0 L | 1329.5 | 7.1 d | 21 s | जब… | loop | shiv | cartoon-3d: cute 3D baby Shiv and Parvati in a cockpit, snow |
| 8 | [जहाँ कृपा श्री राम जी की होती है, वहाँ हर मुश्किल आसान हो जाती है। ❤️�](https://youtube.com/shorts/Bu7fsaI0pf4) | Divya_Bhakti1 | 23.0 L | 1266.9 | 5.8 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | ram | cinematic: a carp holds a lit match to a diya before a Ram m |
| 9 | [The Divine Birth of Lord Hanuman: How Anjani and Kesari Were Blessed b](https://youtube.com/shorts/fRyGdiz6V4w) | ​Krishna@Compass | 6.6 L | 918.3 | 4.1 d | 9 s | series EP / Part | katha | hanuman | illustrated: painted Anjana holding baby Hanuman in a cave,  |
| 10 | [Agar Ramayana aur Mahabharata ke Sabhi Yoddha Ek Saath Ladte? (Part 1)](https://youtube.com/shorts/i6yNVjzWEik) | Leela Gatha Studio (लीला गाथा स्टूडियो) | 16.8 L | 902.1 | 6.7 d | 159 s | series EP / Part | series | other | illustrated: split-screen warriors on two sides, lightning d |

### What's working

- 167 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 97, emotional-motivational line 13, strange visual ("X क्या कर रहे हैं? 😱") 11, other question 9.
- Formats: other 69, katha 29, facts 26, loop 25; deities: krishna 50, hanuman 41, ram 27, devi 23.
- Art: cinematic 28, real-photo 20, illustrated 16, cartoon-3d 3; length: <=30 s 99, 121-180 s 31, 31-60 s 23, 61-120 s 14.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Ja Par Kripa Ram Ki Hoi 🙏 Hanuman Ji Ki Adbhut Bhakti / Und" 20.9 L (3233.7x, strange visual ("X क्या कर रहे हैं? 😱")); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 60.7 L (2938.1x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun, facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya, facts:radar-hanuman-samudra-langhan, facts:radar-krishna-panchajanya-shankh, facts:radar-ram-shiv-dhanush, kailash:radar-mahadev-chashma-gayab, pov:radar-peeth-peeche-baat.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 🦚🌸" 3.0 L (channel median 74k)
- vrindavan Dharam🦚: "कहा जाता है इस कुए को श्री कृष्ण ने राधा जी के प्रेम ❤️ में " 1.9 L (channel median 56k)
- @itsakshaya: "Radha's Fainting Prank on Krishna! 😂😱 Poor Kanha! ❤️ #Shor" 58.3 L (channel median 15.8 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 5.0 L (channel median 9.6 L)
- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 4.2 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 3.4 L (channel median 78k)
- Bengali Bhomra By Sanchita: "Ram Ji Making With Super Clay #ramayan #ramayana #ram #short" 46.8 L (channel median 27.2 L)

## Week of 2026-12-21

Runs: 2026-12-15 daily, 2026-12-16 daily, 2026-12-17 daily, 2026-12-18 daily, 2026-12-19 daily, 2026-12-20 daily, 2026-12-21 sweep; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 2 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 3 | [Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #radheradhe ](https://youtube.com/shorts/QRjwrF32BOc) | Nature Se Relax | 60.7 L | 2938.1 | 4.6 d | 15 s | name / plain | loop | krishna | cinematic: two panels: Radha seated on a rock, Krishna splas |
| 4 | [Radha Ki Tamanna Hai 💗🕉️🦚// Pure Krishna Love Vibes✨#ytshorts #radh](https://youtube.com/shorts/FphnIjiZrFo) | Sushma Devi1710 | 37.6 L | 1713.3 | 3.1 d | 11 s | name / plain | loop | krishna | cinematic: Radha laughing in red lehenga, blue-faced Krishna |
| 5 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 6 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.4 L | 1371.8 | 4.6 d | 51 s | 😱 क्यों? | facts | ram | illustrated: two-line Hindi question in a red band, Ram with |
| 7 | [जहाँ कृपा श्री राम जी की होती है, वहाँ हर मुश्किल आसान हो जाती है। ❤️�](https://youtube.com/shorts/Bu7fsaI0pf4) | Divya_Bhakti1 | 23.0 L | 1266.9 | 5.8 d | 11 s | strange visual ("X क्या कर रहे हैं? 😱") | other | ram | cinematic: a carp holds a lit match to a diya before a Ram m |
| 8 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 15.8 L | 1232.1 | 0.8 d | 21 s | जब… | kailash | shiv | cartoon-3d: two chubby cartoon kids in a helicopter cockpit, |
| 9 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |
| 10 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 18.1 L | 1021.6 | 5.9 d | 11 s | name / plain | loop | shiv | cinematic: Shiv and Parvati resting on a rock under stars, r |

### What's working

- 164 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 88, emotional-motivational line 13, strange visual ("X क्या कर रहे हैं? 😱") 11, other question 9.
- Formats: other 65, facts 28, katha 27, loop 22; deities: krishna 40, ram 27, hanuman 26, shiv 23.
- Art: cinematic 30, real-photo 21, illustrated 16, murti-darshan 2; length: <=30 s 97, 121-180 s 29, 31-60 s 27, 61-120 s 11.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "Krishna laye Radha ki payal🦚🪷 Radhe Radhe #krishnaradha #r" 60.7 L (2938.1x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun, facts:radar-guha-ganga-paar, facts:radar-hanuman-shivling-kahan, facts:radar-sheetla-basoda-kyun, kailash:radar-payal-chham-chham, pov:radar-mann-do-maango-kya.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Shiv Kalka Dham Trust (Regd.): "ये साधारण जल नहीं, महादेव का प्रसाद है! जल पीते ही प्रेतों क" 6.4 L (channel median 1.4 L)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 🦚🌸" 3.0 L (channel median 74k)
- vrindavan Dharam🦚: "कहा जाता है इस कुए को श्री कृष्ण ने राधा जी के प्रेम ❤️ में " 1.9 L (channel median 56k)
- @itsakshaya: "Radha's Fainting Prank on Krishna! 😂😱 Poor Kanha! ❤️ #Shor" 58.3 L (channel median 15.8 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 5.0 L (channel median 9.6 L)
- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 4.2 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 3.4 L (channel median 78k)

## Week of 2026-12-20

Runs: 2026-12-14 sweep, 2026-12-15 daily, 2026-12-16 daily, 2026-12-17 daily, 2026-12-18 daily, 2026-12-19 daily, 2026-12-20 daily; quota used 2372 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्रीकृष्ण ने ](https://youtube.com/shorts/4NxET-iSqrk) | Divya Ved Vaani | 14.8 L | 5934.2 | 6.1 d | 121 s | 😱 क्यों? | facts | krishna | illustrated: Krishna close-up smiling, no text, sunset glow |
| 2 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 3 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 4 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 5 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 6 | [केवट ने श्रीराम के चरण धोने की जिद क्यों की? 😍 / रामायण का अनोखा प्रस](https://youtube.com/shorts/_cFkN95gE-o) | 🎵 HARI VANEE 🎵
भक्ति • संगीत • सनातन संस्कृति | 5.4 L | 1358.7 | 3.6 d | 51 s | 😱 क्यों? | facts | ram | cinematic: Ram's feet washed in a boat scene, 2 text bands + |
| 7 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 15.8 L | 1232.1 | 0.8 d | 21 s | जब… | kailash | shiv | cartoon-3d: two chubby cartoon kids in a helicopter cockpit, |
| 8 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 9 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |
| 10 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 18.1 L | 1021.6 | 5.9 d | 11 s | name / plain | loop | shiv | cinematic: Shiv and Parvati resting on a rock under stars, r |

### What's working

- 167 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 86, strange visual ("X क्या कर रहे हैं? 😱") 13, emotional-motivational line 13, other question 11.
- Formats: other 71, facts 30, loop 23, katha 19; deities: krishna 46, hanuman 31, shiv 28, ram 23.
- Art: cinematic 31, real-photo 24, illustrated 16, murti-darshan 2; length: <=30 s 97, 31-60 s 31, 121-180 s 29, 61-120 s 10.
- Best: "महाभारत युद्ध के बाद अर्जुन का रथ अचानक क्यों जल गया? 😱 श्र" 14.8 L (5934.2x, 😱 क्यों?); "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle, facts:radar-arjun-rath-jala, facts:radar-gilahri-peeth-ram, facts:radar-ramayan-java-tak, pov:radar-rath-sarthi-kaun.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "Krishna Tries to Impress Radha… But Her Reaction! 😂❤️ | Rad" 14.3 L (channel median 3.9 L)
- Shiv Kalka Dham Trust (Regd.): "ये साधारण जल नहीं, महादेव का प्रसाद है! जल पीते ही प्रेतों क" 6.2 L (channel median 1.4 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 4.1 L (channel median 9.6 L)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 🦚🌸" 2.9 L (channel median 74k)
- Artist Shintu Mourya: "🤔Kya Tute Gas Stove Se Hanuman Ji Ban Sakte Hain..?😱 #expe" 2.9 L (channel median 7.7 L)
- vrindavan Dharam🦚: "कहा जाता है इस कुए को श्री कृष्ण ने राधा जी के प्रेम ❤️ में " 1.9 L (channel median 56k)
- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)
- Decent Bhaskar: "केदारनाथ मंदिर की 3 रहस्यमयी बातें, #amazingfacts #shorts #m" 4.2 L (channel median 1.8 L)

## Week of 2026-12-19

Runs: 2026-12-13 daily, 2026-12-14 sweep, 2026-12-15 daily, 2026-12-16 daily, 2026-12-17 daily, 2026-12-18 daily, 2026-12-19 daily; quota used 2352 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 2 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 3 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 4 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 5 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 6 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 15.8 L | 1232.1 | 0.8 d | 21 s | जब… | kailash | shiv | cartoon-3d: two chubby cartoon kids in a helicopter cockpit, |
| 7 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 8 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |
| 9 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 18.1 L | 1021.6 | 5.9 d | 11 s | name / plain | loop | shiv | cinematic: Shiv and Parvati resting on a rock under stars, r |
| 10 | [The Divine Birth of Lord Hanuman: How Anjani and Kesari Were Blessed b](https://youtube.com/shorts/fRyGdiz6V4w) | ​Krishna@Compass | 6.6 L | 918.3 | 4.1 d | 9 s | series EP / Part | katha | hanuman | illustrated: painted Anjana holding baby Hanuman in a cave,  |

### What's working

- 158 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 83, strange visual ("X क्या कर रहे हैं? 😱") 13, रहस्य / secret 12, listicle 9.
- Formats: other 62, facts 30, loop 22, katha 19; deities: krishna 45, shiv 28, hanuman 28, devi 20.
- Art: cinematic 31, real-photo 23, illustrated 13, murti-darshan 4; length: <=30 s 91, 121-180 s 29, 31-60 s 28, 61-120 s 10.
- Best: "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle); "🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट स" 9.2 L (1688.3x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona, facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan, facts:radar-shiv-mandir-taali, facts:radar-garuda-angootha, facts:radar-kalahasti-makdi-haathi-sarp, kailash:radar-kailash-taali-ki-goonj, pov:radar-dhwaj-roz-badle.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 1.4 L (channel median 78k)
- @itsakshaya: "Krishna Tries to Impress Radha… But Her Reaction! 😂❤️ | Rad" 14.3 L (channel median 3.9 L)
- Shiv Kalka Dham Trust (Regd.): "ये साधारण जल नहीं, महादेव का प्रसाद है! जल पीते ही प्रेतों क" 6.2 L (channel median 1.4 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 4.1 L (channel median 9.6 L)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 🦚🌸" 2.9 L (channel median 74k)
- Artist Shintu Mourya: "🤔Kya Tute Gas Stove Se Hanuman Ji Ban Sakte Hain..?😱 #expe" 2.9 L (channel median 7.7 L)
- vrindavan Dharam🦚: "कहा जाता है इस कुए को श्री कृष्ण ने राधा जी के प्रेम ❤️ में " 1.9 L (channel median 56k)
- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)

## Week of 2026-12-18

Runs: 2026-12-12 daily, 2026-12-13 daily, 2026-12-14 sweep, 2026-12-15 daily, 2026-12-16 daily, 2026-12-17 daily, 2026-12-18 daily; quota used 2368 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 2 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 3 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 4 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 5 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 6 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 7 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 15.8 L | 1232.1 | 0.8 d | 21 s | जब… | kailash | shiv | cartoon-3d: two chubby cartoon kids in a helicopter cockpit, |
| 8 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 9 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |
| 10 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 18.1 L | 1021.6 | 5.9 d | 11 s | name / plain | loop | shiv | cinematic: Shiv and Parvati resting on a rock under stars, r |

### What's working

- 166 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 93, strange visual ("X क्या कर रहे हैं? 😱") 16, रहस्य / secret 8, other question 8.
- Formats: other 70, loop 24, facts 23, katha 20; deities: krishna 44, devi 33, hanuman 28, shiv 25.
- Art: cinematic 33, real-photo 24, illustrated 10, murti-darshan 6; length: <=30 s 96, 31-60 s 32, 121-180 s 31, 61-120 s 7.
- Best: "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle); "🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट स" 9.2 L (1688.3x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona, facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam, facts:radar-chandrama-patniyan, facts:radar-saraswati-hans-vahan, facts:radar-vishnu-shesh-shaiya, kailash:radar-raazai-gayab, pov:radar-sur-bhaav-bhajan.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 1.4 L (channel median 78k)
- @itsakshaya: "Krishna Tries to Impress Radha… But Her Reaction! 😂❤️ | Rad" 14.3 L (channel median 3.9 L)
- Shiv Kalka Dham Trust (Regd.): "ये साधारण जल नहीं, महादेव का प्रसाद है! जल पीते ही प्रेतों क" 6.2 L (channel median 1.4 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 4.1 L (channel median 9.6 L)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 🦚🌸" 2.9 L (channel median 74k)
- Artist Shintu Mourya: "🤔Kya Tute Gas Stove Se Hanuman Ji Ban Sakte Hain..?😱 #expe" 2.9 L (channel median 7.7 L)
- vrindavan Dharam🦚: "कहा जाता है इस कुए को श्री कृष्ण ने राधा जी के प्रेम ❤️ में " 1.9 L (channel median 56k)
- Subholina Tales: "हे जगदंबिका आदि भवानी 🙏 माँ दुर्गा की सुंदर प्रार्थना 🌺 | " 1.7 L (channel median 1.0 L)

## Week of 2026-12-17

Runs: 2026-12-11 daily, 2026-12-12 daily, 2026-12-13 daily, 2026-12-14 sweep, 2026-12-15 daily, 2026-12-16 daily, 2026-12-17 daily; quota used 2368 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 2 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 3 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 4 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 5 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 6 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 7 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 15.8 L | 1232.1 | 0.8 d | 21 s | जब… | kailash | shiv | cartoon-3d: two chubby cartoon kids in a helicopter cockpit, |
| 8 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 9 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |
| 10 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 18.1 L | 1021.6 | 5.9 d | 11 s | name / plain | loop | shiv | cinematic: Shiv and Parvati resting on a rock under stars, r |

### What's working

- 176 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 108, strange visual ("X क्या कर रहे हैं? 😱") 14, emotional-motivational line 7, जब… 7.
- Formats: other 78, katha 29, loop 24, facts 20; deities: krishna 56, hanuman 30, ram 28, shiv 25.
- Art: cinematic 33, real-photo 20, illustrated 7, murti-darshan 6; length: <=30 s 118, 31-60 s 26, 121-180 s 25, 61-120 s 7.
- Best: "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle); "🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट स" 9.2 L (1688.3x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona, facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle, facts:radar-ramcharitmanas-shuruaat, facts:radar-damodar-ukhal, facts:radar-ganesh-mahabharat-likha, kailash:radar-parvati-safai-abhiyan, pov:radar-ghar-kalah-kaam.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "When Krishna Disturbs Radha in the Kitchen! 😂❤️ | Radha Kri" 12.2 L (channel median 3.9 L)
- KAJAL FANTACY 01: "500 वर्ष का वनवास जो बिताया है चलो जय श्री राम ने बुलायाजय श" 6.6 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 1.4 L (channel median 78k)
- Shiv Kalka Dham Trust (Regd.): "ये साधारण जल नहीं, महादेव का प्रसाद है! जल पीते ही प्रेतों क" 6.2 L (channel median 1.4 L)
- Dharma wars : "भगवान राम का पहला वध एक स्त्री थी???😱 ताड़का वध Part 1 | Ra" 4.1 L (channel median 9.6 L)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 🦚🌸" 2.9 L (channel median 74k)
- Artist Shintu Mourya: "🤔Kya Tute Gas Stove Se Hanuman Ji Ban Sakte Hain..?😱 #expe" 2.9 L (channel median 7.7 L)
- vrindavan Dharam🦚: "कहा जाता है इस कुए को श्री कृष्ण ने राधा जी के प्रेम ❤️ में " 1.9 L (channel median 56k)

## Week of 2026-12-16

Runs: 2026-12-10 daily, 2026-12-11 daily, 2026-12-12 daily, 2026-12-13 daily, 2026-12-14 sweep, 2026-12-15 daily, 2026-12-16 daily; quota used 2368 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 2 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 3 | [🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट से लड़ने की](https://youtube.com/shorts/56xl80ghIQY) | RudraKapi 🔱 | 9.2 L | 1688.3 | 5.8 d | 8 s | emotional-motivational line | veer | hanuman | real-photo: real murti photo, monkey touching the red statue |
| 4 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 5 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 6 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 7 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 8 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / #Hanuman Ansh / #Shiv](https://youtube.com/shorts/xUsjugq5SJw) | Toon Joy AI Bakhti  | 15.8 L | 1232.1 | 0.8 d | 21 s | जब… | kailash | shiv | cartoon-3d: two chubby cartoon kids in a helicopter cockpit, |
| 9 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 10 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |

### What's working

- 163 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 95, strange visual ("X क्या कर रहे हैं? 😱") 13, other question 9, जब… 8.
- Formats: other 76, katha 22, facts 21, loop 18; deities: krishna 47, hanuman 36, shiv 25, devi 18.
- Art: cinematic 30, real-photo 19, illustrated 8, murti-darshan 6; length: <=30 s 103, 121-180 s 26, 31-60 s 26, 61-120 s 8.
- Best: "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle); "🚩 जय बजरंगबली 🙏 / हनुमान जी की भक्ति में छिपी है हर संकट स" 9.2 L (1688.3x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona, facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam, facts:radar-hanuman-janki-vardan, facts:radar-bandar-hanuman-roop, facts:radar-ram-naam-patthar, kailash:radar-parvati-udne-ki-zid, pov:radar-radha-naam-pehle.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Priyansh Shukla: "आज भी जगन्नाथ पुरी में धड़कता है श्री कृष्ण का जीवित हृदय! �" 21.4 L (channel median 7.7 L)
- Divy Aradhna Bhakti: "Hanuman Chalisa Superfast 3 Minute | Fast Lyrics | Daily Pra" 6.3 L (channel median 2.4 L)
- vrindavan Dharam🦚: "🙏देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ�" 2.1 L (channel median 56k)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 💗🦚" 1.9 L (channel median 74k)
- @itsakshaya: "When Krishna Disturbs Radha in the Kitchen! 😂❤️ | Radha Kri" 12.2 L (channel median 3.9 L)
- KAJAL FANTACY 01: "500 वर्ष का वनवास जो बिताया है चलो जय श्री राम ने बुलायाजय श" 6.6 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 1.4 L (channel median 78k)
- Shiv Kalka Dham Trust (Regd.): "ये साधारण जल नहीं, महादेव का प्रसाद है! जल पीते ही प्रेतों क" 6.2 L (channel median 1.4 L)

## Week of 2026-12-15

Runs: 2026-12-09 daily, 2026-12-10 daily, 2026-12-11 daily, 2026-12-12 daily, 2026-12-13 daily, 2026-12-14 sweep, 2026-12-15 daily; quota used 2368 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Mahadev is too busy with work #mahadev #funnyvideo](https://youtube.com/shorts/sWeqanbo4bU) | Poonam Sharma | 16.6 L | 2979.4 | 7 d | 12 s | strange visual ("X क्या कर रहे हैं? 😱") | other | shiv | real-photo: Shiv-costume actor with open laptop, side crops, |
| 2 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 3 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 4 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 5 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 6 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 7 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 8 | [पैर फिसला और मौत सामने थी… लेकिन महादेव ने बचा लिया! 🥺🔱 / Shrikhand ](https://youtube.com/shorts/hLneUGV0Swo) | Solotraveler_jeet | 21.4 L | 1191.3 | 3.9 d | 20 s | संत / लोक देवता चमत्कार | other | shiv | real-photo: tiny figure on a snow slope, Hindi text band ove |
| 9 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 18.1 L | 1021.6 | 5.9 d | 11 s | name / plain | loop | shiv | cinematic: Shiv and Parvati resting on a rock under stars, r |
| 10 | [Jab Zid Pe Aa Gayi Parvati l Hanuman Ansh l Parvati Full Song l Shiv P](https://youtube.com/shorts/qFj6FWVVl_4) | Bhaktiadda214 | 20.1 L | 951.2 | 5 d | 11 s | जब… | loop | shiv | cinematic: woman cooking on a clay stove in a palace kitchen |

### What's working

- 157 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 97, strange visual ("X क्या कर रहे हैं? 😱") 11, other question 9, 😱 क्यों? 7.
- Formats: other 74, facts 20, katha 19, loop 17; deities: krishna 45, shiv 38, devi 18, ram 18.
- Art: cinematic 26, real-photo 18, illustrated 8, murti-darshan 6; length: <=30 s 102, 121-180 s 25, 31-60 s 24, 61-120 s 6.
- Best: "Mahadev is too busy with work #mahadev #funnyvideo" 16.6 L (2979.4x, strange visual ("X क्या कर रहे हैं? 😱")); "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle); "राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhaj" 19.8 L (1638.9x, फिर … ने जो किया…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona, facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti, facts:radar-shrikhand-mahadev, facts:radar-bhasmasur-vardan, kailash:radar-kailash-charger-gayab, pov:radar-bhandare-roti-naam.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 3.7 L (channel median 15.2 L)
- Priyansh Shukla: "आज भी जगन्नाथ पुरी में धड़कता है श्री कृष्ण का जीवित हृदय! �" 21.4 L (channel median 7.7 L)
- Divy Aradhna Bhakti: "Hanuman Chalisa Superfast 3 Minute | Fast Lyrics | Daily Pra" 6.3 L (channel median 2.4 L)
- vrindavan Dharam🦚: "🙏देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ�" 2.1 L (channel median 56k)
- Yogendra Vrindavan 🦚: "श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुहा 💗🦚" 1.9 L (channel median 74k)
- @itsakshaya: "When Krishna Disturbs Radha in the Kitchen! 😂❤️ | Radha Kri" 12.2 L (channel median 3.9 L)
- KAJAL FANTACY 01: "500 वर्ष का वनवास जो बिताया है चलो जय श्री राम ने बुलायाजय श" 6.6 L (channel median 1.8 L)
- Ankur Uncovers: "केदारनाथ से भी ऊँचा तुंगनाथ का रहस्य 🤯🚩 #mysterious #short" 1.4 L (channel median 78k)

## Week of 2026-12-14

Runs: 2026-12-08 daily, 2026-12-09 daily, 2026-12-10 daily, 2026-12-11 daily, 2026-12-12 daily, 2026-12-13 daily, 2026-12-14 sweep; quota used 2368 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [14 Mala ka New Year Special Shringar! #khatushyam #shyambaba #shringar](https://youtube.com/shorts/ZgXzQzt3pMA) | Manishflowers99 | 22.5 L | 1976.9 | 3.9 d | 23 s | listicle | darshan | khatu | real-photo: shopkeeper holding a giant pink flower garland,  |
| 2 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 19.8 L | 1638.9 | 6.6 d | 22 s | फिर … ने जो किया… | loop | krishna | cinematic: bridal-dressed women in a festive night set, 2 Hi |
| 3 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 4 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 5 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 6 | [❤️ जोड़ी हो तो ऐसी हो🌹🦚🌿ll Radheshyam bhakti geet 🦚#radheradhe #bh](https://youtube.com/shorts/s5I2Tuvoztw) | Divya sangm bhagti | 14.2 L | 1227.3 | 5.1 d | 11 s | name / plain | loop | krishna | real-photo: Radha kneeling in a red lehenga, blue-painted Kr |
| 7 | [Jab Zid Pe Aa Gayi Parvati l Hanuman Ansh l Parvati Full Song l Shiv P](https://youtube.com/shorts/qFj6FWVVl_4) | Bhaktiadda214 | 20.1 L | 951.2 | 5 d | 11 s | जब… | loop | shiv | cinematic: woman cooking on a clay stove in a palace kitchen |
| 8 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/jL7c3udbrHY) | BhaktiBits | 2.1 L | 942.8 | 5.8 d | 16 s | name / plain | darshan | devi | murti-darshan: full statue in jewelled lehenga on a plate of |
| 9 | [😍Shiv Parvati Ka Pyaar ❤️ / Mahadev Status 🪱 #shorts #vural #trendin](https://youtube.com/shorts/vvHwA5EAFlU) | bhajan devotional bhajan | 16.6 L | 942 | 4.9 d | 11 s | name / plain | other | shiv | cinematic: Shiv and Parvati asleep on a stone at night, rose |
| 10 | [har har Mahadev 🪷🧿📿🙏 #status #shorts](https://youtube.com/shorts/8aIF-kMoOZA) | Mahadev Power shorts | 5.4 L | 877.9 | 6.1 d | 10 s | emotional-motivational line | veer | shiv | real-photo: woman in red at a giant Shiva statue, crowd arou |

### What's working

- 168 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 102, other question 11, strange visual ("X क्या कर रहे हैं? 😱") 9, जब… 8.
- Formats: other 79, facts 27, katha 23, loop 15; deities: krishna 50, shiv 29, ram 27, devi 18.
- Art: cinematic 23, real-photo 16, illustrated 10, murti-darshan 5; length: <=30 s 103, 121-180 s 32, 31-60 s 25, 61-120 s 8.
- Best: "14 Mala ka New Year Special Shringar! #khatushyam #shyambaba" 22.5 L (1976.9x, listicle); "राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhaj" 19.8 L (1638.9x, फिर … ने जो किया…); "कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga" 3.5 L (1595.6x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona, facts:radar-shurpanakha-panchvati, facts:radar-shiv-bhoot-gan-kaun, facts:radar-meghnad-indrajit-naam, kailash:radar-parvati-hamshakl-kailash, pov:radar-jodi-samman-bhakti.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Devna Bhardwaj : "जब बेटे ने कहा “मम्मा, चौपाई सुनाओ” 🥹❤️ | श्री रामचरितमानस " 3.1 L (channel median 65k)
- The Vedic Variable: "महाभारत में दुर्योधन टेस्ट ट्यूब बेबी की तरह पैदा हुआ था?" 2.3 L (channel median 1.1 L)
- Nirmal Mahato Verse: "गुरु द्रोणाचार्य का असली रूप और भयंकर क्रोध! 😡🔥 | महाभारत " 1.7 L (channel median 1.4 L)
- GITAM RIT700: "धृतराष्ट्र ने विदुर को हस्तिनापुर से क्यों निकाला।✨️🕉🙏#mah" 1.3 L (channel median 47k)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 3.7 L (channel median 15.2 L)
- Priyansh Shukla: "आज भी जगन्नाथ पुरी में धड़कता है श्री कृष्ण का जीवित हृदय! �" 21.4 L (channel median 7.7 L)
- Divy Aradhna Bhakti: "Hanuman Chalisa Superfast 3 Minute | Fast Lyrics | Daily Pra" 6.3 L (channel median 2.4 L)
- vrindavan Dharam🦚: "🙏देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ�" 2.1 L (channel median 56k)

## Week of 2026-12-13

Runs: 2026-12-07 sweep, 2026-12-08 daily, 2026-12-09 daily, 2026-12-10 daily, 2026-12-11 daily, 2026-12-12 daily, 2026-12-13 daily; quota used 2369 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 2 | [माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिया!  कतरास,](https://youtube.com/shorts/tASeJGvvOkU) | Divya Rahasya | 1.7 L | 1487.5 | 7.2 d | 91 s | जब… | facts | devi | real-photo: real temple photo, red shrine + waterfall, title |
| 3 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 4 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 5 | [Jab Zid Pe Aa Gayi Parvati l Hanuman Ansh l Parvati Full Song l Shiv P](https://youtube.com/shorts/qFj6FWVVl_4) | Bhaktiadda214 | 20.1 L | 951.2 | 5 d | 11 s | जब… | loop | shiv | cinematic: woman cooking on a clay stove in a palace kitchen |
| 6 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/jL7c3udbrHY) | BhaktiBits | 2.1 L | 942.8 | 5.8 d | 16 s | name / plain | darshan | devi | murti-darshan: full statue in jewelled lehenga on a plate of |
| 7 | [har har Mahadev 🪷🧿📿🙏 #status #shorts](https://youtube.com/shorts/8aIF-kMoOZA) | Mahadev Power shorts | 5.4 L | 877.9 | 6.1 d | 10 s | emotional-motivational line | veer | shiv | real-photo: woman in red at a giant Shiva statue, crowd arou |
| 8 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 10.0 L | 826.7 | 3.6 d | 22 s | फिर … ने जो किया… | kailash | shiv | cinematic: two bridal-costume figures, 2-line Hindi text ban |
| 9 | [#जय# श्री #राम #जय #बालाजी #महाराज# जी #राम# राम #](https://youtube.com/shorts/BQyDYs61NkM) | Deepa Dubey 00 | 11.2 L | 752.1 | 1.5 d | 13 s | name / plain | other | hanuman | real-photo: face-cam bottom third, two monkeys before a lit  |
| 10 | [🚩 / Ram Ji Ki Anguthi Ki Khoj / Jai Shri Ram #hanuman #jaishreeram](https://youtube.com/shorts/HsSbxtDjiTw) | BHAKTI MARG CG | 9.9 L | 736 | 5.6 d | 19 s | name / plain | katha | ram | cinematic: Ram with bow and Hanuman walking on a cloudy beac |

### What's working

- 146 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 84, other question 12, रहस्य / secret 11, emotional-motivational line 7.
- Formats: other 63, facts 29, katha 26, loop 9; deities: devi 33, krishna 25, ram 24, shiv 23.
- Art: cinematic 23, real-photo 16, illustrated 11, murti-darshan 7; length: <=30 s 80, 121-180 s 29, 31-60 s 24, 61-120 s 13.
- Best: "कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga" 3.5 L (1595.6x, name / plain); "माँ लिलोरी स्थान का रहस्य  जब माँ ने खुद को नदी में डुबो लिय" 1.7 L (1487.5x, जब…); "Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts" 12.1 L (1335.2x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara, facts:radar-yamdoot-roop, facts:radar-vaikunth-dwar-srirangam, facts:radar-dakshineshwar-maa-sunti, kailash:radar-tilak-dhula, pov:radar-ghar-mandir-kona.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- HINDU-SANATAN-70: "भारत के 5 ऐसे रहस्य जिनका जवाब आज तक विज्ञान नहीं दे पाया!#A" 5.3 L (channel median 2.9 L)
- Kaalchakra Edits: "कर्ण के वध के बाद क्यों टूट गए अर्जुन? | Kaalchakra Edits | " 2.9 L (channel median 2.8 L)
- GITAM RIT700: "द्रौपदी पर कीचक का हमला।✨️🕉🙏#mahabharat #sanatandharma #sh" 1.9 L (channel median 47k)
- Nirmal Mahato Verse: "गुरु द्रोणाचार्य का असली रूप और भयंकर क्रोध! 😡🔥 | महाभारत " 1.6 L (channel median 1.4 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 1.1 L (channel median 15.2 L)
- CG Hindi Fact: "मां खुड़िया रानी मंदिर का रहस्य! 450 सीढ़ियां नीचे छिपा है म" 77k (channel median 46k)
- FactJunction : "😱 काठमांडू के काल भैरव मंदिर का रहस्य! इस विशाल प्रतिमा को " 47k (channel median 92k)
- Devna Bhardwaj : "जब बेटे ने कहा “मम्मा, चौपाई सुनाओ” 🥹❤️ | श्री रामचरितमानस " 3.1 L (channel median 65k)

## Week of 2026-12-12

Runs: 2026-12-06 daily, 2026-12-07 sweep, 2026-12-08 daily, 2026-12-09 daily, 2026-12-10 daily, 2026-12-11 daily, 2026-12-12 daily; quota used 2389 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/HrSxUnapgJY) | BhaktiBits | 3.5 L | 1595.6 | 6.7 d | 19 s | name / plain | darshan | devi | murti-darshan: close-up of ivory murti face and jewelled blo |
| 2 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 3 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 4 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 5 | [Jab Zid Pe Aa Gayi Parvati l Hanuman Ansh l Parvati Full Song l Shiv P](https://youtube.com/shorts/qFj6FWVVl_4) | Bhaktiadda214 | 20.1 L | 951.2 | 5 d | 11 s | जब… | loop | shiv | cinematic: woman cooking on a clay stove in a palace kitchen |
| 6 | [कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga#matarani#](https://youtube.com/shorts/jL7c3udbrHY) | BhaktiBits | 2.1 L | 942.8 | 5.8 d | 16 s | name / plain | darshan | devi | murti-darshan: full statue in jewelled lehenga on a plate of |
| 7 | [har har Mahadev 🪷🧿📿🙏 #status #shorts](https://youtube.com/shorts/8aIF-kMoOZA) | Mahadev Power shorts | 5.4 L | 877.9 | 6.1 d | 10 s | emotional-motivational line | veer | shiv | real-photo: woman in red at a giant Shiva statue, crowd arou |
| 8 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 10.0 L | 826.7 | 3.6 d | 22 s | फिर … ने जो किया… | kailash | shiv | cinematic: two bridal-costume figures, 2-line Hindi text ban |
| 9 | [#जय# श्री #राम #जय #बालाजी #महाराज# जी #राम# राम #](https://youtube.com/shorts/BQyDYs61NkM) | Deepa Dubey 00 | 11.2 L | 752.1 | 1.5 d | 13 s | name / plain | other | hanuman | real-photo: face-cam bottom third, two monkeys before a lit  |
| 10 | [🚩 / Ram Ji Ki Anguthi Ki Khoj / Jai Shri Ram #hanuman #jaishreeram](https://youtube.com/shorts/HsSbxtDjiTw) | BHAKTI MARG CG | 9.9 L | 736 | 5.6 d | 19 s | name / plain | katha | ram | cinematic: Ram with bow and Hanuman walking on a cloudy beac |

### What's working

- 142 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 88, other question 10, emotional-motivational line 9, रहस्य / secret 8.
- Formats: other 69, katha 26, facts 22, loop 9; deities: devi 36, ram 25, krishna 25, shiv 23.
- Art: cinematic 22, real-photo 15, illustrated 7, murti-darshan 5; length: <=30 s 84, 121-180 s 25, 31-60 s 22, 61-120 s 11.
- Best: "कांच के वस्त्र पहने माँ दुर्गा की अद्भुत मूर्ति#maa#maadurga" 3.5 L (1595.6x, name / plain); "Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts" 12.1 L (1335.2x, strange visual ("X क्या कर रहे हैं? 😱")); "🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की�" 14.9 L (1091.6x, संत / लोक देवता चमत्कार).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav, facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari, facts:radar-devi-solah-shringar, facts:radar-maa-tara-mahavidya, facts:radar-swayambhu-murti, kailash:radar-haldi-pehredaar, pov:radar-nadi-phool-kinara.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Priyansh Shukla: "जब भगवान वराह और महादेव के बीच हुआ प्रलयंकारी युद्ध! 😱 #fac" 17.9 L (channel median 7.3 L)
- HINDU-SANATAN-70: "भारत के 5 ऐसे रहस्य जिनका जवाब आज तक विज्ञान नहीं दे पाया!#A" 5.3 L (channel median 2.9 L)
- Kaalchakra Edits: "कर्ण के वध के बाद क्यों टूट गए अर्जुन? | Kaalchakra Edits | " 2.9 L (channel median 2.8 L)
- GITAM RIT700: "द्रौपदी पर कीचक का हमला।✨️🕉🙏#mahabharat #sanatandharma #sh" 1.9 L (channel median 47k)
- Nirmal Mahato Verse: "गुरु द्रोणाचार्य का असली रूप और भयंकर क्रोध! 😡🔥 | महाभारत " 1.6 L (channel median 1.4 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 1.1 L (channel median 15.2 L)
- CG Hindi Fact: "मां खुड़िया रानी मंदिर का रहस्य! 450 सीढ़ियां नीचे छिपा है म" 77k (channel median 46k)
- FactJunction : "😱 काठमांडू के काल भैरव मंदिर का रहस्य! इस विशाल प्रतिमा को " 47k (channel median 92k)

## Week of 2026-12-11

Runs: 2026-12-05 daily, 2026-12-06 daily, 2026-12-07 sweep, 2026-12-08 daily, 2026-12-09 daily, 2026-12-10 daily, 2026-12-11 daily; quota used 2389 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 2 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 3 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 4 | [Jab Zid Pe Aa Gayi Parvati l Hanuman Ansh l Parvati Full Song l Shiv P](https://youtube.com/shorts/qFj6FWVVl_4) | Bhaktiadda214 | 20.1 L | 951.2 | 5 d | 11 s | जब… | loop | shiv | cinematic: woman cooking on a clay stove in a palace kitchen |
| 5 | [har har Mahadev 🪷🧿📿🙏 #status #shorts](https://youtube.com/shorts/8aIF-kMoOZA) | Mahadev Power shorts | 5.4 L | 877.9 | 6.1 d | 10 s | emotional-motivational line | veer | shiv | real-photo: woman in red at a giant Shiva statue, crowd arou |
| 6 | [राधा कृष्ण की रासलीला में पहुँचे महादेव / Radha Krishna Bhajan](https://youtube.com/shorts/Vn2bdrQrH4E) | Krishna Mahagatha | 10.0 L | 826.7 | 3.6 d | 22 s | फिर … ने जो किया… | kailash | shiv | cinematic: two bridal-costume figures, 2-line Hindi text ban |
| 7 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |
| 8 | [#जय# श्री #राम #जय #बालाजी #महाराज# जी #राम# राम #](https://youtube.com/shorts/BQyDYs61NkM) | Deepa Dubey 00 | 11.2 L | 752.1 | 1.5 d | 13 s | name / plain | other | hanuman | real-photo: face-cam bottom third, two monkeys before a lit  |
| 9 | [🚩 / Ram Ji Ki Anguthi Ki Khoj / Jai Shri Ram #hanuman #jaishreeram](https://youtube.com/shorts/HsSbxtDjiTw) | BHAKTI MARG CG | 9.9 L | 736 | 5.6 d | 19 s | name / plain | katha | ram | cinematic: Ram with bow and Hanuman walking on a cloudy beac |
| 10 | [Mahabharat ke in prernadayak dohon mein chhipa he Dharm karm Satya aur](https://youtube.com/shorts/Zrc1_OZyMhI) | Tasty Bites...😋 | 12.0 L | 718 | 6.6 d | 35 s | emotional-motivational line | other | krishna | illustrated: Krishna Vishwaroop, many faces behind, no text |

### What's working

- 156 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 103, emotional-motivational line 12, other question 10, रहस्य / secret 9.
- Formats: other 73, katha 34, facts 22, loop 15; deities: krishna 44, ram 35, shiv 23, devi 21.
- Art: cinematic 21, real-photo 13, illustrated 7, cartoon-3d 4; length: <=30 s 105, 121-180 s 22, 31-60 s 18, 61-120 s 11.
- Best: "Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts" 12.1 L (1335.2x, strange visual ("X क्या कर रहे हैं? 😱")); "🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की�" 14.9 L (1091.6x, संत / लोक देवता चमत्कार); "जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurg" 5.0 L (1047x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav, facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona, facts:radar-ravan-naabhi-amrit, facts:radar-hanuman-moti-todkar, kailash:radar-mahadev-krishna-bhajan, pov:radar-jeev-mein-hari.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "Radha Shows Krishna a MAGIC TRICK! 🪄😂 Kanha Gets SHOCKED! " 8.3 L (channel median 3.9 L)
- Jagdish Ghanchi Official: "राम आयेंगे😊🚩जय श्री राम🚩जय हनुमान🚩|| ​⁠ @Jagdish23 || #s" 3.4 L (channel median 1.6 L)
- Priyansh Shukla: "जब भगवान वराह और महादेव के बीच हुआ प्रलयंकारी युद्ध! 😱 #fac" 17.9 L (channel median 7.3 L)
- HINDU-SANATAN-70: "भारत के 5 ऐसे रहस्य जिनका जवाब आज तक विज्ञान नहीं दे पाया!#A" 5.3 L (channel median 2.9 L)
- Kaalchakra Edits: "कर्ण के वध के बाद क्यों टूट गए अर्जुन? | Kaalchakra Edits | " 2.9 L (channel median 2.8 L)
- GITAM RIT700: "द्रौपदी पर कीचक का हमला।✨️🕉🙏#mahabharat #sanatandharma #sh" 1.9 L (channel median 47k)
- Nirmal Mahato Verse: "गुरु द्रोणाचार्य का असली रूप और भयंकर क्रोध! 😡🔥 | महाभारत " 1.6 L (channel median 1.4 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 1.1 L (channel median 15.2 L)

## Week of 2026-12-10

Runs: 2026-12-04 daily, 2026-12-05 daily, 2026-12-06 daily, 2026-12-07 sweep, 2026-12-08 daily, 2026-12-09 daily, 2026-12-10 daily; quota used 2389 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 3 | [Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts](https://youtube.com/shorts/r_UwjaYvmmo) | Maya Manch iG | 12.1 L | 1335.2 | 1.7 d | 16 s | strange visual ("X क्या कर रहे हैं? 😱") | other | hanuman | real-photo: wide temple shot, monkey in red cloth beside a s |
| 4 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 5 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 6 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 7 | [Jab Zid Pe Aa Gayi Parvati l Hanuman Ansh l Parvati Full Song l Shiv P](https://youtube.com/shorts/qFj6FWVVl_4) | Bhaktiadda214 | 20.1 L | 951.2 | 5 d | 11 s | जब… | loop | shiv | cinematic: woman cooking on a clay stove in a palace kitchen |
| 8 | [har har Mahadev 🪷🧿📿🙏 #status #shorts](https://youtube.com/shorts/8aIF-kMoOZA) | Mahadev Power shorts | 5.4 L | 877.9 | 6.1 d | 10 s | emotional-motivational line | veer | shiv | real-photo: woman in red at a giant Shiva statue, crowd arou |
| 9 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |
| 10 | [Jai Hanuman Gyan Gun Sagar 🙏 / Hanuman Bhajan / Hanuman Chalisa / Baj](https://youtube.com/shorts/thLohD4Pq4Y) | Sanatan App | 10.6 L | 762.7 | 3.1 d | 21 s | name / plain | loop | hanuman | cinematic: Small boy in orange kurta offers aarti before a H |

### What's working

- 151 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 93, जब… 10, emotional-motivational line 10, other question 10.
- Formats: other 67, katha 25, facts 24, loop 22; deities: krishna 37, shiv 27, ram 24, hanuman 22.
- Art: cinematic 27, real-photo 11, illustrated 7, text-card 3; length: <=30 s 94, 121-180 s 24, 31-60 s 21, 61-120 s 12.
- Best: "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…); "Monkey Hanuman bhakt 🙏 #monkey #hanuman #fyp #shorts" 12.1 L (1335.2x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav, facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran, facts:radar-shiv-shankh-jal, facts:radar-hanuman-sita-chudamani, facts:radar-vrindavan-bansi-kuan, kailash:radar-kulfi-ganesh-gayab, pov:radar-akele-raat-rona.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "😢 क्या प्रभु श्री राम हनुमान जी को छोड़कर चले जाएंगे? | नाग" 36.7 L (channel median 8.1 L)
- Lord Creation: "Hanuman Ji 🚩 Ne Bhoot 👻 Ki Aisi  Ki Taisi Kar Di 😩 #hanum" 15.5 L (channel median 8.8 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 12.0 L (channel median 2.7 L)
- Divy Aradhna Bhakti: "Hanuman Chalisa  fast Recitation | हनुमान चालीसा पाठ | Prote" 8.4 L (channel median 2.4 L)
- Bhagwan durlabh darshan: "Hanuman Ji Ka Raudra Roop Aur Teen Mukhi Rakshas Ka Bhayanka" 7.6 L (channel median 5.1 L)
- Priyansh Shukla: "जब बाणासुर को बचाने श्री कृष्ण से युद्ध करने आ गए महादेव! 😱" 2.7 L (channel median 6.6 L)
- Vrindavan Aditya: "माकन चोर श्री कृष्ण 🦚#प्रेममंदिर #वृन्दबन #shorts" 2.2 L (channel median 83k)
- vrindavan Dharam🦚: "श्री कृष्ण ने गोपियों के लिए बनाई थी ये राधा बावड़ी 💖🙏" 1.7 L (channel median 51k)

## Week of 2026-12-09

Runs: 2026-12-03 daily, 2026-12-04 daily, 2026-12-05 daily, 2026-12-06 daily, 2026-12-07 sweep, 2026-12-08 daily, 2026-12-09 daily; quota used 2389 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 3 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 4 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 5 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 6 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 7 | [har har Mahadev 🪷🧿📿🙏 #status #shorts](https://youtube.com/shorts/8aIF-kMoOZA) | Mahadev Power shorts | 5.4 L | 877.9 | 6.1 d | 10 s | emotional-motivational line | veer | shiv | real-photo: woman in red at a giant Shiva statue, crowd arou |
| 8 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |
| 9 | [Jai Hanuman Gyan Gun Sagar 🙏 / Hanuman Bhajan / Hanuman Chalisa / Baj](https://youtube.com/shorts/thLohD4Pq4Y) | Sanatan App | 10.6 L | 762.7 | 3.1 d | 21 s | name / plain | loop | hanuman | cinematic: Small boy in orange kurta offers aarti before a H |
| 10 | [Mahabharat ke in prernadayak dohon mein chhipa he Dharm karm Satya aur](https://youtube.com/shorts/Zrc1_OZyMhI) | Tasty Bites...😋 | 12.0 L | 718 | 6.6 d | 35 s | emotional-motivational line | other | krishna | illustrated: Krishna Vishwaroop, many faces behind, no text |

### What's working

- 168 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 102, other question 13, रहस्य / secret 12, जब… 10.
- Formats: other 69, facts 25, katha 24, loop 21; deities: shiv 50, krishna 34, ram 24, devi 21.
- Art: cinematic 30, real-photo 11, illustrated 7, cartoon-3d 3; length: <=30 s 106, 31-60 s 26, 121-180 s 24, 61-120 s 12.
- Best: "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…); "🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा न" 14.8 L (1139.2x, फिर … ने जो किया…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav, facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad, facts:radar-kali-jeebh-kyun, facts:radar-khatu-mala-kyun, facts:radar-hanuman-seena-kyun, kailash:radar-chaupar-shiv-parvati, pov:radar-janmashtami-jaagran.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- @itsakshaya: "When Mahadev Tries to Mess With Parvathi Devi! 😂🔱 | Shiva " 11.6 L (channel median 3.0 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 7.2 L (channel median 15.2 L)
- Factorial xyz: "😢 क्या प्रभु श्री राम हनुमान जी को छोड़कर चले जाएंगे? | नाग" 36.7 L (channel median 8.1 L)
- Lord Creation: "Hanuman Ji 🚩 Ne Bhoot 👻 Ki Aisi  Ki Taisi Kar Di 😩 #hanum" 15.5 L (channel median 8.8 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 12.0 L (channel median 2.7 L)
- Divy Aradhna Bhakti: "Hanuman Chalisa  fast Recitation | हनुमान चालीसा पाठ | Prote" 8.4 L (channel median 2.4 L)
- Bhagwan durlabh darshan: "Hanuman Ji Ka Raudra Roop Aur Teen Mukhi Rakshas Ka Bhayanka" 7.6 L (channel median 5.1 L)
- Priyansh Shukla: "जब बाणासुर को बचाने श्री कृष्ण से युद्ध करने आ गए महादेव! 😱" 2.7 L (channel median 6.6 L)

## Week of 2026-12-08

Runs: 2026-12-02 daily, 2026-12-03 daily, 2026-12-04 daily, 2026-12-05 daily, 2026-12-06 daily, 2026-12-07 sweep, 2026-12-08 daily; quota used 2389 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 3 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 4 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 5 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 6 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 7 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 8 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |
| 9 | [Jai Hanuman Gyan Gun Sagar 🙏 / Hanuman Bhajan / Hanuman Chalisa / Baj](https://youtube.com/shorts/thLohD4Pq4Y) | Sanatan App | 10.6 L | 762.7 | 3.1 d | 21 s | name / plain | loop | hanuman | cinematic: Small boy in orange kurta offers aarti before a H |
| 10 | [Ravan Ki Lanka Kahan Thi? 1500 साल पुराना श्लोक, हैरान करने वाला जवाब](https://youtube.com/shorts/nXApGzsr1zE) | Cosmic Vibes | 14.8 L | 738.1 | 4.8 d | 178 s | other question | facts | ram | cinematic: Ram with bow on a stormy sea shore at sunset, one |

### What's working

- 165 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 90, other question 14, रहस्य / secret 13, जब… 12.
- Formats: other 66, facts 28, katha 27, loop 20; deities: krishna 38, shiv 35, ram 33, devi 21.
- Art: cinematic 30, illustrated 14, real-photo 9, cartoon-3d 4; length: <=30 s 96, 121-180 s 31, 31-60 s 25, 61-120 s 13.
- Best: "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…); "🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा न" 14.8 L (1139.2x, फिर … ने जो किया…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav, facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna, facts:radar-gandhari-patti, facts:radar-agastya-divya-baan, kailash:radar-kailash-pehli-chai, pov:radar-pehla-dhanyavad.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "😢 क्या प्रभु श्री राम हनुमान जी को छोड़कर चले जाएंगे? | नाग" 30.4 L (channel median 8.1 L)
- Bengali Bhomra By Sanchita: "Ram ji And Sita Ma Making with Clay #ram #ramayan #ramayana " 18.8 L (channel median 10.2 L)
- OG POCKET: "He is Real Jatayu🤯 In RAMAYANA🔥 #shorts #ramayan" 2.5 L (channel median 1.9 L)
- @itsakshaya: "When Mahadev Tries to Mess With Parvathi Devi! 😂🔱 | Shiva " 11.6 L (channel median 3.0 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 7.2 L (channel median 15.2 L)
- Lord Creation: "Hanuman Ji 🚩 Ne Bhoot 👻 Ki Aisi  Ki Taisi Kar Di 😩 #hanum" 15.5 L (channel median 8.8 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 12.0 L (channel median 2.7 L)
- Divy Aradhna Bhakti: "Hanuman Chalisa  fast Recitation | हनुमान चालीसा पाठ | Prote" 8.4 L (channel median 2.4 L)

## Week of 2026-12-07

Runs: 2026-12-01 daily, 2026-12-02 daily, 2026-12-03 daily, 2026-12-04 daily, 2026-12-05 daily, 2026-12-06 daily, 2026-12-07 sweep; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 3 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 4 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 14.9 L | 1091.6 | 6.7 d | 12 s | संत / लोक देवता चमत्कार | other | khatu | real-photo: CCTV-style road still, red circle on a man, murt |
| 5 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 6 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 7 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 8 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |
| 9 | [Jai Hanuman Gyan Gun Sagar 🙏 / Hanuman Bhajan / Hanuman Chalisa / Baj](https://youtube.com/shorts/thLohD4Pq4Y) | Sanatan App | 10.6 L | 762.7 | 3.1 d | 21 s | name / plain | loop | hanuman | cinematic: Small boy in orange kurta offers aarti before a H |
| 10 | [Ravan Ki Lanka Kahan Thi? 1500 साल पुराना श्लोक, हैरान करने वाला जवाब](https://youtube.com/shorts/nXApGzsr1zE) | Cosmic Vibes | 14.8 L | 738.1 | 4.8 d | 178 s | other question | facts | ram | cinematic: Ram with bow on a stormy sea shore at sunset, one |

### What's working

- 163 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 82, other question 15, रहस्य / secret 15, जब… 11.
- Formats: other 59, facts 31, katha 29, loop 20; deities: krishna 40, shiv 38, ram 23, devi 22.
- Art: cinematic 31, illustrated 16, real-photo 15, cartoon-3d 4; length: <=30 s 95, 121-180 s 28, 31-60 s 24, 61-120 s 16.
- Best: "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…); "🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा न" 14.8 L (1139.2x, फिर … ने जो किया…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav, facts:radar-datta-mahur-raat, facts:radar-arjun-yudhishthir-talwar, facts:radar-brahma-sarovar-kyun, kailash:radar-sawan-pehli-kanwar, pov:radar-thali-jootha-anna.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Nilkamal Mahto : "DANGEROUS है गरुड़ पुराण पढ़ना?👁️।#shorts" 1.3 L (channel median 96k)
- CG Hindi Fact: "खल्लारी माता मंदिर का रहस्य! भीम के पदचिन्ह, रहस्यमयी चट्टान" 1.2 L (channel median 46k)
- Factorial xyz: "😢 क्या प्रभु श्री राम हनुमान जी को छोड़कर चले जाएंगे? | नाग" 30.4 L (channel median 8.1 L)
- Bengali Bhomra By Sanchita: "Ram ji And Sita Ma Making with Clay #ram #ramayan #ramayana " 18.8 L (channel median 10.2 L)
- OG POCKET: "He is Real Jatayu🤯 In RAMAYANA🔥 #shorts #ramayan" 2.5 L (channel median 1.9 L)
- @itsakshaya: "When Mahadev Tries to Mess With Parvathi Devi! 😂🔱 | Shiva " 11.6 L (channel median 3.0 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 7.2 L (channel median 15.2 L)
- Lord Creation: "Hanuman Ji 🚩 Ne Bhoot 👻 Ki Aisi  Ki Taisi Kar Di 😩 #hanum" 15.5 L (channel median 8.8 L)

## Week of 2026-12-06

Runs: 2026-11-30 sweep, 2026-12-01 daily, 2026-12-02 daily, 2026-12-03 daily, 2026-12-04 daily, 2026-12-05 daily, 2026-12-06 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 3 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 4 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 5 | [जय दुर्गा मैया 🙏😭🥺 #sorts #jaimatadi #viralvideo #maadurga](https://youtube.com/shorts/gebCjbWDbqo) | Manish bhakti shorts  | 5.0 L | 1047 | 7 d | 11 s | name / plain | other | devi | cinematic: two crowned goddess figures underwater, bubbles,  |
| 6 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 7 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 8 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 9 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 12.6 L | 919.6 | 2.5 d | 12 s | संत / लोक देवता चमत्कार | loop | khatu | real-photo: top: road CCTV clip with a red circle, bottom: K |
| 10 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |

### What's working

- 203 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 119, जब… 15, other question 14, रहस्य / secret 13.
- Formats: other 80, katha 39, loop 25, facts 24; deities: krishna 57, shiv 54, ram 35, hanuman 27.
- Art: cinematic 33, real-photo 19, illustrated 16, cartoon-3d 6; length: <=30 s 135, 121-180 s 30, 31-60 s 22, 61-120 s 16.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi, facts:radar-ekadashi-devi-janm, facts:radar-mahakal-ujjain-raja, facts:radar-bojh-uthate-bhagwan, kailash:radar-ganesh-murti-jal, pov:radar-roop-nahi-bhaav.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 66.5 L (channel median 15.2 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 10.9 L (channel median 2.7 L)
- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 10.2 L (channel median 2.4 L)
- @itsakshaya: "Krishna Got Caught! 😂 Radha Rani's Funny Reaction! 💙 | Rad" 3.4 L (channel median 77k)
- Vrindavan Aditya: "देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ💖�" 2.9 L (channel median 83k)
- Nilkamal Mahto : "DANGEROUS है गरुड़ पुराण पढ़ना?👁️।#shorts" 1.3 L (channel median 96k)
- CG Hindi Fact: "खल्लारी माता मंदिर का रहस्य! भीम के पदचिन्ह, रहस्यमयी चट्टान" 1.2 L (channel median 46k)
- Factorial xyz: "😢 क्या प्रभु श्री राम हनुमान जी को छोड़कर चले जाएंगे? | नाग" 30.4 L (channel median 8.1 L)

## Week of 2026-12-05

Runs: 2026-11-29 daily, 2026-11-30 sweep, 2026-12-01 daily, 2026-12-02 daily, 2026-12-03 daily, 2026-12-04 daily, 2026-12-05 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 3 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 4 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 5 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 6 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 7 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 8 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 9 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 12.6 L | 919.6 | 2.5 d | 12 s | संत / लोक देवता चमत्कार | loop | khatu | real-photo: top: road CCTV clip with a red circle, bottom: K |
| 10 | [राधा की तमन्ना है, कान्हा मुझे मिल जाए ❤️  Radha Krishna Bhajan  Origi](https://youtube.com/shorts/heCuzgjEhSY) | 🌸vrindavan stories 🌸 | 8.9 L | 780.2 | 2.1 d | 11 s | emotional-motivational line | loop | krishna | cinematic: Krishna and Radha in a snowy forest, soft light,  |

### What's working

- 197 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 117, other question 16, जब… 14, emotional-motivational line 10.
- Formats: other 77, katha 33, loop 27, facts 25; deities: krishna 69, shiv 52, ram 37, hanuman 27.
- Art: cinematic 31, illustrated 17, real-photo 15, cartoon-3d 6; length: <=30 s 138, 121-180 s 27, 31-60 s 20, 61-120 s 12.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho, facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno, facts:radar-parijat-satyabhama, facts:radar-ravan-shiv-stuti, facts:radar-kamdhenu-vishwamitra, kailash:radar-narmada-shiv-vardan, pov:radar-makhan-chori-maafi.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "केवट का अनोखा प्रेम देखकर भावुक हो गए प्रभु श्री राम 🙏❤️ | " 26.4 L (channel median 6.7 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 66.5 L (channel median 15.2 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 10.9 L (channel median 2.7 L)
- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 10.2 L (channel median 2.4 L)
- @itsakshaya: "Krishna Got Caught! 😂 Radha Rani's Funny Reaction! 💙 | Rad" 3.4 L (channel median 77k)
- Vrindavan Aditya: "देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ💖�" 2.9 L (channel median 83k)
- Nilkamal Mahto : "DANGEROUS है गरुड़ पुराण पढ़ना?👁️।#shorts" 1.3 L (channel median 96k)
- CG Hindi Fact: "खल्लारी माता मंदिर का रहस्य! भीम के पदचिन्ह, रहस्यमयी चट्टान" 1.2 L (channel median 46k)

## Week of 2026-12-04

Runs: 2026-11-28 daily, 2026-11-29 daily, 2026-11-30 sweep, 2026-12-01 daily, 2026-12-02 daily, 2026-12-03 daily, 2026-12-04 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #mahadev #sho](https://youtube.com/shorts/D448X7_5vlo) | bhajan devotional bhajan | 1.16 Cr | 6818 | 5 d | 20 s | जब… | loop | shiv | cinematic: Shiv and Parvati asleep on a bed under a starry a |
| 3 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 97.8 L | 2802.5 | 6.1 d | 11 s | जब… | loop | shiv | cinematic: Woman at a clay chulha with fire, a pot and smoke |
| 4 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 5 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 6 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 7 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 8 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 16.8 L | 968.3 | 6.9 d | 21 s | name / plain | other | hanuman | real-photo: Monkey mother with baby at a Hanuman murti, mari |
| 9 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 12.6 L | 919.6 | 2.5 d | 12 s | संत / लोक देवता चमत्कार | loop | khatu | real-photo: top: road CCTV clip with a red circle, bottom: K |
| 10 | [Raghunandana 🙏🙏🚩🚩Hanuman  Chalisa / Jai Hanuman 🚩 Jai Bajrangbali](https://youtube.com/shorts/YmswsXczbm8) | MiRay Divine | 11.5 L | 769.8 | 3.1 d | 18 s | name / plain | loop | hanuman | cinematic: Hanuman swimming underwater, golden gada on the s |

### What's working

- 183 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 103, other question 17, जब… 16, emotional-motivational line 9.
- Formats: other 73, katha 26, facts 26, loop 23; deities: krishna 54, shiv 52, hanuman 35, ram 30.
- Art: cinematic 35, illustrated 16, real-photo 15, cartoon-3d 5; length: <=30 s 118, 121-180 s 29, 31-60 s 22, 61-120 s 14.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "😍Jab Zid Pe Aa Gayi Parvati 🙏 shiv shankar 🔱 #hanuman #ma" 1.16 Cr (6818x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 97.8 L (2802.5x, जब…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho, facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin, facts:radar-garud-kaliya-kyun, facts:radar-champa-shiv-varjit, kailash:radar-chheenk-dhyaan-bhang, pov:radar-dhyaan-se-suno.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 8.6 L (channel median 2.4 L)
- Suman clay art : "Bajrangbali 🙏 Handmade Clay Hanuman Ji Idol Making ✨ #short" 4.5 L (channel median 99k)
- Factorial xyz: "केवट का अनोखा प्रेम देखकर भावुक हो गए प्रभु श्री राम 🙏❤️ | " 26.4 L (channel median 6.7 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 66.5 L (channel median 15.2 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 10.9 L (channel median 2.7 L)
- @itsakshaya: "Krishna Got Caught! 😂 Radha Rani's Funny Reaction! 💙 | Rad" 3.4 L (channel median 77k)
- Vrindavan Aditya: "देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ💖�" 2.9 L (channel median 83k)
- Nilkamal Mahto : "DANGEROUS है गरुड़ पुराण पढ़ना?👁️।#shorts" 1.3 L (channel median 96k)

## Week of 2026-12-03

Runs: 2026-11-27 daily, 2026-11-28 daily, 2026-11-29 daily, 2026-11-30 sweep, 2026-12-01 daily, 2026-12-02 daily, 2026-12-03 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 68.0 L | 1947.5 | 2.1 d | 11 s | जब… | loop | devi | cinematic: woman stirring a pot at a clay chulha, smoke, no  |
| 3 | [🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा ने जो किया!](https://youtube.com/shorts/waUxpNWsxnY) | BHAKT SATYAM VLOGGER | 14.8 L | 1139.2 | 7 d | 61 s | फिर … ने जो किया… | kailash | shiv | cinematic: woman in a basket with a cobra, 1 Hindi text band |
| 4 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 5 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 6 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 7 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 8 | [🌼🙏यही चमत्कार है खाटूश्याम बाबा का कृपा देखे श्यामबाबा की🙏 #shyam #](https://youtube.com/shorts/NLXNCrcIGF0) | Manish Kirar | 12.6 L | 919.6 | 2.5 d | 12 s | संत / लोक देवता चमत्कार | loop | khatu | real-photo: top: road CCTV clip with a red circle, bottom: K |
| 9 | [Raghunandana 🙏🙏🚩🚩Hanuman  Chalisa / Jai Hanuman 🚩 Jai Bajrangbali](https://youtube.com/shorts/YmswsXczbm8) | MiRay Divine | 11.5 L | 769.8 | 3.1 d | 18 s | name / plain | loop | hanuman | cinematic: Hanuman swimming underwater, golden gada on the s |
| 10 | [Ravan Ki Lanka Kahan Thi? 1500 साल पुराना श्लोक, हैरान करने वाला जवाब](https://youtube.com/shorts/nXApGzsr1zE) | Cosmic Vibes | 14.8 L | 738.1 | 4.8 d | 178 s | other question | facts | ram | cinematic: Ram with bow on a stormy sea shore at sunset, one |

### What's working

- 191 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 112, other question 17, जब… 15, emotional-motivational line 8.
- Formats: other 78, kailash 26, katha 25, facts 25; deities: shiv 67, krishna 45, hanuman 28, ram 27.
- Art: cinematic 29, illustrated 17, real-photo 16, murti-darshan 5; length: <=30 s 125, 121-180 s 29, 31-60 s 22, 61-120 s 15.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 68.0 L (1947.5x, जब…); "🧺 महादेव ने वासुकी को छुट्टी देने से किया मना 😂 फिर गौरा न" 14.8 L (1139.2x, फिर … ने जो किया…).
- New ideas in the banks (status "idea", citation to verify): facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho, facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan, facts:radar-ganesh-bade-kaan, facts:radar-durga-das-haath, kailash:radar-chaar-baje-alarm, pov:radar-naam-jap-man-kahin.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 54.6 L (channel median 14.8 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 5.2 L (channel median 1.3 L)
- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 8.6 L (channel median 2.4 L)
- Suman clay art : "Bajrangbali 🙏 Handmade Clay Hanuman Ji Idol Making ✨ #short" 4.5 L (channel median 99k)
- Factorial xyz: "केवट का अनोखा प्रेम देखकर भावुक हो गए प्रभु श्री राम 🙏❤️ | " 26.4 L (channel median 6.7 L)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 10.9 L (channel median 2.7 L)
- @itsakshaya: "Krishna Got Caught! 😂 Radha Rani's Funny Reaction! 💙 | Rad" 3.4 L (channel median 77k)
- Vrindavan Aditya: "देखिए भगवान श्री कृष्ण जी ने अपनी बंशी से बनाया था ये कुआ💖�" 2.9 L (channel median 83k)

## Week of 2026-12-02

Runs: 2026-11-26 daily, 2026-11-27 daily, 2026-11-28 daily, 2026-11-29 daily, 2026-11-30 sweep, 2026-12-01 daily, 2026-12-02 daily; quota used 2373 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 68.0 L | 1947.5 | 2.1 d | 11 s | जब… | loop | devi | cinematic: woman stirring a pot at a clay chulha, smoke, no  |
| 3 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 4 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 5 | [साधु का पेट है या समुद्र । @BhaktiPath #ramayan #ramkatha #sitaram #in](https://youtube.com/shorts/vShsVhRKg20) | anmol sanatan talks | 13.8 L | 1031.4 | 4.8 d | 175 s | strange visual ("X क्या कर रहे हैं? 😱") | katha | ram | cartoon-3d: rishi eating large puris, a sea inset in his bel |
| 6 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 7 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 8 | [Raghunandana 🙏🙏🚩🚩Hanuman  Chalisa / Jai Hanuman 🚩 Jai Bajrangbali](https://youtube.com/shorts/YmswsXczbm8) | MiRay Divine | 11.5 L | 769.8 | 3.1 d | 18 s | name / plain | loop | hanuman | cinematic: Hanuman swimming underwater, golden gada on the s |
| 9 | [Ravan Ki Lanka Kahan Thi? 1500 साल पुराना श्लोक, हैरान करने वाला जवाब](https://youtube.com/shorts/nXApGzsr1zE) | Cosmic Vibes | 14.8 L | 738.1 | 4.8 d | 178 s | other question | facts | ram | cinematic: Ram with bow on a stormy sea shore at sunset, one |
| 10 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 12.0 L | 690.6 | 2.9 d | 21 s | name / plain | darshan | hanuman | real-photo: mother and baby monkey by offerings at a temple, |

### What's working

- 184 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 107, जब… 17, other question 15, 😱 क्यों? 8.
- Formats: other 79, katha 28, facts 27, loop 15; deities: krishna 49, shiv 46, ram 35, hanuman 28.
- Art: cinematic 23, illustrated 16, real-photo 15, murti-darshan 4; length: <=30 s 110, 121-180 s 33, 31-60 s 25, 61-120 s 16.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 68.0 L (1947.5x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question).
- New ideas in the banks (status "idea", citation to verify): facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho, facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani, facts:radar-trishanku-latka, facts:radar-yudhishthir-aadha-jhooth, kailash:radar-sabki-sunte-ganesh, pov:radar-vishwaroop-pehchan.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "केवट का अनोखा प्रेम देखकर भावुक हो गए प्रभु श्री राम 🙏❤️ | " 21.8 L (channel median 6.7 L)
- Priyansh Shukla: "क्या श्री राम की भी एक सगी बड़ी बहन थीं? 😱 #facts" 12.3 L (channel median 6.6 L)
- Kaalchakra Edits: "जब श्रीकृष्ण ने बर्बरीक से माँगा शीश दान | Kaalchakra Edits " 11.1 L (channel median 2.6 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 54.6 L (channel median 14.8 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 5.2 L (channel median 1.3 L)
- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 8.6 L (channel median 2.4 L)
- Suman clay art : "Bajrangbali 🙏 Handmade Clay Hanuman Ji Idol Making ✨ #short" 4.5 L (channel median 99k)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 10.9 L (channel median 2.7 L)

## Week of 2026-12-01

Runs: 2026-11-25 daily, 2026-11-26 daily, 2026-11-27 daily, 2026-11-28 daily, 2026-11-29 daily, 2026-11-30 sweep, 2026-12-01 daily; quota used 2347 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 68.0 L | 1947.5 | 2.1 d | 11 s | जब… | loop | devi | cinematic: woman stirring a pot at a clay chulha, smoke, no  |
| 3 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 4 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 5 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 6 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 7 | [Raghunandana 🙏🙏🚩🚩Hanuman  Chalisa / Jai Hanuman 🚩 Jai Bajrangbali](https://youtube.com/shorts/YmswsXczbm8) | MiRay Divine | 11.5 L | 769.8 | 3.1 d | 18 s | name / plain | loop | hanuman | cinematic: Hanuman swimming underwater, golden gada on the s |
| 8 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 9 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 12.0 L | 690.6 | 2.9 d | 21 s | name / plain | darshan | hanuman | real-photo: mother and baby monkey by offerings at a temple, |
| 10 | [जय श्री कृष्णा 💕🙏#krishna #bhakti #shorts #viral #video](https://youtube.com/shorts/wmuhzH7iD5U) | bhakti | 12.0 L | 651.5 | 3.8 d | 11 s | name / plain | darshan | krishna | cartoon-3d: baby Krishna in blue with a peacock feather, eat |

### What's working

- 175 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 105, जब… 16, other question 14, रहस्य / secret 10.
- Formats: other 75, katha 26, facts 26, loop 15; deities: shiv 48, krishna 46, hanuman 27, ram 26.
- Art: cinematic 26, real-photo 14, illustrated 9, murti-darshan 4; length: <=30 s 107, 121-180 s 27, 31-60 s 23, 61-120 s 18.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 68.0 L (1947.5x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question).
- New ideas in the banks (status "idea", citation to verify): facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho, facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle, facts:radar-nidhivan-raat-kyun, facts:radar-mahakal-shayan-aarti, facts:radar-bahuchar-murga-kyun, kailash:radar-mushak-bil-baadh, pov:radar-patthar-mein-paani.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "केवट का अनोखा प्रेम देखकर भावुक हो गए प्रभु श्री राम 🙏❤️ | " 21.8 L (channel median 6.7 L)
- Priyansh Shukla: "क्या श्री राम की भी एक सगी बड़ी बहन थीं? 😱 #facts" 12.3 L (channel median 6.6 L)
- Kaalchakra Edits: "जब श्रीकृष्ण ने बर्बरीक से माँगा शीश दान | Kaalchakra Edits " 11.1 L (channel median 2.6 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 54.6 L (channel median 14.8 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 5.2 L (channel median 1.3 L)
- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 8.6 L (channel median 2.4 L)
- Suman clay art : "Bajrangbali 🙏 Handmade Clay Hanuman Ji Idol Making ✨ #short" 4.5 L (channel median 99k)
- Kush Divine stories : "😱 औरत के अंदर थी भयानक काली शक्ति! हनुमान जी को भी घर में न" 10.9 L (channel median 2.7 L)

## Week of 2026-11-30

Runs: 2026-11-24 daily, 2026-11-25 daily, 2026-11-26 daily, 2026-11-27 daily, 2026-11-28 daily, 2026-11-29 daily, 2026-11-30 sweep; quota used 2363 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 10.8 L | 7878.1 | 6.8 d | 178 s | जब… | katha | shiv | illustrated: painted Yamraj and Shiv, old man on a bed, 3 Hi |
| 2 | [Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ansh / Shiv P](https://youtube.com/shorts/yTFb5o_raks) | Shyamukanojia | 68.0 L | 1947.5 | 2.1 d | 11 s | जब… | loop | devi | cinematic: woman stirring a pot at a clay chulha, smoke, no  |
| 3 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 4 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 5 | [हनुमान चालीसा सम्पूर्ण / Hanuman Chalisa Lyrics Complete #explore #han](https://youtube.com/shorts/Oif2wqf4BoY) | Aradhya Sahu | 29.9 L | 1033.3 | 2.7 d | 31 s | name / plain | loop | hanuman | murti-darshan: golden Hanuman murti with two monkeys and off |
| 6 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 7 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 8 | [Raghunandana 🙏🙏🚩🚩Hanuman  Chalisa / Jai Hanuman 🚩 Jai Bajrangbali](https://youtube.com/shorts/YmswsXczbm8) | MiRay Divine | 11.5 L | 769.8 | 3.1 d | 18 s | name / plain | loop | hanuman | cinematic: Hanuman swimming underwater, golden gada on the s |
| 9 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 10 | [राम भक्त हनुमान, भक्तों के रखवाले 🙏#Bajrangbali #JaiShreeRam #JaiHanu](https://youtube.com/shorts/erRL-2Cj2mk) | littlemagic | 12.0 L | 690.6 | 2.9 d | 21 s | name / plain | darshan | hanuman | real-photo: mother and baby monkey by offerings at a temple, |

### What's working

- 187 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 112, जब… 16, other question 10, emotional-motivational line 10.
- Formats: other 92, facts 23, katha 22, loop 15; deities: shiv 44, krishna 43, hanuman 27, ram 27.
- Art: cinematic 30, real-photo 13, murti-darshan 7, illustrated 6; length: <=30 s 117, 121-180 s 30, 31-60 s 27, 61-120 s 13.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 10.8 L (7878.1x, जब…); "Jab Zid Pe Aa Gayi Parvati / Parvati Full Song / Hanuman Ans" 68.0 L (1947.5x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question).
- New ideas in the banks (status "idea", citation to verify): facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho, facts:radar-ahiravan-patal, facts:radar-durga-vahan-sher, facts:radar-ganesh-durva, kailash:radar-ruthna-parvati, pov:radar-sankat-sabse-pehle.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Priyansh Shukla: "महादेव का सबसे खतरनाक 8 पैरों वाला अवतार! 😱 Sharabha Avatar" 24.4 L (channel median 6.6 L)
- Learn With Vishu: "मुंबई का नाम एक राक्षस पर? 😳 | मुंबा देवी की अनसुनी कथा #sh" 56k (channel median 2.7 L)
- Factorial xyz: "केवट का अनोखा प्रेम देखकर भावुक हो गए प्रभु श्री राम 🙏❤️ | " 21.8 L (channel median 6.7 L)
- Kaalchakra Edits: "जब श्रीकृष्ण ने बर्बरीक से माँगा शीश दान | Kaalchakra Edits " 11.1 L (channel median 2.6 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 54.6 L (channel median 14.8 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 5.2 L (channel median 1.3 L)
- Divy Aradhna Bhakti: "हनुमान चालीसा पाठ 🚩 Superfast 3 Minute Hanuman Chalisa | Po" 8.6 L (channel median 2.4 L)
- Suman clay art : "Bajrangbali 🙏 Handmade Clay Hanuman Ji Idol Making ✨ #short" 4.5 L (channel median 99k)

## Week of 2026-11-29

Runs: 2026-11-23 sweep, 2026-11-24 daily, 2026-11-25 daily, 2026-11-26 daily, 2026-11-27 daily, 2026-11-28 daily, 2026-11-29 daily; quota used 2363 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 8.2 L | 6011.8 | 3.8 d | 178 s | जब… | katha | shiv | illustrated: close-up Yamraj and Mahadev, old man on bed, 3  |
| 2 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 3 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 4 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 5 | [जोडी हों तो ऐसी हो राधा श्याम जैसी हो #खुबसूरत #पल🦚🙏🏻🌹 #राधा कृष्ण](https://youtube.com/shorts/QRk1_OFp4U4) | pastel dreams  | 11.0 L | 1016.5 | 3.5 d | 11 s | emotional-motivational line | other | krishna | cinematic: wide cinematic frame: woman pours water by a fire |
| 6 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 7 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 8 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 9 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 10 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |

### What's working

- 191 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 105, other question 13, जब… 12, emotional-motivational line 12.
- Formats: other 91, facts 34, katha 19, kailash 15; deities: shiv 54, krishna 33, ram 30, devi 22.
- Art: cinematic 34, real-photo 18, illustrated 10, murti-darshan 5; length: <=30 s 101, 31-60 s 36, 121-180 s 34, 61-120 s 20.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 8.2 L (6011.8x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?).
- New ideas in the banks (status "idea", citation to verify): facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani, facts:radar-radha-naam-granth, facts:radar-ram-behen-shanta, facts:radar-draupadi-laaj-kisne, kailash:radar-chhat-tapki, pov:radar-bheetar-dekho.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Priyansh Shukla: "महादेव का सबसे खतरनाक 8 पैरों वाला अवतार! 😱 Sharabha Avatar" 18.9 L (channel median 6.6 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 14.8 L (channel median 15.6 L)
- Artist Shintu Mourya: "💧Water Tank Art Of Khatu shyam ji😱🙏🏻🙇🏻 #khatushyam #kh" 7.3 L (channel median 8.1 L)
- Amit Sculpture Create: "unique mahadev murti making | mahadev idol making | shiv mur" 6.4 L (channel median 1.4 L)
- Learn With Vishu: "महादेव और विष्णु का पुत्र? 😳 भगवान अयप्पा की अनसुनी कहानी" 6.1 L (channel median 3.3 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 5.1 L (channel median 1.3 L)
- Ram editor 07: "क्यों युधिष्ठिर जी भोजन को लेकर चिंतित हुए 😱😱😱#mahabharat" 4.0 L (channel median 1.1 L)
- KaliYug: "महाभारत में शकुनि अपने जगहे बिलकुल ठीक थे! #krishna #mahadev" 3.0 L (channel median 70k)

## Week of 2026-11-28

Runs: 2026-11-22 daily, 2026-11-23 sweep, 2026-11-24 daily, 2026-11-25 daily, 2026-11-26 daily, 2026-11-27 daily, 2026-11-28 daily; quota used 2363 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 8.2 L | 6011.8 | 3.8 d | 178 s | जब… | katha | shiv | illustrated: close-up Yamraj and Mahadev, old man on bed, 3  |
| 2 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 3 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 4 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 5 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 6 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 7 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 8 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 9 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |
| 10 | [माता सीता का सिंदूर देखकर हनुमान जी ने किया ऐसा काम 😍🚩 / Jai Shree R](https://youtube.com/shorts/Vss7DIJ35QI) | kattarhindusanatandharm-ram | 11.7 L | 602.8 | 2.6 d | 25 s | फिर … ने जो किया… | katha | hanuman | cinematic: close-up Hanuman, sindoor pouring down his chest  |

### What's working

- 192 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 102, जब… 16, other question 12, 😱 क्यों? 12.
- Formats: other 91, facts 35, kailash 15, darshan 14; deities: shiv 56, hanuman 37, krishna 25, devi 22.
- Art: cinematic 34, real-photo 17, illustrated 10, cartoon-3d 6; length: <=30 s 94, 31-60 s 42, 121-180 s 37, 61-120 s 19.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 8.2 L (6011.8x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?).
- New ideas in the banks (status "idea", citation to verify): facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau, facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar, facts:radar-nagpash-ram-lakshman, facts:radar-gita-3-35-svadharma, facts:radar-leta-hanuman-prayagraj, kailash:radar-nandi-ghanti-kho-gayi, pov:radar-bachchon-ko-kahani.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Bengali Bhomra By Sanchita: "Clay Se Banaya Ram Bhakt Hanuman #hanuman #hanumanji #shorts" 13.3 L (channel median 7.3 L)
- Priyansh Shukla: "जब गोवर्धन उठाते ही पत्थर बनने लगा हनुमान जी का शरीर! 😱  #f" 10.0 L (channel median 6.6 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 14.8 L (channel median 15.6 L)
- Artist Shintu Mourya: "💧Water Tank Art Of Khatu shyam ji😱🙏🏻🙇🏻 #khatushyam #kh" 7.3 L (channel median 8.1 L)
- Amit Sculpture Create: "unique mahadev murti making | mahadev idol making | shiv mur" 6.4 L (channel median 1.4 L)
- Learn With Vishu: "महादेव और विष्णु का पुत्र? 😳 भगवान अयप्पा की अनसुनी कहानी" 6.1 L (channel median 3.3 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 5.1 L (channel median 1.3 L)
- Ram editor 07: "क्यों युधिष्ठिर जी भोजन को लेकर चिंतित हुए 😱😱😱#mahabharat" 4.0 L (channel median 1.1 L)

## Week of 2026-11-27

Runs: 2026-11-21 daily, 2026-11-22 daily, 2026-11-23 sweep, 2026-11-24 daily, 2026-11-25 daily, 2026-11-26 daily, 2026-11-27 daily; quota used 2363 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगाते देख रह ग](https://youtube.com/shorts/nLHh7tRWfLE) | दिव्य रहस्य | 8.2 L | 6011.8 | 3.8 d | 178 s | जब… | katha | shiv | illustrated: close-up Yamraj and Mahadev, old man on bed, 3  |
| 2 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 3 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 4 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 5 | [🥹समुद्र में खो गईं माता पार्वती 😢 महादेव जाल लेकर ढूंढने निकले 🙏🏻 ](https://youtube.com/shorts/FiMxEYyCEkM) | Mahadev Ki Deewani  | 14.3 L | 997.3 | 7.1 d | 61 s | emotional-motivational line | kailash | shiv | cinematic: one Shiv figure running with a spear in rain, no  |
| 6 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 7 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 8 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 9 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |
| 10 | [माता सीता का सिंदूर देखकर हनुमान जी ने किया ऐसा काम 😍🚩 / Jai Shree R](https://youtube.com/shorts/Vss7DIJ35QI) | kattarhindusanatandharm-ram | 11.7 L | 602.8 | 2.6 d | 25 s | फिर … ने जो किया… | katha | hanuman | cinematic: close-up Hanuman, sindoor pouring down his chest  |

### What's working

- 183 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 95, जब… 14, other question 13, 😱 क्यों? 12.
- Formats: other 82, facts 33, katha 15, kailash 15; deities: shiv 65, hanuman 25, devi 23, ram 19.
- Art: cinematic 32, real-photo 16, illustrated 9, cartoon-3d 6; length: <=30 s 93, 31-60 s 42, 121-180 s 31, 61-120 s 17.
- Best: "जब वृद्ध के प्राण लेने पहुँचे यमराज, तो महादेव को झाड़ू लगात" 8.2 L (6011.8x, जब…); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?).
- New ideas in the banks (status "idea", citation to verify): facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau, facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay, facts:radar-gajasur-pet-mahadev, facts:radar-nandi-shilad-putra, kailash:radar-trishul-chhupa, pov:radar-mrityu-ka-dar.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Mister Virat Kumar Subhash Chandra Bose: "महादेव ने क्यों कहा, सोना-चांदी नहीं, बांस ही सबसे पवित्र है" 13.7 L (channel median 6.1 L)
- Priyansh Shukla: "महादेव का सबसे खतरनाक 8 पैरों वाला अवतार! 😱 Sharabha Avatar" 11.8 L (channel median 6.6 L)
- Priti Verma: "आखिर महादेव का सारा खाना किसने खाया😡😂 #mahadev #shivparvat" 7.3 L (channel median 1.7 L)
- Learn With Vishu: "महादेव और विष्णु का पुत्र? 😳 भगवान अयप्पा की अनसुनी कहानी" 5.0 L (channel median 3.3 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 4.6 L (channel median 1.3 L)
- Bengali Bhomra By Sanchita: "Clay Se Banaya Ram Bhakt Hanuman #hanuman #hanumanji #shorts" 13.3 L (channel median 7.3 L)
- khatu shyam manona dham: "Mere Pyare Baba Ka Jannam Din Aa Gaya l 🙏🚩 #shyam #birthda" 14.8 L (channel median 15.6 L)
- Artist Shintu Mourya: "💧Water Tank Art Of Khatu shyam ji😱🙏🏻🙇🏻 #khatushyam #kh" 7.3 L (channel median 8.1 L)

## Week of 2026-11-26

Runs: 2026-11-20 daily, 2026-11-21 daily, 2026-11-22 daily, 2026-11-23 sweep, 2026-11-24 daily, 2026-11-25 daily, 2026-11-26 daily; quota used 2363 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन देवताओं एवं ](https://youtube.com/shorts/lTgQXbz-ur8) | chetna parekar | 4.1 L | 1689.6 | 4.6 d | 16 s | other question | facts | mahabharat | infographic-2d: family-tree chart: 5 labelled portraits, arr |
| 3 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 4 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 5 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 6 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 7 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 8 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 9 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |
| 10 | [माता सीता का सिंदूर देखकर हनुमान जी ने किया ऐसा काम 😍🚩 / Jai Shree R](https://youtube.com/shorts/Vss7DIJ35QI) | kattarhindusanatandharm-ram | 11.7 L | 602.8 | 2.6 d | 25 s | फिर … ने जो किया… | katha | hanuman | cinematic: close-up Hanuman, sindoor pouring down his chest  |

### What's working

- 157 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 76, रहस्य / secret 12, other question 11, 😱 क्यों? 10.
- Formats: other 71, facts 33, katha 16, loop 10; deities: shiv 37, hanuman 26, ram 24, devi 23.
- Art: cinematic 28, real-photo 12, illustrated 11, cartoon-3d 5; length: <=30 s 65, 31-60 s 42, 121-180 s 32, 61-120 s 18.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "#mahabharth के अनुसार पांडवों, कर्ण और द्रौपदी का जन्म इन दे" 4.1 L (1689.6x, other question); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?).
- New ideas in the banks (status "idea", citation to verify): facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau, facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya, facts:radar-pandav-devta-ansh, facts:radar-janki-kund-rahasya, facts:radar-jatasur-chhal, kailash:radar-mushak-ghamand, pov:radar-smaran-samay.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 17.8 L (channel median 7.1 L)
- Priyansh Shukla: "भीष्म पितामह ने श्री कृष्ण की प्रतिज्ञा कैसे तुड़वाई? 😱 #fac" 6.6 L (channel median 7.3 L)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)
- Mister Virat Kumar Subhash Chandra Bose: "महादेव ने क्यों कहा, सोना-चांदी नहीं, बांस ही सबसे पवित्र है" 13.7 L (channel median 6.1 L)
- Priti Verma: "आखिर महादेव का सारा खाना किसने खाया😡😂 #mahadev #shivparvat" 7.3 L (channel median 1.7 L)
- Learn With Vishu: "महादेव और विष्णु का पुत्र? 😳 भगवान अयप्पा की अनसुनी कहानी" 5.0 L (channel median 3.3 L)
- Bhakti Zon : "🙏 तीनो नयन से सुतल महादेव, भोलेनाथ की महिमा अपरंपार बा।" 4.6 L (channel median 1.3 L)
- Bengali Bhomra By Sanchita: "Clay Se Banaya Ram Bhakt Hanuman #hanuman #hanumanji #shorts" 13.3 L (channel median 7.3 L)

## Week of 2026-11-25

Runs: 2026-11-19 daily, 2026-11-20 daily, 2026-11-21 daily, 2026-11-22 daily, 2026-11-23 sweep, 2026-11-24 daily, 2026-11-25 daily; quota used 2341 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 3 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 4 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 5 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 12.8 L | 760.9 | 6.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: Shiv, Parvati and Ganesh around a glowing blue po |
| 6 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 7 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 8 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |
| 9 | [माता सीता का सिंदूर देखकर हनुमान जी ने किया ऐसा काम 😍🚩 / Jai Shree R](https://youtube.com/shorts/Vss7DIJ35QI) | kattarhindusanatandharm-ram | 11.7 L | 602.8 | 2.6 d | 25 s | फिर … ने जो किया… | katha | hanuman | cinematic: close-up Hanuman, sindoor pouring down his chest  |
| 10 | [कौन है असली पार्वती? 😱 महादेव भी हुए हैरान! 🔱🕉️#mahadev #mataparvat](https://youtube.com/shorts/fjwraQhby3Y) | priyanshi  | 13.7 L | 560 | 6.5 d | 33 s | other question | kailash | shiv | cinematic: close-up bridal Parvati with folded hands, Shiv b |

### What's working

- 143 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 68, रहस्य / secret 14, strange visual ("X क्या कर रहे हैं? 😱") 9, 😱 क्यों? 8.
- Formats: other 65, facts 32, katha 14, loop 10; deities: shiv 40, hanuman 25, devi 23, krishna 17.
- Art: cinematic 27, real-photo 14, illustrated 12, murti-darshan 4; length: <=30 s 60, 31-60 s 37, 121-180 s 30, 61-120 s 16.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?); "विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shor" 21.6 L (1146.5x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau, facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye, facts:radar-trimbak-teen-mukh, facts:radar-angarmoti-naam, kailash:radar-chhata-kisne-liya, pov:radar-line-dhairya.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)
- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 17.8 L (channel median 7.1 L)
- Priyansh Shukla: "भीष्म पितामह ने श्री कृष्ण की प्रतिज्ञा कैसे तुड़वाई? 😱 #fac" 6.6 L (channel median 7.3 L)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)
- Mister Virat Kumar Subhash Chandra Bose: "महादेव ने क्यों कहा, सोना-चांदी नहीं, बांस ही सबसे पवित्र है" 13.7 L (channel median 6.1 L)
- Priti Verma: "आखिर महादेव का सारा खाना किसने खाया😡😂 #mahadev #shivparvat" 7.3 L (channel median 1.7 L)

## Week of 2026-11-24

Runs: 2026-11-18 daily, 2026-11-19 daily, 2026-11-20 daily, 2026-11-21 daily, 2026-11-22 daily, 2026-11-23 sweep, 2026-11-24 daily; quota used 2367 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 3 | [विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shorts](https://youtube.com/shorts/uJqsVTdch7Y) | BHAKTI FACTS | 21.6 L | 1146.5 | 6.8 d | 169 s | strange visual ("X क्या कर रहे हैं? 😱") | facts | vishnu | cinematic: blue deity body on cracked ground, head lying apa |
| 4 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 5 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 6 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 7 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 10.9 L | 648.1 | 4.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: alarmed Parvati, Shiv and Bal Ganesh, glowing blu |
| 8 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 9 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |
| 10 | [माता सीता का सिंदूर देखकर हनुमान जी ने किया ऐसा काम 😍🚩 / Jai Shree R](https://youtube.com/shorts/Vss7DIJ35QI) | kattarhindusanatandharm-ram | 11.7 L | 602.8 | 2.6 d | 25 s | फिर … ने जो किया… | katha | hanuman | cinematic: close-up Hanuman, sindoor pouring down his chest  |

### What's working

- 155 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 77, रहस्य / secret 13, 😱 क्यों? 9, strange visual ("X क्या कर रहे हैं? 😱") 9.
- Formats: other 75, facts 32, katha 13, loop 12; deities: shiv 40, devi 34, hanuman 25, krishna 17.
- Art: cinematic 32, real-photo 16, illustrated 10, murti-darshan 7; length: <=30 s 68, 31-60 s 42, 121-180 s 29, 61-120 s 16.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?); "विष्णु जी का सिर कैसे कटा? 😱 हयग्रीव अवतार का रहस्य / #shor" 21.6 L (1146.5x, strange visual ("X क्या कर रहे हैं? 😱")).
- New ideas in the banks (status "idea", citation to verify): facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau, facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant, facts:radar-khatu-lakhdatar, facts:radar-shiv-sharabh-roop, facts:radar-hanuman-sanjeevani-pahad, kailash:radar-chudiyan-gayab, pov:radar-mandir-na-ja-paaye.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 16.0 L (channel median 6.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)
- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)
- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 17.8 L (channel median 7.1 L)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)
- Priti Verma: "आखिर महादेव का सारा खाना किसने खाया😡😂 #mahadev #shivparvat" 7.3 L (channel median 1.7 L)

## Week of 2026-11-23

Runs: 2026-11-17 daily, 2026-11-18 daily, 2026-11-19 daily, 2026-11-20 daily, 2026-11-21 daily, 2026-11-22 daily, 2026-11-23 sweep; quota used 2367 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे बड़ा त्या](https://youtube.com/shorts/RJLRkvY-AdM) | Ulta Gyann | 11.9 L | 1488.5 | 5.7 d | 122 s | 😱 क्यों? | facts | ram | illustrated: Lakshman asleep under a tree, Ram by the river  |
| 3 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 4 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 15.4 L | 957.3 | 6.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: seated blue deity flanked by 3 figures, Shesh naa |
| 5 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 6 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 7 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 8 | [कैलाश में छिपा था महादेव का सबसे बड़ा रहस्य! 😱 आखिर कौन था गद्दार?](https://youtube.com/shorts/7Ct4NJCXeAg) | दिव्य कथा स्टूडियो | 10.9 L | 648.1 | 4.9 d | 65 s | रहस्य / secret | kailash | shiv | cinematic: alarmed Parvati, Shiv and Bal Ganesh, glowing blu |
| 9 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 12.5 L | 626.2 | 6.7 d | 171 s | जब… | facts | hanuman | cinematic: seated Hanuman in meditation at a temple with a f |
| 10 | [sheru bhai 🆚 Mahadev 🔱🦁महादेव के भक्त और शेरू भाई के फैन कमेंट जरूर](https://youtube.com/shorts/_Qo8Ot0yZSo) | Mayna Patra | 28.4 L | 613.6 | 4.7 d | 54 s | name / plain | other | shiv | illustrated: versus frame: Sheru on a throne vs Mahadev, 2 t |

### What's working

- 162 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 93, रहस्य / secret 13, emotional-motivational line 10, 😱 क्यों? 8.
- Formats: other 72, facts 29, katha 23, loop 16; deities: shiv 41, ram 30, hanuman 28, krishna 27.
- Art: cinematic 31, real-photo 11, illustrated 9, cartoon-3d 5; length: <=30 s 78, 31-60 s 42, 121-180 s 26, 61-120 s 16.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "लक्ष्मण 14 साल तक क्यों नहीं सोए? 😱 उर्मिला ने किया था सबसे" 11.9 L (1488.5x, 😱 क्यों?); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau, facts:radar-andhak-janm, facts:radar-kali-krodh-shiv, facts:radar-vidur-neeti, kailash:radar-der-se-ghar-aaye, pov:radar-jalan-shant.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 9.7 L (channel median 7.1 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 16.0 L (channel median 6.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)
- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)

## Week of 2026-11-22

Runs: 2026-11-16 sweep, 2026-11-17 daily, 2026-11-18 daily, 2026-11-19 daily, 2026-11-20 daily, 2026-11-21 daily, 2026-11-22 daily; quota used 2366 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 3 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 4 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 5 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 6 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 7 | [माता सीता का सिंदूर देखकर हनुमान जी ने किया ऐसा काम 😍🚩 / Jai Shree R](https://youtube.com/shorts/Vss7DIJ35QI) | kattarhindusanatandharm-ram | 11.7 L | 602.8 | 2.6 d | 25 s | फिर … ने जो किया… | katha | hanuman | cinematic: close-up Hanuman, sindoor pouring down his chest  |
| 8 | [हनुमान चालीसा🙏#hanuman #shorts #bhakti #shreeram](https://youtube.com/shorts/5nCGy7sKjYw) | Aarohi | 10.8 L | 544.3 | 1 d | 10 s | name / plain | loop | hanuman | cinematic: Ram with bow and child Hanuman on a motorbike, st |
| 9 | [जब रावण और हनुमान जी के बीच हुआ एक मुक्के का युद्ध! जानिए किसमें था सब](https://youtube.com/shorts/kW97Vejt1Gk) | Mr India& Bharat  | 10.7 L | 534.4 | 5.7 d | 171 s | जब… | facts | hanuman | cinematic: calm seated Hanuman before a temple lamp, no figh |
| 10 | [हनुमान चालीसा संपूर्ण ❤️🙏#viral #sanatandharma #shorts #trending #baj](https://youtube.com/shorts/dC8BqrPHTSE) | Radhe Radhe ji@459 | 10.3 L | 519.9 | 6.5 d | 21 s | name / plain | loop | hanuman | cinematic: Hanuman underwater facing a snapping sea creature |

### What's working

- 143 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 78, emotional-motivational line 15, रहस्य / secret 11, जब… 8.
- Formats: other 67, katha 26, facts 21, loop 17; deities: krishna 31, hanuman 28, shiv 27, ram 26.
- Art: cinematic 38, real-photo 10, illustrated 6, cartoon-3d 6; length: <=30 s 73, 31-60 s 33, 121-180 s 25, 61-120 s 12.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle); "जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय" 9.0 L (876.2x, emotional-motivational line).
- New ideas in the banks (status "idea", citation to verify): facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya, facts:radar-hanuman-musthi-ravan, facts:radar-krishna-makhan-chor, facts:radar-krishna-bansuri-bans, kailash:radar-mehndi-rang-halka, pov:radar-pehli-roti-gau.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)
- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 7.3 L (channel median 7.1 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)
- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)

## Week of 2026-11-21

Runs: 2026-11-15 sweep, 2026-11-16 sweep, 2026-11-17 daily, 2026-11-18 daily, 2026-11-19 daily, 2026-11-20 daily, 2026-11-21 daily; quota used 2977 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 3 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 4 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 5 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 6 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 7 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 8 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 9 | [jay maa durga🙏😂#bhakti #jaimaadurga  #shorts 🌺 / mata rani bhajan 2](https://youtube.com/shorts/jDW2D-3RQqk) | Radha Rani Bhakti Dham | 6.9 L | 489.3 | 4.8 d | 11 s | name / plain | loop | devi | murti-darshan: underwater goddess murti with smoke and bubbl |
| 10 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 7.7 L | 479.7 | 3.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: Ram darbar: seated blue-skinned Ram under a Shesh |

### What's working

- 113 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 59, emotional-motivational line 16, रहस्य / secret 10, other question 6.
- Formats: other 49, katha 26, facts 17, loop 11; deities: ram 28, shiv 26, devi 21, krishna 21.
- Art: cinematic 31, real-photo 11, illustrated 6, murti-darshan 5; length: <=30 s 59, 31-60 s 25, 121-180 s 18, 61-120 s 11.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata, facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama, facts:radar-sheesh-yudh-dekha, facts:radar-shiv-tulsi-nahi, kailash:radar-darpan-kho-gaya, pov:radar-dhokha-dhairya.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)
- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)

## Week of 2026-11-20

Runs: 2026-11-15 sweep, 2026-11-16 sweep, 2026-11-17 daily, 2026-11-18 daily, 2026-11-19 daily, 2026-11-20 daily; quota used 2723 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱](https://youtube.com/shorts/icIBvvOfw-Y) | PS creation cartoon | 22.5 L | 3781.5 | 5.8 d | 176 s | रहस्य / secret | katha | ram | illustrated: giant AI eagle close-up, Hanuman group pointing |
| 2 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 3 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 4 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 5 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 6 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 7 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 8 | [रामायण के अनसुने किस्से 🙏🚩 / जानिए ऐसी बातें जो बहुत कम लोग जानते है](https://youtube.com/shorts/kbykUAvmivY) | Simee Kaur | 8.4 L | 752.4 | 5.1 d | 122 s | रहस्य / secret | facts | ram | illustrated: dim palace hall, seated sage, red 'Jai Shri Ram |
| 9 | [jay maa durga🙏😂#bhakti #jaimaadurga  #shorts 🌺 / mata rani bhajan 2](https://youtube.com/shorts/jDW2D-3RQqk) | Radha Rani Bhakti Dham | 6.9 L | 489.3 | 4.8 d | 11 s | name / plain | loop | devi | murti-darshan: underwater goddess murti with smoke and bubbl |
| 10 | [रामायण रहस्य #spiritualawarness #spirituality #shortsfeed](https://youtube.com/shorts/v6Ygkxtn_BI) | अरुण कुमार शर्मा काशी | 7.7 L | 479.7 | 3.1 d | 80 s | रहस्य / secret | facts | ram | cinematic: Ram darbar: seated blue-skinned Ram under a Shesh |

### What's working

- 92 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 50, emotional-motivational line 14, रहस्य / secret 9, 😱 क्यों? 3.
- Formats: other 42, katha 21, facts 16, loop 8; deities: ram 28, krishna 21, devi 20, shiv 7.
- Art: cinematic 21, real-photo 10, illustrated 6, cartoon-3d 4; length: <=30 s 46, 31-60 s 20, 121-180 s 17, 61-120 s 9.
- Best: "जटायु से भी 10 गुना शक्तिशाली था संपाति! 😱" 22.5 L (3781.5x, रहस्य / secret); "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata, facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi, facts:radar-vibhishan-lanka-raaj, facts:radar-hanuman-poonch-aag, facts:radar-karn-kavach-kundal, kailash:radar-jhoola-toota, pov:radar-galti-kshama.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)
- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)
-  Raw Talks With Anaya
: "महाभारत के युद्ध में मारे गए थे 1 अरब 66 करोड़ योद्धा? 😱 | " 1.5 L (channel median 53k)

## Week of 2026-11-19

Runs: 2026-11-15 sweep, 2026-11-16 sweep, 2026-11-17 daily, 2026-11-18 daily, 2026-11-19 daily; quota used 2469 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 2 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 3 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 4 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 5 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 6 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 7 | [jay maa durga🙏😂#bhakti #jaimaadurga  #shorts 🌺 / mata rani bhajan 2](https://youtube.com/shorts/jDW2D-3RQqk) | Radha Rani Bhakti Dham | 6.9 L | 489.3 | 4.8 d | 11 s | name / plain | loop | devi | murti-darshan: underwater goddess murti with smoke and bubbl |
| 8 | [माँ दुर्गा का जल में दिव्य मिलन 🙏😭 / विसर्जन का भावुक दृश्य / Jai Ma](https://youtube.com/shorts/J3bRy8f_lyw) | Manish  | 4.5 L | 440.3 | 5.9 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statues in water, marigold petals, cryin |
| 9 | [सूर्यदेव के सात घोड़े और अरुण देव की अद्भुत कथा 😱/ सूर्य रथ का रहस्य ](https://youtube.com/shorts/VlnGxCQQThM) | Divya Katha Sansar | 6.3 L | 409.8 | 2.5 d | 180 s | रहस्य / secret | facts | surya | cinematic: young deity rising from a cracked golden egg with |
| 10 | [विसर्जन के बाद माँ दुर्गा की अनोखी कहानी 😢🌺 / माँ की विदाई का भावुक ](https://youtube.com/shorts/rqH7xW-Ir7E) | Manish  | 4.6 L | 352.1 | 6.9 d | 11 s | emotional-motivational line | katha | devi | cinematic: close-up of a crying Durga statue, red and gold,  |

### What's working

- 73 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 43, emotional-motivational line 12, रहस्य / secret 4, 😱 क्यों? 3.
- Formats: other 33, katha 17, facts 10, loop 8; deities: devi 20, ram 20, krishna 17, shiv 7.
- Art: cinematic 20, real-photo 8, murti-darshan 4, text-card 3; length: <=30 s 42, 31-60 s 16, 121-180 s 11, 61-120 s 4.
- Best: "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle); "श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts" 31.3 L (957.8x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata, facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi, facts:radar-samundra-shivling, facts:radar-ravan-shivling-baidyanath, facts:radar-garuda-garbh-vachan, kailash:radar-kamandal-jal-kam, pov:radar-sach-ki-gawahi.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)
- Learn With Vishu: "मरने के बाद पहली रात आत्मा कहाँ होती है? 😳 गरुड़ पुराण का र" 4.1 L (channel median 2.6 L)
- CG Hindi Fact: "देवरानी-जेठानी मंदिर का रहस्य! जीव-जंतुओं से बनी भगवान शिव क" 1.4 L (channel median 44k)
- Dharmik Yatra vlog1M: "नीलकंठ महादेव का गुप्त रहस्य🚩 |समुद्र मंथन का वो विष महादेव" 38k (channel median 48k)

## Week of 2026-11-18

Runs: 2026-11-15 sweep, 2026-11-16 sweep, 2026-11-17 daily, 2026-11-18 daily; quota used 2237 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 2 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 3 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 4 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 5 | [🌺#माँ दुर्गा की अंतिम विदाई 🙏 / नम आँखों से भक्तों ने दी माँ को विदा](https://youtube.com/shorts/m-pAzJqfVS0) | Benny Bhalchanra | 10.6 L | 855.9 | 6.1 d | 11 s | emotional-motivational line | other | devi | cinematic: Durga idol on a float in the sea, crying devotees |
| 6 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 7 | [jay maa durga🙏😂#bhakti #jaimaadurga  #shorts 🌺 / mata rani bhajan 2](https://youtube.com/shorts/jDW2D-3RQqk) | Radha Rani Bhakti Dham | 6.9 L | 489.3 | 4.8 d | 11 s | name / plain | loop | devi | murti-darshan: underwater goddess murti with smoke and bubbl |
| 8 | [माँ दुर्गा का जल में दिव्य मिलन 🙏😭 / विसर्जन का भावुक दृश्य / Jai Ma](https://youtube.com/shorts/J3bRy8f_lyw) | Manish  | 4.5 L | 440.3 | 5.9 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statues in water, marigold petals, cryin |
| 9 | [सूर्यदेव के सात घोड़े और अरुण देव की अद्भुत कथा 😱/ सूर्य रथ का रहस्य ](https://youtube.com/shorts/VlnGxCQQThM) | Divya Katha Sansar | 6.3 L | 409.8 | 2.5 d | 180 s | रहस्य / secret | facts | surya | cinematic: young deity rising from a cracked golden egg with |
| 10 | [विसर्जन के बाद माँ दुर्गा की अनोखी कहानी 😢🌺 / माँ की विदाई का भावुक ](https://youtube.com/shorts/rqH7xW-Ir7E) | Manish  | 4.6 L | 352.1 | 6.9 d | 11 s | emotional-motivational line | katha | devi | cinematic: close-up of a crying Durga statue, red and gold,  |

### What's working

- 67 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 42, emotional-motivational line 12, 😱 क्यों? 3, listicle 2.
- Formats: other 33, katha 15, loop 8, facts 7; deities: devi 20, ram 20, krishna 17, shiv 4.
- Art: cinematic 19, real-photo 4, murti-darshan 4, text-card 3; length: <=30 s 42, 31-60 s 14, 121-180 s 8, 61-120 s 3.
- Best: "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle); "श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts" 31.3 L (957.8x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata, facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem, facts:radar-murti-visarjan-jal, facts:radar-akshat-kyun-chadhate, facts:radar-aruna-bina-pair, kailash:radar-akshat-gayab, pov:radar-visarjan-main-kahin-nahi.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)
- Mister Virat Kumar Subhash Chandra Bose: "रावण, जो कैलाश उठा सकता था, उसे एक देवी ने पैर के अंगूठे से " 8.7 L (channel median 5.0 L)

## Week of 2026-11-17

Runs: 2026-11-15 sweep, 2026-11-16 sweep, 2026-11-17 daily; quota used 1983 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 2 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 25.8 L | 978.4 | 6.5 d | 156 s | listicle | other | ram | text-card: two speakers' photos, red text band 'श्रीराम के 5 |
| 3 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 4 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 5 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 13.3 L | 796.7 | 4.7 d | 20 s | emotional-motivational line | loop | krishna | cartoon-3d: Radha and Krishna at a lotus pond with koi fish  |
| 6 | [माँ दुर्गा का जल में दिव्य मिलन 🙏😭 / विसर्जन का भावुक दृश्य / Jai Ma](https://youtube.com/shorts/J3bRy8f_lyw) | Manish  | 4.5 L | 440.3 | 5.9 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statues in water, marigold petals, cryin |
| 7 | [विसर्जन के बाद माँ दुर्गा की अनोखी कहानी 😢🌺 / माँ की विदाई का भावुक ](https://youtube.com/shorts/rqH7xW-Ir7E) | Manish  | 4.6 L | 352.1 | 6.9 d | 11 s | emotional-motivational line | katha | devi | cinematic: close-up of a crying Durga statue, red and gold,  |
| 8 | [आख़िर राधा रानी ने रुक्मिणी देवी को धूल क्यों दी? #shorts #radhakrishn](https://youtube.com/shorts/L6MHIoRvMYA) | AnantVerse | 8.3 L | 351.3 | 6.8 d | 178 s | 😱 क्यों? | facts | krishna | cinematic: single bridal portrait of a woman in red and gold |
| 9 | [500 वर्ष का बनवास जो बिताया है चलो अयोध्या श्री राम ने बुलाया है#jaysh](https://youtube.com/shorts/viy126XoFdM) | mmvines | 29.0 L | 212.3 | 4 d | 59 s | emotional-motivational line | other | ram | other: M and Z cookie letters floating over a road, a man ly |
| 10 | [माता रानी का चमत्कार! 🙏❤️ #Shorts #navratri #durga #maa #ai #animatio](https://youtube.com/shorts/MDGMPRyzrEQ) | Bhakti Leela Dham | 30.0 L | 181 | 6 d | 21 s | संत / लोक देवता चमत्कार | other | devi | cartoon-3d: dark tiger on the ground, crowned weeping goddes |

### What's working

- 50 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 33, emotional-motivational line 10, listicle 2, 😱 क्यों? 2.
- Formats: other 23, katha 14, loop 6, facts 4; deities: ram 20, krishna 17, devi 6, hanuman 3.
- Art: cinematic 11, other 3, real-photo 2, cartoon-3d 2; length: <=30 s 34, 31-60 s 9, 121-180 s 6, 61-120 s 1.
- Best: "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 25.8 L (978.4x, listicle); "श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts" 31.3 L (957.8x, name / plain).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata, facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye, facts:radar-hanuman-sankatmochan, facts:radar-lakshman-14-saal-jaagran, facts:radar-ganesh-modak-kyun, kailash:radar-modak-thaali-khaali, pov:radar-ananya-bhakti-yog-kshem.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)
- Rahul Panwar: "मेरे तन में भी राम मेरे मन में भी राम, जय श्रीराम, श्रीराम, " 5.3 L (channel median 2.0 L)

## Week of 2026-11-16

Runs: 2026-11-15 sweep, 2026-11-16 sweep; quota used 1729 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 2 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 3 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 24.3 L | 923.3 | 5.5 d | 156 s | other question | other | ram | text-card: 2 real photos of speakers, Ram illustration, 3 te |
| 4 | [जल में समा गईं माँ दुर्गा, भक्तों की आँखें हुईं नम 😢🙏 / जय माता दी �](https://youtube.com/shorts/cmbAxtdk4a8) | Manish  | 9.0 L | 876.2 | 6.4 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statue half in river, marigold, text ban |
| 5 | [जोड़ी हो तो ऐसी हो  / Jodi Ho To Aisi Ho / Radha Krishna Bhajan #short](https://youtube.com/shorts/8OKh9uSUeHg) | Aparna Dev Darshan  | 10.4 L | 620.8 | 3.7 d | 20 s | name / plain | loop | krishna | cartoon-3d: AI Radha-Krishna by a lotus pond with koi and a  |
| 6 | [माँ दुर्गा का जल में दिव्य मिलन 🙏😭 / विसर्जन का भावुक दृश्य / Jai Ma](https://youtube.com/shorts/J3bRy8f_lyw) | Manish  | 4.5 L | 440.3 | 5.9 d | 11 s | emotional-motivational line | other | devi | cinematic: AI Durga statues in water, marigold petals, cryin |
| 7 | [विसर्जन के बाद माँ दुर्गा की अनोखी कहानी 😢🌺 / माँ की विदाई का भावुक ](https://youtube.com/shorts/rqH7xW-Ir7E) | Manish  | 4.6 L | 352.1 | 6.9 d | 11 s | emotional-motivational line | katha | devi | cinematic: close-up of a crying Durga statue, red and gold,  |
| 8 | [माता रानी का चमत्कार! 🙏❤️ #Shorts #navratri #durga #maa #ai #animatio](https://youtube.com/shorts/MDGMPRyzrEQ) | Bhakti Leela Dham | 30.0 L | 181 | 6 d | 21 s | संत / लोक देवता चमत्कार | other | devi | cartoon-3d: dark tiger on the ground, crowned weeping goddes |
| 9 | [500 वर्ष का बनवास जो बिताया है चलो अयोध्या श्री राम ने बुलाया है#jaysh](https://youtube.com/shorts/viy126XoFdM) | mmvines | 15.4 L | 113.2 | 3 d | 59 s | emotional-motivational line | other | ram | other: unrelated stunt: a man lying on a road, giant cookie  |
| 10 | [राधा की तमन्ना🙏🏻#radhakrishna #status #krishnastatus#ytshorts #bhaja](https://youtube.com/shorts/_AvicfDlCs0) | Reena Desi jaatni  | 9.1 L | 45 | 5 d | 11 s | name / plain | loop | krishna | cinematic: AI Krishna pouring water for Radha, diyas and pet |

### What's working

- 34 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 22, emotional-motivational line 7, other question 1, संत / लोक देवता चमत्कार 1.
- Formats: other 15, katha 11, loop 4, facts 2; deities: ram 14, krishna 11, devi 6, shiv 2.
- Art: cinematic 8, other 3, real-photo 2, cartoon-3d 2; length: <=30 s 22, 31-60 s 6, 121-180 s 5, 61-120 s 1.
- Best: "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts" 31.3 L (957.8x, name / plain); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 24.3 L (923.3x, other question).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata, facts:radar-durga-visarjan-kyun, facts:radar-chunari-kyun, facts:radar-ram-samudra-baan, kailash:radar-ganesh-vidai-mata-roi, pov:radar-kuch-chhoot-jaye.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
- Priyansh Shukla: "जब बाली ने खींची हनुमान जी की आधी शक्ति! 😱" 9.1 L (channel median 6.0 L)

## Week of 2026-11-15

Runs: 2026-11-15 sweep; quota used 865 units (cap 900/day).

### Top 10 truly viral references

| # | Title | Channel | Views | x median | Age | Length | Hook | Format | Deity | Art / cover |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / माँ की असीम ](https://youtube.com/shorts/Is6wfUsW4js) | BhaktiVerse 3D | 32.4 L | 1855.5 | 6.8 d | 44 s | emotional-motivational line | katha | devi | cinematic: glowing Durga in red-gold sari, golden light burs |
| 2 | [श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts #shorts #](https://youtube.com/shorts/6h2vU8m5iQw) | Bhakti Soothingly | 31.3 L | 957.8 | 7 d | 17 s | name / plain | darshan | ram | real-photo: drone shot of the lit temple at dusk, two-line D |
| 3 | [बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त्रों में म](https://youtube.com/shorts/Um4CHpY6rgA) | SARVESHWAR SHARAN  | 22.9 L | 869.8 | 4.9 d | 156 s | listicle | facts | ram | text-card: two speakers' photos side by side, Ram illustrati |
| 4 | [माता रानी का चमत्कार! 🙏❤️ #Shorts #navratri #durga #maa #ai #animatio](https://youtube.com/shorts/MDGMPRyzrEQ) | Bhakti Leela Dham | 25.2 L | 152.1 | 5.3 d | 21 s | संत / लोक देवता चमत्कार | katha | devi | cinematic: AI fantasy: white tiger, weeping crowned woman ov |
| 5 | [Krishna Teases Radha… But Gets HUMBLED! 😂💥 / Diwali Special #Shorts](https://youtube.com/shorts/UJlGvGrM7Ag) | @itsakshaya | 17.5 L | 23.8 | 6.9 d | 19 s | name / plain | katha | krishna | real-photo: woman in red-gold outfit lighting a diya on a ti |
| 6 | [मेरे तन में भी राम मेरे मन में भी राम, श्रीराम, जय श्रीराम, #ramjistat](https://youtube.com/shorts/Q1q2jkp31hg) | Rahul Panwar | 40.9 L | 20.9 | 6.9 d | 31 s | name / plain | loop | ram | murti-darshan: man with arms raised between Ram and Hanuman  |
| 7 | [एक राम भक्त की कहानी 🚩 जय श्री राम🚩🙏 #shorts #trend #jaishreeram #r](https://youtube.com/shorts/FTePfsHlDCU) | chandankumar098 | 11.0 L | 20.7 | 4.3 d | 7 s | name / plain | katha | ram | real-photo: pile of pale green and white foam blocks on a fo |
| 8 | [DIY Shri Ram $ well making with clay flower🌺#shorts#ytshorts#viral #v](https://youtube.com/shorts/ctxm8rDdpzc) | Bhakti Amrit (SK) | 39.9 L | 19.2 | 5.5 d | 49 s | name / plain | other | ram | cartoon-3d: 3D cartoon: child Ram and Hanuman at a stone wel |
| 9 | [एक राम भक्त की कहानी 🚩🙏 // जय श्री राम // राम नवम // राम जी स्टेटस /](https://youtube.com/shorts/Wzzo13ojPSE) | Adarsh Life 2.0 | 16.4 L | 15 | 1.5 d | 14 s | name / plain | katha | ram | real-photo: rural yard skit still: woman in pink tending a s |
| 10 | [श्री कृष्ण ऋषि उत्तंक को अमृत पिलाने का दिए आदेश🔥🙏🔥#कृष्ण #महाभारत ](https://youtube.com/shorts/d5L4N8OOcco) | Bhakti Drishayam 6.o | 20.1 L | 13.6 | 2.4 d | 61 s | name / plain | other | krishna | - |

### What's working

- 13 truly viral devotional Shorts in 7 days (>= 100k or 30k in 3 days, >= 5x their channel's median).
- Hooks: name / plain 9, listicle 2, emotional-motivational line 1, संत / लोक देवता चमत्कार 1.
- Formats: katha 6, other 3, facts 2, darshan 1; deities: ram 7, krishna 3, devi 2, shiv 1.
- Art: real-photo 4, cinematic 2, text-card 1, murti-darshan 1; length: <=30 s 7, 31-60 s 3, 121-180 s 2, 61-120 s 1.
- Best: "बूढ़ी माँ की पुकार सुनकर खुद प्रकट हुईं माँ दुर्गा 😭🙏 / मा" 32.4 L (1855.5x, emotional-motivational line); "श्री राम जन्मभूमि अयोध्या का नजारा🚩/अयोध्या #trandingshorts" 31.3 L (957.8x, name / plain); "बागेश्वर महाराज के बयान पर मचा बवाल! राम जी के 5 पिता! शास्त" 22.9 L (869.8x, listicle).
- New ideas in the banks (status "idea", citation to verify): facts:radar-bharat-paduka, facts:radar-navratri-kanya-poojan, kailash:radar-namak-kam-pyaar-zyada, pov:radar-ghamand-vinamrata.

### Consistently strong channels (median >= 40k: style to learn from, not outliers)

- Factorial xyz: "श्री राम के क्रोध से कांप उठा समुद्र! 🌊🙏 | रामायण की अद्भु" 6.3 L (channel median 7.1 L)
