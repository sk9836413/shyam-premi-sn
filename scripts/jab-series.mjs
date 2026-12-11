#!/usr/bin/env node
// "Jab... Pauranik Katha ke Bade Pal" series (owner, 5 Dec 2026: "QUANTITY KAM MAT KARO QUALITY BADHAO").
// One cinematic Short a day, public JAB_AT (08:00 IST), made the evening before by the `facts` job (the facts engine:
// Claude writes the spec, FLUX pictures + Wan clips, the facts narrator chain, the Whisper name gate, upload, log line).
// Why: the channel's 08:00 character series sat at the bottom (25 Nov-3 Dec medians: Kailash Parivar 2 views, Shri
// Krishna POV 10), while young devotional channels reach lakhs with one famous scripture moment told from a "जब…" hook
// ("जब श्रीकृष्ण ने बर्बरीक से माँगा शीश दान" 11 lakh, "जब बाली ने खींची हनुमान जी की आधी शक्ति" 9 lakh; viral radar,
// 15 Nov-5 Dec 2026). So the series replaces Kailash / POV from JAB_FROM (scripts/series-plan.mjs `until`) at the same
// time, and the daily count stays the same or grows.
// Every item lives in automation/jab-series.json: the moment, its "जब…" hook, the version to tell, the PRIMARY source
// and how it is labelled, and a genuine question for the end card. The Short speaks the item's hook and source line
// word for word (scripts/jab-rules.mjs). Our own scripts and pictures; never another creator's words, voice or look.
// This module has no facts.mjs import (day-plan.mjs reads it; facts.mjs imports day-plan.mjs).
//
//   node scripts/jab-series.mjs check          the series file's own rules (exit 1 on problems)
//   node scripts/jab-series.mjs next           the next item (after the ones in log.md / story/facts)
//   node scripts/jab-series.mjs show <n>       one item as JSON
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
// the daily katha Short from 12 Dec 2026, alternating with the kahani series (kahani-series.mjs KATHA_FROM)
import { isKatha, KATHA_AT, kathaDay } from './kahani-series.mjs';

export const SERIES_FILE = 'automation/jab-series.json';
export const PLAYLIST = 'Jab... | Pauranik Katha ke Bade Pal';
export const KICKER = (n) => `Pauranik Katha ${n}`;
export const JAB_SLOT = 'jab';
export const JAB_AT = '08:00'; // IST: the Kailash / POV time it takes over (made the evening before)
export const JAB_FROM = '2026-12-07';
// RETIRED after JAB_UNTIL (owner, 10 Dec 2026: "Haan, badal do"; ~4 views a Short, 7-9 Dec 2026): the real-still Khatu
// Shyam ji status loops of scripts/daily-darshan.mjs (shyamkripa 07:00 and two more) took its place. A logged one still counts.
export const JAB_UNTIL = '2026-12-10';
// Rank in the day plan: where Kailash Parivar sat (after the festival status Shorts, the day status, the evening darshan,
// the Ramayan Short and the kahani Short; before the pauranik facts Short, Kalyug and Dadi-Chhotu).
export const JAB_RANK = 3.6;
export const LABELS = ['scripture', 'parampara', 'lokkatha'];
export const DEITIES = ['krishna', 'ram', 'hanuman', 'shiv', 'ganesh', 'devi', 'vishnu', 'khatu', 'yama'];
export const LOW_WATER = 7; // fewer items left than this: the plan says so (add more to the series file)
// Spoken / drawn number words (the same list as scripts/ramayan-rules.mjs NUM): the hook, title and question carry none.
const NUM = /\b\d+\b|\b(teen|chaar|char|paanch|panch|chhah|saat|aath|nau|das|bees|sau|hazaar|hazar|lakh|crore|karod)\b|(?<![\p{L}\p{M}])(दो|तीन|चार|पाँच|पांच|छह|सात|आठ|नौ|दस|बीस|सौ|हज़ार|हजार|लाख|करोड़)(?![\p{L}\p{M}])/iu;

const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };

export function loadSeries(root = '.') {
  try { return JSON.parse(read(path.join(root, SERIES_FILE))).items || []; } catch { return []; }
}

/** Item ids are "jab-NN-<words>"; the Short's slug is "<release>-<id>" and its file story/facts/<release>-<id>.json. */
export const slugFor = (release, it) => `${release}-${it.id}`;
export const fileFor = (release, it) => `story/facts/${release}-${it.id}.json`;

// A spec file counts as made ahead only while its day is still to come (a made Short counts through its log.md line):
// a spec kept for a retry after the picture gate (daily.yml, 8 Dec 2026) whose day passed unmade must not skip its
// item; scripts/facts.mjs factsDue moves it, with its pictures, to the next free day of its slot.
const istDay = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

/** Series numbers already made: from the jab lines of log.md and the spec files in story/facts (written ahead). */
export function doneNumbers(root = '.', today = istDay()) {
  const nums = new Set();
  for (const m of read(path.join(root, 'automation/log.md')).matchAll(/^\d{4}-\d{2}-\d{2} \| jab \| \S*-jab-(\d{2,3})-/gm)) nums.add(Number(m[1]));
  const dir = path.join(root, 'story/facts');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = f.match(/^(\d{4}-\d{2}-\d{2})-jab-(\d{2,3})-.+\.json$/);
    if (m && m[1] >= today) nums.add(Number(m[2]));
  }
  return nums;
}

/** Dates with a logged jab upload. */
export const jabLogDates = (log = '') => new Set([...String(log).matchAll(/^(\d{4}-\d{2}-\d{2}) \| jab \| /gm)].map((m) => m[1]));

/** The next item: the first one numbered above the highest made (the series runs in order; never skips back). */
export function nextItem(items, done = new Set()) {
  const top = Math.max(0, ...done);
  return [...items].sort((a, b) => a.n - b.n).find((x) => x.n > top) || null;
}

/** The series state for the planner: { on, total, done, left, next } (repo variable JAB=off pauses it). */
export function seriesState(root = '.', env = process.env, today = undefined) {
  const items = loadSeries(root);
  const done = doneNumbers(root, today);
  const next = nextItem(items, done);
  return { on: env.JAB !== 'off' && items.length > 0, total: items.length, done: done.size, left: next ? items.filter((x) => x.n >= next.n).length : 0, next };
}

/** The day plan's jab candidate of a date, or null: a logged one counts first; else every day from JAB_FROM while the
 *  series is on and has items left, never on a movie or override day. inputs.jab = seriesState + logged dates. */
export function jabCandidate(date, inputs = {}, ctx = {}) {
  const k = inputs.jab;
  if (!k) return null;
  const low = k.left > 0 && k.left < LOW_WATER ? `; only ${k.left} items left, add more to ${SERIES_FILE}` : '';
  const what = `"Jab..." Pauranik Katha series Short${k.next ? ` (next: ${k.next.n}/${k.total} ${k.next.id})` : ''}, ${JAB_AT}, made the evening before by the facts job (${SERIES_FILE}, STORY.md section 14${low})`;
  const katha = isKatha(JAB_SLOT, date);
  const sWhat = `"Jab..." Pauranik Katha daily katha Short (YouTube + Instagram + Facebook; outside the Shorts cap, its own cap of 1)${k.next ? ` (next: ${k.next.n}/${k.total} ${k.next.id})` : ''}, ${KATHA_AT}, made the evening before by the facts job (${SERIES_FILE}, STORY.md section 14${low})`;
  if (k.logged?.has(date)) return katha ? { slot: JAB_SLOT, kind: 'jab', ownCap: true, logged: true, at: KATHA_AT, what: sWhat } : { slot: JAB_SLOT, kind: 'jab', logged: true, at: JAB_AT, what };
  if (!k.on || !(k.left > 0) || date < JAB_FROM || ctx.movie || ctx.override) return null;
  if (katha) return kathaDay('jab', date, inputs.kahani) ? { slot: JAB_SLOT, kind: 'jab', ownCap: true, rank: JAB_RANK, at: KATHA_AT, what: sWhat } : null;
  if (date > JAB_UNTIL) return null;
  return { slot: JAB_SLOT, kind: 'jab', rank: JAB_RANK, at: JAB_AT, what };
}

/** One-line instructions for the facts job's prompt when the Short is a jab item. `at`: its public time (IST). */
export function jabBrief(it, total, release, at = JAB_AT) {
  return `JAB SERIES: this Short is "${KICKER(it.n)}" (item ${it.n}/${total} of ${SERIES_FILE}, id ${it.id}), NOT a topic of ` +
    `automation/facts-topics.json and NOT a facts variant. Follow automation/STORY.md section 14 "Jab... Pauranik Katha" ` +
    `instead of the facts sections: re-check the item's moment and source with WebSearch/WebFetch (2 URLs, one not Wikipedia or a blog; ` +
    `if the sources do not support the item, write nothing and say why), then tell it in the pinned beats (hook word for word, setup, ` +
    `tension, payoff, source word for word, end card with the item's question). Write ${fileFor(release, it)} ` +
    `with slug ${slugFor(release, it)}, "format": "facts", "series": "jab", "variant": "jab", "slot": "jab", "art": "cinematic", "topic": "${it.id}", ` +
    `"publish_at": "${at}", playlist "${PLAYLIST}"; make \`node scripts/validate.mjs <that file>\` pass. ` +
    `The sample scripts/fixtures/jab-sample.json (item 1) shows the shape.`;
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
    need(/^jab-\d{2}-[a-z0-9-]+$/.test(it.id || '') && it.id.startsWith(`jab-${String(it.n).padStart(2, '0')}-`), `${n}: id "jab-NN-<words>" with its own number`);
    need(!ids.has(it.id), `${n}: duplicate id`); ids.add(it.id);
    need(/^Jab /.test(it.title || '') && it.title.length <= 45 && !DEV.test(it.title), `${n}: title Roman, "Jab ...", max 45`);
    need(/^Jab /.test(it.hook || '') && !DEV.test(it.hook) && it.hook.length <= 80, `${n}: hook Roman, "Jab ...", max 80`);
    need(/^जब /.test(it.hook_hi || '') && it.hook_hi.length <= 75, `${n}: hook_hi Devanagari, "जब ...", max 75 (the first 3 s)`);
    for (const k of ['title', 'hook', 'hook_hi', 'question_hi']) need(!NUM.test(it[k] || ''), `${n}: ${k} has no number (numbers are only spoken when a source has them)`);
    need(LABELS.includes(it.label), `${n}: label ${LABELS.join(' | ')}`);
    need(it.source && !DEV.test(it.source) && it.source.length <= 80, `${n}: source Roman, max 80 (drawn on screen)`);
    need(it.source_hi && DEV.test(it.source_hi) && it.source_hi.length <= 90, `${n}: source_hi Devanagari, max 90 (spoken)`);
    if (it.label === 'lokkatha') need(/लोककथा|लोक कथा|मान्यता/.test(it.source_hi), `${n}: a lokkatha says "लोककथा" / "मान्यता" in source_hi`);
    if (it.label === 'parampara') need(/परंपरा|परम्परा/.test(it.source_hi), `${n}: a parampara item says "परंपरा" in source_hi`);
    need(/\?$/.test(it.question_hi || '') && DEV.test(it.question_hi) && !/कमेंट|comment|लिखें|likhein|लाइक|शेयर/i.test(it.question_hi), `${n}: question_hi one genuine question (no "comment / likhein" ask)`);
    need(Array.isArray(it.names) && it.names.length >= 1 && it.names.every((x) => DEV.test(x)), `${n}: names (Devanagari, for the Whisper name gate)`);
    need(it.story && it.story.length >= 80, `${n}: story (the version to tell)`);
    need(it.look && it.look.length >= 40, `${n}: look (iconography notes for the pictures)`);
    need(Array.isArray(it.verify) && it.verify.length >= 1, `${n}: verify (search hints)`);
    need(DEITIES.includes(it.deity), `${n}: deity key ${DEITIES.join(' | ')}`);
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
  console.log('usage: node scripts/jab-series.mjs check | next | show <n>');
  process.exit(2);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
