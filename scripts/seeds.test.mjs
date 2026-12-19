// scripts/seeds.mjs + the weekly day-status variety (owner, 19 Dec 2026: "sare image repeat hona band karo").
import assert from 'node:assert/strict';
import test from 'node:test';
import { seedFor } from './seeds.mjs';
import { dayStatus, weeklyScene } from './status-engine.mjs';

test('picture seeds differ per Short and per picture, and repeat for a re-run of the same Short', () => {
  assert.equal(seedFor('2026-12-19-morning-shanivar-shani-dev', 1), seedFor('2026-12-19-morning-shanivar-shani-dev', 1));
  assert.notEqual(seedFor('2026-12-19-morning-shanivar-shani-dev', 1), seedFor('2026-12-26-morning-shanivar-shani-dev', 1));
  assert.notEqual(seedFor('x', 0), seedFor('x', 1));
  for (const s of ['a', 'b', '2026-12-19-x']) { const v = seedFor(s, 3); assert.ok(Number.isInteger(v) && v >= 1 && v < 2 ** 31); }
});

test('a weekday day status never repeats last week\'s picture prompts', () => {
  const p = (d) => dayStatus(d).scenes.filter((s) => s.prompt).map((s) => s.prompt);
  for (let d = Date.parse('2026-12-19'); d < Date.parse('2027-12-19'); d += 864e5) {
    const a = new Date(d).toISOString().slice(0, 10), b = new Date(d + 7 * 864e5).toISOString().slice(0, 10);
    const pb = p(b);
    for (const x of p(a)) assert.ok(!pb.includes(x), `${a} and ${b} share a picture prompt: ${x.slice(0, 80)}`);
  }
});

test('weekly variety keeps a scene\'s own time of day and flowers', () => {
  const s = weeklyScene({ prompt: 'A diya under a peepal tree on a Saturday evening, blue flowers offered, twilight' }, '2026-12-19', 2);
  assert.ok(!/sunrise|morning light|aarti|lamp light at dusk|diffused/i.test(s.prompt.split('twilight')[1]), s.prompt);
  assert.ok(!/marigold|jasmine|rose petals/i.test(s.prompt), s.prompt);
  assert.equal(weeklyScene({ endcard: true }, '2026-12-19', 0).prompt, undefined);
});
