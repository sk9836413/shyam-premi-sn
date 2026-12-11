#!/usr/bin/env node
// "Bhakt aur Bhagwan Ki Kahani" series (owner, 4 Dec 2026: "facebook insta me adhaiya wala reels bahut chal rha h,
// adhaiya khana banata h bhagwan aate h khate h, ye sab story or sabak wala, hm bhi ye series 1 + kare").
// One story Short a day, public KAHANI_AT (13:00 IST), made the evening before by the `facts` job (the facts engine:
// Claude writes the spec, FLUX pictures + Wan clips, the facts narrator chain, the Whisper name gate, upload, log line).
// Every item lives in automation/kahani-series.json: a traditional bhakt katha (a bhakt offers something simple with
// love, Bhagwan comes and accepts it), its hook, the version to tell, the PRIMARY source and how it is labelled, the
// one-line sabak and a genuine question for the end card. The Short speaks the item's hook, source line and sabak word
// for word (scripts/kahani-rules.mjs). Our own scripts and pictures; never another creator's characters, words or look.
// This module has no facts.mjs import (day-plan.mjs reads it; facts.mjs imports day-plan.mjs).
//
//   node scripts/kahani-series.mjs check          the series file's own rules (exit 1 on problems)
//   node scripts/kahani-series.mjs next           the next item (after the ones in log.md / story/facts)
//   node scripts/kahani-series.mjs show <n>       one item as JSON
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const SERIES_FILE = 'automation/kahani-series.json';
export const PLAYLIST = 'Bhakt aur Bhagwan Ki Kahani';
export const KICKER = (n) => `Bhakt Kahani ${n}`;
export const KAHANI_SLOT = 'kahani';
export const KAHANI_3D_FROM = '2026-12-08'; // 3D animated play from this release (owner, 6 Dec 2026); earlier ones may stay the illustrated storybook
export const KAHANI_AT = '13:00'; // IST: lunch / bhog time; 14-16 h uploads did 1.09x the channel median (competitor decode)
export const KAHANI_FROM = '2026-12-05';
// The daily Short is RETIRED after KAHANI_UNTIL (owner, 10 Dec 2026: "Haan, badal do"; ~8 views a Short): the Khatu
// Shyam ji status loop `shyamvachan` (scripts/daily-darshan.mjs) has 13:00. The weekly long episode is not touched.
export const KAHANI_UNTIL = '2026-12-10';
// THE DAILY KATHA SHORT from KATHA_FROM (owner, 11 Dec 2026: "dono jagah le aao", then "same youtube me bhi dalo na
// chalne lage ga"). On Instagram the kahani / jab Reels are the ones people watch longest (avg watch 8.7 / 8.3 s vs
// 2.5 s for the 17 s status loops; median ~115 views, most of the reach from non-followers; IG insights 19 Nov-11 Dec
// 2026). So ONE kahani OR jab Short a day (kathaSeries: kahani on odd day numbers, from 12 Dec 2026, jab on even ones;
// the other series takes the day when one has no items left) goes to YouTube, Instagram and Facebook at KATHA_AT. It
// sits OUTSIDE the YouTube Shorts cap (day-plan.mjs `ownCap`; upload-guard.mjs kind 'katha', its own cap of 1), so it
// never takes a planned Short's place. Same facts-job production and the same pronunciation / picture / deity gates.
export const KATHA_FROM = '2026-12-12';
// IST, 18:00 (owner, 11 Dec 2026: "6 baje rakh do jisse or jyda views aay jab active ho tab samne aay"): out before the
// Instagram followers' online peak (19:30-21:30 IST; IG online_followers, 28 days to 11 Dec 2026), so it has early
// views when most of them come online.
export const KATHA_AT = '18:00';
export const KATHA_ALT_AT = '18:30'; // when a planned Short has KATHA_AT itself (day-plan.mjs)
export const KATHA_CUTOFF = '15:00'; // a missed evening-before run may still make the day's Reel until 15:00 IST
const dayNo = (date) => Math.round(Date.parse(`${date}T00:00:00Z`) / 864e5);
/** The series of a date's daily katha Short: 'kahani' or 'jab'. */
export const kathaSeries = (date) => (dayNo(date) % 2 === 1 ? 'kahani' : 'jab');
/** True when a Short of this slot and release day is the daily katha Short (own cap, KATHA_AT): kahani / jab after the
 *  end of their own daily slots (KAHANI_UNTIL; jab-series.mjs JAB_UNTIL is the same day). */
export const isKatha = (slot, date) => ['kahani', 'jab'].includes(slot) && date > KAHANI_UNTIL && date >= KATHA_FROM;
/** Does `series` have the date's daily katha Short? `other` = the other series' planner state. */
export const kathaDay = (series, date, other) => kathaSeries(date) === series || !(other?.on && other.left > 0);
// Rank in the day plan: after the festival status Shorts, the day status, the evening darshan and the Ramayan Short
// (3.5), before the Kailash / POV series (3.6 / 3.7), the pauranik facts Short, Kalyug and Dadi-Chhotu.
export const KAHANI_RANK = 3.55;
export const LABELS = ['scripture', 'bhaktamal', 'parampara', 'lokkatha'];
export const LOW_WATER = 7; // fewer items left than this: the plan says so (add more to the series file)

const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };

export function loadSeries(root = '.') {
  try { return JSON.parse(read(path.join(root, SERIES_FILE))).items || []; } catch { return []; }
}

/** Item ids are "kahani-NN-<words>"; the Short's slug is "<release>-<id>" and its file story/facts/<release>-<id>.json. */
export const slugFor = (release, it) => `${release}-${it.id}`;
export const fileFor = (release, it) => `story/facts/${release}-${it.id}.json`;

// A spec file counts as made ahead only while its day is still to come (a made Short counts through its log.md line):
// a spec kept for a retry after the picture gate (daily.yml, 8 Dec 2026) whose day passed unmade must not skip its
// item; scripts/facts.mjs factsDue moves it, with its pictures, to the next free day of its slot.
const istDay = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

/** Series numbers already made: from the kahani lines of log.md and the spec files in story/facts (written ahead). */
export function doneNumbers(root = '.', today = istDay()) {
  const nums = new Set();
  for (const m of read(path.join(root, 'automation/log.md')).matchAll(/^\d{4}-\d{2}-\d{2} \| kahani \| \S*-kahani-(\d{2,3})-/gm)) nums.add(Number(m[1]));
  const dir = path.join(root, 'story/facts');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = f.match(/^(\d{4}-\d{2}-\d{2})-kahani-(\d{2,3})-.+\.json$/);
    if (m && m[1] >= today) nums.add(Number(m[2]));
  }
  return nums;
}

/** Dates with a logged kahani upload. */
// WEEKLY LONG EPISODE (owner, 6 Dec 2026, "Haan, banao": the viral reference is a long 16:9 3D bhakt kahani): every
// Saturday 12:30 IST (Sunday 12:30 is the mantra jaap) the full story of the newest kahani Short of the 6 days before
// that has no long episode yet, 9-15 min, 16:9, as a 3D animated play with dialogue (STORY.md section 13 "Weekly long
// episode"; the long job writes and renders it, YouTube + Facebook Page video). Mantra / override / festival / jukebox
// long videos of that date come first. Repo variable KAHANI_LONG=off stops it.
export const KAHANI_LONG_FROM = '2026-12-12';
export const KAHANI_LONG_DAY = 6; // Saturday (UTC weekday of the IST date)
/** The kahani Shorts in log.md, newest last: [{ date, id }]. */
export const kahaniShortsOf = (log = '') => [...String(log).matchAll(/^(\d{4}-\d{2}-\d{2}) \| kahani \| \d{4}-\d{2}-\d{2}-(kahani-\d{2}-[a-z0-9-]+) \|/gm)].map((m) => ({ date: m[1], id: m[2] }));
/** The item of `date`'s weekly long episode: { id, short } (the newest kahani Short of the 6 days before with no long
 *  video yet), or null (not a Saturday, before KAHANI_LONG_FROM, KAHANI / KAHANI_LONG off, nothing to tell).
 *  inputs.kahani.shorts = kahaniShortsOf(log); inputs.longs = day-plan longsOf(log). */
export function kahaniLongFor(date, inputs = {}, env = process.env) {
  if (date < KAHANI_LONG_FROM || new Date(`${date}T00:00:00Z`).getUTCDay() !== KAHANI_LONG_DAY) return null;
  if (env.KAHANI_LONG === 'off' || !inputs.kahani?.on) return null;
  const from = new Date(Date.parse(`${date}T00:00:00Z`) - 6 * 864e5).toISOString().slice(0, 10);
  const told = (id) => (inputs.longs || []).some((l) => l.text.includes(id));
  const week = (inputs.kahani.shorts || []).filter((x) => x.date >= from && x.date < date).sort((a, b) => b.date.localeCompare(a.date));
  const pick = week.find((x) => !told(x.id));
  return pick ? { id: pick.id, short: pick.date } : null;
}

export const kahaniLogDates = (log = '') => new Set([...String(log).matchAll(/^(\d{4}-\d{2}-\d{2}) \| kahani \| /gm)].map((m) => m[1]));

/** The next item: the first one numbered above the highest made (the series runs in order; never skips back). */
export function nextItem(items, done = new Set()) {
  const top = Math.max(0, ...done);
  return [...items].sort((a, b) => a.n - b.n).find((x) => x.n > top) || null;
}

/** The series state for the planner: { on, total, done, left, next } (repo variable KAHANI=off pauses it). */
export function seriesState(root = '.', env = process.env, today = undefined) {
  const items = loadSeries(root);
  const done = doneNumbers(root, today);
  const next = nextItem(items, done);
  return { on: env.KAHANI !== 'off' && items.length > 0, total: items.length, done: done.size, left: next ? items.filter((x) => x.n >= next.n).length : 0, next };
}

/** The day plan's kahani candidate of a date, or null: a logged one counts first; else every day from KAHANI_FROM while
 *  the series is on and has items left, never on a movie or override day. inputs.kahani = seriesState + logged dates. */
export function kahaniCandidate(date, inputs = {}, ctx = {}) {
  const k = inputs.kahani;
  if (!k) return null;
  const low = k.left > 0 && k.left < LOW_WATER ? `; only ${k.left} items left, add more to ${SERIES_FILE}` : '';
  const what = `Bhakt aur Bhagwan Ki Kahani series Short${k.next ? ` (next: ${k.next.n}/${k.total} ${k.next.id})` : ''}, ${KAHANI_AT}, made the evening before by the facts job (${SERIES_FILE}, STORY.md section 13${low})`;
  const katha = isKatha(KAHANI_SLOT, date);
  const sWhat = `Bhakt aur Bhagwan Ki Kahani daily katha Short (YouTube + Instagram + Facebook; outside the Shorts cap, its own cap of 1)${k.next ? ` (next: ${k.next.n}/${k.total} ${k.next.id})` : ''}, ${KATHA_AT}, made the evening before by the facts job (${SERIES_FILE}, STORY.md section 13${low})`;
  if (k.logged?.has(date)) return katha ? { slot: KAHANI_SLOT, kind: 'kahani', ownCap: true, logged: true, at: KATHA_AT, what: sWhat } : { slot: KAHANI_SLOT, kind: 'kahani', logged: true, at: KAHANI_AT, what };
  if (!k.on || !(k.left > 0) || date < KAHANI_FROM || ctx.movie || ctx.override) return null;
  if (katha) return kathaDay('kahani', date, inputs.jab) ? { slot: KAHANI_SLOT, kind: 'kahani', ownCap: true, rank: KAHANI_RANK, at: KATHA_AT, what: sWhat } : null;
  if (date > KAHANI_UNTIL) return null;
  return { slot: KAHANI_SLOT, kind: 'kahani', rank: KAHANI_RANK, at: KAHANI_AT, what };
}

/** The public times a kahani / jab spec of `release` may have: KATHA_AT / KATHA_ALT_AT for the daily katha Short. */
export const kathaTimes = (slot, release, at) => (isKatha(slot, release) ? [KATHA_AT, KATHA_ALT_AT] : [at]);

/** One-line instructions for the facts job's prompt when the Short is a kahani item. `at`: its public time (IST). */
export function kahaniBrief(it, total, release, at = KAHANI_AT) {
  return `KAHANI SERIES: this Short is "${KICKER(it.n)}" (item ${it.n}/${total} of ${SERIES_FILE}, id ${it.id}), NOT a topic of ` +
    `automation/facts-topics.json and NOT a facts variant. Follow automation/STORY.md section 13 "Bhakt aur Bhagwan Ki Kahani" ` +
    `instead of the facts sections: re-check the item's story and source with WebSearch/WebFetch (2 URLs, one not Wikipedia or a blog; ` +
    `if the sources do not support the item, write nothing and say why), then tell it in the pinned beats (hook word for word, bhakt, ` +
    `bhog, pariksha, payoff, source word for word, sabak word for word, end card with the item's question) as a short 3D animated ` +
    `PLAY (6 Dec 2026): "art": "3d", the fixed "characters" looks, "cast" voice types, a "speaker" on every scene (narrator for hook, ` +
    `source, sabak and end card; at least 2 bhakt lines and 1 Bhagwan line in their own words) and "chars" on every picture. Write ${fileFor(release, it)} ` +
    `with slug ${slugFor(release, it)}, "format": "facts", "series": "kahani", "variant": "kahani", "slot": "kahani", "topic": "${it.id}", ` +
    `"publish_at": "${at}", playlist "${PLAYLIST}"; make \`node scripts/validate.mjs <that file>\` pass. ` +
    `The sample scripts/fixtures/kahani-sample.json (item 1) shows the shape.`;
}

/** Problems of the series file (empty = OK). */
export function checkSeries(items) {
  const e = [];
  const need = (c, m) => { if (!c) e.push(m); };
  const DEV = /[ऀ-ॿ]/;
  const ids = new Set();
  items.forEach((it, i) => {
    const n = `item ${it.n ?? i + 1}`;
    need(it.n === i + 1, `${n}: numbered in order (expected ${i + 1})`);
    need(/^kahani-\d{2}-[a-z0-9-]+$/.test(it.id || '') && it.id.startsWith(`kahani-${String(it.n).padStart(2, '0')}-`), `${n}: id "kahani-NN-<words>" with its own number`);
    need(!ids.has(it.id), `${n}: duplicate id`); ids.add(it.id);
    need(it.title && it.title.length <= 45 && !DEV.test(it.title), `${n}: title Roman, max 45`);
    need(it.hook && !DEV.test(it.hook) && it.hook.length <= 80, `${n}: hook Roman, max 80`);
    need(it.hook_hi && DEV.test(it.hook_hi) && it.hook_hi.length <= 75, `${n}: hook_hi Devanagari, max 75 (the first 3 s)`);
    need(LABELS.includes(it.label), `${n}: label ${LABELS.join(' | ')}`);
    need(it.source && !DEV.test(it.source) && it.source.length <= 80, `${n}: source Roman, max 80 (drawn on screen)`);
    need(it.source_hi && DEV.test(it.source_hi) && it.source_hi.length <= 90, `${n}: source_hi Devanagari, max 90 (spoken)`);
    if (it.label === 'lokkatha') need(/लोककथा|लोक कथा|मान्यता/.test(it.source_hi), `${n}: a lokkatha says "लोककथा" / "मान्यता" in source_hi`);
    if (it.label === 'parampara') need(/परंपरा|परम्परा/.test(it.source_hi), `${n}: a parampara item says "परंपरा" in source_hi`);
    need(/^Sabak: /.test(it.sabak || '') && it.sabak.length <= 130, `${n}: sabak "Sabak: ..." max 130`);
    need(/^सीख: /.test(it.sabak_hi || '') && it.sabak_hi.length <= 110, `${n}: sabak_hi "सीख: ..." max 110`);
    need(/\?$/.test(it.question_hi || '') && DEV.test(it.question_hi) && !/कमेंट|comment|लिखें|likhein|लाइक|शेयर/i.test(it.question_hi), `${n}: question_hi one genuine question (no "comment / likhein" ask)`);
    need(Array.isArray(it.names) && it.names.length >= 1 && it.names.every((x) => DEV.test(x)), `${n}: names (Devanagari, for the Whisper name gate)`);
    need(it.story && it.story.length >= 80, `${n}: story (the version to tell)`);
    need(it.look && it.look.length >= 40, `${n}: look (iconography notes for the pictures)`);
    need(Array.isArray(it.verify) && it.verify.length >= 1, `${n}: verify (search hints)`);
    need(['krishna', 'ram', 'ganesh', 'hanuman', 'shiv', 'devi', 'khatu', 'vishnu', 'vitthal'].includes(it.deity), `${n}: deity key`);
  });
  return e;
}

function main() {
  const [cmd, arg] = process.argv.slice(2);
  const items = loadSeries('.');
  if (cmd === 'check') {
    const e = checkSeries(items);
    console.log(e.length ? e.map((x) => `- ${x}`).join('\n') : `OK: ${items.length} items (${LABELS.map((l) => `${items.filter((x) => x.label === l).length} ${l}`).join(', ')})`);
    process.exit(e.length ? 1 : 0);
  }
  if (cmd === 'next') { console.log(JSON.stringify(seriesState('.'), null, 1)); return; }
  if (cmd === 'show') { console.log(JSON.stringify(items.find((x) => x.n === Number(arg)) || null, null, 1)); return; }
  console.log('usage: node scripts/kahani-series.mjs check | next | show <n>');
  process.exit(2);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
