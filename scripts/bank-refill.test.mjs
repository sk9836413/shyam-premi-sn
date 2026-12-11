// Story bank refill (owner, 11 Dec 2026: "aage ki kahaniya research is pc band hone ke bad bhi hota h na") and the
// search words for the writers (scripts/bank-refill.mjs, scripts/trend-words.mjs, .github/workflows/bank-refill.yml).
//   node --test scripts/bank-refill.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ADD, BANKS, BUFFER_DAYS, brief, due, MIN_ADD, NAMES, usedLines, verifyRefill } from './bank-refill.mjs';
import { parseTrends, trendFile, trendLine } from './trend-words.mjs';
import { withTask } from './facts.mjs';

const st = (series, left, total = 30) => ({ series, left, total, next: total - left + 1, daysLeft: left * BANKS[series].every });
const items = (n, p = 'kaka', from = 1) => Array.from({ length: n }, (_, i) => ({ n: from + i, id: `${p}-${String(from + i).padStart(2, '0')}-x${from + i}`, title: `T ${p} ${from + i}` }));

describe('bank refill', () => {
  test('every bank file exists, has items and a checker that passes now', () => {
    for (const s of NAMES) {
      const j = JSON.parse(fs.readFileSync(BANKS[s].file, 'utf8'));
      assert.ok(j.items.length >= 20, s);
      assert.ok(fs.existsSync(BANKS[s].check[0]) && BANKS[s].tests.every((t) => fs.existsSync(t)), s);
    }
  });
  test(`due: nothing while every bank has ${BUFFER_DAYS}+ days; else the most urgent; by hand any bank`, () => {
    assert.equal(due({ statuses: [st('kaka', 20), st('kahani', 10)] }).series, '');
    const d = due({ statuses: [st('kaka', 9), st('kahani', 4), st('chintu', 12)] });
    assert.equal(d.series, 'kahani'); // 8 days left
    assert.equal(d.add, ADD);
    assert.match(d.why, /next: kaka, chintu/);
    assert.equal(due({ series: 'jab', statuses: [st('jab', 25)] }).series, 'jab');
    assert.equal(due({ series: 'nope', statuses: [] }).series, '');
  });
  test('brief: append only, research, never repeat, channel rules, the checker', () => {
    const b = brief('chintu');
    for (const re of [/APPEND ONLY/, /items 31 to 60/, /bank-refill\.mjs used/, /WebSearch and WebFetch/, /lokkatha/, /Khatu Shyam ji \/ Barbarik never/, /comment bait/,
      /Adhaiya/, /char-series\.mjs check chintu/, /bank-refill\.mjs verify chintu/, /Do not commit/]) assert.match(b, re);
    assert.match(brief('kaka'), /OUR OWN fiction/);
    assert.doesNotMatch(brief('kahani'), /Adhaiya/);
    assert.match(brief('sawaal'), /sawaal-series\.mjs verify/);
  });
  test('verify: old items untouched, enough new ones in order, no repeats, no Khatu', () => {
    const before = { series: 'kaka', items: items(30) };
    const good = { series: 'kaka', items: [...items(30), ...items(25, 'kaka', 31)] };
    assert.deepEqual(verifyRefill('kaka', before, good, items(3, 'chintu')), []);
    const changed = structuredClone(good); changed.items[4].title = 'x';
    assert.match(verifyRefill('kaka', before, changed).join('\n'), /item 5 .* changed/);
    assert.match(verifyRefill('kaka', before, { series: 'kaka', items: [...items(30), ...items(MIN_ADD - 1, 'kaka', 31)] }).join('\n'), /only 19 new items/);
    const gap = structuredClone(good); gap.items[31].n = 40;
    assert.match(verifyRefill('kaka', before, gap).join('\n'), /n 40, expected 32/);
    const dup = structuredClone(good); dup.items[35].title = 'T chintu 2';
    assert.match(verifyRefill('kaka', before, dup, items(3, 'chintu')).join('\n'), /already used/);
    const kh = structuredClone(good); kh.items[40].story = 'Khatu Shyam ji ki kripa';
    assert.match(verifyRefill('kaka', before, kh).join('\n'), /Khatu/);
    assert.match(verifyRefill('kaka', before, { ...good, title: 'new' }).join('\n'), /outside "items"/);
  });
  test('used: one line per item of every bank', () => {
    const lines = usedLines();
    const total = NAMES.reduce((a, s) => a + JSON.parse(fs.readFileSync(BANKS[s].file, 'utf8')).items.length, 0);
    assert.equal(lines.length, total);
    assert.ok(lines.some((l) => /^chintu 1 chintu-01-/.test(l)));
  });
  test('the workflow: daily, verify + tests before the commit, only the bank file is committed', () => {
    const y = fs.readFileSync('.github/workflows/bank-refill.yml', 'utf8');
    for (const re of [/cron:/, /bank-refill\.mjs due/, /bank-refill\.mjs snapshot/, /claude-code-action/, /WebSearch,WebFetch/, /bank-refill\.mjs verify/, /node --test/,
      /git checkout -- automation/, /git add "\$f"/, /vars\.REFILL != 'off'/]) assert.match(y, re);
  });
});

describe('search words for the writers (trend-words.mjs)', () => {
  const md = ['# Trend research', '', '## Recommended topics for the next 3 days', '', '1. **x** (y): `shani dev ki kahani` | `शनि देव की कहानी`', '',
    '## Rising in YouTube autocomplete (new vs the last 7 days)', '', '- dwarka: dwarka nagri kaise dubi', '', '## YouTube autocomplete', '',
    '### Story series (kahani, jab, Gopal Kaka, Chintu)', '', '- **laddu gopal** → laddu gopal ki seva · ↑ laddu gopal ki kahani · laddu gopal song', '', '### Temples', ''].join('\n');
  test('parse: recommended, rising, story phrases', () => {
    const p = parseTrends(md);
    assert.deepEqual(p.recommended, [{ roman: 'shani dev ki kahani', dev: 'शनि देव की कहानी' }]);
    assert.deepEqual(p.rising, ['dwarka nagri kaise dubi']);
    assert.deepEqual(p.story, ['laddu gopal ki seva', 'laddu gopal ki kahani', 'laddu gopal song']);
  });
  test('the writer line: only fresh files, phrases that fit, the honest-use rule', () => {
    assert.equal(trendFile('2026-12-01', '.')?.date ?? null, '2026-12-01');
    assert.equal(trendFile('2030-01-01', '.'), null);
    const tmp = fs.mkdtempSync('trend-');
    try {
      fs.mkdirSync(`${tmp}/automation/trends`, { recursive: true });
      fs.writeFileSync(`${tmp}/automation/trends/2026-12-20.md`, md);
      const k = trendLine('kaka', '2026-12-21', tmp);
      assert.match(k, /"laddu gopal ki seva"/);
      assert.match(k, /instagram_caption's first line/);
      assert.match(k, /facebook_caption/);
      assert.match(k, /Never force a phrase/);
      assert.equal(trendLine('kaka', '2026-12-30', tmp), ''); // too old
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  });
  test('every writer task gets the line when there is a fresh file (here: none, so the task is unchanged)', () => {
    const t = withTask({ mode: 'write', series: 'kahani', slot: 'kahani', release: '2030-01-01', publish_at: '18:00', topic: 'kahani-05-x', item: 5, total: 26, art: '3d' });
    assert.doesNotMatch(t.task, /SEARCH WORDS/);
    const u = withTask({ mode: 'write', series: 'jab', slot: 'jab', release: '2026-12-09', publish_at: '18:00', topic: 'jab-05-x', item: 5, total: 30, art: '3d' });
    assert.match(u.task, /SEARCH WORDS/);
  });
});
