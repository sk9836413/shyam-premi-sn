// scripts/deity-check.mjs: the vision check of every deity picture (owner, 8 Dec 2026: "sare images proper banwao").
// Run: node --test scripts/deity-check.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkOn, checkPictures, checkedDeities, readCheck, redoPrompt, rejected, retries, verifiedFlux, writeCheck } from './deity-check.mjs';
import { deityPrompt } from './deity-looks.mjs';
import { keepPictures, libraryDir } from './picture-library.mjs';

const env = { GEMINI_API_KEY: 'test-key', SPS_VISION_MODELS: 'm1,m2', SPS_VISION_WAITS: '1' };
const noWait = async () => {};
const same = (b) => b; // no ffmpeg in the unit tests
const img = Buffer.alloc(30e3, 7);
// A fake Gemini: answers[k] is the k-th reply ({ status, body } or the pictures array).
function gemini(answers) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body), key: init.headers['x-goog-api-key'] });
    const a = answers[Math.min(calls.length - 1, answers.length - 1)];
    if (a.status) return { ok: false, status: a.status, json: async () => a.body || { error: { message: 'busy' } } };
    return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify({ pictures: a }) }] } }] }) };
  };
  return { fetchImpl, calls };
}

describe('which pictures are checked', () => {
  test('deities with a never list, not Khatu Shyam ji (the sheesh rule), not the looks themselves', () => {
    assert.deepEqual(checkedDeities('Hanuman ji flying with the mountain').map((d) => d.key), ['hanuman']);
    assert.deepEqual(checkedDeities('a brass diya on a wooden stand'), []);
    assert.deepEqual(checkedDeities('Khatu Shyam ji sheesh darshan'), []);
    assert.deepEqual(checkedDeities(deityPrompt('Shri Krishna and Radha rani in Vrindavan')).map((d) => d.key), ['krishna', 'radha']);
  });
  test('off switch: DEITY_CHECK=off', () => {
    assert.equal(checkOn({}), true);
    assert.equal(checkOn({ SPS_DEITY_CHECK: 'off' }), false);
    assert.equal(retries({}), 2);
  });
  test('a second try puts the look first and keeps the scene and style', () => {
    const p = `${deityPrompt('Hanuman ji standing on a hill at dusk')}. 3D animated film style`;
    const r = redoPrompt(p);
    assert.ok(r.startsWith('Exact traditional iconography: Hanuman ji: vanara monkey face'));
    assert.ok(r.endsWith(p));
  });
});

describe('checkPictures', () => {
  test('a bearded Hanuman fails, a right one passes; the key goes in a header; 4 pictures per request', async () => {
    const g = gemini([[
      { n: 1, others: 0, deities: [{ key: 'hanuman', visible: true, problems: ['human beard', 'fully human face'] }] },
      { n: 2, others: 0, deities: [{ key: 'hanuman', visible: true, problems: [] }] },
    ]]);
    const r = await checkPictures([{ id: 'a', image: img, prompt: 'Hanuman ji with a gada' }, { id: 'b', image: img, prompt: 'Hanuman ji with a gada' }],
      { env, fetchImpl: g.fetchImpl, wait: noWait, shrink: same });
    assert.equal(g.calls.length, 1);
    assert.equal(g.calls[0].key, 'test-key');
    assert.ok(!g.calls[0].url.includes('test-key'));
    assert.deepEqual(r.get('a').problems, ['hanuman: human beard', 'hanuman: fully human face']);
    assert.equal(r.get('a').ok, false);
    assert.equal(r.get('b').ok, true);
    assert.equal(r.get('b').checked, true);
    const text = g.calls[0].body.contents[0].parts.map((p) => p.text || '').join('\n');
    assert.match(text, /human beard/); // the never list is what the model looks for
    assert.match(text, /clean-shaven/); // and the right look
  });
  test('busy (503): waits and asks again, then the next model; a deity not visible is no problem', async () => {
    const g = gemini([{ status: 503 }, { status: 503 }, [{ n: 1, others: 2, deities: [{ key: 'krishna', visible: false, problems: ['fair skin'] }] }]]);
    const r = (await checkPictures([{ id: 'x', image: img, prompt: 'Shri Krishna in the chariot' }], { env, fetchImpl: g.fetchImpl, wait: noWait, shrink: same })).get('x');
    assert.deepEqual(g.calls.map((c) => c.url.match(/models\/(\w+):/)[1]), ['m1', 'm1', 'm2']);
    assert.equal(r.ok, true);
    assert.equal(r.others, 2);
  });
  test('never throws: no key, every model down, a picture with no deity', async () => {
    const down = gemini([{ status: 503 }]);
    const r = await checkPictures([{ id: 'x', image: img, prompt: 'Hanuman ji' }, { id: 'y', image: img, prompt: 'a diya' }],
      { env, fetchImpl: down.fetchImpl, wait: noWait, shrink: same });
    assert.deepEqual([r.get('x').checked, r.get('x').ok], [false, true]);
    assert.match(r.get('y').why, /no deity/);
    const nokey = await checkPictures([{ id: 'x', image: img, prompt: 'Hanuman ji' }], { env: { HOME: os.tmpdir(), USERPROFILE: os.tmpdir() }, fetchImpl: down.fetchImpl, wait: noWait, shrink: same });
    assert.equal(nokey.get('x').checked, false);
  });
  test('a spent daily quota goes straight to the next model', async () => {
    const g = gemini([{ status: 429, body: { error: { message: 'quota', details: [{ quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' }] } } },
      [{ n: 1, others: 0, deities: [{ key: 'hanuman', visible: true, problems: [] }] }]]);
    await checkPictures([{ id: 'x', image: img, prompt: 'Hanuman ji' }], { env, fetchImpl: g.fetchImpl, wait: noWait, shrink: same });
    assert.deepEqual(g.calls.map((c) => c.url.match(/models\/(\w+):/)[1]), ['m1', 'm2']);
  });
});

describe('verifiedFlux: a wrong picture is made again', () => {
  const flux = (models) => { let k = 0; return async () => ({ image: Buffer.from(`pic${k}`), model: models[k++] || 'klein', neurons: 209 }); };
  const checks = (oks) => { let k = 0; return async () => { const ok = oks[k++]; return { checked: true, ok, problems: ok ? [] : ['hanuman: human beard'], others: 0 }; }; };
  test('fails once, passes the second time: the second picture, both tries counted', async () => {
    const got = await verifiedFlux('Hanuman ji with a gada', { flux: flux(['klein', 'klein']), check: checks([false, true]), env: {} });
    assert.equal(got.image.toString(), 'pic1');
    assert.equal(got.neurons, 418);
    assert.equal(got.tries, 2);
    assert.equal(got.check.ok, true);
  });
  test('stops at the retries, and when the budget says no', async () => {
    const all = await verifiedFlux('Hanuman ji', { flux: flux([]), check: checks([false, false, false, false]), env: { SPS_DEITY_RETRIES: '2' } });
    assert.equal(all.tries, 3);
    assert.equal(all.check.ok, false);
    const poor = await verifiedFlux('Hanuman ji', { flux: flux([]), check: checks([false, true]), env: {}, canSpend: () => false });
    assert.equal(poor.tries, 1);
    assert.equal(poor.check.ok, false);
  });
  test('no deity, or the check off: one picture, no check', async () => {
    const a = await verifiedFlux('a diya on a ghat', { flux: flux([]), check: checks([false]), env: {} });
    assert.equal(a.check, null);
    const b = await verifiedFlux('Hanuman ji', { flux: flux([]), check: checks([false]), env: { SPS_DEITY_CHECK: 'off' } });
    assert.equal(b.check, null);
  });
});

describe('the result next to the picture, and the library', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dc-'));
  const pic = (name, check) => { const f = path.join(root, name); fs.writeFileSync(f, img); if (check) writeCheck(f, check); return f; };
  test('readCheck / rejected', () => {
    const f = pic('a.jpg', { checked: true, ok: false, problems: ['hanuman: human beard'] });
    assert.equal(rejected(f), true);
    assert.equal(readCheck(f).problems[0], 'hanuman: human beard');
    assert.equal(rejected(pic('b.jpg')), false);
  });
  test('the library keeps only checked, right pictures of the deity alone', () => {
    const items = [
      { i: 0, file: pic('s0.jpg', { checked: true, ok: false, problems: ['hanuman: human beard'], others: 0 }), prompt: 'Hanuman ji with a gada' },
      { i: 1, file: pic('s1.jpg', { checked: false, ok: true, why: 'busy' }), prompt: 'Hanuman ji with a gada' },
      { i: 2, file: pic('s2.jpg', { checked: true, ok: true, problems: [], others: 1, visible: ['hanuman'] }), prompt: 'Hanuman ji and Vibhishan' },
      { i: 3, file: pic('s3.jpg', { checked: true, ok: true, problems: [], others: 0, visible: ['hanuman'] }), prompt: 'Hanuman ji with a gada' },
      { i: 4, file: pic('s4.jpg'), prompt: 'Hanuman ji with a gada' },
    ];
    const kept = keepPictures(items, { slug: 't', root });
    assert.deepEqual(kept.map((f) => path.basename(f)), ['t-3.jpg']);
    assert.equal(path.dirname(kept[0]), libraryDir('hanuman', root));
  });
  test.after?.(() => fs.rmSync(root, { recursive: true, force: true }));
});
