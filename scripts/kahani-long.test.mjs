// The weekly long "Bhakt aur Bhagwan Ki Kahani" episode (owner, 6 Dec 2026; STORY.md section 13 "Weekly long episode"):
// which Saturday tells which item (scripts/kahani-series.mjs kahaniLongFor, scripts/day-plan.mjs) and the long-video
// rules of the episode (scripts/kahani-rules.mjs checkKahaniLong + scripts/validate.mjs sizes).
//   node --test scripts/kahani-long.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { KAHANI_LONG_FROM, kahaniLongFor, kahaniShortsOf, loadSeries } from './kahani-series.mjs';
import { checkKahaniLong, LONG } from './kahani-rules.mjs';
import { loadInputs, planDay } from './day-plan.mjs';
import { clashes } from './topics.mjs';

const items = loadSeries('.');
const it = items.find((x) => x.id === 'kahani-01-karmabai-khichdi');
const has = (e, re) => e.some((x) => re.test(x));
const on = { KAHANI: '', KAHANI_LONG: '' };
const inputs = (shorts, longs = []) => ({ kahani: { on: true, shorts }, longs });

// A structurally complete episode of item 1 (filler narration: the shape the validator checks, not a story to copy).
function episode() {
  const line = (k) => ({
    tts: `करमाबाई हर सुबह प्रेम से खिचड़ी बनाती थीं। उनका भाव बहुत सच्चा था। भगवान उनके बच्चे जैसे थे। यह कथा का भाग ${['एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह'][k % 12]} है।`,
    sub: 'Karmabai har subah prem se khichdi banati thin. Unka bhaav bahut sachcha tha. Bhagwan unke bachche jaise the.',
  });
  const images = Array.from({ length: 14 }, (_, i) => ({
    prompt: `warm 3D animated scene ${i + 1}: elderly Karmabai in her small mud hut kitchen at sunrise with a brass pot of khichdi, soft golden light, no text`,
    chars: i % 2 ? ['bhakt', 'bhagwan'] : ['bhakt', 'saathi'],
  }));
  const speakerFor = (k) => (k % 5 === 1 ? 'bhakt' : k % 5 === 3 ? (k % 2 ? 'bhagwan' : 'saathi') : 'narrator');
  let k = 0, img = 1;
  const scene = (extra = {}) => {
    const sp = extra.speaker || speakerFor(k);
    // a speaking bhagwan needs an odd image (bhakt + bhagwan), a speaking saathi an even one
    if (sp === 'bhagwan' && img % 2 === 0) img = (img + 1) % 14;
    if (sp === 'saathi' && img % 2 === 1) img = (img + 1) % 14;
    const sc = { ...line(k), img, focus: ['top', 'center', 'bottom'][k % 3], motion: ['in', 'out', 'pan', 'panl'][k % 4], speaker: sp, ...extra };
    k++; img = (img + 1) % 14;
    return sc;
  };
  const chapters = [{ title: 'Karmabai ki khichdi', scenes: [
    scene({ tts: it.hook_hi, sub: it.hook, speaker: 'narrator', img: 0 }),
    scene({ speaker: 'bhakt', tts: 'आ जाओ मेरे लाला, तुम्हारी खिचड़ी तैयार है!', sub: 'Aa jao mere Lala, tumhari khichdi taiyaar hai!', img: 1 }),
    scene({ speaker: 'narrator' }),
  ] }];
  for (let c = 0; c < 5; c++) {
    const scenes = [scene({ teaser: true, speaker: 'narrator' })];
    while (scenes.length < 12) scenes.push(scene());
    chapters.push({ title: `Bhaag ${c + 2}`, scenes });
  }
  const last = [];
  chapters.push({ title: 'Sabak', scenes: last });
  last.push(scene({ tts: it.source_hi, sub: it.source, speaker: 'narrator' }));
  last.push(scene({ tts: it.sabak_hi, sub: it.sabak, speaker: 'narrator', moral: true }));
  last.push({ endcard: true, speaker: 'narrator', tts: `जय जगन्नाथ! ${it.question_hi} ऐसी भक्त कथाओं के लिए लाइक, शेयर और सब्सक्राइब करें।`,
    sub: 'Jai Jagannath! Aapke ghar mein Bhagwan ko roz kya bhog lagta hai? Like, Share aur Subscribe karein.' });
  return {
    format: 'long', series: 'kahani', topic: it.id, art: '3d', slug: `2026-12-12-long-${it.id}`,
    title: 'Karmabai ki Khichdi: Poori Kahani', kicker: 'Bhakt Kahani 1', voice: 'hm_omega', playlist: 'Bhakt aur Bhagwan Ki Kahani',
    style: 'soft 3D animated family-film look of our own design, rounded friendly characters with big expressive eyes, warm cinematic golden light, no text, no letters',
    hook: 'Jagannath ji aur Karmabai ki khichdi', source: it.source, deity: 'Jagannath ji / Karmabai',
    summary: 'Bhakt Kahani 1 poori kahani: Karmabai ki khichdi, sadhu ka niyam, Bhagwan ki jaldi; sabak: bhaav (lokkatha, Jagannath Puri parampara)',
    characters: {
      bhakt: 'Karmabai, a small round-faced elderly village woman with big kind eyes, silver hair in a neat bun, simple orange cotton saree',
      bhagwan: 'Bal Gopal, a chubby dark-complexioned little child with big shining eyes, a peacock feather in his hair, yellow dhoti',
      saathi: 'a tall thin sadhu with a grey beard, saffron robes, a rudraksha mala and a brass kamandal',
    },
    cast: { bhakt: 'old-female', bhagwan: 'bal-bhagwan', saathi: 'old-male' },
    facts: [1, 2].map((n) => ({ claim: `Karmabai khichdi tradition point ${n}`, sources: ['https://www.freepressjournal.in/lifestyle/who-was-karma-bai-the-story-of-her-devotion-and-khichdi-offering-to-jagannath', 'https://en.wikipedia.org/wiki/Karmabai'] })),
    images, chapters,
    thumbnail: { image: 0, text: 'Karmabai ki Khichdi', hi: 'करमाबाई की खिचड़ी कथा', focus: 'center' },
    youtube_title: 'Karmabai ki Khichdi Poori Kahani | करमाबाई की खिचड़ी | Bhakt Kahani 1 (Poori Kahani)',
    youtube_description: `Karmabai roz sabse pehle Bhagwan ko khichdi khilati thin: poori kahani.\nकरमाबाई की खिचड़ी की पूरी कहानी।\nSource: ${it.source}\nChitra AI dwara banaye gaye hain (sanketik). Awaaz AI se.\nAisi hi bhakt kathaon ke liye Like, Share aur Subscribe karein. Jai Jagannath\n#bhakti #kahani #jagannath`,
    youtube_tags: 'Karmabai ki khichdi, करमाबाई की खिचड़ी, Jagannath khichdi bhog, जगन्नाथ जी का खिचड़ी भोग, bhakt aur bhagwan ki kahani, भक्त और भगवान की कहानी, bhakti kahani, भक्ति कहानी, Jagannath Puri katha, जगन्नाथ पुरी कथा, Karmabai, करमाबाई',
  };
}

describe('which Saturday tells which item', () => {
  const week = [{ date: '2026-12-07', id: 'kahani-02-a' }, { date: '2026-12-08', id: 'kahani-03-b' }, { date: '2026-12-11', id: 'kahani-06-c' }];
  test('a Saturday from 12 Dec: the newest Short of the 6 days before', () => {
    assert.equal(KAHANI_LONG_FROM, '2026-12-12');
    assert.deepEqual(kahaniLongFor('2026-12-12', inputs(week), on), { id: 'kahani-06-c', short: '2026-12-11' });
  });
  test('an item that already has its long episode is skipped; none left: no episode', () => {
    assert.equal(kahaniLongFor('2026-12-12', inputs(week, [{ date: '2026-12-05', text: '2026-12-05-long-kahani-06-c | x' }]), on).id, 'kahani-03-b');
    assert.equal(kahaniLongFor('2026-12-19', inputs(week), on), null); // all older than 6 days
  });
  test('not a Saturday, before the start, KAHANI or KAHANI_LONG off: none', () => {
    assert.equal(kahaniLongFor('2026-12-13', inputs(week), on), null);
    assert.equal(kahaniLongFor('2026-12-05', inputs(week), on), null);
    assert.equal(kahaniLongFor('2026-12-12', inputs(week), { KAHANI_LONG: 'off' }), null);
    assert.equal(kahaniLongFor('2026-12-12', { kahani: { on: false, shorts: week }, longs: [] }, on), null);
  });
  test('kahaniShortsOf reads the log lines of the facts job', () => {
    const log = '2026-12-05 | kahani | 2026-12-05-kahani-01-karmabai-khichdi | Jagannath ji / Karmabai | x\n2026-12-05 | long | y\n';
    assert.deepEqual(kahaniShortsOf(log), [{ date: '2026-12-05', id: 'kahani-01-karmabai-khichdi' }]);
  });
  test('the episode never clashes with its own Short (one subject per day), another item still does', () => {
    const ep = { slug: `2026-12-12-long-${it.id}`, title: 'Karmabai ki Khichdi Poori Kahani | करमाबाई की खिचड़ी | Bhakt Kahani 1 (Poori Kahani)' };
    const short = { slug: `2026-12-11-${it.id}`, title: 'Karmabai ki Khichdi | करमाबाई की खिचड़ी | Bhakt Kahani 1 #Shorts' };
    assert.deepEqual(clashes(ep, [short]), []);
    const other = { slug: '2026-12-11-long-karmabai-khichdi-katha', title: 'Karmabai ki Khichdi Poori Kahani' };
    assert.equal(clashes(ep, [other]).length, 1);
  });
  test('the day plan: Saturday 12:30 long = the kahani episode; Sunday stays the mantra jaap', () => {
    const i = loadInputs('.');
    i.kahani = { ...i.kahani, on: true, shorts: week };
    const sat = planDay('2026-12-12', i).uploads.find((u) => u.slot === 'long');
    if (sat.kind === 'long') { // a festival / mantra / override of that date would come first
      assert.equal(sat.topic, 'kahani-long:kahani-06-c');
      assert.match(sat.what, /section 13 "Weekly long episode"/);
    }
    const sun = planDay('2026-12-13', i).uploads.find((u) => u.slot === 'long');
    assert.notEqual(sun?.topic, 'kahani-long:kahani-06-c');
  });
});

describe('the episode rules', () => {
  test('a complete episode passes checkKahaniLong', () => {
    assert.deepEqual(checkKahaniLong(episode(), items), []);
  });
  test('and the whole long validator (sizes for a kahani episode)', () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'kahani-long-'));
    const f = path.join(d, 'scenes.json');
    fs.writeFileSync(f, JSON.stringify(episode(), null, 1));
    const r = spawnSync(process.execPath, ['scripts/validate.mjs', '--long', '--soft-topics', f], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /OK: /);
    assert.deepEqual(LONG.seconds, [540, 900]);
  });
  test('it catches the wrong item, no dialogue, a silent Bhagwan picture, a drawn Shyam Baba, a promise', () => {
    const a = episode(); a.topic = 'kahani-99-x';
    assert.ok(has(checkKahaniLong(a, items), /^topic/));
    const b = episode();
    for (const c of b.chapters) for (const sc of c.scenes) if (sc.speaker === 'bhakt' || sc.speaker === 'bhagwan') sc.speaker = 'narrator';
    assert.ok(has(checkKahaniLong(b, items), /at least 6 bhakt/));
    assert.ok(has(checkKahaniLong(b, items), /at least 3 bhagwan/));
    const c = episode(); c.images.forEach((im) => { im.chars = ['bhakt']; });
    assert.ok(has(checkKahaniLong(c, items), /picture .* shows them/));
    const d = episode(); d.images[3].prompt = 'Khatu Shyam Baba smiling at Karmabai in a warm 3D animated kitchen, no text';
    assert.ok(has(checkKahaniLong(d, items), /never AI-drawn/));
    const e = episode(); e.chapters[2].scenes[4].tts = 'जो भी यह कथा सुनेगा और भोग लगाएगा उसकी मनोकामना पूरी होगी।';
    assert.ok(has(checkKahaniLong(e, items), /promises the viewer/));
    const g = episode(); g.youtube_description = g.youtube_description.replace(/Chitra.*\n/, '');
    assert.ok(has(checkKahaniLong(g, items), /sanketik/));
  });
});
