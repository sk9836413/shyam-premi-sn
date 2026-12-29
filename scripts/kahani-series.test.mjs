// "Bhakt aur Bhagwan Ki Kahani" (owner, 4 Dec 2026; STORY.md section 13): the series file, the spec rules, the day plan
// and the facts job's choice of what to make (scripts/kahani-series.mjs, scripts/kahani-rules.mjs, scripts/facts.mjs).
//   node --test scripts/kahani-series.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkSeries, doneNumbers, isKatha, KAHANI_AT, KAHANI_FROM, KAHANI_UNTIL, kahaniBrief, kahaniCandidate, kahaniLogDates, KATHA_AT, KATHA_FROM,
  kathaSeries, loadSeries, nextItem, SERIES_FILE } from './kahani-series.mjs';
import { jabBrief, jabCandidate } from './jab-series.mjs';
import { decide, KATHA_CAP, kindOf } from './upload-guard.mjs';
import { fbRank } from './fb.mjs';
import { BAIT_ASK, checkKahaniSpec, kahaniVisualProblems } from './kahani-rules.mjs';
import { addDays, loadInputs, planDay } from './day-plan.mjs';
import { factsDue, withTask } from './facts.mjs';

const items = loadSeries('.');
const sample = () => JSON.parse(fs.readFileSync('scripts/fixtures/kahani-sample.json', 'utf8'));
const has = (e, re) => e.some((x) => re.test(x));
const tmpRoot = () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'kahani-'));
  fs.mkdirSync(path.join(d, 'automation'), { recursive: true });
  fs.mkdirSync(path.join(d, 'story/facts'), { recursive: true });
  fs.copyFileSync(SERIES_FILE, path.join(d, SERIES_FILE));
  fs.writeFileSync(path.join(d, 'automation/log.md'), '');
  fs.writeFileSync(path.join(d, 'automation/published.md'), '');
  return d;
};

describe('the series file', () => {
  test('automation/kahani-series.json passes its own rules', () => {
    assert.deepEqual(checkSeries(items), []);
    assert.ok(items.length >= 20, `${items.length} items`);
  });
  test('every hook names the bhakt or Bhagwan; every lokkatha says so when spoken', () => {
    for (const it of items) {
      if (it.label === 'lokkatha') assert.match(it.source_hi, /लोककथा|मान्यता/, it.id);
      assert.ok(!BAIT_ASK.test(it.question_hi), it.id);
    }
  });
  test('the checker catches bad items', () => {
    const bad = structuredClone(items.slice(0, 2));
    bad[0].question_hi = 'कमेंट में जय श्री कृष्ण लिखें?';
    bad[1].id = 'kahani-07-wrong';
    bad[1].label = 'lokkatha';
    bad[1].source_hi = 'यह कथा रामचरितमानस में है।';
    const e = checkSeries(bad);
    assert.ok(has(e, /item 1: question_hi/));
    assert.ok(has(e, /item 2: id/));
    assert.ok(has(e, /item 2: a lokkatha/));
  });
  test('in order, never skips back: the next item is above the highest made (log lines and written spec files)', () => {
    assert.equal(nextItem(items, new Set()).n, 1);
    assert.equal(nextItem(items, new Set([1, 2, 4])).n, 5);
    assert.equal(nextItem(items, new Set(items.map((x) => x.n))), null);
    const d = tmpRoot();
    fs.writeFileSync(path.join(d, 'automation/log.md'), '2026-12-05 | kahani | 2026-12-05-kahani-01-karmabai-khichdi | Jagannath ji | x\n2026-12-05 | facts | 2026-12-05-facts-ramayan-08-x | y | z\n');
    fs.writeFileSync(path.join(d, 'story/facts/2026-12-06-kahani-02-shabari-ber.json'), '{}');
    assert.deepEqual([...doneNumbers(d, '2026-12-06')].sort(), [1, 2]);
    // a spec whose day passed without a log line (kept after the picture gate, 8 Dec 2026) does not skip its item
    assert.deepEqual([...doneNumbers(d, '2026-12-07')].sort(), [1]);
    assert.deepEqual([...kahaniLogDates(fs.readFileSync(path.join(d, 'automation/log.md'), 'utf8'))], ['2026-12-05']);
  });
});

describe('the spec rules (scripts/kahani-rules.mjs)', () => {
  test('the sample spec of item 1 passes', () => assert.deepEqual(checkKahaniSpec(sample(), items), []));
  test('hook, source line and sabak are spoken word for word', () => {
    const s = sample();
    s.scenes[0].tts = 'जगन्नाथ जी हर दिन करमाबाई की खिचड़ी खाने आते थे!';
    s.scenes.find((sc) => sc.beat === 'sabak').tts = 'सीख: भगवान भाव के भूखे हैं।';
    s.scenes.find((sc) => sc.beat === 'source').tts = 'यह सच्ची घटना पुरी की है।';
    const e = checkKahaniSpec(s, items);
    assert.ok(has(e, /hook scene: tts/));
    assert.ok(has(e, /sabak scene: tts/));
    assert.ok(has(e, /source scene: tts/));
  });
  test('the end card asks the item question, never comment bait', () => {
    const s = sample();
    s.scenes.at(-1).tts = 'जय जगन्नाथ! कमेंट में जय जगन्नाथ लिखें। लाइक, शेयर और सब्सक्राइब करें।';
    s.facebook_caption += '\nComment mein Jai Jagannath likhein';
    const e = checkKahaniSpec(s, items);
    assert.ok(has(e, /end card: tts asks the item's question/));
    assert.ok(has(e, /no comment bait/));
  });
  test('beats in order with the reveal on the first payoff', () => {
    const s = sample();
    [s.scenes[1], s.scenes[3]] = [s.scenes[3], s.scenes[1]];
    delete s.scenes.find((sc) => sc.beat === 'payoff').reveal;
    const e = checkKahaniSpec(s, items);
    assert.ok(has(e, /beats in order/));
    assert.ok(has(e, /"reveal": true/));
  });
  test('3D play (6 Dec 2026): art 3d, fixed character looks, cast voices, narrator lines, 2 bhakt + 1 Bhagwan lines', () => {
    const s = sample();
    assert.deepEqual(checkKahaniSpec(s, items), []);
    const t = sample();
    t.art = 'cinematic';
    t.style = 'warm hand-drawn storybook illustration, no text';
    delete t.characters.bhagwan;
    t.cast.bhagwan = 'mahadev';
    t.scenes[0].speaker = 'bhakt';
    for (const sc of t.scenes) if (sc.speaker === 'bhagwan') sc.speaker = 'narrator';
    const e = checkKahaniSpec(t, items);
    assert.ok(has(e, /art: "3d"/));
    assert.ok(has(e, /style: "soft 3D animated/));
    assert.ok(has(e, /characters: \{"bhakt"/));
    assert.ok(has(e, /cast\.bhagwan: krishna or bal-bhagwan for krishna/));
    assert.ok(has(e, /hook scene: speaker "narrator"/));
    assert.ok(has(e, /at least 1 bhagwan line/));
    const u = sample();
    u.cast.bhakt = 'child'; // the child bhakt and Bal Gopal would share a Gemini voice
    const sp = u.scenes.find((sc) => sc.speaker === 'bhakt');
    sp.chars = ['saathi'];
    sp.tts = 'जो भी यह खिचड़ी खिलाएगा, उसकी हर मनोकामना पूरी होगी।';
    const f = checkKahaniSpec(u, items);
    assert.ok(has(f, /share the Gemini voice/));
    assert.ok(has(f, /the bhakt speaks, so the picture shows them/));
    assert.ok(has(f, /promises the viewer a boon/));
  });
  test('no numbers the item does not have, no proof / cure claims', () => {
    const s = sample();
    s.scenes[1].tts = 'करमाबाई अस्सी साल की थीं और हर सुबह भगवान के लिए खिचड़ी बनातीं।';
    s.scenes[4].sub = 'Scientists confirm the khichdi heals every disease.';
    const e = checkKahaniSpec(s, items);
    assert.ok(has(e, /numbers not in the item.*अस्सी/));
    assert.ok(has(e, /pseudo-science, "proven" or cure/));
  });
  test('the slug, slot, time, kicker, playlist and title follow the series', () => {
    const s = sample();
    Object.assign(s, { slug: '2026-12-05-facts-kahani-01-karmabai-khichdi', slot: 'facts', publish_at: '17:00', kicker: 'Bhakt Kahani 2', playlist: 'Shiv ji ki Kathayein', youtube_title: 'Bhakt Kahani 1: Karmabai | करमाबाई #Shorts' });
    const e = checkKahaniSpec(s, items);
    for (const re of [/slug/, /series "kahani".*slot "kahani"/, /publish_at/, /kicker/, /playlist/, /youtube_title/]) assert.ok(has(e, re), String(re));
  });
  test('pictures: Shyam Baba never drawn, Shri Krishna and Vitthal dark, Jagannath ji in his own form, no text', () => {
    assert.ok(has(kahaniVisualProblems('a glowing divine face of Khatu Shyam Baba rising from the earth, golden mukut, garlands'), /never AI-drawn/));
    assert.ok(has(kahaniVisualProblems('Vitthal standing on a brick with hands on his hips, smiling at Namdev with a cup of milk'), /Vitthal is dark/));
    assert.deepEqual(kahaniVisualProblems('dark-complexioned Vitthal standing on a brick with hands on his hips, smiling at young Namdev who offers a cup of milk, no text'), []);
    assert.ok(has(kahaniVisualProblems('a fair-skinned child Krishna eating khichdi from a leaf plate in a hut'), /dark blue-complexioned/));
    assert.ok(has(kahaniVisualProblems('the face of the Jagannath murti in the sanctum with khichdi on it, warm light'), /Puri form/));
    assert.ok(has(kahaniVisualProblems('Karmabai holding a sign with her name written on it in a village kitchen'), /never ask for text/));
  });
});

describe('the day plan and the facts job', () => {
  const on = (extra = {}) => {
    const i = loadInputs('.');
    i.kahani = { on: true, total: items.length, done: 0, left: items.length, next: items[0], logged: new Set(), ...extra };
    return i;
  };
  test(`every day from ${KAHANI_FROM} until ${KAHANI_UNTIL} at ${KAHANI_AT}, its own slot beside the facts / Ramayan Short`, () => {
    const i = { ...on(), cap4From: '9999-12-31' }; // the rules before the 4-Shorts cap of 22 Dec 2026
    // the daily Short is retired after KAHANI_UNTIL (owner, 10 Dec 2026): shyamvachan (daily-darshan.mjs) has 13:00
    assert.equal(KAHANI_UNTIL, '2026-12-10');
    // no 13:00 kahani after KAHANI_UNTIL; from KATHA_FROM (owner, 11 Dec 2026) the daily katha Short on the kahani days
    for (const d of ['2026-12-11', '2026-12-13', '2027-01-14']) assert.ok(!planDay(d, i).uploads.some((u) => u.slot === 'kahani'), `${d}: no kahani`);
    for (const d of ['2026-12-12', '2026-12-14', '2027-01-15']) {
      const k = planDay(d, i).uploads.find((u) => u.slot === 'kahani');
      assert.ok(k && k.ownCap === true && k.at === KATHA_AT, `${d}: the daily katha Short (kahani)`);
    }
    for (const d of ['2026-12-05', '2026-12-09', '2026-12-10']) {
      const p = planDay(d, i);
      const k = p.uploads.find((u) => u.slot === 'kahani');
      assert.ok(k && k.at === KAHANI_AT, d);
      assert.ok(p.uploads.some((u) => u.slot === 'facts'), `${d}: the facts slot stays`);
    }
    assert.ok(!planDay('2026-12-04', i).uploads.some((u) => u.slot === 'kahani'), 'not before KAHANI_FROM');
  });
  test('KAHANI=off, a finished series, a movie or override day: no kahani Short; a logged one still counts', () => {
    assert.equal(kahaniCandidate('2026-12-10', { kahani: { on: false, left: 5 } }), null);
    assert.equal(kahaniCandidate('2026-12-10', { kahani: { on: true, left: 0 } }), null);
    assert.equal(kahaniCandidate('2026-12-10', { kahani: { on: true, left: 5 } }, { movie: 'x' }), null);
    assert.equal(kahaniCandidate('2026-12-10', { kahani: { on: true, left: 5 } }, { override: {} }), null);
    assert.equal(kahaniCandidate('2026-12-10', { kahani: { on: false, left: 0, logged: new Set(['2026-12-10']) } }).logged, true);
  });
  test('facts.mjs due: tomorrow\'s kahani item with its file, slug and task line; nothing twice', () => {
    const d = tmpRoot();
    const inputs = on();
    const now = Date.parse('2026-12-09T12:00:00Z'); // 17:30 IST: tomorrow's Shorts
    const r = factsDue({ root: d, today: '2026-12-09', now, inputs });
    assert.equal(r.mode, 'write');
    assert.equal(r.slot, 'kahani');
    assert.equal(r.release, '2026-12-10');
    assert.equal(r.publish_at, KAHANI_AT);
    assert.equal(r.file, 'story/facts/2026-12-10-kahani-01-karmabai-khichdi.json');
    assert.equal(r.slug, '2026-12-10-kahani-01-karmabai-khichdi');
    assert.match(r.task, /Bhakt aur Bhagwan Ki Kahani/);
    assert.match(r.task, /section 13/);
    assert.match(r.brief, /^KAHANI SERIES/);
    // a written spec file is produced as it is
    fs.writeFileSync(path.join(d, r.file), JSON.stringify({ ...sample(), release: '2026-12-10', slug: r.slug }));
    const p = factsDue({ root: d, today: '2026-12-09', now, inputs });
    assert.equal(p.mode, 'produce');
    assert.equal(p.slot, 'kahani');
    // logged: not again
    fs.appendFileSync(path.join(d, 'automation/log.md'), `2026-12-10 | kahani | ${r.slug} | Jagannath ji | x\n`);
    fs.rmSync(path.join(d, r.file));
    const n = factsDue({ root: d, today: '2026-12-09', now, inputs });
    assert.notEqual(n.slot, 'kahani');
    assert.match(n.why || '', /kahani already scheduled/);
  });
  test('facts.mjs due: two pronunciation-gate skips leave the day alone (the gate never loosens)', () => {
    const d = tmpRoot();
    fs.writeFileSync(path.join(d, 'automation/published.md'), ['a', 'b'].map((x) => `- 2026-12-10-kahani-01-karmabai-khichdi | skipped: pronunciation gate (${x})\n`).join(''));
    const r = factsDue({ root: d, today: '2026-12-09', now: Date.parse('2026-12-09T12:00:00Z'), inputs: on() });
    assert.notEqual(r.slot, 'kahani');
    assert.match(r.why || '', /failed the pronunciation gate 2 times/);
  });
  test('the facts / Ramayan task line keeps its old file and slug', () => {
    const t = withTask({ mode: 'write', slot: 'facts', release: '2026-12-11', publish_at: '17:00', topic: 'ramayan-09-x', variant: 'ramayan', art: 'cinematic', series: 'ramayan' });
    assert.equal(t.file, 'story/facts/2026-12-11-ramayan-09-x.json');
    assert.equal(t.slug, '2026-12-11-facts-ramayan-09-x');
    assert.match(t.task, /pauranik facts \/ rahasya/);
    assert.match(t.task, /Write story\/facts\/2026-12-11-ramayan-09-x\.json with slug 2026-12-11-facts-ramayan-09-x, make `node scripts\/validate\.mjs <that file>` pass/);
  });
});

describe('3D from 8 Dec 2026', () => {
  test('an illustrated episode released before KAHANI_3D_FROM keeps the old rules; from then on 3D only', async () => {
    const { checkKahaniSpec, KAHANI_3D_FROM } = await import('./kahani-rules.mjs');
    const items = loadSeries('.');
    const old = JSON.parse(fs.readFileSync('scripts/fixtures/kahani-sample.json', 'utf8'));
    old.art = 'illustrated';
    old.style = 'warm hand-drawn storybook illustration, clean outlines, soft golden light, no text, no letters, no writing';
    for (const k of ['characters', 'cast']) delete old[k];
    for (const sc of old.scenes) { delete sc.speaker; delete sc.chars; }
    assert.ok(old.release < KAHANI_3D_FROM);
    assert.deepEqual(checkKahaniSpec(old, items).filter((x) => /art|style|characters|cast|speaker|dialogue/.test(x)), []);
    const late = { ...old, release: KAHANI_3D_FROM };
    assert.ok(checkKahaniSpec(late, items).some((x) => /art: "3d"/.test(x)));
  });
});

describe('the daily katha Short, kahani or jab (owner, 11 Dec 2026: "dono jagah le aao", "same youtube me bhi dalo")', () => {
  const st = (left = 5) => ({ on: true, left, total: 26, done: 0, next: { n: 5, id: 'kahani-05-x' }, logged: new Set() });
  test('one a day from KATHA_FROM, kahani and jab alternating; the other series takes the day when one is finished or off', () => {
    assert.equal(KATHA_FROM, '2026-12-12');
    assert.equal(kathaSeries('2026-12-12'), 'kahani');
    assert.equal(kathaSeries('2026-12-13'), 'jab');
    for (let k = 0; k < 60; k++) { const d = addDays('2026-12-12', k); assert.notEqual(kathaSeries(d), kathaSeries(addDays(d, 1)), d); }
    assert.equal(isKatha('kahani', '2026-12-10'), false, 'the last 13:00 kahani day');
    assert.equal(isKatha('jab', '2026-12-11'), false, 'nothing on 11 Dec');
    assert.equal(isKatha('jab', '2026-12-12'), true);
    assert.equal(isKatha('facts', '2026-12-12'), false);
    assert.equal(kahaniCandidate('2026-12-11', { kahani: st(), jab: st() }), null);
    assert.equal(kahaniCandidate('2026-12-13', { kahani: st(), jab: st() }), null, "jab's day");
    assert.equal(jabCandidate('2026-12-12', { kahani: st(), jab: st() }), null, "kahani's day");
    const k = kahaniCandidate('2026-12-12', { kahani: st(), jab: st() });
    assert.ok(k.ownCap === true && k.at === KATHA_AT && /YouTube \+ Instagram \+ Facebook/.test(k.what));
    assert.equal(kahaniCandidate('2026-12-13', { kahani: st(), jab: st(0) })?.ownCap, true, 'jab finished: kahani every day');
    assert.equal(jabCandidate('2026-12-12', { jab: st(), kahani: { ...st(), on: false } })?.ownCap, true, 'KAHANI=off: jab every day');
    assert.equal(kahaniCandidate('2026-12-12', { kahani: st(), jab: st() }, { movie: 'x' }), null, 'never on a movie day');
    assert.equal(kahaniCandidate('2026-12-13', { kahani: { ...st(), logged: new Set(['2026-12-13']) }, jab: st() }).ownCap, true, 'a logged one still counts');
  });
  test('outside the YouTube Shorts cap: the same Shorts are planned and dropped with or without it', () => {
    const i = { ...loadInputs('.'), cap4From: '9999-12-31' }; // until 21 Dec 2026; from 22 Dec the katha Short is inside the 4-cap
    for (let k = 0; k < 45; k++) {
      const d = addDays('2026-12-12', k);
      const p = planDay(d, i);
      const q = planDay(d, { ...i, kahani: { ...i.kahani, on: false }, jab: { ...i.jab, on: false } });
      const katha = (u) => ['kahani', 'jab'].includes(u.slot) && u.ownCap; // (Gopal Kaka / Chintu have own caps too: char-series.mjs)
      assert.ok(p.uploads.filter(katha).length <= 1, d);
      // (the weekly long kahani episode is left out: KAHANI=off stops it too)
      const yt = (x) => x.uploads.filter((u) => !u.ownCap && u.slot !== 'long').map((u) => `${u.slot} ${u.at}`);
      assert.deepEqual(yt(p), yt(q), d);
      assert.deepEqual(p.dropped, q.dropped, d);
      const s = p.uploads.find(katha);
      if (s) assert.ok(!p.uploads.some((u) => u !== s && u.at === s.at), `${d}: ${s.slot} not at the same minute as another Short`);
    }
  });
  test('the writer brief carries its own time; Facebook ranks it with jab', () => {
    const it = { n: 5, id: 'kahani-05-x' };
    assert.match(kahaniBrief(it, 26, '2026-12-12', '20:00'), /"publish_at": "20:00"/);
    assert.match(kahaniBrief(it, 26, '2026-12-09'), /"publish_at": "13:00"/);
    assert.match(jabBrief({ n: 5, id: 'jab-05-x' }, 30, '2026-12-13', '18:00'), /"publish_at": "18:00"/);
    assert.ok(fbRank({ slot: 'kahani' }) <= fbRank({ slot: 'jab' }) + 1 && fbRank({ slot: 'kahani' }) < fbRank({ slot: 'shyamdaily' }));
  });
  test('upload-guard: its own cap of 1 a day (kahani or jab), outside the Shorts cap; before 12 Dec 2026 a plain Short', () => {
    const day = '2026-12-12';
    assert.equal(kindOf('kahani', day), 'katha');
    assert.equal(kindOf('jab', '2026-12-13'), 'katha');
    assert.equal(kindOf('kahani', '2026-12-09'), 'short');
    assert.equal(kindOf('kahani'), 'short');
    assert.equal(KATHA_CAP, 1);
    const yt = (slot, n) => `${day} | ${slot} | ${day}-${slot}-x${n} | Krishna | s\n`;
    const pub = (slot, n) => `- ${day}-${slot}-x${n} | youtube: https://youtube.com/shorts/${n} (public at x)\n`;
    // a full Shorts cap (cap 2 here) does not stop the katha Short ...
    const log1 = yt('morning', 1) + yt('evening', 2);
    const pub1 = pub('morning', 1) + pub('evening', 2);
    assert.equal(decide({ log: log1, pub: pub1, day, slot: 'kahani', slug: `${day}-kahani-05-x`, cap: 2 }).go, true);
    // ... nor does the katha Short count against the Shorts cap
    const log2 = yt('morning', 1) + yt('kahani', 3);
    const pub2 = pub('morning', 1) + pub('kahani', 3);
    assert.equal(decide({ log: log2, pub: pub2, day, slot: 'evening', slug: `${day}-evening-x`, cap: 2 }).go, true);
    // and a second one the same day (jab after a kahani) is over its own cap
    const r = decide({ log: log2, pub: pub2, day, slot: 'jab', slug: `${day}-jab-05-x`, cap: 8 });
    assert.ok(r.go === false && r.kind === 'katha' && r.max === 1, JSON.stringify(r));
  });
});
