# Shyam Premi SN - read this first

Devotional channel (YouTube, Instagram, Facebook): Shorts, festival status videos, bhajans, mantra jaap, kathas, owner
darshan footage. Everything runs in GitHub Actions in this repo. **This repo is PUBLIC**: logs, summaries and commits
are visible to anyone; never print or commit secrets or private data.

## Where things are

- Daily plan, slots, formats and timings: `automation/STORY.md` (main rules) and the header of `.github/workflows/daily.yml`.
- Comments: `automation/COMMENTS.md`. Photo posts: `automation/PHOTOS.md`. Temple series and sati-temple rules:
  `automation/mandir-series.md`. Ramayan facts series (daily 17:00 from 26 Nov 2026, sourced items only):
  `automation/ramayan-series.md` + STORY.md section 11. Footage/photo licences: `footage/README.txt`, `characters/REAL-FOOTAGE.md`.
  Growth notes: `automation/growth.md`. Publish log: `automation/published.md`, `automation/log.md`.
- Validators and guards (never weaken): `scripts/validate.mjs`, `scripts/upload-guard.mjs`, the bhajan/mantra QA in
  `music/` (Whisper name gate). Tests: `node --test scripts/*.test.mjs`.
- Numbers on demand (YouTube, Facebook, Instagram; this repo's own secrets, counts only):
  `gh workflow run stats-now.yml -R sk9836413/shyam-premi-sn -f what=all`, then `gh run view <id> -R sk9836413/shyam-premi-sn`.

## Hard rules

- **Separate from EpiFive.** Never link, mention or co-brand EpiFive (epifive.com, its accounts, tags, playlists,
  watermarks, code or data). Shyam content uses the channel name only; never the owner's real name or personal phone.
- **Bhajan / mantra QA gate is never loosened.** Every deity and festival name must be pronounced and spelt right
  (e.g. "Shyam" heard as "Shaam" = reject). Fewer songs or the instrumental fallback, never a mispronounced name. Improve
  pass rates only with better generation; report low pass rates honestly.
- **Timing:** bhajan Shorts, bhajan jukeboxes and mantra-jaap videos go public 05:30-06:30 IST, rendered the evening
  before. Status videos keep their 00:30 / 20:00 slots.
- **Sati rule:** sati temples (Rani Sati Dadi, Dhandhan Sati Dadi and similar) = darshan, temple history in neutral
  words and bhakti only; never a mela, yatra, procession or amavasya celebration, never praise or depict the act, always
  the Commission of Sati (Prevention) Act 1987 disclaimer. No Rani Sati bhajans; no Amazon links on Rani Sati content.
- **Own footage / licence-safe media only.** Real footage and stills are the owner's own (`licence: own`) or
  licence-checked CC0 / PD / CC BY photos with credits. Never other channels' videos, film or label songs, or copyrighted
  audio; music only from the licence-checked `music/library`. Owner pandal footage is never called "Khatu mandir" and
  never labelled AI. AI voices only from the repo's models; never clone a real or famous voice. Khatu Shyam ji is drawn
  SHEESH (head) only.
- **Amazon.in affiliate tag `shyam0414-21`** (never `epifive-21`): 2-3 respectful puja-samagri links on long videos
  only, with the Associates disclosure line; never on Shorts, status Shorts, owner footage or Rani Sati content; no
  miracle or "abhimantrit" claims. Switch: repo variable `AMAZON_LINKS`.
- **Series Shorts once a week** from 25 Dec 2026 (owner, 23 Dec 2026, brand audit: series 0-10 views, festival status
  200-950): `scripts/day-plan.mjs` WEEKLY_DAY, one series a day; status, day status, darshan, remix and long unchanged.
- Respect the caps (4 YouTube Shorts a day IN ALL, series Shorts included, from 22 Dec 2026 (owner, 21 Dec 2026: "video
  sankhya kam, quality badhao"; `scripts/day-plan.mjs` CAP_4 / CAP_4_FROM, `scripts/upload-guard.mjs` DAILY_CAP_4); 8 from 25 Nov 2026 (owner, 24 Nov
  2026; 3 before; a ceiling, not a target: each slot keeps its own days and switches), 1 long video, 1 owner-footage
  Reel a day, + ONE daily darshan remix from 22 Dec 2026 (owner, 21 Dec 2026: Khatu Shyam ji + Rani Sati Dadi + Dhandhan
  Dadi in one Short, slot `darshanremix` 06:30, same no-repeat and sati rules) in place of the daily darshan series (Plan A, owner 18 Dec 2026: Khatu Shyam ji 1 a day, Rani Sati Dadi Tue/Fri, Dhandhan Dadi
  Wed/Sat, no picture repeated within 30 days, else the day is skipped; first plan owner
  30 Nov 2026; `scripts/daily-darshan.mjs`, STORY.md section 12; no sati disclaimer on them by the owner's decision, so
  they never mention the practice), Facebook Reels 90 min apart, the Kaggle GPU / Workers AI guards in `scripts/resource-budget.mjs`); never
  raise a cap yourself, change a cron or the scheduler, repo variables or secrets. No fake views, bots or engagement bait.
- **Instagram: the owner's real clips are paused too** (owner, 24 Dec 2026: a real Shivling Reel was flagged; "sirf instagram me rokna h"):
  `IG_OWNER_PAUSED_FROM` in scripts/meta.mjs. They still go to YouTube and Facebook. This overrides the next line's "real footage".
- **Instagram: the owner's real footage + ONE AI story a day** (owner, 23 Dec 2026: "ai se dalo lekin repeat images mat karo"): the
  story series with their own characters (`scripts/meta.mjs` IG_STORY_KINDS), only with `picture_prints` in the spec (the no-repeat
  lock); no darshan / status / Sawaal / facts Reel and no AI Story there (37 of 70 Reels were flagged 15-23 Dec).
  This overrides the 3-a-day Instagram plan below; YouTube goes on.
- **Posters and hooks differ** (owner, 23 Dec 2026): `story/poster-styles.mjs` picks one of 8 designs and 8 colour sets by
  day and slot (never one template for all); `scripts/hook-repeat.mjs` refuses an opening used in the last 21 days; every
  `owner` clip has its own `poster` hook, `peak` (best second, shown first) and `focus` in automation/owner-footage.json.
- **Devotional words** (owner, 23 Dec 2026): name the ritual (जलाभिषेक, दुग्धाभिषेक, शृंगार, झांकी) with respect (पधारे), never a plain
  description of a murti ("भीगे शिवलिंग", "दूध की धार" were refused). Only a ritual the footage really shows.
- **Storyteller voice** (owner, 23 Dec 2026: "awaaz-2-achird achha hai"): Gemini Achird tells every story (`lead` in voice/gemini-voices.json);
  Sadaltager, then Gacrux are the backup before edge-tts; the name checks are unchanged.
- **No picture twice** (owner, 23 Dec 2026: "image repeat mat karna warna flag hota h"): `scripts/fresh-look.mjs` asks for another
  composition when a prompt was used in the last 60 days; every Short of a festival makes its own pictures.
  `scripts/picture-prints.mjs` is the lock: a picture (or real photo) an earlier Short showed is refused at render. Never weaken it.
- **Facebook: ONE Reel a day** from 23 Dec 2026 (owner: "Haan, plan lagao"; 341 Reels had 655 plays): `scripts/fb.mjs`
  FB_MAX_REELS = 1, a festival status first, then the owner's real footage (its place is kept while a clip is due), else
  the day's best Short; no long video there. YouTube still gets every video.
- **Instagram / Facebook rules (owner, 21 Dec 2026: the family's plan after the Instagram flag):** from 22 Dec 2026
  Instagram gets 3 Reels a day (owner: "1 bhakt wala, 1 daily darshan jisme remix ho, 1 tathya wala"), each at a
  minute that changes daily (`scripts/meta.mjs` igSlots / igDue): the darshan remix 06:30-07:30 (else owner footage or a
  festival Short), the tathya (facts) Short 12:00-13:00 and the bhakt kahani Short 19:00-20:30 IST; other Shorts and
  photo posts do not go to Instagram (`scripts/photos.mjs` igPhotoAllowed); one post a festival a day; no trial Reels.
  The remix and the tathya Short are exempt from the darshan / Ramayan Instagram pause. Captions on Instagram and
  Facebook never carry a forward line ("parivar ko bhejen"), a download or any link, a like / share / follow line or
  the word "Status" (`scripts/fb.mjs` cleanSocial / socialProblems); the Instagram caption opens with the Short's hook
  question when it has one and ends with a question, which the channel also posts as its own first comment (the API
  cannot pin; the owner pins it). The status Shorts have no "send to family" pill. YouTube is unchanged.
- No web pages: the Shyam GitHub Pages site was switched off on 19 Nov 2026 (owner); channels only.
- Reply to the owner in Hinglish. Commit messages end with the `Co-Authored-By:` trailer; pull with rebase before pushing.
