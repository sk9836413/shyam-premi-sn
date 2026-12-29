// One video a day (owner, 29 Dec 2026): scripts/one-a-day.mjs and every lane that obeys it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addDays, loadInputs, planDay } from './day-plan.mjs';
import { dueSeries } from './daily-darshan.mjs';
import { ONE_FROM, ONE_SLOTS } from './one-a-day.mjs';
import { loadPlan, nextClip } from './owner-footage.mjs';
import { slotsToBuild } from './photos.mjs';
import { decide } from './upload-guard.mjs';

test('the plan of the next 60 days has at most one upload, only a festival status on its own day', () => {
  const inputs = loadInputs('.');
  let festivals = 0;
  for (let i = 0; i < 60; i++) {
    const date = addDays(ONE_FROM, i);
    const { uploads } = planDay(date, inputs);
    assert.ok(uploads.length <= 1, `${date}: ${uploads.map((u) => u.slot)}`);
    for (const u of uploads) { assert.equal(u.slot, 'status'); assert.ok(!u.lead && !u.countdown); festivals++; }
  }
  assert.ok(festivals > 0, 'festival days keep their status Short');
});

test('the lanes outside the plan are stopped', () => {
  const now = Date.parse(`${ONE_FROM}T12:30:00Z`); // 18:00 IST
  assert.deepEqual(dueSeries({ now }).due ?? [], []);
  assert.equal(nextClip(loadPlan(), { day: addDays(ONE_FROM, 1), oneFrom: ONE_FROM, now }).go, false);
  assert.deepEqual(slotsToBuild(addDays(ONE_FROM, 1), now), []);
});

test('the upload guard: only the status or the story, and one a day in all', () => {
  const day = addDays(ONE_FROM, 3);
  const base = { day, run: '1.1', oneFrom: ONE_FROM };
  for (const slot of ['morning', 'evening', 'owner', 'darshanremix', 'vichar', 'kahani', 'facts', 'long', 'eve', 'statusday']) assert.equal(decide({ ...base, slot, slug: `${day}-${slot}-x` }).go, false, slot);
  for (const slot of ONE_SLOTS) assert.equal(decide({ ...base, slot, slug: `${day}-${slot}-x` }).go, true, slot);
  const log = `${day} | status | ${day}-status-naya | x\n`;
  assert.match(decide({ ...base, slot: 'raaz', slug: `${day}-raaz-1`, log }).reason, /one video a day/);
});
