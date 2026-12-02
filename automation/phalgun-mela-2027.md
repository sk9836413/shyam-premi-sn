# Khatu Shyam Phalgun (Lakkhi) Mela 2027: plan

Owner, 1 Dec 2026: approved a Phalgun Lakhi Mela plan. Everything below runs by itself from the existing triggers
(daily.yml, the status job, music-weekly.yml); nothing needs a new cron, secret or cap. Khatu Shyam ji is the SHEESH only
in every picture and prompt. The owner's pandal stills are never called "Khatu mandir".

## Dates (checked 2 Dec 2026)

| What | Date | Source |
|---|---|---|
| Phalgun Shukla (Amalaki) Ekadashi: the mela's main day | Thu 18 Mar 2027 | Drik Panchang Ekadashi list 2027 and Amalaki Ekadashi 2027 page; Prokerala Hindu calendar Mar 2027; Dekhopanchang and Panchangbodh agree (Vaishnava / gauna fast on 19 Mar) |
| Phalgun Shukla Dwadashi: the mela's last day | Fri 19 Mar 2027 | Drik Panchang festivals Mar 2027 (Narasimha Dwadashi) |
| Mela days by tradition: Phalgun Shukla Chaturthi to Dwadashi | 12-19 Mar 2027 | Drik Panchang (Dhundhiraja Chaturthi 12 Mar); khatu.org: the 2026 mela ran Phalgun Shukla Chaturthi to Dwadashi |
| Holi (for overlap) | Holika Dahan Sun 21 Mar, Holi Mon 22 Mar 2027 | automation/festivals.json |

The OFFICIAL 2027 mela dates and arrangements are announced by the Shri Shyam Mandir Committee and the Sikar district
administration, usually in February. Recheck them in the first week of Feb 2027 and, if they differ, change the dates of
`khatu-lakkhi-mela`, `khatu-nishan-yatra` and the countdowns in automation/festivals.json (two sources each).

## Calendar (all automatic; IST)

Status Shorts: YouTube, plus a Facebook Reel (scripts/fb.mjs, 90 min apart) and an Instagram Reel each, made the evening
before by the status job (scripts/status-engine.mjs, automation/festivals.json). Soundtrack: a QA-passed Khatu bhajan of
the mela when one exists, else a licence-checked library track (the bhajan gate is never loosened).

| Date | Time | Upload | Title (search-first) |
|---|---|---|---|
| Thu 25 Feb | 00:30 | countdown status (-21 days) | Khatu Shyam Phalgun Mela Status 2027 🙏 |
| Mon 1 Mar | 00:30 | countdown status | Phalgun Mela Khatu Shyam Status 2027 🙏 |
| Mon 8 Mar | 12:30 | LONG: mela guide (6-9 min, 16:9, chapters) | e.g. "Khatu Shyam Phalgun Mela 2027 Kab Hai? Dates, Darshan, Nishan Yatra Guide" |
| Tue 9 Mar | 00:30 | countdown status (-9 days) | Khatu Shyam Falgun Mela Status 2027 🙏 |
| Fri 12 Mar | 00:30 | Lakkhi mela starts | Khatu Shyam Lakkhi Mela Status 2027 🙏 |
| Sun 14 Mar | 00:30 | nishan yatra | Khatu Nishan Yatra Status 2027 🙏 |
| Mon 15 Mar | 07:30 | LEAD-TIME status (-3 days, new 2 Dec 2026) | Khatu Phalgun Mela Kab Hai Status 2027 🙏 |
| Tue 16 Mar | 20:00 | eve status (-2) | Khatu Phalgun Mela Status 2027 🙏 |
| Wed 17 Mar | 20:00 | eve status (-1) | Phalgun Ekadashi Status 2027 🙏 |
| Thu 18 Mar | 00:30 + 07:30 | the main day, 2 status Shorts | Khatu Shyam Ekadashi Status 2027 🙏 / Amalaki Ekadashi Status 2027 🙏 |
| Fri 19 Mar | 00:30 | Dwadashi | Khatu Shyam Dwadashi Status 2027 🙏 |

Every one of them is planned within the daily Shorts cap (8; scripts/day-plan.mjs, tested in
scripts/status-engine.test.mjs "Khatu Shyam Phalgun mela"). The weekday day status, the daily darshan series, the
evening darshan and the Ramayan Short keep running beside them.

- Mela guide long video (8 Mar, `long` of `khatu-phalgun-ekadashi` in festivals.json, scripts/day-plan.mjs
  festivalLongFor): the long job writes it with Claude by STORY.md section 5. The brief requires two sources per fact,
  times / rules / helplines only from the 2027 official notices (else left out), Shyam Kund and the sheesh story only as
  "manyata", no Amazon links, chapters in the description (scripts/youtube.mjs --long), playlist "Khatu Shyam Phalgun
  Mela". It also goes to the Facebook Page as a feed video (12:30).
- Bhajans (music-weekly.yml, Mondays 02:10 IST; the Whisper name gate unchanged): `phalgunmela` is now a Khatu festival
  for the weekly plan (music/bhajan-batch.mjs FEST_DEITY), and music/lyrics/requests.json asks for 5 original mela songs
  in the batches of 15 Feb (2), 22 Feb (1) and 1 Mar (2) 2027, so songs exist for the first countdown. They are tagged
  `festival: phalgunmela` and are never used outside the mela. Khatu songs have the lowest pass rate (Whisper hears
  "शाम"); if none passes, the status Shorts use library music. Never a known bhajan's words or tune.
- Playlist: "Khatu Shyam Phalgun Mela" (created by scripts/youtube.mjs on the first upload; status theme `phalgunmela`).
- Instagram / Facebook: every status Short is also an Instagram Reel and a Facebook Reel; stories pick the best Short of
  the day (scripts/stories.mjs); photo post 1 shows a festival greeting card on calendar festival days (scripts/photos.mjs).
- Owner's own mela footage: mail camera originals with "Shyam Khatu mela ..." in the subject (scripts/inbox.mjs); they
  join the owner-footage lane (1 a day) and the real-stills bank. Forwards / downloads / AI pictures are held.

## Never

- No mela, yatra or procession content for the Rani Sati Dadi or Dhandhan Dadi series (sati-temple rules,
  scripts/validate.mjs); their daily darshan Shorts continue unchanged through the mela.
- No crowd-size, miracle or "wish fulfilled" claims, no fake engagement, no other channels' songs or footage.
- No EpiFive link, name or tag anywhere.

## Owner (optional)

- Feb 2027: if you see the official mela dates / notice, mail the photo or link; the dates above are updated from it.
- Own photos / short videos from Khatu or a local mela pandal (camera originals) help more than any AI picture.
