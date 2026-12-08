// scripts/deity-looks.mjs + automation/deity-looks.json: the researched look of every deity, added to every picture
// prompt (owner, 8 Dec 2026: "bhagwan ke bare me research karo or sare images proper banwao"), and
// scripts/picture-library.mjs: earlier Shorts' pictures of the same deity, the source with no quota.
// Run: node --test scripts/deity-looks.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { writeCheck } from './deity-check.mjs';
import { deitiesIn, deityLooks, deityNever, deityPrompt } from './deity-looks.mjs';
import { LIBRARY_MAX, LIBRARY_SEED, keepPictures, libraryDir, libraryPicture, libraryPrompt, libraryWants, mainDeity } from './picture-library.mjs';

const { general, deities } = deityLooks();
const byKey = new Map(deities.map((d) => [d.key, d]));

describe('automation/deity-looks.json: one checked look per deity', () => {
  test('every deity has names, a short look, what never to draw and at least one source', () => {
    assert.ok(deities.length >= 30, `${deities.length} deities`);
    assert.ok(general.length >= 3);
    for (const d of deities) {
      assert.match(d.key, /^[a-z0-9-]+$/, d.key);
      assert.ok(d.names.length >= 1, d.key);
      assert.ok(d.look.split(/\s+/).length <= 70, `${d.key}: look too long`);
      assert.ok(Array.isArray(d.never), d.key);
      assert.ok((d.sources || []).some((u) => /^https:\/\//.test(u)), `${d.key}: no source`);
    }
    assert.equal(new Set(deities.map((d) => d.key)).size, deities.length);
  });
  test('no name points at two deities', () => {
    const seen = new Map();
    for (const d of deities) for (const n of d.names) {
      const k = n.toLowerCase().replace(/[\s-]+/g, ' ').trim();
      assert.ok(!seen.has(k) || seen.get(k) === d.key, `"${n}": ${seen.get(k)} and ${d.key}`);
      seen.set(k, d.key);
    }
  });
  test('the mistakes the models made on this channel are written down', () => {
    assert.match(byKey.get('hanuman').never.join(' '), /beard/i); // 6 Nov movie cast, 15 Nov veer Short
    assert.match(byKey.get('krishna').never.join(' '), /fair|pale/i); // 5 Nov Kaggle frame
    assert.match(byKey.get('krishna').look, /blue/i);
    assert.match(byKey.get('ram').look, /blue/i);
    assert.equal(byKey.get('vishnu').arms, 4); // 5 Nov: a 6-armed Vishnu
    assert.match(byKey.get('salasar-balaji').look, /beard|moustache|mustache/i); // the one Hanuman form with them
  });
});

describe('deitiesIn: which deities a prompt names', () => {
  test('whole names, any case, in prompt order', () => {
    assert.deepEqual(deitiesIn('dark blue-complexioned Shri Ram with a bow, Lakshman ji beside him and HANUMAN ji kneeling'), ['ram', 'lakshman', 'hanuman']);
  });
  test('a more exact form replaces the general one', () => {
    assert.deepEqual(deitiesIn('Bal Krishna dancing on the serpent'), ['bal-krishna']);
    assert.deepEqual(deitiesIn('Salasar Balaji, Hanuman ji of Salasar'), ['salasar-balaji']);
  });
  test('no false friends: Kali Yuga, Brahmacharini, Ramayan, Shivling vs Shiv', () => {
    assert.deepEqual(deitiesIn('the start of Kali Yuga, a dark sky'), []);
    assert.ok(!deitiesIn('Maa Brahmacharini with a rosary').includes('brahma'));
    assert.deepEqual(deitiesIn('an old palm-leaf manuscript of the Ramayan'), []);
    assert.deepEqual(deitiesIn('Maa Kali with a garland'), ['kali']);
  });
});

describe('deityPrompt: the look goes into the prompt once', () => {
  test('adds only the positive look (models draw what a prompt says no to); Khatu Shyam ji is left to the sheesh rule', () => {
    const p = deityPrompt('Hanuman ji flying with the mountain');
    assert.ok(p.startsWith('Hanuman ji flying with the mountain. Iconography: '));
    assert.ok(p.includes(byKey.get('hanuman').look));
    assert.match(p, /clean-shaven/);
    assert.doesNotMatch(p, /never|beard/i);
    assert.equal(deityPrompt('a brass diya on a wooden stand'), 'a brass diya on a wooden stand');
    assert.equal(deityPrompt('Khatu Shyam ji sheesh darshan'), 'Khatu Shyam ji sheesh darshan');
  });
  test('two deities in one scene: each keeps its own colour', () => {
    const p = deityPrompt('Shri Krishna and Radha rani in Vrindavan');
    assert.ok(p.includes(byKey.get('krishna').look) && p.includes(byKey.get('radha').look));
    assert.ok(!p.includes(byKey.get('bal-krishna').look));
    assert.match(deityNever('Shri Krishna and Radha rani').join(' '), /fair/);
  });
  test('idempotent (frames.mjs and scripts/flux.mjs both call it)', () => {
    const once = deityPrompt('Shri Krishna and Radha rani in Vrindavan');
    assert.equal(deityPrompt(once), once);
  });
});

describe('picture library: a picture source with no quota, never another deity', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'lib-'));
  // every picture here passed the deity look check alone (scripts/deity-check.test.mjs tests the ones that did not)
  const jpg = (name) => { const f = path.join(root, name); fs.writeFileSync(f, Buffer.alloc(30e3, 1)); writeCheck(f, { checked: true, ok: true, problems: [], others: 0 }); return f; };
  test('keeps only pictures of ONE deity, at most LIBRARY_MAX a deity', () => {
    const items = [
      { i: 0, file: jpg('a.jpg'), prompt: 'Shri Ram smiling, yellow pitambar' },
      { i: 1, file: jpg('b.jpg'), prompt: 'Shri Ram and Hanuman ji embracing' },
      { i: 2, file: jpg('c.jpg'), prompt: 'a leaf bowl of ber beside a diya' },
      ...[3, 4, 5, 6, 7].map((i) => ({ i, file: jpg(`r${i}.jpg`), prompt: `Shri Ram in the forest ${i}` })),
    ];
    const kept = keepPictures(items, { slug: 's1', root });
    assert.equal(kept.length, LIBRARY_MAX);
    assert.ok(kept.every((f) => path.basename(path.dirname(f)) === 'deity-ram'));
    assert.ok(!fs.existsSync(libraryDir('hanuman', root)));
  });
  test('a scene gets its own deity, a scene with no deity the Short\'s main deity, else nothing', () => {
    const spec = { scenes: [{ prompt: 'elderly Shabari sweeping the path' }, { prompt: 'Shri Ram eating ber' }, { prompt: 'Shri Ram smiling' }] };
    assert.equal(mainDeity(spec), 'ram');
    assert.equal(libraryPicture(spec, 'Shri Ram smiling', 0, root).source, 'library:ram');
    assert.equal(libraryPicture(spec, 'elderly Shabari sweeping the path', 1, root).source, 'library:ram');
    assert.equal(libraryPicture(spec, 'Hanuman ji flying', 0, root), null); // never Ram for a Hanuman scene
    assert.equal(libraryPicture({ scenes: [] }, 'a diya', 0, root), null);
  });
  test('the photo topup seeds main deities with too few pictures', () => {
    assert.ok(LIBRARY_SEED.every((k) => byKey.has(k)), LIBRARY_SEED.filter((k) => !byKey.has(k)).join(','));
    assert.ok(!libraryWants(root).includes('ram')); // 4 pictures already
    assert.ok(libraryWants(root).includes('krishna'));
    assert.match(libraryPrompt('hanuman'), /Hanuman/);
  });
  test.after?.(() => fs.rmSync(root, { recursive: true, force: true }));
});
