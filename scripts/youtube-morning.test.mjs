import assert from 'node:assert/strict';
import test from 'node:test';
import { YT_MORNING_AT, ytKind, ytMorningAt } from './youtube.mjs';

const ist = (s) => Date.parse(`${s}:00+05:30`);

test('kind: --kind, then slot, then series, then file prefix', () => {
  assert.equal(ytKind({ slot: 'sawaal' }, 'x.json', 'evening'), 'evening');
  assert.equal(ytKind({ slot: 'shyamsandhya', series: 'x' }, 'a.json'), 'shyamsandhya');
  assert.equal(ytKind({ series: 'ramayan' }, 'a.json'), 'ramayan');
  assert.equal(ytKind({}, 'story/published/2026-12-13-evening-somnath.json'), 'evening');
  assert.equal(ytKind({}, 'story/today/scenes.json'), '');
});

test('Instagram-first kinds go to the next morning on YouTube', () => {
  assert.equal(ytMorningAt('evening', ist('2026-12-14T11:00')), new Date(ist('2026-12-15T09:30')).toISOString());
  assert.equal(ytMorningAt('sawaal', ist('2026-12-14T09:00')), new Date(ist('2026-12-14T10:00')).toISOString());
  assert.equal(ytMorningAt('ramayan', ist('2026-12-14T11:20')), new Date(ist('2026-12-15T11:30')).toISOString());
  assert.equal(ytMorningAt('shyamsandhya', ist('2026-12-14T16:00')), new Date(ist('2026-12-15T09:00')).toISOString());
});

test('other kinds keep their own time', () => {
  for (const k of ['morning', 'status', 'eve', 'statusday', 'shyamdaily', 'shyamvachan', 'noon', 'kalyug-ke-bhagwan', '']) assert.equal(ytMorningAt(k), null);
});

test('morning times stay at least 30 minutes apart', () => {
  const m = Object.values(YT_MORNING_AT).map((t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))).sort((a, b) => a - b);
  for (let i = 1; i < m.length; i++) assert.ok(m[i] - m[i - 1] >= 30);
});
