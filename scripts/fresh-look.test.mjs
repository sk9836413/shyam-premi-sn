// No picture twice (scripts/fresh-look.mjs; owner, 23 Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { freshPrompt } from './fresh-look.mjs';
import { buildFamily, buildVariant, placements } from './status-engine.mjs';

const P = 'dark-complexioned Shri Krishna with a peacock feather and yellow pitambar gently teaching Arjun, no text';
const dirWith = (days) => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fresh-'));
  for (const x of days) fs.writeFileSync(path.join(d, `${x}-sawaal-x.json`), JSON.stringify({ scenes: [{ prompt: P }] }));
  return d;
};
test('a new prompt stays as written; a used one gets another composition each time', () => {
  assert.equal(freshPrompt(P, { slug: '2026-12-25-sawaal-y', dir: dirWith([]) }), P);
  const looks = [1, 2, 3, 4, 5].map((n) => freshPrompt(P, { slug: '2026-12-25-sawaal-y', dir: dirWith([...Array(n)].map((_, i) => `2026-12-${10 + i}`)) }));
  assert.equal(new Set(looks).size, 5);
  for (const l of looks) assert.ok(l.includes('peacock feather and yellow pitambar gently teaching Arjun'), l);
});
test('its own published file, old Shorts, the sheesh and the Dadi prompts do not change anything', () => {
  const d = dirWith(['2026-12-25']);
  fs.renameSync(path.join(d, '2026-12-25-sawaal-x.json'), path.join(d, '2026-12-25-sawaal-y.json'));
  assert.equal(freshPrompt(P, { slug: '2026-12-25-sawaal-y', dir: d }), P);
  assert.equal(freshPrompt(P, { slug: '2026-12-25-sawaal-y', dir: dirWith(['2026-09-01']) }), P);
  const s = 'Divine darshan of the divine Sheesh (head only, no body) of Shri Khatu Shyam ji';
  assert.equal(freshPrompt(s, { slug: '2026-12-25-evening-y', look: 2 }), s);
});
test('the Shorts of one festival never share a picture file', () => {
  const list = JSON.parse(fs.readFileSync('automation/festivals.json', 'utf8')).festivals;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fam-'));
  fs.mkdirSync(path.join(dir, 'images'));
  let checked = 0;
  for (const f of list.filter((x) => x.date >= '2026-12-25').slice(0, 12)) {
    const base = buildFamily(f);
    base.scenes.forEach((_, i) => fs.writeFileSync(path.join(dir, 'images', `${base.slug}-${i}.jpg`), 'x'));
    const used = placements([f]).flatMap((p) => buildVariant(base, p, { dir }).scenes.map((s) => s.image).filter(Boolean));
    assert.equal(new Set(used).size, used.length, `${f.key}: ${used.join(', ')}`);
    checked++;
  }
  assert.ok(checked > 3);
});
