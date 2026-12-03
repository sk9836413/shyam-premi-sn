// scripts/vichar-short.mjs: the daily "Aaj ka vichar" as a YouTube Short (owner, 3 Dec 2026). No network, no ffmpeg.
// Run: node --test scripts/vichar-short.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { aiDisclosure, hasAiVoice } from './ai-disclosure.mjs';
import { amazonExcluded } from './amazon.mjs';
import { VICHAR_TALL_H, cardHtml } from './photo-cards.mjs';
import { decide, kindOf } from './upload-guard.mjs';
import { SECONDS, calmTracks, descriptionFor, due, ffmpegArgs, pickTrack, slugFor, specFor, tagsFor, titleFor } from './vichar-short.mjs';

const QUOTES = JSON.parse(fs.readFileSync(new URL('../automation/vichar.json', import.meta.url), 'utf8')).quotes;
const real = { file: 'footage/shyam-baba-pandal-darshan/safed-shringar-01.jpg', real: true, credit: 'Asli darshan: Shyam Baba ka pandal (sajavat), Shyam Premi SN ne khud record kiya; Khatu mandir nahi' };
const bank = { file: 'brand/photo-bank/khatu/owner-20261201-3c8214-01.jpg', real: false };

describe('texts', () => {
  test('titles: 1-100 characters, the searched Roman words first, unique for every quote', () => {
    const titles = QUOTES.map(titleFor);
    for (const t of titles) {
      assert.ok(t.length >= 20 && t.length <= 100, t);
      assert.match(t, /आज का विचार 🪔/);
      assert.match(t, /#Shorts$/);
    }
    assert.equal(new Set(titles).size, titles.length, 'two days never share a title (youtube.mjs skips a same title within 36 h)');
  });
  test('slug: <date>-vichar-<words> (upload-guard reads the slot from it)', () => {
    assert.equal(slugFor('2026-12-04', QUOTES[0]), '2026-12-04-vichar-karmanye-vadhikaraste-ma-phaleshu-kadachana');
    for (const q of QUOTES) assert.match(slugFor('2026-12-04', q), /^2026-12-04-vichar-[a-z0-9-]+$/);
  });
  test('description: the quote exact, its source, the picture line (real credit / AI sanketik), music, no voice', () => {
    const q = QUOTES[1];
    const r = descriptionFor({ q, real: true, credit: real.credit, track: { title: 'Veena', licence: 'CC0 1.0 (excerpt)' } });
    assert.ok(r.includes(q.dev.split('\n')[0]));
    assert.ok(r.includes(`— ${q.source}`));
    assert.match(r, /Chitra: Asli darshan: .*Khatu mandir nahi\.$/m);
    assert.doesNotMatch(r, /AI/);
    assert.match(r, /Sangeet: Veena \(CC0 1\.0\)\. Awaaz nahi\./);
    assert.match(r, /#AajKaVichar #JaiShreeShyam #KhatuShyam #Suvichar #Shorts$/);
    const a = descriptionFor({ q, real: false, track: null });
    assert.match(a, /Chitra AI dwara banaya gaya hai \(sanketik\)\./);
    assert.doesNotMatch(a, /asli/i);
  });
  test('tags: the quote\'s own topic (Gita / Kabir / ...) plus the vichar and Shyam tags', () => {
    assert.match(tagsFor(QUOTES[0]), /gita updesh/);
    assert.match(tagsFor(QUOTES[1]), /kabir ke dohe/);
    assert.ok(tagsFor(QUOTES[0]).length < 450);
  });
});

describe('honesty and caps', () => {
  const track = { id: 'cc-x', title: 'x', licence: 'CC0 1.0 (excerpt)' };
  test('a real still: no AI flag on YouTube; a bank picture (AI / owner-mailed without camera data): declared', () => {
    const r = specFor({ date: '2026-12-04', q: QUOTES[0], picture: real, track });
    assert.equal(aiDisclosure(r).youtube, false);
    assert.equal(hasAiVoice(r), false, 'no narration');
    const b = specFor({ date: '2026-12-04', q: QUOTES[0], picture: bank, track });
    assert.equal(aiDisclosure(b).youtube, true);
  });
  test('the music is a calm CC0 / public-domain human recording, a new one each day', () => {
    const list = calmTracks();
    assert.ok(list.length >= 2);
    for (const t of list) assert.match(t.licence, /^(CC0|Public Domain)/i);
    assert.notEqual(pickTrack('2026-12-04', list).id, pickTrack('2026-12-05', list).id);
    assert.equal(aiDisclosure(specFor({ date: '2026-12-04', q: QUOTES[0], picture: real, track: list[0] })).youtube, false);
  });
  test('upload-guard: slot vichar has its own cap of 1 and never takes a planned Short\'s place', () => {
    assert.equal(kindOf('vichar'), 'vichar');
    const day = '2026-12-04';
    const eight = Array.from({ length: 8 }, (_, i) => `${day} | morning${i} | ${day}-morning${i}-x | t`).join('\n');
    assert.equal(decide({ log: eight, day, slot: 'vichar', slug: `${day}-vichar-a`, run: '1' }).go, true, 'the 8 Shorts do not block it');
    const one = `${day} | vichar | ${day}-vichar-a | t`;
    assert.equal(decide({ log: one, day, slot: 'vichar', slug: `${day}-vichar-b`, run: '1' }).go, false);
    assert.equal(decide({ log: one, day, slot: 'morning', slug: `${day}-morning-x`, run: '1' }).go, true, 'nor it a Short');
  });
  test('no Amazon section (status / owner / sati only are excluded; a vichar is a regular Short with the samagri line)', () => {
    assert.equal(amazonExcluded(specFor({ date: '2026-12-04', q: QUOTES[0], picture: real, track })), '');
  });
});

describe('video and timing', () => {
  test('the 9:16 card: 1920 px tall, a bigger picture, text clear of the Shorts buttons; the 4:5 Facebook card unchanged', () => {
    const q = { quote: QUOTES[0].dev, source: QUOTES[0].source, meaning: QUOTES[0].meaning };
    const tall = cardHtml({ kind: 'vichar', big: 'आज का विचार', ...q, image: '/x/a.jpg', size: [1080, 1920], height: VICHAR_TALL_H });
    assert.match(tall, /html,body\{height:1920px\}/);
    assert.match(tall, /\.card\{[^}]*top:1090px;bottom:330px/);
    const fb = cardHtml({ kind: 'vichar', big: 'आज का विचार', ...q, image: '/x/a.jpg', size: [1080, 1920] });
    assert.doesNotMatch(fb, /html,body\{height/);
    assert.match(fb, /\.card\{[^}]*top:690px;bottom:84px/);
  });
  test('ffmpeg: 15 s, 1080x1920, the card zoomed slowly, the music faded', () => {
    const a = ffmpegArgs({ card: 'c.jpg', audio: 'm.ogg', out: 'o.mp4' }).join(' ');
    assert.equal(SECONDS, 15);
    assert.match(a, /-t 15 -i c\.jpg -i m\.ogg/);
    assert.match(a, /s=1080x1920/);
    assert.match(a, /afade=t=out:st=13\.5/);
  });
  test('due: tomorrow from 17:00 IST, today until 18:00 IST, only planned vichar days not in log.md', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'vichar-'));
    const planned = (d) => {
      fs.mkdirSync(path.join(root, 'story', 'photos', d), { recursive: true });
      fs.writeFileSync(path.join(root, 'story', 'photos', d, 'plan.json'), JSON.stringify({ posts: [{ n: 2, kind: 'vichar', quoteText: QUOTES[0] }] }));
    };
    fs.mkdirSync(path.join(root, 'automation'));
    fs.writeFileSync(path.join(root, 'automation', 'log.md'), '');
    planned('2026-12-04'); planned('2026-12-05');
    const at = (d, hm) => Date.parse(`${d}T${hm}:00+05:30`);
    assert.deepEqual(due({ now: at('2026-12-04', '17:30'), root }), ['2026-12-04', '2026-12-05']);
    assert.deepEqual(due({ now: at('2026-12-04', '19:00'), root }), ['2026-12-05']);
    assert.deepEqual(due({ now: at('2026-12-04', '09:13'), root }), ['2026-12-04']);
    fs.writeFileSync(path.join(root, 'automation', 'log.md'), '2026-12-05 | vichar | 2026-12-05-vichar-x | t\n');
    assert.deepEqual(due({ now: at('2026-12-04', '19:00'), root }), []);
    assert.deepEqual(due({ now: at('2026-12-06', '19:00'), root }), [], 'no plan with a vichar: nothing');
    fs.rmSync(root, { recursive: true, force: true });
  });
});
