// story/picture-gate.mjs + its use in story/render-story.mjs (owner, 2 Dec 2026: "ramayan wala image h hi nahi").
// Run: node --test scripts/picture-gate.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAIN_SHARE_MAX, plainGate } from '../story/picture-gate.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('the 1 Dec 2026 Ramayan Tathya 5 Short (every scene the plain stand-in) is stopped', () => {
  const need = [0, 1, 2, 3, 4, 5]; // 6 picture scenes + the end card
  const r = plainGate(need, () => true);
  assert.equal(r.ok, false);
  assert.match(r.why, /first picture/);
});

test('a plain first picture is never allowed; at most a third of the rest', () => {
  assert.equal(PLAIN_SHARE_MAX, 1 / 3);
  assert.equal(plainGate([0, 1, 2, 3, 4, 5], (i) => i === 0).ok, false);
  assert.equal(plainGate([0, 1, 2, 3, 4, 5], (i) => i === 4).ok, true);
  assert.equal(plainGate([0, 1, 2, 3, 4, 5], (i) => i === 4 || i === 5).ok, true);
  const three = plainGate([0, 1, 2, 3, 4, 5], (i) => i >= 3);
  assert.equal(three.ok, false);
  assert.match(three.why, /3 of 6 scenes have no picture/);
  // a 3-scene status loop: one plain stand-in (not the first) is the limit
  assert.equal(plainGate([0, 1, 2], (i) => i === 2).ok, true);
  assert.equal(plainGate([0, 1, 2], (i) => i >= 1).ok, false);
  // every picture made (the 1 Dec Lakshman nupur Short), or nothing needs one (all clips / real photos)
  assert.equal(plainGate([0, 1, 2, 3, 4, 5], () => false).ok, true);
  assert.equal(plainGate([], () => true).ok, true);
});

test('render-story runs the gate before the render and stops with exit 3 (nothing uploaded)', () => {
  const src = fs.readFileSync(path.join(ROOT, 'story', 'render-story.mjs'), 'utf8');
  const at = src.indexOf("import('./picture-gate.mjs')");
  assert.ok(at > 0);
  assert.ok(at > src.indexOf("process.argv.includes('--prepare')"), 'after the --prepare step (Kaggle frames come first)');
  assert.ok(at < src.indexOf('Still path (and fallback)'), 'before the scenes are rendered');
  assert.match(src.slice(at, at + 1800), /process\.exit\(3\)/); // after the deity check's plain-gate rescue (8 Dec 2026)
});

test('render-long runs the same gate after its images, before any clip is made', () => {
  const src = fs.readFileSync(path.join(ROOT, 'story', 'render-long.mjs'), 'utf8');
  const at = src.indexOf("import('./picture-gate.mjs')");
  assert.ok(at > 0);
  assert.ok(at > src.indexOf('await pool(spec.images, 3, image)'), 'after the pictures are made');
  assert.ok(at < src.indexOf('const clips = await pool('), 'before the scenes are rendered');
  assert.match(src.slice(at, at + 700), /process\.exit\(3\)/);
});
