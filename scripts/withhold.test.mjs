// scripts/withhold.mjs + youtube.mjs withholdVideo + meta.mjs fbWithhold: a scheduled Short taken back and made again
// automatically (owner, 8 Dec 2026). Run: node --test scripts/withhold.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_TRIES, lastUpload, pendingRemakes, withholdShort } from './withhold.mjs';
import { decide } from './upload-guard.mjs';
import { withholdVideo } from './youtube.mjs';
import { fbWithhold } from './meta.mjs';

const SLUG = '2026-12-09-kahani-03-vidur-saag';
const PUB = [
  `- ${SLUG} | claim: 2026-12-09 kahani by run 48068406870.1 at 2026-12-08T13:58:46.352Z`,
  `- ${SLUG} | youtube: https://youtube.com/shorts/MT_WfO6jHIA (public at 2026-12-09T07:30:00.000Z) | facts kahani/3d, 66 s, made 08 Dec 19:29 IST | social: fb: https://www.facebook.com/reel/1390033633067399 (scheduled 2026-12-09T07:30:00.000Z) | ig: pending 2026-12-09T07:30:00.000Z`,
].join('\n');
const LOG = `2026-12-09 | kahani | ${SLUG} | Shri Krishna / Vidur | Bhakt Kahani 3 (variant kahani, art 3d, 66 s)\n`;
const NOW = Date.parse('2026-12-08T16:00:00Z');
const yt = async (id) => ({ id, privacy: 'private', publishAt: null });
const fb = async (id) => ({ id, moved: true, renamed: true, until: '2027-01-04T16:00:00.000Z', errors: [] });

describe('withholdShort', () => {
  test('reads the upload line (YouTube id, public time, Facebook Reel, Instagram queue)', () => {
    assert.deepEqual(lastUpload(PUB, SLUG), { youtubeId: 'MT_WfO6jHIA', publicAt: '2026-12-09T07:30:00.000Z', fbId: '1390033633067399', igAt: '2026-12-09T07:30:00.000Z' });
  });

  test('withholds: YouTube private, Facebook moved, Instagram skipped; the guard then lets the remake upload', async () => {
    const r = await withholdShort({ pub: PUB, slug: SLUG, reason: 'deity look check: fair Krishna', now: NOW, yt, fb });
    assert.equal(r.status, 'ok');
    assert.match(r.lines[0], /^- 2026-12-09-kahani-03-vidur-saag \| withheld: deity look check: fair Krishna; YouTube MT_WfO6jHIA kept private/);
    assert.match(r.lines[0], /Facebook Reel 1390033633067399 moved to 2027-01-04 and marked \[WITHHELD\]/);
    assert.match(r.lines[1], /\| instagram: skipped \(withheld:/);
    const pub = `${PUB}\n${r.lines.join('\n')}\n`;
    const before = decide({ log: LOG, pub: PUB, day: '2026-12-09', slot: 'kahani', slug: SLUG, run: '9', now: NOW });
    assert.equal(before.go, false);
    assert.equal(decide({ log: LOG, pub, day: '2026-12-09', slot: 'kahani', slug: SLUG, run: '9', now: NOW }).go, true);
    // the remake's own upload line blocks a third copy again
    const remade = `${pub}- ${SLUG} | youtube: https://youtube.com/shorts/NEWNEWNEW01 (public at 2026-12-09T07:30:00.000Z)\n`;
    assert.equal(decide({ log: LOG + LOG, pub: remade, day: '2026-12-09', slot: 'kahani', slug: SLUG, run: '10', now: NOW }).go, false);
  });

  test('refuses too late, already withheld, unknown; a YouTube error writes nothing; Facebook failure is said plainly', async () => {
    assert.equal((await withholdShort({ pub: PUB, slug: SLUG, reason: 'x', now: Date.parse('2026-12-09T07:15:00Z'), yt, fb })).status, 'refused');
    assert.equal((await withholdShort({ pub: PUB, slug: 'nope', reason: 'x', now: NOW, yt, fb })).status, 'refused');
    assert.equal((await withholdShort({ pub: PUB, slug: SLUG, reason: '', now: NOW, yt, fb })).status, 'refused');
    const bad = await withholdShort({ pub: PUB, slug: SLUG, reason: 'x', now: NOW, yt: async () => { throw new Error('Video update: Forbidden (HTTP 403)'); }, fb });
    assert.equal(bad.status, 'error');
    assert.deepEqual(bad.lines, []);
    const noFb = await withholdShort({ pub: PUB, slug: SLUG, reason: 'x', now: NOW, yt, fb: async (id) => ({ id, moved: false, errors: ['move video: (#100) bad'] }) });
    assert.match(noFb.lines[0], /Facebook Reel 1390033633067399 NOT withheld \(move video: \(#100\) bad\): it may still go public/);
    const done = `${PUB}\n${noFb.lines.join('\n')}`;
    assert.equal((await withholdShort({ pub: done, slug: SLUG, reason: 'x', now: NOW, yt, fb })).status, 'already');
  });
});

describe('pendingRemakes (hourly in remake-short.yml until the remake is uploaded)', () => {
  const held = `${PUB}\n- ${SLUG} | withheld: x\n- ${SLUG} | instagram: skipped (withheld: x)`;
  const spec = (s) => `story/facts/${s}.json`;
  test('a withheld Short of today or later is pending; past days, remade or running ones are not', () => {
    assert.deepEqual(pendingRemakes({ pub: held, today: '2026-12-08', now: NOW, spec }), [{ slug: SLUG, spec: `story/facts/${SLUG}.json`, tries: 0 }]);
    assert.deepEqual(pendingRemakes({ pub: held, today: '2026-12-10', now: NOW, spec }), []);
    const running = `${held}\n- ${SLUG} | remake: dispatched run 111 at 2026-12-08T15:30:00.000Z`;
    assert.deepEqual(pendingRemakes({ pub: running, today: '2026-12-08', now: NOW, spec }), []);
    const failed = `${running}\n- ${SLUG} | remake: run 111 failure (no upload)`;
    assert.equal(pendingRemakes({ pub: failed, today: '2026-12-08', now: NOW, spec })[0].tries, 1);
    const remade = `${failed}\n- ${SLUG} | youtube: https://youtube.com/shorts/NEWNEWNEW01 (public at 2026-12-09T07:30:00.000Z)`;
    assert.deepEqual(pendingRemakes({ pub: remade, today: '2026-12-08', now: NOW, spec }), []);
    let many = held;
    for (let i = 0; i < MAX_TRIES; i++) many += `\n- ${SLUG} | remake: dispatched run ${i} at 2026-12-08T10:00:00.000Z\n- ${SLUG} | remake: run ${i} cancelled`;
    assert.deepEqual(pendingRemakes({ pub: many, today: '2026-12-08', now: NOW, spec }), []);
    assert.deepEqual(pendingRemakes({ pub: held, today: '2026-12-08', now: NOW, spec: () => null }), []); // not a facts Short
  });
});

describe('youtube.mjs withholdVideo', () => {
  const video = (privacyStatus) => ({ items: [{ id: 'MT_WfO6jHIA', snippet: { title: 'Vidur ka saag', categoryId: '22', description: 'desc', tags: ['krishna'], defaultLanguage: 'hi' },
    status: { uploadStatus: 'processed', privacyStatus, publishAt: '2026-12-09T07:30:00Z', license: 'youtube', embeddable: true, publicStatsViewable: true, madeForKids: false, selfDeclaredMadeForKids: false, containsSyntheticMedia: true } }] });
  const fake = (privacyStatus, calls) => async (url, init = {}) => {
    calls.push({ url, ...init });
    if (init.method === 'PUT') { const b = JSON.parse(init.body); return { ok: true, status: 200, json: async () => ({ ...b, status: { ...b.status } }) }; }
    return { ok: true, status: 200, json: async () => video(privacyStatus) };
  };
  test('private, no publishAt, [withheld] title; description, tags and the AI / kids flags kept; read-only fields not sent', async () => {
    const calls = [];
    const r = await withholdVideo({}, 'MT_WfO6jHIA', { fetchImpl: fake('private', calls), token: 't' });
    assert.equal(calls[1].method, 'PUT');
    const body = JSON.parse(calls[1].body);
    assert.deepEqual(body.snippet, { title: '[withheld] Vidur ka saag', categoryId: '22', description: 'desc', tags: ['krishna'], defaultLanguage: 'hi' });
    assert.deepEqual(body.status, { privacyStatus: 'private', license: 'youtube', embeddable: true, publicStatsViewable: true, selfDeclaredMadeForKids: false, containsSyntheticMedia: true });
    assert.equal(r.publishAt, null);
    assert.deepEqual(r.was, { privacy: 'private', publishAt: '2026-12-09T07:30:00Z' });
  });
  test('an already public video is never touched', async () => {
    const calls = [];
    await assert.rejects(withholdVideo({}, 'MT_WfO6jHIA', { fetchImpl: fake('public', calls), token: 't' }), /already public/);
    assert.equal(calls.length, 1);
  });
});

describe('meta.mjs fbWithhold (never deletes)', () => {
  test('renames and moves the Reel; the scheduled post too; DELETE is never called', async () => {
    const calls = [];
    const call = async (method, endpoint, params = {}) => {
      calls.push([method, endpoint, params]);
      if (method === 'GET' && endpoint === '1390033633067399') return { id: endpoint, description: 'Krishna ne Vidur ka saag khaya', published: false, scheduled_publish_time: 1765265400 };
      if (method === 'GET') return { data: [{ id: 'page_post1', message: 'Krishna ne Vidur ka saag khaya', attachments: { data: [{ target: { id: '1390033633067399' } }] } }] };
      return { success: true };
    };
    const r = await fbWithhold('1390033633067399', { now: NOW, call, pageId: 'page' });
    assert.equal(r.moved, true);
    assert.equal(r.renamed, true);
    assert.equal(r.post, 'page_post1');
    assert.ok(calls.every(([m]) => m !== 'DELETE'));
    assert.deepEqual(calls[1], ['POST', '1390033633067399', { description: '[WITHHELD] Krishna ne Vidur ka saag khaya' }]);
    assert.equal(calls[2][2].scheduled_publish_time, String(Math.floor(NOW / 1000) + 27 * 86400));
  });
  test('a Reel that is already public is left alone; errors are returned, never thrown', async () => {
    const r = await fbWithhold('1390033633067399', { now: NOW, call: async () => ({ id: '1', published: true }), pageId: 'page' });
    assert.equal(r.moved, false);
    assert.match(r.errors[0], /already public/);
    const e = await fbWithhold('1390033633067399', { now: NOW, call: async () => { throw new Error('boom'); }, pageId: 'page' });
    assert.equal(e.moved, false);
    assert.ok(e.errors.length >= 2);
  });
});
