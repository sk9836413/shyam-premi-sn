// Posters and hooks differ (story/poster-styles.mjs, scripts/hook-repeat.mjs; owner, 23 Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { posterLines, posterStyle } from '../story/poster-styles.mjs';
import { posterWords } from '../story/short-thumb.mjs';
import { sameOpening } from './hook-repeat.mjs';
import { buildSpec, checkSpec, loadPlan } from './owner-footage.mjs';

const day = (i) => new Date(Date.parse('2026-12-25T00:00:00Z') + i * 864e5).toISOString().slice(0, 10);
test('one slot gets eight designs in eight days, and the Shorts of one day differ', () => {
  for (const slot of ['owner', 'evening', 'facts']) assert.equal(new Set([...Array(8)].map((_, i) => posterStyle(`${day(i)}-${slot}-x`).design)).size, 8, slot);
  const one = ['status', 'morning', 'darshanremix', 'owner', 'evening', 'facts'].map((s) => posterStyle(`${day(0)}-${s}-x`));
  assert.ok(new Set(one.map((s) => s.design)).size >= 5);
  for (let i = 0; i < 30; i++) assert.notEqual(posterStyle(`${day(i)}-owner-x`).colours, posterStyle(`${day(i + 1)}-owner-x`).colours);
});
test('the poster shows the question the Short opens with, else the cover words', () => {
  assert.equal(posterWords({ format: 'facts', cover: 'शबरी के फल', scenes: [{ tts: 'शबरी जी ने श्री राम को कौन से फल दिए थे? सुनिए।' }] }), 'शबरी जी ने श्री राम को कौन से फल दिए थे?');
  assert.equal(posterWords({ cover: 'शबरी के फल', scenes: [{ tts: 'शबरी जी वन में रहती थीं।' }] }), 'शबरी के फल');
  assert.deepEqual(posterLines('ये मुस्कान देखी आपने?'), ['ये मुस्कान', 'देखी आपने?']);
});
test('an opening used in the last 21 days is found', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hook-'));
  const spec = (slug, tts) => ({ slug, scenes: [{ tts }] });
  const old = spec('2026-12-21-evening-salasar', 'सब साथ छोड़ दें… पर सालासर बालाजी नहीं छोड़ते।');
  fs.writeFileSync(path.join(dir, `${old.slug}.json`), JSON.stringify(old));
  assert.equal(sameOpening(spec('2026-12-23-evening-sai', 'सब साथ छोड़ दें… पर साईं बाबा नहीं छोड़ते।'), { dir }), old.slug);
  assert.equal(sameOpening(spec('2026-12-23-evening-sai', 'जब नींद न आए, साईं का नाम लो।'), { dir }), null);
  assert.equal(sameOpening(spec('2027-01-20-evening-sai', 'सब साथ छोड़ दें… पर साईं बाबा नहीं छोड़ते।'), { dir }), null);
  assert.equal(sameOpening(old, { dir }), null);
});
test('the waiting real clips: own hook, title and best moment each', () => {
  const plan = loadPlan();
  const mine = plan.clips.filter((c) => c.poster);
  for (const k of ['poster', 'title', 'line']) assert.equal(new Set(mine.map((c) => c[k])).size, mine.length, k);
  for (const c of mine) { assert.ok(c.peak > 0 && c.peak < c.seconds - 2, c.id); assert.deepEqual(checkSpec(buildSpec(plan, c.id, '2026-12-28')), [], c.id); }
});
