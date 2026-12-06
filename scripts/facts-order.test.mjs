// The order in which the facts job makes its Shorts (fix of 6 Dec 2026): the 6 Dec kahani Short was never made because
// the fixed order jab -> facts -> kahani let a failed Ramayan Short take both facts-job runs of the day. Now a slot that
// failed the pronunciation gate waits behind the fresh ones, then the earliest public time goes first.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadInputs } from './day-plan.mjs';
import { factsDue, slotSkips, TOPICS_FILE } from './facts.mjs';
import { loadSeries as jabSeries, SERIES_FILE as JAB_FILE } from './jab-series.mjs';
import { loadSeries as kahaniSeries, SERIES_FILE as KAHANI_FILE } from './kahani-series.mjs';

const tmpRoot = () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'facts-order-'));
  fs.mkdirSync(path.join(d, 'automation'), { recursive: true });
  fs.mkdirSync(path.join(d, 'story/facts'), { recursive: true });
  for (const f of [JAB_FILE, KAHANI_FILE, TOPICS_FILE, 'automation/ramayan-series.md']) if (fs.existsSync(f)) fs.copyFileSync(f, path.join(d, f));
  fs.writeFileSync(path.join(d, 'automation/log.md'), '2026-12-07 | jab | 2026-12-07-jab-01-bhim-hanuman-poonch | Hanuman ji | x\n');
  fs.writeFileSync(path.join(d, 'automation/published.md'), '');
  return d;
};
const inputs = () => {
  const i = loadInputs('.');
  const j = jabSeries('.'); const k = kahaniSeries('.');
  i.jab = { on: true, total: j.length, done: 0, left: j.length, next: j[0], logged: new Set(['2026-12-07']) };
  i.kahani = { on: true, total: k.length, done: 0, left: k.length, next: k[0], logged: new Set() };
  return i;
};
const NOW = Date.parse('2026-12-06T16:40:00Z'); // 22:10 IST: tomorrow's Shorts

describe('facts job order', () => {
  test('6 Dec 2026 case: jab made, kahani (13:00) goes before facts (17:00)', () => {
    const d = tmpRoot();
    const r = factsDue({ root: d, today: '2026-12-06', now: NOW, inputs: inputs() });
    assert.equal(r.slot, 'kahani');
    assert.equal(r.release, '2026-12-07');
    assert.equal(r.skips, 0);
  });
  test('a slot that failed the gate waits behind a fresh one', () => {
    const d = tmpRoot();
    fs.writeFileSync(path.join(d, 'automation/published.md'), '- 2026-12-07-kahani-02-x | skipped: pronunciation gate (a)\n');
    const r = factsDue({ root: d, today: '2026-12-06', now: NOW, inputs: inputs() });
    assert.equal(r.slot, 'facts');
    assert.equal(r.skips, 0);
    // the facts Short failed once too: back to the earliest public time
    fs.appendFileSync(path.join(d, 'automation/published.md'), '- 2026-12-07-facts-ramayan-10-x | skipped: pronunciation gate (b)\n');
    const s = factsDue({ root: d, today: '2026-12-06', now: NOW, inputs: inputs() });
    assert.equal(s.slot, 'kahani');
    assert.equal(s.skips, 1);
  });
  test('kahani logged: the facts Short is next; both logged: nothing', () => {
    const d = tmpRoot();
    fs.appendFileSync(path.join(d, 'automation/log.md'), '2026-12-07 | kahani | 2026-12-07-kahani-02-x | x | x\n');
    assert.equal(factsDue({ root: d, today: '2026-12-06', now: NOW, inputs: inputs() }).slot, 'facts');
    fs.appendFileSync(path.join(d, 'automation/log.md'), '2026-12-07 | facts | 2026-12-07-facts-x | x | x\n');
    assert.equal(factsDue({ root: d, today: '2026-12-06', now: NOW, inputs: inputs() }).mode, 'none');
  });
  test('slotSkips counts only that day and slot', () => {
    const pub = ['- 2026-12-07-jab-01-a | skipped: x', '- 2026-12-07-kahani-02-b | skipped: y', '- 2026-12-07-kahani-02-b | skipped: z',
      '- 2026-12-08-kahani-03-c | skipped: w', '- 2026-12-07-facts-ramayan-10 | youtube: u'].join('\n');
    assert.equal(slotSkips(pub, '2026-12-07', 'jab'), 1);
    assert.equal(slotSkips(pub, '2026-12-07', 'kahani'), 2);
    assert.equal(slotSkips(pub, '2026-12-07', 'facts'), 0);
  });
});
