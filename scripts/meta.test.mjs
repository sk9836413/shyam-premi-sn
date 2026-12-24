// Payload/plan building for scripts/meta.mjs (no network). Run: node --test scripts/meta.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { captions, fbVideoResumable, igQuestion, igQueue, istAt, longPost, planShort, sameText, summarize, withQuestion } from './meta.mjs';

// 2026-11-05 10:43 IST
const NOW = Date.UTC(2026, 10, 5, 5, 13);

describe('istAt', () => {
  test('HH:MM is today in IST', () => assert.equal(istAt('19:00', NOW), Date.UTC(2026, 10, 5, 13, 30)));
  test('a festival day', () => assert.equal(istAt('2026-11-06T06:00', NOW), Date.UTC(2026, 10, 6, 0, 30)));
  test('past or under 15 minutes away = now (null), like youtube.mjs', () => {
    assert.equal(istAt('10:50', NOW), null);
    assert.equal(istAt('09:00', NOW), null);
    assert.equal(istAt(undefined, NOW), null);
  });
  test('bad value throws', () => assert.throws(() => istAt('7pm', NOW)));
});

describe('planShort', () => {
  test('morning Short (vertical, 45 s, now): FB Reel + IG Reel now', () => {
    assert.deepEqual(planShort({ seconds: 45, width: 1080, height: 1920, now: NOW }), { fb: 'reel', ig: 'reel', fbSchedule: {}, igAt: null });
  });
  test('evening Short for 19:00 IST: FB Reel SCHEDULED, IG queued for 19:00', () => {
    const p = planShort({ seconds: 58, width: 1080, height: 1920, publishAt: istAt('19:00', NOW), now: NOW });
    assert.equal(p.fb, 'reel');
    assert.deepEqual(p.fbSchedule, { video_state: 'SCHEDULED', scheduled_publish_time: String(Date.UTC(2026, 10, 5, 13, 30) / 1000) });
    assert.equal(p.igAt, '2026-11-05T13:30:00.000Z');
  });
  test('Dadi aur Chhotu 114 s: FB normal Page video, IG Reel (API allows 15 min)', () => {
    const p = planShort({ seconds: 114, width: 1080, height: 1920, now: NOW });
    assert.equal(p.fb, 'video');
    assert.equal(p.ig, 'reel');
  });
  test('scheduled Page video uses published=false', () => {
    const p = planShort({ seconds: 100, width: 1080, height: 1920, publishAt: istAt('19:00', NOW), now: NOW });
    assert.equal(p.fbSchedule.published, 'false');
  });
  test('90 s is still a Reel, landscape never is, over 15 min skips IG', () => {
    assert.equal(planShort({ seconds: 90, width: 1080, height: 1920, now: NOW }).fb, 'reel');
    assert.equal(planShort({ seconds: 30, width: 1920, height: 1080, now: NOW }).fb, 'video');
    assert.equal(planShort({ seconds: 901, width: 1080, height: 1920, now: NOW }).ig, 'skip');
  });
});

describe('longPost', () => {
  const spec = {
    slug: '2026-11-05-long-diwali-ram-ayodhya-vapsi',
    youtube_title: 'Diwali ki Katha: Shri Ram ki Ayodhya Vapsi | दिवाली की कथा | Sampoorn Katha',
    youtube_description: 'Diwali kyun manayi jaati hai?\nदिवाली की कथा: श्री राम की अयोध्या वापसी।\nChitra AI dwara banaye gaye hain (sanketik). Awaaz aur animation AI se.\nJai Shree Shyam 🙏\n#Diwali #ShriRam',
    youtube_tags: 'Diwali ki katha, दिवाली की कथा, भरत मिलाप, Shyam Premi SN',
  };
  const meta = { chapters: [{ title: 'Ayodhya ke Deepak', start: 0 }, { title: 'Ravan ka Ant', start: 21.23 }, { title: 'Bharat Milap', start: 134.03 }] };
  test('title, chapters, new Devanagari keywords before the hashtags, AI line kept once', () => {
    const p = longPost(spec, meta);
    assert.equal(p.title, spec.youtube_title);
    assert.match(p.description, /Adhyay \(Chapters\):\n0:00 Ayodhya ke Deepak\n0:21 Ravan ka Ant\n2:14 Bharat Milap/);
    assert.match(p.description, /\nभरत मिलाप\n/);
    assert.ok(!/\| दिवाली की कथा/.test(p.description.split('Adhyay')[1]), 'keywords already in the text are not repeated');
    assert.equal(p.description.match(/Chitra AI/g).length, 1);
    assert.ok(p.description.endsWith('\n\n#Diwali #ShriRam'));
  });
  test('the AI disclaimer is added when missing', () => {
    const p = longPost({ ...spec, youtube_description: 'Katha.' }, {});
    assert.match(p.description, /Chitra AI dwara banaye gaye hain \(sanketik\)/);
    assert.ok(!p.description.includes('Adhyay'));
  });
});

test('captions fall back to the YouTube description', () => {
  const c = captions({ facebook_caption: 'fb', instagram_caption: 'ig' });
  assert.equal(c.facebook, 'fb');
  assert.match(c.instagram, /^ig\n[^\n]+[?]$/u, 'Instagram gets the Facebook question (owner, 4 Dec 2026)');
  assert.match(captions({ youtube_description: 'yt' }).instagram, /^yt\n/);
});

test('Instagram: the Facebook question goes in when the caption has none, before the share line and hashtags', () => {
  const q = 'आपके घर में ग्यारस पर क्या ख़ास होता है?';
  const ig = ['Gyaras Khatu Shyam Status | Gyaras', 'आपको ग्यारस की शुभकामनाएं 🙏', 'इसे अपने परिवार को भेजें 🙏', '#KhatuShyam #Gyaras'].join('\n');
  assert.equal(withQuestion(ig, q), ['Gyaras Khatu Shyam Status | Gyaras', 'आपको ग्यारस की शुभकामनाएं 🙏', q, 'इसे अपने परिवार को भेजें 🙏', '#KhatuShyam #Gyaras'].join('\n'));
  assert.equal(withQuestion(['Line one', 'Jai 🙏', 'Apne parivaar ko bhejein, status par lagayein.'].join('\n'), q).split('\n')[2], q);
  assert.equal(withQuestion('Hanuman ji ne kis bhasha mein baat ki? Sundar Kand', q), 'Hanuman ji ne kis bhasha mein baat ki? Sundar Kand', 'one question only');
  assert.equal(withQuestion('x', ''), 'x');
  const s = { format: 'status', slug: '2026-12-04-status-gyaras', festival: 'Gyaras', title: 'Gyaras Khatu Shyam Status', instagram_caption: ig };
  assert.match(igQuestion(s), /[?]$/);
  assert.equal((captions(s).instagram.match(/[?]/g) || []).length, 1);
  assert.doesNotMatch(captions(s).instagram, /comment|कमेंट/i, 'a plain question, never comment bait');
});

describe('igQueue', () => {
  const log = [
    '- a | youtube: x (public at 2026-11-05T13:30:00.000Z) | social: fb: https://f (scheduled 2026-11-05T13:30:00.000Z) | ig: pending 2026-11-05T13:30:00.000Z | animated 2/4',
    '- b | youtube: y | social: fb: https://f | ig: https://i',
    '- c | youtube: z | status video | social: fb: https://f | ig: pending 2026-11-06T00:30:00.000Z',
    '- d | social: ig: pending 2026-11-04T13:30:00.000Z',
    '- d | instagram: https://www.instagram.com/reel/x',
    '- e | social: ig: pending 2026-11-04T13:30:00.000Z',
    '- e | instagram: error timeout',
    '- f | social: ig: pending 2026-11-04T13:30:00.000Z',
    '- f | instagram: error one',
    '- f | instagram: error two',
  ].join('\n');
  test('pending, minus published and twice-failed', () => {
    assert.deepEqual(igQueue(log), [
      { slug: 'a', at: '2026-11-05T13:30:00.000Z', attempts: 0 },
      { slug: 'c', at: '2026-11-06T00:30:00.000Z', attempts: 0 },
      { slug: 'e', at: '2026-11-04T13:30:00.000Z', attempts: 1 },
    ]);
  });
});

test('summarize', () => {
  assert.equal(summarize({ status: 'ok', facebook: { url: 'https://f', scheduled: 'T' }, instagram: { pending: '2026-11-05T13:30:00.000Z' } }),
    'fb: https://f (scheduled T) | ig: pending 2026-11-05T13:30:00.000Z');
  assert.equal(summarize({ status: 'partial-failure', facebook: { error: 'boom' } }), 'fb: error boom | ig: skipped');
});

describe('duplicate guard', () => {
  test('sameText ignores case, spaces, emoji and punctuation', () => {
    assert.equal(sameText('Shubh Deepawali! 🪔✨\nMaa Lakshmi aur Ganesh ji ki kripa', 'shubh deepawali  Maa Lakshmi aur Ganesh ji ki kripa'), true);
    assert.equal(sameText('शुभ दीपावली! माँ लक्ष्मी', 'शुभ दीपावली माँ लक्ष्मी'), true);
    assert.equal(sameText('Shubh Diwali! Khatu Shyam ji ke darshan', 'Shubh Diwali! Lakshmi-Ganesh puja aur deepon ki parampara'), false);
    assert.equal(sameText('', ''), false);
  });
  test('summary marks a post that already existed', () => {
    assert.equal(summarize({ facebook: { url: 'https://www.facebook.com/reel/1', duplicate: true }, instagram: { pending: '2026-11-08T00:30:00.000Z' } }),
      'fb: https://www.facebook.com/reel/1 (already posted, not repeated) | ig: pending 2026-11-08T00:30:00.000Z');
  });
});

// Facebook Page videos (long katha, movie parts) go up in chunks: one 5-8 min video in a single POST failed with
// "Request Entity Too Large (code 413)" on 7-9 Nov 2026. A fake Graph endpoint checks the start/transfer/finish session.
describe('fbVideoResumable', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'meta-test-'));
  const file = path.join(tmp, 'long.mp4');
  const data = Buffer.from(Array.from({ length: 2500 }, (_, i) => i % 251));
  fs.writeFileSync(file, data);
  const fakeGraph = ({ chunk = 1000, failOnce = -1, failAlways = -1 } = {}) => {
    const calls = [];
    const got = [];
    let failed = false;
    const post = async (fields, blobs = {}) => {
      calls.push({ ...fields, blobs: Object.keys(blobs) });
      assert.ok(!('source' in fields) && !blobs.source, 'never the whole file in one request');
      if (fields.upload_phase === 'start') return { upload_session_id: 's1', video_id: 'v1', start_offset: '0', end_offset: String(Math.min(chunk, Number(fields.file_size))) };
      if (fields.upload_phase === 'transfer') {
        const from = Number(fields.start_offset);
        if (from === failAlways || (from === failOnce && !failed)) { failed = true; const e = new Error('POST /videos (transfer): try again (code 6001)'); e.code = 6001; throw e; }
        const buf = Buffer.from(await blobs.video_file_chunk.blob.arrayBuffer());
        assert.ok(buf.length <= chunk, 'chunk no bigger than Facebook asked');
        got.push([from, buf]);
        const next = from + buf.length;
        return { start_offset: String(next), end_offset: String(Math.min(next + chunk, data.length)) };
      }
      if (fields.upload_phase === 'finish') return { success: true };
      if (fields.upload_phase === 'cancel') return { success: true };
      throw new Error(`unexpected ${fields.upload_phase}`);
    };
    return { post, calls, got };
  };
  const at = { published: 'false', scheduled_publish_time: '1763101800' };
  test('start -> 3 transfers -> finish; the chunks rebuild the file; title, description and schedule go with finish', async () => {
    const g = fakeGraph();
    const r = await fbVideoResumable(file, { title: 'T', description: 'D', schedule: at }, { post: g.post, wait: async () => {} });
    assert.deepEqual(g.calls.map((c) => c.upload_phase), ['start', 'transfer', 'transfer', 'transfer', 'finish']);
    assert.equal(g.calls[0].file_size, data.length);
    assert.deepEqual(Buffer.concat(g.got.sort((a, b) => a[0] - b[0]).map((x) => x[1])), data);
    const fin = g.calls.at(-1);
    assert.equal(fin.upload_session_id, 's1');
    assert.equal(fin.title, 'T');
    assert.equal(fin.description, 'D');
    assert.equal(fin.published, 'false');
    assert.equal(fin.scheduled_publish_time, '1763101800');
    assert.equal(r.id, 'v1');
    assert.equal(r.chunks, 3);
    assert.equal(r.type, 'video');
  });
  test('a failed chunk is retried from the same offset', async () => {
    const g = fakeGraph({ failOnce: 1000 });
    await fbVideoResumable(file, { description: 'D' }, { post: g.post, wait: async () => {} });
    assert.deepEqual(g.calls.filter((c) => c.upload_phase === 'transfer').map((c) => c.start_offset), [0, 1000, 1000, 2000]);
  });
  test('a chunk that keeps failing cancels the session and reports the byte offset', async () => {
    const g = fakeGraph({ failAlways: 2000 });
    await assert.rejects(fbVideoResumable(file, { description: 'D' }, { post: g.post, wait: async () => {} }), /at byte 2000 of 2500.*cancelled/);
    assert.equal(g.calls.at(-1).upload_phase, 'cancel');
    assert.ok(!g.calls.some((c) => c.upload_phase === 'finish'));
  });
  test('a small file in one chunk', async () => {
    const g = fakeGraph({ chunk: 1e6 });
    const r = await fbVideoResumable(file, { description: 'D' }, { post: g.post, wait: async () => {} });
    assert.equal(r.chunks, 1);
  });
});

describe('Instagram pause (owner, 21 Dec 2026)', () => {
  test('darshan and Ramayan Reels are paused on Instagram, others are not', async () => {
    const meta = await import('./meta.mjs');
    const igPaused = (s) => meta.igPaused(s, Date.parse('2026-12-22T12:00:00+05:30')); // the rules before 23 Dec 2026
    for (const s of ['2026-12-21-morning-bhimashankar-jyotirlinga-darshan', '2026-12-18-shyamdaily-khatu-shyam-darshan',
      '2026-12-21-owner-bholenath-baidyanath-dham-darshan-12']) assert.equal(igPaused(s), true, s);
    // the 3-a-day plan (owner, 21 Dec 2026): the remix and the tathya Short are not paused
    for (const s of ['2026-12-21-status-som-pradosh-vrat', '2026-12-21-chintu-04-gita-pariksha', '2026-12-21-sawaal-11-aalas',
      '2026-12-21-facts-ramayan-23-agni-sheetal', '2026-12-22-darshanremix-shyam-dadi-darshan']) assert.equal(igPaused(s), false, s);
  });
  test('darshan and aarti photo posts are paused on Instagram', async () => {
    const { IG_PAUSED_KINDS } = await import('./photos.mjs');
    assert.ok(IG_PAUSED_KINDS.has('darshan') && IG_PAUSED_KINDS.has('aarti') && !IG_PAUSED_KINDS.has('vichar') && !IG_PAUSED_KINDS.has('festival'));
  });
});

describe('Instagram: only real footage from 23 Dec 2026 (owner: "AI Reels roko")', async () => {
  const m = await import('./meta.mjs');
  const now = Date.parse('2026-12-24T00:30:00+05:30');
  test('AI Shorts are paused, the owner\'s own clip is not, even with "darshan" in its name', () => {
    for (const s of ['2026-12-24-darshanremix-shyam-dadi-darshan', '2026-12-24-facts-ramayan-26-x', '2026-12-24-kahani-10-x', '2026-12-24-status-y']) assert.equal(m.igPaused(s, now), true, s);
    assert.equal(m.igPaused('2026-12-24-owner-bholenath-baidyanath-dham-darshan-15', now), false);
  });
  test('in one slot the owner\'s clip is posted although the AI remix ranks first', () => {
    const [dm] = m.igSlots('2026-12-24');
    const at = new Date(dm.at).toISOString();
    const log = ['darshanremix-z', 'owner-khatu-darshan-15'].map((x) => `- 2026-12-24-${x} | youtube: y | social: fb: z | ig: pending ${at}`).join('\n');
    const post = m.igDue(log, dm.at - 5 * 60e3).filter((q) => !q.skip && !m.igPaused(q.slug, dm.at));
    assert.deepEqual(post.map((q) => q.slug), ['2026-12-24-owner-khatu-darshan-15']);
  });
});
describe('Instagram 2-a-day plan and clean captions (owner, 21 Dec 2026: the family\'s rules after the Instagram flag)', async () => {
  const m = await import('./meta.mjs');
  const { cleanSocial, socialProblems } = await import('./fb.mjs');
  const ist = (s) => Date.parse(`${s}:00+05:30`);
  test('three slots a day: darshan 06:30-07:30, tathya 12:00-13:00, bhakt 19:00-20:30 IST, a different minute on different days', () => {
    const mins = new Set();
    for (let i = 0; i < 14; i++) {
      const d = new Date(Date.parse('2026-12-22') + i * 864e5).toISOString().slice(0, 10);
      const [a, t, b] = m.igSlots(d);
      const hm = (x) => new Date(x.at + 5.5 * 3600e3).toISOString().slice(11, 16);
      assert.deepEqual([a.key, t.key, b.key], ['darshan', 'tathya', 'bhakt']);
      assert.ok(hm(a) >= '06:30' && hm(a) <= '07:30' && hm(t) >= '12:00' && hm(t) <= '13:00' && hm(b) >= '19:00' && hm(b) <= '20:30', `${d}`);
      mins.add(hm(a));
    }
    assert.ok(mins.size >= 8);
  });
  test('a Short goes to its kind\'s slot (remix, tathya, bhakt kahani); any other Short skips Instagram', () => {
    const now = ist('2026-12-21T18:00');
    const [dm, tt, bk] = m.igSlots('2026-12-22');
    assert.equal(m.igSlotFor(ist('2026-12-22T06:30'), now, '2026-12-22-darshanremix-shyam-dadi-darshan').at, dm.at);
    assert.equal(m.igSlotFor(ist('2026-12-22T17:00'), now, '2026-12-22-facts-ramayan-24-shabari-phal').at, tt.at);
    assert.equal(m.igSlotFor(ist('2026-12-22T13:00'), now, '2026-12-22-kahani-09-draupadi-patta').at, bk.at);
    assert.equal(m.igSlotFor(ist('2026-12-22T06:00'), now, '2026-12-22-morning-mangalvar-salasar-balaji'), null);
    assert.equal(m.igSlotFor(ist('2026-12-22T06:30'), ist('2026-12-22T07:30'), '2026-12-22-darshanremix-x'), null); // passed
    // the remix and the tathya Short are no longer paused on Instagram; other darshan / Ramayan Reels still are
    assert.ok(!m.igPaused('2026-12-22-darshanremix-shyam-dadi-darshan', ist('2026-12-22T12:00')) && !m.igPaused('2026-12-22-facts-ramayan-24-shabari-phal', ist('2026-12-22T12:00')));
    assert.ok(m.igPaused('2026-12-22-owner-bholenath-baidyanath-dham-darshan-12', ist('2026-12-22T12:00')) && m.igPaused('2026-12-22-evening-dwarka-darshan', ist('2026-12-22T12:00')));
  });
  test('flush posts one Reel per slot, its kind first, and skips the rest', () => {
    const [dm] = m.igSlots('2026-12-22');
    const at = new Date(dm.at).toISOString();
    const log = [
      `- 2026-12-22-status-y | youtube: y | social: fb: z | ig: pending ${at}`,
      `- 2026-12-22-morning-x | youtube: y | social: fb: z | ig: pending ${at}`,
      `- 2026-12-22-darshanremix-z | youtube: y | social: fb: z | ig: pending ${at}`,
    ].join('\n');
    const due = m.igDue(log, dm.at - 5 * 60e3);
    assert.deepEqual(due.filter((q) => !q.skip).map((q) => q.slug), ['2026-12-22-darshanremix-z']);
    assert.match(due.find((q) => q.slug === '2026-12-22-morning-x').skip, /not the darshan Reel/);
    const later = m.igDue(`${log}\n- 2026-12-22-darshanremix-z | instagram: https://www.instagram.com/reel/a/`, dm.at - 60e3);
    assert.equal(later.filter((q) => !q.skip).length, 0);
    const old = m.igDue('- 2026-12-20-morning-a | social: ig: pending 2026-12-20T01:00:00.000Z', Date.parse('2026-12-20T00:50:00Z'));
    assert.deepEqual(old.map((q) => [q.slug, Boolean(q.skip)]), [['2026-12-20-morning-a', false]]);
  });
  test('one post a festival a day', () => {
    const [dm, , bk] = m.igSlots('2026-12-22');
    const log = `- 2026-12-22-status-a | x | ig: pending ${new Date(dm.at).toISOString()}\n- 2026-12-22-status-a | instagram: https://www.instagram.com/reel/a/\n- 2026-12-22-kahani-b | x | ig: pending ${new Date(bk.at).toISOString()}`;
    const due = m.igDue(log, bk.at - 60e3, () => 'Pradosh');
    assert.match(due[0].skip, /already on Instagram today/);
  });
  test('captions: no forward, download, like-share-follow line, link or "Status"; the photo credit stays; a hook question first', () => {
    const t = 'Gyaras Khatu Shyam Status | Gyaras\nइसे अपने परिवार को भेजें 🙏\nStatus download karein: https://x.workers.dev/a\nLike, Share aur Follow karein\n📷 Photo: X, CC BY 3.0, via Wikimedia Commons: https://commons.wikimedia.org/a\n#KhatuShyam';
    const c = cleanSocial(t);
    assert.deepEqual(socialProblems(c), []);
    assert.equal(socialProblems(t).length, 4);
    assert.match(c, /^Gyaras Khatu Shyam \| Gyaras\n📷 Photo/);
    const spec = { slug: '2026-12-23-kahani-x', instagram_caption: t, scenes: [{ big: 'हनुमान जी अपना बल क्यों भूल गए?' }] };
    const ig = m.captions(spec).instagram;
    assert.equal(ig.split('\n')[0], 'हनुमान जी अपना बल क्यों भूल गए?');
    assert.deepEqual(socialProblems(ig), []);
    assert.equal(m.captionQuestion('a\nKya aap gaye hain?\n#x'), 'Kya aap gaye hain?');
  });
});

test('Instagram takes the AI story series again, only with the picture lock; darshan, status and Sawaal stay off', async () => {
  const meta = await import('./meta.mjs');
  const now = Date.parse('2026-12-26T12:00:00+05:30');
  const locked = { picture_prints: ['0123456789abcdef'] };
  for (const k of ['leela-01-x', 'kahani-10-x', 'jab-10-x', 'chintu-05-x']) {
    assert.equal(meta.igPaused(`2026-12-26-${k}`, now, locked), false, k);
    assert.equal(meta.igPaused(`2026-12-26-${k}`, now, { picture_prints: [] }), true, k);
    assert.equal(meta.igPaused(`2026-12-26-${k}`, now), true, k);
  }
  for (const k of ['darshanremix-x', 'status-x', 'sawaal-12-x', 'facts-ramayan-28-x', 'evening-x']) assert.equal(meta.igPaused(`2026-12-26-${k}`, now, locked), true, k);
});

test('the owner\'s Shivling clips are off Instagram from 24 Dec 2026, the Kanha clips go on', async () => {
  const meta = await import('./meta.mjs');
  const { loadPlan } = await import('./owner-footage.mjs');
  for (const now of ['2026-12-24T19:00:00+05:30', '2027-03-06T07:00:00+05:30'].map(Date.parse)) {
    for (const c of loadPlan().clips) assert.equal(meta.igPaused(`2026-12-28-owner-${c.name}`, now), c.deity_key === 'shiv' || /baidyanath/.test(c.name), c.name);
  }
});
