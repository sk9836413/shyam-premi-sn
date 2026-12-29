// Bhakt ka Sawaal (owner, 9 Dec 2026; STORY.md section 15): the bank, the spec built from it, its rules, the day plan,
// the facts job and the Whisper name gate.
//   node --test scripts/sawaal-series.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildSpec, checkSeries, doneNumbers, hindiNumber, loadSeries, nextItem, normVerse, pageVerseText, SAWAAL_AT, SAWAAL_RANK, sawaalCandidate,
  sawaalLogDates, SERIES_FILE, seriesState, spokenRef, verseOnPage } from './sawaal-series.mjs';
import { checkSawaalSpec, SECONDS } from './sawaal-rules.mjs';
import { loadInputs, planDay, PRIORITY } from './day-plan.mjs';
import { estimateSeconds, factsDue, fileSlot, JOB_SLOTS, qaGate, slotSkips } from './facts.mjs';
import { FB_RANK, checkFbCaption } from './fb.mjs';
import { aiDisclosure } from './ai-disclosure.mjs';
import { formatOf } from './growth-compare.mjs';
import { sawaalGate, sawaalTexts } from '../story/sawaal-overlays.mjs';

const items = loadSeries('.');
const has = (e, re) => e.some((x) => re.test(x));
const spec = (n = 1, release = '2026-12-12') => buildSpec(items[n - 1], { release, total: items.length });
const tmpRoot = () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sawaal-'));
  fs.mkdirSync(path.join(d, 'automation'), { recursive: true });
  fs.mkdirSync(path.join(d, 'story/facts'), { recursive: true });
  fs.copyFileSync(SERIES_FILE, path.join(d, SERIES_FILE));
  fs.writeFileSync(path.join(d, 'automation/log.md'), '');
  fs.writeFileSync(path.join(d, 'automation/published.md'), '');
  return d;
};

describe('the bank', () => {
  test('automation/sawaal-bank.json passes its own rules: ~60 items, Gita and Manas interleaved', () => {
    assert.deepEqual(checkSeries(items), []);
    assert.ok(items.length >= 60, `${items.length} items`);
    const gita = items.filter((x) => x.source === 'gita').length;
    assert.ok(gita >= 25 && items.length - gita >= 25, `${gita} Gita, ${items.length - gita} Manas`);
    assert.equal(items[0].source, 'gita');
    assert.equal(items[1].source, 'manas');
    for (let i = 2; i < items.length; i++) assert.ok(!(items[i].source === items[i - 1].source && items[i - 1].source === items[i - 2].source), `${items[i].id}: never 3 in a row from one book`);
  });
  test('every verse has two source pages (IIT Kanpur Gita Supersite / Ramcharitmanas text)', () => {
    for (const it of items) {
      assert.match(it.source_url, /^https:\/\/heritage\.iitk\.ac\.in\/(SBG|RCM)\//, it.id);
      assert.match(it.source_url_2, /^https:\/\/(old\.gitasupersite\.in|manas\.gitasupersite\.in)\//, it.id);
      assert.ok(!/\d/.test(it.verse), `${it.id}: no verse number in the verse`);
    }
  });
  test('the rules catch what must never go in: advice, self-harm, a guru, a promise, Khatu Shyam ji', () => {
    const bad = (k, v) => checkSeries([{ ...items[0], [k]: v }]);
    assert.ok(has(bad('meaning', 'डॉक्टर से दवा लीजिए, मन शांत होगा।'), /medical/));
    assert.ok(has(bad('question', 'जीने का मन नहीं, आत्महत्या?'), /suicide/));
    assert.ok(has(bad('meaning', 'प्रेमानंद जी महाराज कहते हैं, शांत रहो।'), /guru/));
    assert.ok(has(bad('meaning', 'यह पढ़ो, चमत्कार होगा, गारंटी है।'), /promised/));
    assert.ok(has(bad('steps', ['खाटू श्याम जी का नाम लीजिए।', 'शांत रहिए।']), /Khatu/));
    assert.ok(has(bad('question', 'शेयर बाज़ार में पैसा लगाऊँ?'), /money/));
    assert.ok(has(bad('verse', 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।।2.47।।'), /verse/));
  });
  test('a verse is matched word for word against its page (spacing and verse numbers aside)', () => {
    const v = items[0].verse;
    const page = `<script type="application/ld+json">${JSON.stringify({ '@type': 'Quotation', text: `श्री भगवानुवाच\n${v.replace(/।।$/, '।।2.63।।')}` })}</script>`;
    assert.ok(verseOnPage(v, pageVerseText(page)));
    assert.ok(!verseOnPage(v.replace('क्रोधा', 'कोधा'), pageVerseText(page)), 'one changed letter fails');
    assert.equal(normVerse('क ख।।38(क)।।'), 'कख।।');
    assert.ok(verseOnPage('जहाँ सुमति तहँ संपति नाना।\nजहाँ कुमति तहँ बिपति निदाना।।', '<p>जहाँ सुमति तहँ संपति नाना। जहाँ कुमति तहँ बिपति निदाना।।</p>'.replace(/<[^>]+>/g, ' ')));
  });
});

describe('the spec, built from the bank', () => {
  test('every item builds a spec that passes its rules, 25-45 s', () => {
    for (const it of items) {
      const s = buildSpec(it, { release: '2026-12-12', total: items.length });
      assert.deepEqual(checkSawaalSpec(s, items), [], it.id);
      const secs = estimateSeconds(s.scenes);
      assert.ok(secs >= SECONDS[0] && secs <= SECONDS[1], `${it.id}: ${Math.round(secs)} s`);
      assert.deepEqual(checkFbCaption(s.facebook_caption, { draft: true, subject: s }), [], `${it.id}: Facebook caption`);
    }
  });
  test('the question first (scene 1, from frame one), then ONE verse with its reference, the meaning, the steps', () => {
    const s = spec(1);
    assert.equal(s.scenes[0].card.kind, 'question');
    assert.equal(s.scenes[0].card.text, items[0].question);
    assert.equal(s.scenes.filter((x) => x.shloka).length, 1);
    assert.equal(s.scenes[1].card.text, items[0].verse);
    assert.equal(s.scenes[1].card.ref, 'श्रीमद्भगवद्गीता 2.63');
    assert.equal(s.scenes[1].tts_meaning, 'श्रीमद्भगवद्गीता, अध्याय दो, श्लोक तिरसठ।');
    assert.deepEqual(s.scenes.filter((x) => x.beat === 'steps').flatMap((x) => x.card.steps.map((y) => y.text)), items[0].steps);
    assert.ok(s.youtube_title.startsWith(items[0].question));
    assert.match(s.youtube_title, /🙏 गीता का जवाब \| Bhakt ka Sawaal/);
    assert.match(spec(2).youtube_title, /मानस का जवाब/);
    assert.equal(spokenRef(items[1]), 'श्रीरामचरितमानस, सुंदरकांड की चौपाई।');
    assert.equal(hindiNumber(47), 'सैंतालीस');
    assert.equal(s.no_kaggle, true);
  });
  test('any change to a word, the verse or the pictures is caught', () => {
    const verse = spec(1); verse.scenes[1].card.text = verse.scenes[1].card.text.replace('संमोहः', 'सम्मोहः');
    assert.ok(has(checkSawaalSpec(verse, items), /bank verse exactly/));
    const two = spec(1); two.scenes.splice(3, 0, { ...two.scenes[1] });
    assert.ok(has(checkSawaalSpec(two, items), /exactly ONE verse/));
    const guru = spec(1); guru.scenes[2].tts = `${guru.scenes[2].tts} प्रेमानंद जी भी यही कहते हैं।`;
    assert.ok(has(checkSawaalSpec(guru, items), /guru/));
    const khatu = spec(1); khatu.scenes[0].prompt = 'Khatu Shyam ji sheesh in a golden darbar, no text';
    assert.ok(has(checkSawaalSpec(khatu, items), /Khatu/));
    const deity = spec(2); deity.scenes[1].prompt = 'Shri Krishna and Arjun on the chariot at Kurukshetra, no text';
    assert.ok(has(checkSawaalSpec(deity, items), /Shri Ram \/ Hanuman/));
    const kaggle = spec(1); kaggle.no_kaggle = false;
    assert.ok(has(checkSawaalSpec(kaggle, items), /no_kaggle/));
    const outro = spec(1); delete outro.no_bhajan;
    assert.ok(has(checkSawaalSpec(outro, items), /no_bhajan/), 'no AI-bhajan outro: it would push the Short past 45 s');
    const unknown = { ...spec(1), topic: 'sawaal-99-x' };
    assert.ok(has(checkSawaalSpec(unknown, items), /not an item/));
  });
  test('AI labels stay honest: realistic AI pictures and an AI voice are declared', () => {
    const d = aiDisclosure(spec(1));
    assert.equal(d.youtube, true);
    assert.equal(d.meta, true);
    assert.match(spec(1).youtube_description, /Chitra AI dwara banaye gaye hain/);
  });
  test('the cards: every text drawable (the verse line by line), no card missing', () => {
    for (const n of [1, 2, 47, 60]) assert.doesNotThrow(() => sawaalGate(spec(n)));
    assert.ok(sawaalTexts(spec(1)).every((t) => !/\n/.test(t.text)));
    const broken = spec(1); delete broken.scenes[2].card;
    assert.throws(() => sawaalGate(broken), /no card/);
  });
  test('the Whisper gate: a clean narration checks at least 2 deity names outside the verse; a misheard name fails', () => {
    for (const n of [1, 2, 3, 4]) {
      const s = spec(n);
      const asr = { lines: s.scenes.map((x, i) => ({ i, heard: x.tts })) };
      const r = qaGate(s, asr);
      assert.ok(r.ok, `${s.topic}: ${r.why.join('; ')}`);
      assert.ok(r.checked >= 2, `${s.topic}: ${r.checked} names checked`);
      assert.equal(r.shloka.ok, true);
    }
    const s = spec(1);
    const asr = { lines: s.scenes.map((x, i) => ({ i, heard: x.tts.replace('कृष्ण', 'तृष्णा') })) };
    assert.equal(qaGate(s, asr).ok, false);
    // the verse fallback: only the reference is spoken, the verse stays on screen
    const fb = spec(1); fb.scenes[1].tts = fb.scenes[1].tts_meaning; fb.scenes[1].spoken = 'meaning';
    assert.ok(qaGate(fb, { lines: fb.scenes.map((x, i) => ({ i, heard: x.tts })) }).ok);
  });
});

describe('the day plan, the facts job and the reports', () => {
  const on = (extra = {}) => {
    const i = loadInputs('.');
    i.sawaal = { on: true, total: items.length, done: 0, left: items.length, next: items[0], logged: new Set(), ...extra };
    return i;
  };
  test('off unless SAWAAL=on; on: 15:30 every day in a free place of the cap, nothing else dropped or moved', () => {
    assert.equal(seriesState('.', {}).on, false);
    assert.equal(seriesState('.', { SAWAAL: 'on' }).on, true);
    const off = loadInputs('.');
    off.sawaal = { ...off.sawaal, on: false, logged: new Set() }; // (a logged one counts even when off: 11 Dec 2026 went out)
    const i = on();
    for (const d of ['2026-12-11', '2026-12-12', '2026-12-14', '2026-12-16', '2026-12-20']) {
      const a = planDay(d, off).uploads, b = planDay(d, i).uploads;
      assert.ok(!a.some((u) => u.slot === 'sawaal'), `${d}: off`);
      const s = b.find((u) => u.slot === 'sawaal');
      assert.ok(s && s.at === SAWAAL_AT, `${d}: on at ${SAWAAL_AT}`);
      assert.deepEqual(b.filter((u) => u.slot !== 'sawaal').map((u) => `${u.slot} ${u.at}`), a.map((u) => `${u.slot} ${u.at}`), `${d}: the other uploads unchanged`);
    }
    assert.ok(PRIORITY.sawaal === SAWAAL_RANK && SAWAAL_RANK > PRIORITY.facts && SAWAAL_RANK < PRIORITY.kalyug && SAWAAL_RANK > PRIORITY.evening);
  });
  test('never on a movie or override day; a logged one still counts; an empty bank stops it', () => {
    const k = { on: true, left: 5 };
    assert.equal(sawaalCandidate('2026-12-12', { sawaal: k }, { movie: 'x' }), null);
    assert.equal(sawaalCandidate('2026-12-12', { sawaal: k }, { override: {} }), null);
    assert.equal(sawaalCandidate('2026-12-12', { sawaal: { on: true, left: 0 } }), null);
    assert.equal(sawaalCandidate('2026-12-12', { sawaal: { on: false, left: 0, logged: new Set(['2026-12-12']) } }).logged, true);
    assert.deepEqual([...sawaalLogDates('2026-12-12 | sawaal | 2026-12-12-sawaal-01-gussa | x\n2026-12-12 | facts | y | z\n')], ['2026-12-12']);
  });
  test('the facts job: built from the bank (produce, no writer), after the other fresh slots; its files are its own', () => {
    assert.equal(JOB_SLOTS.sawaal.at, SAWAAL_AT);
    assert.equal(JOB_SLOTS.sawaal.last, true);
    assert.equal(fileSlot('2026-12-12-sawaal-01-gussa.json', '2026-12-12'), 'sawaal');
    assert.equal(slotSkips('- 2026-12-12-sawaal-01-gussa | skipped: pronunciation gate (x)\n', '2026-12-12', 'sawaal'), 1);
    const d = tmpRoot();
    const now = Date.parse('2026-12-11T13:16:00Z'); // 18:46 IST: tomorrow's Shorts
    const r = factsDue({ root: d, today: '2026-12-11', now, inputs: on() });
    assert.equal(r.mode, 'produce');
    assert.equal(r.slot, 'sawaal');
    assert.equal(r.release, '2026-12-12');
    assert.equal(r.build, items[0].id);
    assert.equal(r.file, `story/facts/2026-12-12-${items[0].id}.json`);
    assert.equal(r.slug, `2026-12-12-${items[0].id}`);
    // logged: the next item next time; two gate skips leave the day alone
    fs.appendFileSync(path.join(d, 'automation/log.md'), `2026-12-12 | sawaal | ${r.slug} | Shri Krishna / Arjun | x\n`);
    assert.deepEqual([...doneNumbers(d, '2026-12-12')], [1]);
    assert.equal(nextItem(items, doneNumbers(d, '2026-12-12')).id, items[1].id);
    const d2 = tmpRoot();
    fs.writeFileSync(path.join(d2, 'automation/published.md'), ['a', 'b'].map((x) => `- 2026-12-12-${items[0].id} | skipped: pronunciation gate (${x})\n`).join(''));
    const n = factsDue({ root: d2, today: '2026-12-11', now, inputs: on() });
    assert.notEqual(n.slot, 'sawaal');
    assert.match(n.why || '', /sawaal Short failed the pronunciation gate 2 times/);
  });
  test('Facebook: right after facts; growth.md: its own format rows', () => {
    assert.equal(FB_RANK.indexOf('sawaal'), FB_RANK.indexOf('facts') + 1);
    assert.equal(formatOf('2026-12-12-sawaal-01-gussa', spec(1)), 'sawaal gita');
    assert.equal(formatOf('2026-12-13-sawaal-02-kismat-ya-mehnat', spec(2)), 'sawaal manas');
  });
});
