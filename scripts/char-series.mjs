#!/usr/bin/env node
// OUR OWN RECURRING BHAKT CHARACTERS (owner, 11 Dec 2026: "kyo na ek khud ka bhakt character banay usse story bhi banway
// or count +1 kar de jaise adhauya bhondu guruji wala reels long video chal rhe h", then "Dono bna do 2 video kar do").
// Two daily character series, each ONE extra Short a day on YouTube, Instagram and Facebook:
//   kaka    "Gopal Kaka Ki Seva"  12:00 IST  Gopal Kaka, an old village bhakt who serves his Laddu Gopal like his own
//                                            child, and Kaki; our ORIGINAL stories (fiction, said so in the description)
//   chintu  "Chintu Ki Seekh"     20:30 IST  Chintu (the same boy and Mummy as "Kalyug ke Bhagwan"): a real kid problem,
//                                            Mummy tells one well-known katha moment (sourced), Chintu changes
// The same face, clothes and voice in every episode (CHARS[...].characters / cast, checked by scripts/char-rules.mjs), so
// viewers know them at a glance. Never another channel's character, name, catchphrase or look.
// Both sit OUTSIDE the YouTube Shorts cap (day-plan.mjs `ownCap`; upload-guard.mjs kinds 'kaka' / 'chintu', a cap of 1
// each), so no planned Short loses its place. Made the day before by the `facts` job like the kahani Short (Claude
// writes the spec from the next item of the series file, FLUX pictures, Wan clips when the GPU reserve allows, the
// narrator / dialogue voices, the Whisper name gate, the picture gate; nothing loosened), AFTER the day's other facts-job
// Shorts (facts.mjs JOB_SLOTS `tier`). Repo variables KAKA=off / CHINTU=off pause one.
// This module has no facts.mjs import (day-plan.mjs reads it; facts.mjs imports day-plan.mjs).
//
//   node scripts/char-series.mjs check [kaka|chintu]   the series files' own rules (exit 1 on problems)
//   node scripts/char-series.mjs next <kaka|chintu>    the next item
//   node scripts/char-series.mjs show <kaka|chintu> <n> one item as JSON
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const CHAR_FROM = '2026-12-12';
// The FIXED looks (pasted into every picture that shows the character). Chintu and Mummy are the "Kalyug ke Bhagwan"
// cast (characters/kalyug/cast.json), word for word, so it is the same boy on every series.
export const LOOKS = {
  kaka: 'Gopal Kaka, a cheerful thin Indian village man of about seventy in soft 3D animated style, warm brown skin, neat white hair, a thick white moustache, round gold-rimmed spectacles, a big kind smile, a white kurta and dhoti, a red-checked gamchha on his shoulder',
  kaki: 'Kaki, Gopal Kaka\'s wife, a round-faced Indian village woman of about sixty-five in soft 3D animated style, warm brown skin, grey hair in a bun, a big red bindi, a teasing warm smile, a yellow cotton saree with a green border, silver bangles',
  laddu: 'Laddu Gopal, the small crawling baby form of Shri Krishna as a living child, dark blue-black complexion, big shining eyes, a tiny golden crown with a peacock feather, yellow silk clothes, a laddoo in his hand, a sweet smile',
  chintu: 'Chintu, a cute ten-year-old Indian schoolboy in 3D animated style, warm brown skin, neat short black hair, big round expressive brown eyes, a friendly round face, a light blue school shirt',
  mummy: 'Chintu\'s mother, a kind Indian woman of about thirty-five in 3D animated style, warm brown skin, black hair in a neat bun, a small red bindi, a gentle smile, a simple green cotton saree',
};

/** The two series. at / alt: public time (alt when a planned Short has `at`); cutoff: the latest IST time a missed
 *  evening-before run may still make the day's Short; rank: only for logs (own cap). */
export const CHARS = {
  kaka: {
    slot: 'kaka', file: 'automation/kaka-series.json', playlist: 'Gopal Kaka Ki Seva', kickerWord: 'Gopal Kaka Kahani', env: 'KAKA',
    at: '12:00', alt: '12:30', cutoff: '08:30', section: '16', web: false, fiction: true,
    beats: ['ghar', 'mushkil', 'bharosa', 'leela'],
    characters: { bhakt: LOOKS.kaka, saathi: LOOKS.kaki, bhagwan: LOOKS.laddu },
    cast: { bhakt: 'old-male', saathi: 'old-female', bhagwan: 'bal-bhagwan' },
    name: 'गोपाल काका', signoff: 'Jai Shri Krishna', hashtag: '#gopalkaka',
  },
  chintu: {
    slot: 'chintu', file: 'automation/chintu-series.json', playlist: 'Chintu Ki Seekh', kickerWord: 'Chintu Kahani', env: 'CHINTU',
    at: '20:30', alt: '21:30', cutoff: '16:30', section: '16', web: true, fiction: false,
    beats: ['ghar', 'mushkil', 'katha', 'badlav'],
    characters: { bhakt: LOOKS.chintu, saathi: LOOKS.mummy },
    cast: { bhakt: 'child', saathi: 'female' },
    name: 'चिंटू', hashtag: '#chintukiseekh',
  },
};
export const CHAR_SLOTS = Object.keys(CHARS);
export const LOW_WATER = 7; // fewer items left than this: the plan says so (add more to the series file)
export const KICKER = (char, n) => `${CHARS[char].kickerWord} ${n}`;

const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };
const istDay = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

export function loadSeries(char, root = '.') {
  try { return JSON.parse(read(path.join(root, CHARS[char].file))).items || []; } catch { return []; }
}

/** Item ids are "<char>-NN-<words>"; the Short's slug is "<release>-<id>" and its file story/facts/<release>-<id>.json. */
export const slugFor = (release, it) => `${release}-${it.id}`;
export const fileFor = (release, it) => `story/facts/${release}-${it.id}.json`;

/** Series numbers already made: the char's log.md lines and its spec files from `today` on (written ahead; a kept spec
 *  of a day that passed unmade does not count, facts.mjs factsDue moves it). */
export function doneNumbers(char, root = '.', today = istDay()) {
  const nums = new Set();
  for (const m of read(path.join(root, 'automation/log.md')).matchAll(new RegExp(`^\\d{4}-\\d{2}-\\d{2} \\| ${char} \\| \\S*-${char}-(\\d{2,3})-`, 'gm'))) nums.add(Number(m[1]));
  const dir = path.join(root, 'story/facts');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = f.match(new RegExp(`^(\\d{4}-\\d{2}-\\d{2})-${char}-(\\d{2,3})-.+\\.json$`));
    if (m && m[1] >= today) nums.add(Number(m[2]));
  }
  return nums;
}

export const charLogDates = (char, log = '') => new Set([...String(log).matchAll(new RegExp(`^(\\d{4}-\\d{2}-\\d{2}) \\| ${char} \\| `, 'gm'))].map((m) => m[1]));

/** The next item: the first one numbered above the highest made (in order; never skips back). */
export function nextItem(items, done = new Set()) {
  const top = Math.max(0, ...done);
  return [...items].sort((a, b) => a.n - b.n).find((x) => x.n > top) || null;
}

/** The series state for the planner: { on, total, done, left, next } (KAKA=off / CHINTU=off pauses one). */
export function seriesState(char, root = '.', env = process.env, today = undefined) {
  const items = loadSeries(char, root);
  const done = doneNumbers(char, root, today);
  const next = nextItem(items, done);
  return { on: env[CHARS[char].env] !== 'off' && items.length > 0, total: items.length, done: done.size, left: next ? items.filter((x) => x.n >= next.n).length : 0, next };
}

/** Planner inputs of both series: { kaka: {...state, logged}, chintu: {...} }. */
export function charInputs(root = '.', log = '', env = process.env) {
  return Object.fromEntries(CHAR_SLOTS.map((c) => [c, { ...seriesState(c, root, env), logged: charLogDates(c, log) }]));
}

/** The day plan's candidate of one character series for a date, or null: a logged one counts first; else every day from
 *  CHAR_FROM while on with items left, never on a movie or override day. inputs.chars = charInputs(). */
export function charCandidate(char, date, inputs = {}, ctx = {}) {
  const c = CHARS[char];
  const k = inputs.chars?.[char];
  if (!k) return null;
  const low = k.left > 0 && k.left < LOW_WATER ? `; only ${k.left} items left, add more to ${c.file}` : '';
  const what = `"${c.playlist}" character Short (YouTube + Instagram + Facebook; outside the Shorts cap, its own cap of 1)${k.next ? ` (next: ${k.next.n}/${k.total} ${k.next.id})` : ''}, ${c.at}, made the day before by the facts job (${c.file}, STORY.md section ${c.section}${low})`;
  const base = { slot: char, kind: char, ownCap: true, at: c.at, alt: c.alt, cutoff: c.cutoff, what };
  if (k.logged?.has(date)) return { ...base, logged: true };
  if (!k.on || !(k.left > 0) || date < CHAR_FROM || ctx.movie || ctx.override) return null;
  return base;
}

/** The writer's series line (STORY.md section 16). */
export function charBrief(char, it, total, release, at = CHARS[char].at) {
  const c = CHARS[char];
  return `CHARACTER SERIES "${c.playlist}" ${it.n}/${total}, item "${it.id}" of ${c.file}: STORY.md section ${c.section}. ` +
    `Release ${release}, "publish_at": "${at}", slot "${char}", kicker "${KICKER(char, it.n)}", playlist "${c.playlist}"; ` +
    `characters and cast EXACTLY as STORY.md section ${c.section} gives them (\`node scripts/char-series.mjs show ${char} ${it.n}\` prints the item with them).`;
}

// ---- the series files' own rules -------------------------------------------------------------------------------------
const DEV = /[ऀ-ॿ]/;
const BAIT = /\bcomment\b|kament|कमेंट|कॉमेंट|लिखें|लिखिए|लिखो|\blikh(ein|iye|o)\b|type\s*kar/i;
const DEITIES = ['krishna', 'ram', 'hanuman', 'ganesh', 'shiv', 'devi', 'vishnu', 'none'];
const SHYAM = /khatu|shyam\s*baba|barbarik|खाटू|बर्बरीक|श्याम बाबा/i;
const LIMITS = { title: 40, hook: 110, hook_hi: 115, sabak: 110, sabak_hi: 115, question_hi: 90 };

/** Problems of one series file's items (empty = OK). */
export function checkSeries(char, items = []) {
  const e = [];
  const c = CHARS[char];
  const seen = new Set();
  items.forEach((it, i) => {
    const w = `item ${i + 1} (${it.id || '?'})`;
    if (it.n !== i + 1) e.push(`${w}: n ${i + 1} (consecutive)`);
    if (!new RegExp(`^${char}-\\d{2}-[a-z0-9]+(?:-[a-z0-9]+){0,4}$`).test(it.id || '') || Number(String(it.id).split('-')[1]) !== it.n) e.push(`${w}: id "${char}-NN-<words>" with NN = n`);
    if (seen.has(it.id)) e.push(`${w}: duplicate id`);
    seen.add(it.id);
    for (const [k, max] of Object.entries(LIMITS)) {
      const v = it[k];
      if (typeof v !== 'string' || !v.trim() || v.length > max) e.push(`${w}: ${k} (max ${max} characters)`);
      else if (k.endsWith('_hi') && (!DEV.test(v) || /\d/.test(v))) e.push(`${w}: ${k} Devanagari, numbers as words`);
      else if (!k.endsWith('_hi') && DEV.test(v)) e.push(`${w}: ${k} Roman`);
    }
    if (typeof it.hook_hi === 'string' && !it.hook_hi.includes(c.name)) e.push(`${w}: hook_hi names ${c.name}`);
    if (!(typeof it.story === 'string' && it.story.length >= 80)) e.push(`${w}: story (the outline, 4-7 sentences)`);
    if (!(Array.isArray(it.names) && it.names.includes(c.name) && it.names.every((n) => DEV.test(n)))) e.push(`${w}: names (Devanagari) includes "${c.name}"`);
    if (!(typeof it.look === 'string' && it.look.length >= 20)) e.push(`${w}: look (setting and props)`);
    if ([it.question_hi, it.hook_hi, it.sabak_hi].some((t) => BAIT.test(String(t || '')))) e.push(`${w}: no comment bait: a plain question`);
    if (SHYAM.test(JSON.stringify(it))) e.push(`${w}: no Khatu Shyam ji / Barbarik in a character series`);
    if (char === 'kaka' && it.deity !== 'krishna') e.push(`${w}: deity "krishna" (Laddu Gopal)`);
    if (char === 'chintu') {
      const k = it.katha || {};
      if (!['scripture', 'parampara', 'lokkatha'].includes(k.label)) e.push(`${w}: katha.label scripture | parampara | lokkatha`);
      if (!DEITIES.includes(k.deity)) e.push(`${w}: katha.deity ${DEITIES.join(' | ')}`);
      if (!(typeof k.what === 'string' && k.what.length >= 30)) e.push(`${w}: katha.what (the moment Mummy tells)`);
      if (!(typeof k.source === 'string' && k.source.length >= 4 && k.source.length <= 70 && !DEV.test(k.source))) e.push(`${w}: katha.source (Roman, max 70)`);
      if (!(typeof k.source_hi === 'string' && DEV.test(k.source_hi) && !/\d/.test(k.source_hi) && k.source_hi.length <= 80)) e.push(`${w}: katha.source_hi (Devanagari, max 80, numbers as words)`);
      if (k.label === 'lokkatha' && !/लोककथा/.test(k.source_hi || '')) e.push(`${w}: a lokkatha's source_hi says "लोककथा"`);
      if (k.label === 'parampara' && !/परंपरा|लोककथा/.test(k.source_hi || '')) e.push(`${w}: a parampara katha's source_hi says "परंपरा"`);
      if (!(typeof k.verify === 'string' && k.verify.length >= 10)) e.push(`${w}: katha.verify (search hints)`);
    }
  });
  return e;
}

// ---- CLI ---------------------------------------------------------------------------------------------------------------
async function main(args) {
  const [cmd, a, b] = args;
  if (cmd === 'check') {
    let bad = 0;
    for (const char of a ? [a] : CHAR_SLOTS) {
      const items = loadSeries(char);
      const e = items.length ? checkSeries(char, items) : [`${CHARS[char].file}: no items`];
      console.log(`${char}: ${items.length} items, ${e.length ? `${e.length} problem(s)` : 'OK'}`);
      for (const x of e) console.log(`  - ${x}`);
      bad += e.length;
    }
    process.exit(bad ? 1 : 0);
  }
  if (!CHARS[a]) throw new Error('Usage: char-series.mjs check [kaka|chintu] | next <kaka|chintu> | show <kaka|chintu> <n>');
  const c = CHARS[a];
  const items = loadSeries(a);
  const it = cmd === 'next' ? seriesState(a).next : cmd === 'show' ? items.find((x) => x.n === Number(b)) : undefined;
  if (cmd !== 'next' && cmd !== 'show') throw new Error('Usage: char-series.mjs check [kaka|chintu] | next <kaka|chintu> | show <kaka|chintu> <n>');
  if (!it) { console.log('null'); return; }
  console.log(JSON.stringify({ ...it, series: a, kicker: KICKER(a, it.n), playlist: c.playlist, characters: c.characters, cast: c.cast, total: items.length }, null, 2));
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main(process.argv.slice(2)).catch((err) => { console.error(err.message); process.exit(1); });
