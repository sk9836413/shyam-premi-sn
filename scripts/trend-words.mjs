#!/usr/bin/env node
// What people search right now, for the writers (owner, 11 Dec 2026: "trending keyword or baki chij social media ke lie
// bhi lagao"). Reads the newest automation/trends/<date>.md (scripts/trend-signals.mjs, made every morning in the cloud by
// viral-radar.yml) and gives each series' writer a short line of searched phrases to use in the YouTube title, the
// Instagram caption's first line, the Facebook caption and one hashtag, only where one honestly fits the Short.
//
//   node scripts/trend-words.mjs <series> [YYYY-MM-DD]    prints the writer line (empty when no fresh file)
//
// A file older than MAX_AGE days counts as no file: stale searches are worse than none.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const MAX_AGE = 3; // days
const DAY = 86400e3;
const ageDays = (from, to) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY);

// Phrases that fit each series (the writer still decides per Short; these only rank the list).
const SERIES_FIT = {
  kaka: /laddu|gopal|krishna|kanha|seva|bhakt|kahani|katha|dadi|nani|gaon|village|thakur|कृष्ण|लड्डू|गोपाल|कान्हा|भक्त|कहानी|सेवा/i,
  chintu: /bachch|bacch|bachon|kids|moral|seekh|kahani|katha|ramayan|mahabharat|krishna|ram|hanuman|ganesh|gita|बच्च|कहानी|कथा|सीख|रामायण|महाभारत|गीता/i,
  kahani: /bhakt|kahani|katha|krishna|ram|shiv|hanuman|vitthal|jagannath|meera|bhagwan|भक्त|कहानी|कथा|भगवान/i,
  jab: /katha|kahani|pauranik|ramayan|mahabharat|puran|krishna|ram|shiv|hanuman|vishnu|jab|कथा|पौराणिक|रामायण|महाभारत/i,
  facts: /rahasya|kyu|kyon|kaise|katha|ramayan|mahabharat|mandir|itihas|रहस्य|क्यों|कैसे|कथा|रामायण|इतिहास/i,
};

// What each series' writer should see first among the fitting phrases.
const PREFER = {
  kaka: /laddu|gopal|seva|krishna bhakt|लड्डू|गोपाल|सेवा/i,
  chintu: /bach|kids|moral|seekh|story|ramayan|mahabharat|gita|बच्च|सीख|रामायण|महाभारत|गीता/i,
  kahani: /bhakt|भक्त/i,
  jab: /pauranik|ramayan|mahabharat|puran|पौराणिक|रामायण|महाभारत/i,
  facts: /rahasya|kyu|kyon|itihas|रहस्य|क्यों|इतिहास/i,
};

/** The newest trend file on or before `day` (YYYY-MM-DD), at most MAX_AGE days old: { file, date } or null. */
export function trendFile(day, root = '.') {
  const dir = path.join(root, 'automation/trends');
  if (!fs.existsSync(dir)) return null;
  const f = fs.readdirSync(dir).filter((x) => /^\d{4}-\d{2}-\d{2}\.md$/.test(x) && x.slice(0, 10) <= day).sort().pop();
  if (!f || ageDays(f.slice(0, 10), day) > MAX_AGE) return null;
  return { file: `automation/trends/${f}`, date: f.slice(0, 10) };
}

/** Parse a trend file: { recommended: [{ roman, dev }], rising: [phrase], story: [phrase] }. */
export function parseTrends(text) {
  const t = String(text || '').replace(/\r\n/g, '\n');
  const section = (title) => {
    const i = t.search(new RegExp(`^#{2,3} ${title}`, 'm'));
    if (i < 0) return '';
    const rest = t.slice(i).split('\n').slice(1).join('\n');
    const end = rest.search(/^#{2,3} /m);
    return end < 0 ? rest : rest.slice(0, end);
  };
  const recommended = [...section('Recommended topics').matchAll(/`([^`]+)`\s*\|\s*`([^`]+)`/g)]
    .map(([, roman, dev]) => ({ roman: roman.trim(), dev: /^\(no Devanagari/.test(dev) ? '' : dev.trim() }));
  const rising = [...section('Rising in YouTube autocomplete').matchAll(/^- [^:]+: (.+)$/gm)].map((m) => m[1].trim());
  const story = [...section('Story series').matchAll(/^- \*\*[^*]+\*\* → (.+)$/gm)]
    .flatMap((m) => m[1].split(' · ').map((x) => x.replace(/^↑\s*/, '').trim()))
    .filter((x) => x && x.length <= 60);
  return { recommended, rising, story };
}

/** The writer's line for one series on `day`, or '' (no fresh trend file / nothing relevant). */
export function trendLine(series, day, root = '.') {
  const tf = trendFile(day, root);
  if (!tf) return '';
  const p = parseTrends(fs.readFileSync(path.join(root, tf.file), 'utf8'));
  const fit = SERIES_FIT[series] || SERIES_FIT.facts;
  const pref = PREFER[series] || PREFER.facts;
  const seen = new Set();
  const pick = (list, n) => list.filter((x) => x && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())).slice(0, n);
  // story-like phrases first (kahani / katha / seva / bhakt / seekh), at most 2 per seed (same first two words)
  const STORYLIKE = /kahani|kahaniy|katha|kathay|seva|bhakt|seekh|moral|story|कहानी|कथा|सेवा|भक्त|सीख/i;
  const perSeed = new Map();
  const story = pick(p.story.filter((x) => fit.test(x) && !/\b(song|dj|ringtone|status|kapde|dress|shringar|aarti|bhajan)\b|भजन|आरती|गाना/i.test(x))
    .sort((a, b) => Number(pref.test(b)) - Number(pref.test(a)) || Number(STORYLIKE.test(b)) - Number(STORYLIKE.test(a)))
    .filter((x) => { const k = x.toLowerCase().split(/\s+/).slice(0, 2).join(' '); const n = (perSeed.get(k) || 0) + 1; perSeed.set(k, n); return n <= 2; }), 8);
  const rec = pick(p.recommended.filter((r) => fit.test(`${r.roman} ${r.dev}`)).map((r) => (r.dev ? `${r.roman} / ${r.dev}` : r.roman)), 4);
  const rising = pick(p.rising.filter((x) => fit.test(x)), 4);
  const all = [...story, ...rec, ...rising];
  if (!all.length) return '';
  return `SEARCH WORDS (what people search on YouTube right now; ${tf.file}): ${all.map((x) => `"${x}"`).join(', ')}. ` +
    'If one of them honestly fits THIS Short, use it once, naturally: in the youtube_title\'s first part or the description\'s first line, ' +
    'in the instagram_caption\'s first line and in the facebook_caption, and one matching hashtag (e.g. #laddugopal, #pauranikkatha) among the ' +
    '3-5 hashtags. Never force a phrase that does not fit, never another channel\'s or a person\'s name, never a news item, never a keyword list.';
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const [series = 'facts', day = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10)] = process.argv.slice(2);
  console.log(trendLine(series, day) || `(no trend file of the last ${MAX_AGE} days, or nothing fits ${series})`);
}
