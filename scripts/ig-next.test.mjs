// scripts/ig-next.mjs: the Instagram timer's "what is due next" (owner, 3 Dec 2026: morning Reels went out 2-4 h late).
// Run: node --test scripts/ig-next.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextDue } from './ig-next.mjs';

const now = Date.parse('2026-12-03T00:10:00Z');
const yt = (slug, at) => `- ${slug} | youtube: https://youtube.com/shorts/x (public at ${at}) | social: fb: https://www.facebook.com/reel/1 (scheduled ${at}) | ig: pending ${at}`;

test('nothing queued: no next time', () => {
  assert.deepEqual(nextDue('', { now }), { next: null, at: null, pending: 0, tooLate: 0 });
});

test('the 3 Dec 2026 morning queue: the earliest due Reel comes first', () => {
  const text = [
    yt('2026-12-03-shyamdaily-khatu-shyam-darshan', '2026-12-03T01:00:00.000Z'),
    yt('2026-12-03-morning-guruvar-vishnu', '2026-12-03T00:30:00.000Z'),
    yt('2026-12-03-ranisati-rani-sati-dadi-darshan', '2026-12-03T03:00:00.000Z'),
  ].join('\n');
  const r = nextDue(text, { now });
  assert.equal(r.at, '2026-12-03T00:30:00.000Z');
  assert.equal(r.next, Date.parse('2026-12-03T00:30:00Z') / 1000);
  assert.equal(r.pending, 3);
});

test('--after skips the time already handed to a flush, so each due time is dispatched once', () => {
  const text = [yt('a', '2026-12-03T00:30:00.000Z'), yt('b', '2026-12-03T00:30:00.000Z'), yt('c', '2026-12-03T01:00:00.000Z')].join('\n');
  const r = nextDue(text, { now, afterMs: Date.parse('2026-12-03T00:30:00Z') });
  assert.equal(r.at, '2026-12-03T01:00:00.000Z');
  assert.equal(r.pending, 1);
});

test('a Reel already posted (instagram line) is no longer due', () => {
  const text = [yt('a', '2026-12-03T00:30:00.000Z'), '- a | instagram: https://www.instagram.com/reel/X/', yt('b', '2026-12-03T02:30:00.000Z')].join('\n');
  assert.equal(nextDue(text, { now }).at, '2026-12-03T02:30:00.000Z');
});

test('a late Reel within 6 h is due now; over 6 h late it is left to flush to mark skipped', () => {
  const text = [yt('late-ok', '2026-12-02T19:00:00.000Z'), yt('too-late', '2026-12-02T17:00:00.000Z')].join('\n');
  const r = nextDue(text, { now });
  assert.equal(r.at, '2026-12-02T19:00:00.000Z');
  assert.ok(r.next * 1000 < now);
  assert.equal(r.pending, 1);
  assert.equal(r.tooLate, 1);
});

test('a first error keeps the Reel queued for one retry, a second error drops it (meta.mjs igQueue)', () => {
  const once = [yt('a', '2026-12-03T00:30:00.000Z'), '- a | instagram: error HTTP 500'].join('\n');
  assert.equal(nextDue(once, { now }).pending, 1);
  const twice = [once, '- a | instagram: error HTTP 500'].join('\n');
  assert.equal(nextDue(twice, { now }).pending, 0);
});
