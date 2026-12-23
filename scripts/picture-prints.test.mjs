// No photo or video twice (scripts/picture-prints.mjs; owner, 23 Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { distance, knownPrints, printGate, printOf, seenIn } from './picture-prints.mjs';

const FF = [process.env.FFMPEG_PATH, 'E:/tools/ffmpeg/bin/ffmpeg.exe'].find((p) => p && fs.existsSync(p)) || 'ffmpeg';
const skip = spawnSync(FF, ['-version']).status !== 0 && 'no ffmpeg';
const bank = 'brand/photo-bank/khatu';
const pics = fs.existsSync(bank) ? fs.readdirSync(bank).filter((f) => /\.jpe?g$/i.test(f)).map((f) => `${bank}/${f}`) : [];
test('a resized, recoloured, re-encoded copy has the same print; other pictures do not', { skip: skip || pics.length < 2 }, () => {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'pp-')), 'copy.jpg');
  spawnSync(FF, ['-v', 'error', '-y', '-i', pics[0], '-vf', 'scale=700:-2,eq=brightness=0.04:saturation=1.2', '-q:v', '9', out]);
  assert.ok(distance(printOf(pics[0], FF), printOf(out, FF)) <= 5);
  assert.ok(distance(printOf(pics[0], FF), printOf(pics[1], FF)) > 8);
});
test('the gate: a repeat shows one of the new pictures; mostly repeats stop the Short', () => {
  const known = [{ print: 'ffffffff00000000', slug: 'old' }];
  const [a, b] = ['0123456789abcdef', 'fedcba9876543210'];
  assert.equal(seenIn('ffffffff00000001', known), 'old');
  assert.equal(seenIn(null, known), null);
  const g = printGate([{ i: 0, print: a }, { i: 1, print: 'ffffffff00000000' }, { i: 2, print: b }], known);
  assert.equal(g.ok, true);
  assert.deepEqual(g.swap, { 1: 0 });
  assert.equal(printGate([{ i: 0, print: a }, { i: 1, print: 'ffffffff00000000' }, { i: 2, print: 'ffffffff00000000' }], known).ok, false);
  assert.equal(printGate([{ i: 0, print: a }], known).repeats.length, 0);
});
test('earlier Shorts are read from their specs, never the Short itself or its trial', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pub-'));
  const put = (s, p) => fs.writeFileSync(path.join(dir, `${s}.json`), JSON.stringify({ picture_prints: [p] }));
  put('a', '00'); put('b', '01'); put('b-trial', '02');
  assert.deepEqual(knownPrints('b', { dir, ledger: 'none' }).map((x) => x.slug), ['a']);
});
