// "Jab... Pauranik Katha" (owner, 5 Dec 2026: "QUANTITY KAM MAT KARO QUALITY BADHAO"; STORY.md section 14): the series
// file, the spec rules, the day plan (Kailash / POV retired after 6 Dec 2026) and the facts job's choice of what to make
// (scripts/jab-series.mjs, scripts/jab-rules.mjs, scripts/series-plan.mjs, scripts/facts.mjs).
//   node --test scripts/jab-series.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkSeries, doneNumbers, JAB_AT, JAB_FROM, JAB_UNTIL, jabCandidate, jabLogDates, loadSeries, nextItem, SERIES_FILE } from './jab-series.mjs';
import { KATHA_ALT_AT, KATHA_AT } from './kahani-series.mjs';
import { checkJabSpec, jabVisualProblems } from './jab-rules.mjs';
import { loadInputs, planDay } from './day-plan.mjs';
import { candidate, SERIES } from './series-plan.mjs';
import { factsDue, fileSlot, JOB_SLOTS } from './facts.mjs';
import { REEL_AT } from './fb.mjs';

const items = loadSeries('.');
const sample = () => JSON.parse(fs.readFileSync('scripts/fixtures/jab-sample.json', 'utf8'));
const has = (e, re) => e.some((x) => re.test(x));
const tmpRoot = () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'jab-'));
  fs.mkdirSync(path.join(d, 'automation'), { recursive: true });
  fs.mkdirSync(path.join(d, 'story/facts'), { recursive: true });
  fs.copyFileSync(SERIES_FILE, path.join(d, SERIES_FILE));
  fs.writeFileSync(path.join(d, 'automation/log.md'), '');
  fs.writeFileSync(path.join(d, 'automation/published.md'), '');
  return d;
};

describe('the series file', () => {
  test('automation/jab-series.json passes its own rules', () => {
    assert.deepEqual(checkSeries(items), []);
    assert.ok(items.length >= 30, `${items.length} items`);
  });
  test('every hook starts "जब"; Barbarik / Shyam Baba is never drawn; a parampara item says so when spoken', () => {
    for (const it of items) {
      assert.match(it.hook_hi, /^जब /, it.id);
      if (it.label === 'parampara') assert.match(it.source_hi, /परंपरा|परम्परा/, it.id);
      if (/बर्बरीक/.test(it.names.join(' '))) assert.match(it.look, /never/i, `${it.id}: the look says Barbarik is never drawn`);
    }
  });
  test('the checker catches bad items', () => {
    const bad = structuredClone(items.slice(0, 2));
    bad[0].hook_hi = 'भीम ने दस हाथियों का बल दिखाया';
    bad[1].id = 'jab-09-wrong';
    bad[1].label = 'parampara';
    bad[1].source_hi = 'यह प्रसंग महाभारत में आता है।';
    bad[1].question_hi = 'कमेंट में जय श्री कृष्ण लिखें?';
    const e = checkSeries(bad);
    assert.ok(has(e, /item 1: hook_hi Devanagari, "जब/));
    assert.ok(has(e, /item 1: hook_hi has no number/));
    assert.ok(has(e, /item 2: id/));
    assert.ok(has(e, /item 2: a parampara item/));
    assert.ok(has(e, /item 2: question_hi/));
  });
  test('in order, never skips back: the next item is above the highest made (log lines and written spec files)', () => {
    assert.equal(nextItem(items, new Set()).n, 1);
    assert.equal(nextItem(items, new Set([1, 2, 4])).n, 5);
    assert.equal(nextItem(items, new Set(items.map((x) => x.n))), null);
    const d = tmpRoot();
    fs.writeFileSync(path.join(d, 'automation/log.md'), '2026-12-07 | jab | 2026-12-07-jab-01-bhim-hanuman-poonch | Hanuman ji | x\n2026-12-07 | kahani | 2026-12-07-kahani-03-x | y | z\n');
    fs.writeFileSync(path.join(d, 'story/facts/2026-12-08-jab-02-barbarik-sheesh-daan.json'), '{}');
    assert.deepEqual([...doneNumbers(d, '2026-12-08')].sort(), [1, 2]);
    assert.deepEqual([...doneNumbers(d, '2026-12-09')].sort(), [1]);
    assert.deepEqual([...jabLogDates(fs.readFileSync(path.join(d, 'automation/log.md'), 'utf8'))], ['2026-12-07']);
  });
});

describe('the spec rules (scripts/jab-rules.mjs)', () => {
  test('the sample spec of item 1 passes', () => assert.deepEqual(checkJabSpec(sample(), items), []));
  test('hook, source line and question are spoken word for word; the hook is a close-up', () => {
    const s = sample();
    s.scenes[0].tts = 'भीम बहुत ताकतवर थे, पर एक दिन उनका घमंड टूटा!';
    s.scenes[0].prompt = 'Bhim walking on a mountain path, misty forest, no text';
    s.scenes[6].tts = 'यह सच्ची घटना हिमालय की है।';
    s.scenes.at(-1).tts = 'जय बजरंगबली! ऐसी कथाओं के लिए लाइक, शेयर और सब्सक्राइब करें।';
    const e = checkJabSpec(s, items);
    assert.ok(has(e, /hook scene: tts/));
    assert.ok(has(e, /hook scene: a dramatic close-up/));
    assert.ok(has(e, /source scene: tts/));
    assert.ok(has(e, /end card: tts asks the item's question/));
  });
  test('no comment bait in the end card or the captions', () => {
    const s = sample();
    s.facebook_caption += '\nComment mein Jai Bajrangbali likhein';
    assert.ok(has(checkJabSpec(s, items), /no comment bait/));
  });
  test('beats in order with the reveal on the first payoff', () => {
    const s = sample();
    [s.scenes[1], s.scenes[2]] = [s.scenes[2], s.scenes[1]];
    delete s.scenes[4].reveal;
    const e = checkJabSpec(s, items);
    assert.ok(has(e, /beats in order/));
    assert.ok(has(e, /"reveal": true/));
  });
  test('no numbers the item does not have ("दो" as a verb counts), no proof / era claims', () => {
    const s = sample();
    s.scenes[3].tts = 'वानर बोले, मैं बूढ़ा हूँ, पूँछ हटा दो। भीम ने पूरी ताकत लगा दी।';
    s.scenes[1].sub = 'NASA ne bhi Gandhamadan parvat ki scientific proof di hai.';
    s.scenes[2].sub = 'Yeh 5000 saal pehle ki baat hai.';
    const e = checkJabSpec(s, items);
    assert.ok(has(e, /numbers not in the item.*दो/));
    assert.ok(has(e, /scientific proof/));
    assert.ok(has(e, /BCE years/));
  });
  test('the slug, slot, time, kicker, playlist, art and title follow the series', () => {
    const s = sample();
    Object.assign(s, { slug: '2026-12-07-facts-jab-01-bhim-hanuman-poonch', slot: 'facts', publish_at: '17:00', kicker: 'Pauranik Katha 2', playlist: 'Shiv ji ki Kathayein', art: 'illustrated', youtube_title: 'Bhim aur Hanuman | भीम और हनुमान #Shorts' });
    const e = checkJabSpec(s, items);
    for (const re of [/slug/, /slot "jab"/, /publish_at/, /kicker/, /playlist/, /art: "cinematic"/, /youtube_title/]) assert.ok(has(e, re), String(re));
  });
  test('pictures: Barbarik / Shyam Baba never drawn, Shri Krishna dark, Hanuman ji clean-shaven, no text', () => {
    assert.ok(has(jabVisualProblems('Barbarik kneeling before Shri Krishna on the battlefield at dawn, cinematic'), /never AI-drawn/));
    assert.ok(has(jabVisualProblems('a fair-skinned Shri Krishna lifting Govardhan parvat on his little finger, villagers below'), /dark blue-complexioned/));
    assert.ok(has(jabVisualProblems('Hanuman ji with a long white beard carrying a mountain over the sea'), /clean-shaven|beard/));
    assert.ok(has(jabVisualProblems('Bhim holding a sign with his name written on it in a forest'), /never ask for text/));
  });
});

describe('the day plan, the retired Kailash / POV slot and the facts job', () => {
  const on = (extra = {}) => {
    const i = loadInputs('.');
    i.jab = { on: true, total: items.length, done: 0, left: items.length, next: items[0], logged: new Set(), ...extra };
    return i;
  };
  test(`every day from ${JAB_FROM} until ${JAB_UNTIL} at ${JAB_AT}; no Kailash / POV after 6 Dec 2026`, () => {
    const i = { ...on(), cap4From: '9999-12-31' }; // the rules before the 4-Shorts cap of 22 Dec 2026
    // retired after JAB_UNTIL (owner, 10 Dec 2026): the Khatu Shyam ji status loops of daily-darshan.mjs took its place
    assert.equal(JAB_UNTIL, '2026-12-10');
    // no 08:00 jab after JAB_UNTIL; from KATHA_FROM (owner, 11 Dec 2026) the daily katha Short on the jab days
    for (const d of ['2026-12-11', '2026-12-12', '2026-12-14', '2027-01-15']) assert.ok(!planDay(d, i).uploads.some((u) => ['jab', 'kailash', 'pov'].includes(u.slot)), `${d}: no jab`);
    for (const d of ['2026-12-13', '2026-12-15', '2027-01-14']) {
      const ups = planDay(d, i).uploads;
      const j = ups.find((u) => u.slot === 'jab');
      assert.ok(j && j.ownCap === true && [KATHA_AT, KATHA_ALT_AT].includes(j.at), `${d}: the daily katha Short (jab)`);
      assert.ok(!ups.some((u) => u.slot === 'kailash' || u.slot === 'pov'), d);
    }
    assert.equal(jabCandidate('2026-12-11', { jab: { on: true, left: 5, logged: new Set(['2026-12-11']) } }).logged, true, 'a logged one still counts');
    for (const d of ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10']) {
      const p = planDay(d, i);
      const j = p.uploads.find((u) => u.slot === 'jab');
      assert.ok(j && j.at === JAB_AT, d);
      assert.ok(!p.uploads.some((u) => u.slot === 'kailash' || u.slot === 'pov'), `${d}: Kailash / POV retired`);
    }
    assert.ok(!planDay('2026-12-06', i).uploads.some((u) => u.slot === 'jab'), 'not before JAB_FROM');
  });
  test('series-plan.mjs: Kailash / POV plan their days until 6 Dec 2026 only; a logged episode still counts', () => {
    for (const cfg of SERIES) {
      assert.equal(cfg.until, '2026-12-06', cfg.slot);
      const day = cfg.days[0];
      const si = { on: true, logged: new Set(['2026-12-21']), tieIns: new Map() };
      assert.ok(candidate(cfg, '2026-11-30', si, { wd: day }), `${cfg.slot}: before`);
      assert.equal(candidate(cfg, '2026-12-14', si, { wd: day }), null, `${cfg.slot}: after`);
      assert.equal(candidate(cfg, '2026-12-21', si, { wd: day }).logged, true, `${cfg.slot}: logged`);
    }
  });
  test('JAB=off, a finished series, a movie or override day: no jab Short; a logged one still counts', () => {
    assert.equal(jabCandidate('2026-12-10', { jab: { on: false, left: 5 } }), null);
    assert.equal(jabCandidate('2026-12-10', { jab: { on: true, left: 0 } }), null);
    assert.equal(jabCandidate('2026-12-10', { jab: { on: true, left: 5 } }, { movie: 'x' }), null);
    assert.equal(jabCandidate('2026-12-10', { jab: { on: true, left: 5 } }, { override: {} }), null);
    assert.equal(jabCandidate('2026-12-10', { jab: { on: false, left: 0, logged: new Set(['2026-12-10']) } }).logged, true);
  });
  test('the facts job makes the jab Short first; Facebook gets it at 08:00; spec files go to their own slot', () => {
    assert.equal(Object.keys(JOB_SLOTS)[0], 'jab');
    assert.equal(JOB_SLOTS.jab.at, JAB_AT);
    assert.equal(REEL_AT.jab, JAB_AT);
    assert.equal(fileSlot('2026-12-07-jab-01-bhim-hanuman-poonch.json', '2026-12-07'), 'jab');
    assert.equal(fileSlot('2026-12-07-kahani-03-x.json', '2026-12-07'), 'kahani');
    assert.equal(fileSlot('2026-12-07-ramayan-12-x.json', '2026-12-07'), 'facts');
  });
  test('facts.mjs due: tomorrow\'s jab item with its file, slug and task line; nothing twice', () => {
    const d = tmpRoot();
    const inputs = on();
    const now = Date.parse('2026-12-06T12:30:00Z'); // 18:00 IST: tomorrow's Shorts
    const r = factsDue({ root: d, today: '2026-12-06', now, inputs });
    assert.equal(r.mode, 'write');
    assert.equal(r.slot, 'jab');
    assert.equal(r.release, '2026-12-07');
    assert.equal(r.publish_at, JAB_AT);
    assert.equal(r.art, 'cinematic');
    assert.equal(r.file, 'story/facts/2026-12-07-jab-01-bhim-hanuman-poonch.json');
    assert.equal(r.slug, '2026-12-07-jab-01-bhim-hanuman-poonch');
    assert.match(r.task, /Jab\.\.\. Pauranik Katha/);
    assert.match(r.task, /section 14/);
    assert.match(r.brief, /^JAB SERIES/);
    // a written spec file is produced as it is
    fs.writeFileSync(path.join(d, r.file), JSON.stringify(sample()));
    const p = factsDue({ root: d, today: '2026-12-06', now, inputs });
    assert.equal(p.mode, 'produce');
    assert.equal(p.slot, 'jab');
    // logged: not again
    fs.appendFileSync(path.join(d, 'automation/log.md'), `2026-12-07 | jab | ${r.slug} | Hanuman ji | x\n`);
    fs.rmSync(path.join(d, r.file));
    const n = factsDue({ root: d, today: '2026-12-06', now, inputs });
    assert.notEqual(n.slot, 'jab');
  });
  test('facts.mjs due: two pronunciation-gate skips leave the day alone (the gate never loosens)', () => {
    const d = tmpRoot();
    fs.writeFileSync(path.join(d, 'automation/published.md'), ['a', 'b'].map((x) => `- 2026-12-07-jab-01-bhim-hanuman-poonch | skipped: pronunciation gate (${x})\n`).join(''));
    const r = factsDue({ root: d, today: '2026-12-06', now: Date.parse('2026-12-06T12:30:00Z'), inputs: on() });
    assert.notEqual(r.slot, 'jab');
    assert.match(r.why || '', /jab Short failed the pronunciation gate 2 times/);
  });
});
