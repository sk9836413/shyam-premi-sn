#!/usr/bin/env node
// Story bank refill in the cloud (owner, 11 Dec 2026: "aage ki kahaniya research is pc band hone ke bad bhi hota h na").
// The daily series Shorts (kahani, jab, Gopal Kaka, Chintu, Bhakt ka Sawaal) each take the next item of their bank file.
// When a bank has less than BUFFER_DAYS of items left, .github/workflows/bank-refill.yml asks Claude to research and append
// ADD new items, then this script verifies them (old items untouched, enough new ones, nothing repeated across banks, the
// series' own checker passes) before anything is committed. One bank per run, the most urgent first.
//
//   node scripts/bank-refill.mjs due [--series auto|<name>]   which bank to refill (GITHUB_OUTPUT: series, add, before, brief)
//   node scripts/bank-refill.mjs snapshot <series>              keep the bank as it is now (for verify)
//   node scripts/bank-refill.mjs brief <series>                 the writer's instructions
//   node scripts/bank-refill.mjs example <series>               the last 2 items (the exact shape to copy)
//   node scripts/bank-refill.mjs used                           every item of every bank, one line each (never repeat one)
//   node scripts/bank-refill.mjs verify <series>                the checks above; exit 1 on a problem
//   node scripts/bank-refill.mjs status                         left / days left of every bank
//   node scripts/bank-refill.mjs file|count <series>            the bank's file / its number of items (for the workflow)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import * as kahani from './kahani-series.mjs';
import * as jab from './jab-series.mjs';
import * as sawaal from './sawaal-series.mjs';
import { seriesState as charState } from './char-series.mjs';
import { trendFile, parseTrends } from './trend-words.mjs';

export const BUFFER_DAYS = 15; // refill when fewer days of items than this are left
export const ADD = 30; // items asked for
export const MIN_ADD = 20; // fewer new items than this: the refill is not kept
export const MAX_ADD = 40;

// every: days between two items of the bank (kahani and jab alternate as the daily katha Short).
export const BANKS = {
  kaka: { file: 'automation/kaka-series.json', title: 'Gopal Kaka Ki Seva', section: 16, every: 1, web: false,
    check: ['scripts/char-series.mjs', 'check', 'kaka'], tests: ['scripts/char-series.test.mjs'], state: (r, e) => charState('kaka', r, e) },
  chintu: { file: 'automation/chintu-series.json', title: 'Chintu Ki Seekh', section: 16, every: 1, web: true,
    check: ['scripts/char-series.mjs', 'check', 'chintu'], tests: ['scripts/char-series.test.mjs'], state: (r, e) => charState('chintu', r, e) },
  kahani: { file: 'automation/kahani-series.json', title: 'Bhakt aur Bhagwan Ki Kahani', section: 13, every: 2, web: true,
    check: ['scripts/kahani-series.mjs', 'check'], tests: ['scripts/kahani-series.test.mjs'], state: (r, e) => kahani.seriesState(r, e) },
  jab: { file: 'automation/jab-series.json', title: 'Jab... Pauranik Katha', section: 14, every: 2, web: true,
    check: ['scripts/jab-series.mjs', 'check'], tests: ['scripts/jab-series.test.mjs'], state: (r, e) => jab.seriesState(r, e) },
  sawaal: { file: 'automation/sawaal-bank.json', title: 'Bhakt ka Sawaal', section: 15, every: 1, web: true,
    check: ['scripts/sawaal-series.mjs', 'check'], tests: ['scripts/sawaal-series.test.mjs'], state: (r, e) => sawaal.seriesState(r, e) },
};
export const NAMES = Object.keys(BANKS);

const DAY = 86400e3;
const istToday = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const snapFile = (series) => path.join(process.env.RUNNER_TEMP || os.tmpdir(), `bank-refill-${series}.json`);

/** Items left and days left of one bank. */
export function bankStatus(series, root = '.', env = process.env) {
  const b = BANKS[series];
  const st = b.state(root, { ...env, KAHANI: '', JAB: '', SAWAAL: 'on', KAKA: '', CHINTU: '' });
  return { series, total: st.total, left: st.left, next: st.next?.n ?? null, daysLeft: st.left * b.every };
}

/** Which bank to refill now: { series, add, before, left, daysLeft, why } or { series: '', why }. */
export function due({ root = '.', series = 'auto', statuses = null } = {}) {
  const all = statuses || NAMES.map((s) => bankStatus(s, root));
  if (series && series !== 'auto') {
    const s = all.find((x) => x.series === series);
    if (!s) return { series: '', why: `unknown bank "${series}" (${NAMES.join(', ')})` };
    return { ...s, add: ADD, before: s.total, why: `${series} by hand: ${s.left} items left (${s.daysLeft} days)` };
  }
  const low = all.filter((s) => s.daysLeft < BUFFER_DAYS).sort((a, b) => a.daysLeft - b.daysLeft);
  if (!low.length) return { series: '', why: `every bank has ${BUFFER_DAYS}+ days of items: ${all.map((s) => `${s.series} ${s.daysLeft} d`).join(', ')}` };
  const s = low[0];
  return { ...s, add: ADD, before: s.total, why: `${s.series}: only ${s.left} items left (${s.daysLeft} days); refilling ${ADD}${low.length > 1 ? ` (next: ${low.slice(1).map((x) => x.series).join(', ')})` : ''}` };
}

/** One line per item of every bank: what has been told already. */
export function usedLines(root = '.') {
  const out = [];
  for (const s of NAMES) {
    let items = [];
    try { items = readJson(path.join(root, BANKS[s].file)).items || []; } catch { continue; }
    for (const it of items) {
      const what = [it.title || it.topic_roman, it.bhakt, it.katha?.what, it.katha?.source || it.source, it.ref].filter(Boolean).join(' | ');
      out.push(`${s} ${it.n} ${it.id}: ${String(what).replace(/\s+/g, ' ').slice(0, 160)}`);
    }
  }
  return out;
}

/** The festivals (status / big, from automation/festivals.json) between two dates: "YYYY-MM-DD Name". */
function festivalsBetween(from, to, root = '.') {
  try {
    return (readJson(path.join(root, 'automation/festivals.json')).festivals || [])
      .filter((f) => f.tier !== 'info' && f.date >= from && f.date <= to).map((f) => `${f.date} ${f.label || f.key}`);
  } catch { return []; }
}

/** The writer's brief for one bank. */
export function brief(series, root = '.', today = istToday()) {
  const b = BANKS[series];
  const st = bankStatus(series, root);
  const from = st.total + 1;
  const to = st.total + ADD;
  const lead = (n) => addDays(today, (n - (st.next ?? from) + 1) * b.every);
  const fest = festivalsBetween(lead(from), lead(to), root);
  const tf = trendFile(today, root);
  const trends = tf ? parseTrends(fs.readFileSync(path.join(root, tf.file), 'utf8')) : null;
  const words = trends ? [...trends.story, ...trends.recommended.map((r) => r.roman), ...trends.rising].slice(0, 15) : [];
  const check = `node ${b.check.join(' ')}`;
  const lines = [
    `BANK REFILL for the "${b.title}" series of Shyam Premi SN: append ${ADD} new items to ${b.file} (items ${from} to ${to}). ` +
      `It goes out ${b.every === 1 ? 'one item a day' : 'one item every second day'}, so item ${from} is published about ${lead(from)} and item ${to} about ${lead(to)}.`,
    `1. Read automation/STORY.md section ${b.section} (this series' rules) and the whole ${b.file}. New items have EXACTLY the fields, lengths, tone and Hindi style of the existing ones ` +
      `(\`node scripts/bank-refill.mjs example ${series}\` prints the last two). APPEND ONLY: never change, reorder or delete an existing item; n and the id number continue from ${from}.`,
    `2. Never repeat: \`node scripts/bank-refill.mjs used\` lists every item of every bank (kahani, jab, kaka, chintu, sawaal). A new item never retells one of them, not even in other words, and no two new items share a theme.`,
    b.web
      ? `3. Research every story / katha / verse with WebSearch and WebFetch BEFORE writing it: 2 URLs you actually opened per item, at least one not Wikipedia or a blog. Tell only what the source tells; ` +
        'a folk story is labelled a folk story (lokkatha), a tradition a tradition (parampara); fill every source / verify field honestly. If a source does not hold up, drop that idea.'
      : '3. This is OUR OWN fiction (a kind old village bhakt, Kaki and Laddu Gopal): everyday seva, honesty and kindness, light leelas only, never told as a true event, never a miracle cure.',
    fest.length ? `4. Seasons: festivals in those weeks: ${fest.join('; ')}. Give 2-4 items a theme that fits a festival close to its own release day (count from item ${from} ≈ ${lead(from)}), without dates in the text.` : '4. Seasons: keep the items evergreen.',
    words.length ? `5. What people search right now (${tf.file}): ${words.map((w) => `"${w}"`).join(', ')}. Let these guide topics and hook words where they honestly fit; never copy another channel's title, name or character.` : '5. (No fresh trend file today: pick topics from the series rules.)',
    '6. Channel rules: Shri Khatu Shyam ji / Barbarik never appear in these banks (he is never AI-drawn); no living guru\'s name; no comment bait ("comment karo", "likho", "share karo"); no fear, cure, ' +
      'pseudo-science or doomsday claims; *_hi fields in Devanagari without digits; respect every length the checker gives.' +
      (['kaka', 'chintu'].includes(series) ? ' Never copy Adhaiya / Bhondu Guruji or any other channel\'s character, look, name or catchphrase.' : ''),
    `7. Run \`${check}\` and \`node scripts/bank-refill.mjs verify ${series}\`` + (series === 'sawaal' ? ` and \`node scripts/sawaal-series.mjs verify <each new id>\`` : '') +
      ' and fix every problem until they all pass. Change no other file. Do not commit.',
  ];
  return lines.join('\n');
}

/** Problems of a refill: before / after are the bank JSON objects; others = items of the other banks. */
export function verifyRefill(series, before, after, others = []) {
  const e = [];
  const old = before.items || [];
  const now = after.items || [];
  const { items: _a, ...headBefore } = before;
  const { items: _b, ...headAfter } = after;
  if (!isDeepStrictEqual(headBefore, headAfter)) e.push('the fields outside "items" changed');
  old.forEach((it, i) => { if (!isDeepStrictEqual(it, now[i])) e.push(`item ${it.n} (${it.id}) was changed, moved or removed: existing items stay exactly as they are`); });
  const added = now.slice(old.length);
  if (now.length < old.length) e.push('items were removed');
  else if (added.length < MIN_ADD) e.push(`only ${added.length} new items (at least ${MIN_ADD}, asked ${ADD})`);
  if (added.length > MAX_ADD) e.push(`${added.length} new items (at most ${MAX_ADD})`);
  added.forEach((it, i) => { if (it.n !== old.length + i + 1) e.push(`new item ${i + 1}: n ${it.n}, expected ${old.length + i + 1}`); });
  const ids = new Map();
  for (const it of [...others, ...now]) ids.set(it.id, (ids.get(it.id) || 0) + 1);
  for (const it of added) if (ids.get(it.id) > 1) e.push(`id "${it.id}" is used twice`);
  const titles = new Set([...others, ...old].map((x) => String(x.title || '').toLowerCase().trim()).filter(Boolean));
  for (const it of added) if (it.title && titles.has(String(it.title).toLowerCase().trim())) e.push(`title "${it.title}" is already used`);
  const text = JSON.stringify(added);
  if (/khatu|barbarik|खाटू|बर्बरीक/i.test(text)) e.push('Khatu Shyam ji / Barbarik in a new item');
  return e;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const [cmd, arg] = process.argv.slice(2);
  const opt = (n) => { const a = process.argv.slice(2); return a.includes(n) ? a[a.indexOf(n) + 1] : undefined; };
  const out = (k, v) => { if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, String(v).includes('\n') ? `${k}<<BRIEF_EOF\n${v}\nBRIEF_EOF\n` : `${k}=${v}\n`); };
  const need = (s) => { if (!BANKS[s]) { console.error(`bank: ${NAMES.join(' | ')}`); process.exit(2); } return s; };
  if (cmd === 'status') {
    for (const s of NAMES) { const x = bankStatus(s); console.log(`${s}: ${x.left}/${x.total} left, ${x.daysLeft} days`); }
  } else if (cmd === 'due') {
    const d = due({ series: opt('--series') || 'auto' });
    console.log(d.why);
    out('series', d.series);
    if (d.series) { out('add', d.add); out('before', d.before); out('brief', brief(d.series)); }
  } else if (cmd === 'snapshot') {
    fs.copyFileSync(BANKS[need(arg)].file, snapFile(arg));
    console.log(`kept ${BANKS[arg].file} -> ${snapFile(arg)}`);
  } else if (cmd === 'brief') {
    console.log(brief(need(arg)));
  } else if (cmd === 'example') {
    console.log(JSON.stringify((readJson(BANKS[need(arg)].file).items || []).slice(-2), null, 2));
  } else if (cmd === 'file') {
    console.log(BANKS[need(arg)].file);
  } else if (cmd === 'count') {
    console.log((readJson(BANKS[need(arg)].file).items || []).length);
  } else if (cmd === 'used') {
    console.log(usedLines().join('\n'));
  } else if (cmd === 'verify') {
    need(arg);
    const f = snapFile(arg);
    if (!fs.existsSync(f)) { console.error(`no snapshot ${f}: run \`node scripts/bank-refill.mjs snapshot ${arg}\` first`); process.exit(1); }
    let after;
    try { after = readJson(BANKS[arg].file); } catch (err) { console.log(`- ${BANKS[arg].file} is not valid JSON: ${err.message}`); process.exit(1); }
    const others = NAMES.filter((s) => s !== arg).flatMap((s) => { try { return readJson(BANKS[s].file).items || []; } catch { return []; } });
    const e = verifyRefill(arg, readJson(f), after, others);
    const c = spawnSync(process.execPath, BANKS[arg].check, { encoding: 'utf8' });
    if (c.status !== 0) e.push(`${BANKS[arg].check.join(' ')} failed:\n${(c.stdout + c.stderr).trim().split('\n').slice(0, 30).join('\n')}`);
    console.log(e.length ? e.map((x) => `- ${x}`).join('\n') : `OK: ${(after.items || []).length - (readJson(f).items || []).length} new items in ${BANKS[arg].file}`);
    process.exit(e.length ? 1 : 0);
  } else {
    console.error('usage: node scripts/bank-refill.mjs due|status|snapshot|brief|example|used|verify [<bank>]');
    process.exit(2);
  }
}
