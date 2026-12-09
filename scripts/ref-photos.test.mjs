// scripts/ref-photos.mjs + scripts/flux.mjs reference path + media-deploy/worker.js `images`: temple / murti pictures
// made by FLUX.2 klein 4B from a licence-checked real photo (owner, 9 Dec 2026; repo variable REF_PHOTOS, default OFF).
// Run: node --test scripts/ref-photos.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { neuronsFor, workersFlux } from './flux.mjs';
import { aiDisclosure } from './ai-disclosure.mjs';
import { writeCheck } from './deity-check.mjs';
import { keepPictures } from './picture-library.mjs';
import { FOOTAGE } from './real-photos.mjs';
import { productionWindow } from './ref-photo-test.mjs';
import { NEVER_TEMPLES, REF_MAX, clearRef, neverRef, readRef, refCredit, refLabel, refList, refPhotoFor, refPhotosOn, refPrompt,
  refRecord, sceneKind, shrinkRef, templeIn, writeRef } from './ref-photos.mjs';
import worker from '../media-deploy/worker.js';

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'refphotos-'));
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(3000, 7)]);
const KEDAR = 'Kedarnath temple at dawn after fresh snow, brass diyas on the stone steps';
const GANESH = 'Darshan of the Moti Dungri Ganesh ji murti in his golden sanctum, brass aarti diyas';

describe('the switch: repo variable REF_PHOTOS -> SPS_REF_PHOTOS, default OFF', () => {
  test('unset, empty, off or anything else = off; on / 1 / true / yes = on', () => {
    for (const v of [undefined, '', 'off', 'no', '0', 'false', 'maybe']) assert.equal(refPhotosOn({ SPS_REF_PHOTOS: v }), false, String(v));
    for (const v of ['on', 'ON', '1', 'true', 'yes', ' on ']) assert.equal(refPhotosOn({ SPS_REF_PHOTOS: v }), true, v);
    assert.equal(refPhotosOn({}), false);
  });
});

describe('never Khatu Shyam ji / Barbarik, the owner\'s pandal stills or a sati temple', () => {
  test('temples and prompts are refused, whatever the list says', () => {
    for (const s of ['khatu-shyam-mandir', 'khatu-shyam', 'shyam-baba-pandal-darshan', 'rani-sati-dadi', 'rani-sati', 'dhandhan-sati-dadi']) assert.ok(neverRef('a temple at dawn', s), s);
    for (const p of ['Khatu Shyam ji temple at dawn', 'Shyam Baba darshan in the temple', 'Barbarik offering his head', 'the sheesh in the sanctum',
      'Rani Sati Dadi mandir facade', 'Dhandhan Dadi temple']) assert.ok(neverRef(p, 'kedarnath'), p);
    assert.ok(!neverRef(KEDAR, 'kedarnath'));
    assert.ok(NEVER_TEMPLES.has('khatu-shyam-mandir'));
    assert.equal(refPhotoFor('Khatu Shyam ji temple at dawn', { temple: 'khatu-shyam-mandir' }), null);
    assert.equal(refPhotoFor('A multi-storey Shekhawati temple facade at dawn', { temple: 'rani-sati-dadi' }), null);
    assert.equal(refPhotoFor(`${KEDAR}, Shyam Baba darshan`, { temple: 'kedarnath' }), null);
  });
  test('footage/ref-photos.json lists none of them', () => {
    for (const slug of Object.keys(refList())) assert.ok(!NEVER_TEMPLES.has(slug) && !/khatu|shyam|sati|dadi/.test(slug), slug);
  });
});

describe('what the scene shows picks the kind of photo', () => {
  test('murti / interior / exterior / none; the deity look text is not read', () => {
    assert.equal(sceneKind(GANESH), 'murti');
    assert.equal(sceneKind('The Jakhu Hanuman statue above the forest'), 'murti');
    assert.equal(sceneKind('The carved pillars of the hall inside the temple'), 'interior');
    assert.equal(sceneKind(KEDAR), 'exterior');
    assert.equal(sceneKind('Close-up of devotee hands holding a diya in front of the temple'), null);
    assert.equal(sceneKind('Shri Krishna eating saag in Vidur\'s hut'), null);
    assert.equal(sceneKind('Hanuman ji in the forest. Iconography: gold crown, temple mace'), null);
  });
});

describe('footage/ref-photos.json: looked-at, licence-checked photos only', () => {
  test('every listed photo exists, passes the licence rules (CC0 / PD / CC BY, named author) and has a known kind', () => {
    const list = refList();
    assert.ok(Object.keys(list).length >= 3);
    for (const [slug, e] of Object.entries(list)) for (const [f, kind] of Object.entries(e.photos)) {
      assert.ok(['exterior', 'interior', 'murti'].includes(kind), `${slug}/${f}: ${kind}`);
      const lic = JSON.parse(fs.readFileSync(path.join(FOOTAGE, slug, f.replace(/\.jpg$/, '.licence.json')), 'utf8'));
      assert.ok(fs.existsSync(path.join(FOOTAGE, slug, f)), `${slug}/${f}`);
      assert.match(lic.licence, /^(CC0|Public Domain|CC BY( \d(\.\d)?)?)$/, `${slug}/${f}`);
      assert.ok(lic.author && /^(Wikimedia Commons|Openverse\/)/.test(lic.source), `${slug}/${f}`);
    }
  });
  test('a temple scene gets that temple\'s exterior photo, with its licence record', () => {
    const r = refPhotoFor(KEDAR, { temple: 'kedarnath' });
    assert.equal(r.slug, 'kedarnath');
    assert.equal(r.kind, 'exterior');
    assert.match(r.rel, /^footage\/kedarnath\/commons-.*\.jpg$/);
    assert.ok(r.author && r.licence && r.url);
    assert.deepEqual(refPhotoFor(KEDAR, { temple: 'kedarnath' }), r, 'the same scene always gets the same photo');
    assert.equal(refPhotoFor(KEDAR, { temple: 'kedarnath-jyotirlinga' }).slug, 'kedarnath', 'an alias works');
  });
  test('without a spec temple: the one listed temple the prompt names', () => {
    assert.equal(templeIn(KEDAR), 'kedarnath');
    assert.equal(refPhotoFor(KEDAR).slug, 'kedarnath');
    assert.equal(templeIn('A Himalayan temple at dawn'), null);
    assert.equal(templeIn('Kedarnath and Somnath temples'), null, 'two temples: none');
  });
  test('no photo of that kind, a close-up, a story scene or an unlisted temple: no reference', () => {
    assert.equal(refPhotoFor('The Shivling inside the sanctum with bel leaves', { temple: 'kedarnath' }), null); // no murti photo listed
    assert.equal(refPhotoFor('Close-up of hands lighting a diya at Kedarnath temple', { temple: 'kedarnath' }), null);
    assert.equal(refPhotoFor('Shri Krishna eating saag in Vidur\'s hut', { temple: 'kedarnath' }), null);
    assert.equal(refPhotoFor('Salasar Balaji temple at dawn', { temple: 'salasar-balaji' }), null);
  });
  test('a murti photo only under a scene of that deity (or none)', () => {
    const r = refPhotoFor(GANESH, { temple: 'moti-dungri-ganesh' });
    assert.equal(r.kind, 'murti');
    assert.match(r.licence, /^CC BY/);
    assert.equal(refPhotoFor('Hanuman ji murti in the sanctum', { temple: 'moti-dungri-ganesh' }), null);
    assert.equal(refPhotoFor('The murti in the sanctum with diyas', { temple: 'moti-dungri-ganesh' }).kind, 'murti');
  });
  test('a listed photo whose licence fails (SA, own, no author, no sidecar) is never used', () => {
    const root = tmp();
    fs.writeFileSync(path.join(root, 'ref-photos.json'), JSON.stringify({ kedarnath: { photos: { 'a.jpg': 'exterior', 'b.jpg': 'exterior', 'c.jpg': 'exterior', 'd.jpg': 'exterior', 'e.jpg': 'exterior' } } }));
    const dir = path.join(root, 'kedarnath');
    fs.mkdirSync(dir);
    const lic = (f, l) => { fs.writeFileSync(path.join(dir, f), JPG); if (l) fs.writeFileSync(path.join(dir, f.replace('.jpg', '.licence.json')), JSON.stringify(l)); };
    lic('a.jpg', { source: 'Wikimedia Commons', author: 'A', licence: 'CC BY-SA 4.0' });
    lic('b.jpg', { source: 'own', author: 'Owner', licence: 'own' });
    lic('c.jpg', { source: 'Wikimedia Commons', licence: 'CC0' });
    lic('d.jpg', null);
    assert.equal(refPhotoFor(KEDAR, { temple: 'kedarnath', root }), null);
    lic('e.jpg', { source: 'Wikimedia Commons', author: 'E', licence: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:E.jpg' });
    assert.equal(path.basename(refPhotoFor(KEDAR, { temple: 'kedarnath', root }).file), 'e.jpg');
    fs.rmSync(root, { recursive: true, force: true });
  });
});

describe('the prompt, the photo sent, the credit', () => {
  test('the reference comes first and names image 0; the scene follows unchanged', () => {
    const p = refPrompt(KEDAR, { kind: 'exterior', name: 'Kedarnath' });
    assert.match(p, /^Image 0 is a real photograph of Kedarnath\./);
    assert.ok(p.endsWith(KEDAR));
    assert.match(refPrompt(GANESH, { kind: 'murti', name: 'Moti Dungri Ganesh ji' }), /murti at Moti Dungri Ganesh ji.*same face, form/);
  });
  test('the photo is sent as a JPEG inside 496 x 496 (Workers AI: under 512 x 512)', { skip: spawnSync(process.env.FFMPEG_PATH || 'ffmpeg', ['-version']).status !== 0 && 'no ffmpeg' }, () => {
    const r = refPhotoFor(KEDAR, { temple: 'kedarnath' });
    const b = shrinkRef(r.file);
    assert.ok(b && b[0] === 0xff && b[1] === 0xd8);
    const f = path.join(tmp(), 'x.jpg');
    fs.writeFileSync(f, b);
    const [w, h] = spawnSync((process.env.FFMPEG_PATH || 'ffmpeg').replace(/ffmpeg(\.exe)?$/, 'ffprobe$1'), ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout.trim().split(',').map(Number);
    assert.ok(w <= REF_MAX && h <= REF_MAX && Math.max(w, h) === REF_MAX, `${w}x${h}`);
    assert.equal(shrinkRef(path.join(os.tmpdir(), 'no-such-photo.jpg')), null);
  });
  test('credit: the author, the licence, the file page and that the AI changed it; on screen ASCII only, never "Asli photo"', () => {
    const r = refPhotoFor(GANESH, { temple: 'moti-dungri-ganesh' });
    const c = refCredit(r);
    assert.match(c, /^AI chitra \(sanketik\), asli photo par adharit \(AI se badla gaya\): Photo: .+, CC BY 4\.0, via Wikimedia Commons \(https:\/\/commons\.wikimedia\.org\/wiki\/File:.+\)$/);
    assert.equal(refLabel({ author: 'Kanhaiyalal Chouhan' }), 'AI chitra, photo: Kanhaiyalal Chouhan');
    assert.equal(refLabel({ author: 'कन्हैयालाल' }), 'AI chitra, photo credit: description');
    assert.doesNotMatch(refLabel(r), /asli/i);
  });
  test('the sidecar keeps the licence record (no absolute path) and is cleared again', () => {
    const img = path.join(tmp(), 'p.jpg');
    fs.writeFileSync(img, JPG);
    const rec = refRecord(refPhotoFor(KEDAR, { temple: 'kedarnath' }), { model: 'flux-2-klein-4b' });
    assert.equal(rec.file, undefined);
    assert.equal(rec.ai, true);
    writeRef(img, rec);
    assert.deepEqual(readRef(img), rec);
    clearRef(img);
    assert.equal(readRef(img), null);
  });
});

// ---- scripts/flux.mjs ---------------------------------------------------------------------------------------------
const okAnswer = (refs) => ({ status: 200, json: async () => ({ success: true, result: { image: Buffer.from('jpg').toString('base64'), ...(refs ? { refs } : {}) } }) });
const failAnswer = (msg, status = 502) => ({ status, json: async () => ({ success: false, errors: [msg] }) });
async function withFetch(answers, fn) {
  const real = globalThis.fetch;
  const bodies = [];
  globalThis.fetch = async (url, init) => { bodies.push(JSON.parse(init.body)); return answers[bodies.length - 1]; };
  try { return await fn(bodies); } finally { globalThis.fetch = real; }
}
let n = 0;
const opts = (extra = {}) => ({ url: `https://media-${++n}.invalid`, token: 't', order: ['klein', 'schnell'], env: { SPS_REF_PHOTOS: 'on' },
  shrink: () => JPG, refs: { temple: 'kedarnath' }, ...extra });

describe('workersFlux with a reference photo: klein + photo, then today\'s path', () => {
  test('switch off (the default): the request is exactly today\'s, refs or not', async () => {
    await withFetch([okAnswer()], async (bodies) => {
      const got = await workersFlux(KEDAR, opts({ env: {} }));
      assert.deepEqual(bodies, [{ prompt: KEDAR, model: 'flux-2-klein-4b', width: 1024, height: 1024 }]);
      assert.equal(got.ref, undefined);
      assert.equal(got.neurons, 209);
    });
  });
  test('a caller that does not credit photos (no refs) never sends one', async () => {
    await withFetch([okAnswer()], async (bodies) => {
      await workersFlux(KEDAR, opts({ refs: null }));
      assert.equal(bodies[0].images, undefined);
    });
  });
  test('on: the photo goes as images[0] with the reference prompt; the Worker\'s refs: 1 = a picture made from it', async () => {
    await withFetch([okAnswer(1)], async (bodies) => {
      const got = await workersFlux(KEDAR, opts());
      assert.equal(bodies.length, 1);
      assert.deepEqual(bodies[0].images, [JPG.toString('base64')]);
      assert.match(bodies[0].prompt, /^Image 0 is a real photograph of Kedarnath\..*The picture: Kedarnath temple at dawn/);
      assert.equal(bodies[0].model, 'flux-2-klein-4b');
      assert.equal(got.model, 'klein');
      assert.equal(got.ref.slug, 'kedarnath');
      assert.equal(got.ref.file, undefined);
      assert.match(got.ref.rel, /^footage\/kedarnath\//);
      assert.equal(got.neurons, 220, '209 + one input tile counted twice');
    });
  });
  test('klein + photo fails (3030 flagged, 5xx, a size error): today\'s klein, then schnell', async () => {
    await withFetch([failAnswer('3030: flagged'), okAnswer()], async (bodies) => {
      const got = await workersFlux(KEDAR, opts());
      assert.equal(got.ref, undefined);
      assert.equal(bodies.length, 2);
      assert.equal(bodies[1].images, undefined);
      assert.equal(bodies[1].prompt, KEDAR);
      assert.match(got.tried[0], /\+ reference photo/);
    });
    await withFetch([failAnswer('5xx'), failAnswer('5xx'), okAnswer()], async (bodies) => {
      const got = await workersFlux(KEDAR, opts());
      assert.equal(got.model, 'schnell');
      assert.deepEqual(bodies[2], { prompt: KEDAR, steps: 4 });
    });
  });
  test('4006 on the photo request: no second Workers AI call (err.exhausted, as today)', async () => {
    await withFetch([failAnswer('4006: daily free allocation of 10,000 neurons', 429), okAnswer()], async (bodies) => {
      await assert.rejects(workersFlux(KEDAR, opts()), (e) => e.exhausted === true);
      assert.equal(bodies.length, 1);
    });
  });
  test('an older media Worker that drops the photo: that picture is not used, today\'s is made, and that Worker is not asked again', async () => {
    const o = opts();
    await withFetch([okAnswer(), okAnswer(), okAnswer()], async (bodies) => {
      const got = await workersFlux(KEDAR, o);
      assert.equal(got.ref, undefined);
      assert.equal(bodies.length, 2);
      assert.equal(bodies[1].images, undefined);
      assert.equal(got.neurons, 418, 'the dropped picture counts too');
      assert.match(got.tried[0], /did not take the photo/);
      await workersFlux(KEDAR, o);
      assert.equal(bodies[2].images, undefined);
    });
  });
  test('Khatu Shyam ji, an unlisted scene, no ffmpeg or schnell only: today\'s request', async () => {
    await withFetch([okAnswer(1), okAnswer(1), okAnswer(1), okAnswer(1)], async (bodies) => {
      await workersFlux('Khatu Shyam ji temple at dawn', opts({ refs: { temple: 'khatu-shyam-mandir' } }));
      await workersFlux('Shri Krishna eating saag in Vidur\'s hut', opts());
      await workersFlux(KEDAR, opts({ shrink: () => null }));
      await workersFlux(KEDAR, opts({ order: ['schnell'] }));
      assert.ok(bodies.every((b) => b.images === undefined));
    });
  });
  test('neurons: one reference photo = one 512 px input tile (5.37) counted twice', () => {
    assert.equal(neuronsFor('klein', { refs: 1 }), 220);
    assert.equal(neuronsFor('klein', { refs: 0 }), 209);
    assert.equal(neuronsFor('klein', { w: 720, h: 1280, refs: 1 }), 324);
    assert.equal(neuronsFor('schnell', { refs: 1 }), 326);
  });
});

// ---- media-deploy/worker.js ---------------------------------------------------------------------------------------
async function callWorker(body) {
  const seen = [];
  const env = {
    MEDIA_TOKEN: 'secret',
    AI: { run: async (model, input) => { seen.push({ model, input, form: input.multipart ? await new Response(input.multipart.body, { headers: { 'content-type': input.multipart.contentType } }).formData() : null }); return { image: 'aW1n' }; } },
  };
  const res = await worker.fetch(new Request('https://w.invalid/ai/flux', { method: 'POST', headers: { Authorization: 'Bearer secret' }, body: JSON.stringify(body) }), env);
  return { res, json: await res.json(), seen };
}

describe('media Worker /ai/flux: reference photos as input_image_0..3', () => {
  test('klein 4B + images: the JPEG goes as input_image_0, the answer says refs: 1', async () => {
    const { json, seen } = await callWorker({ prompt: 'p', model: 'flux-2-klein-4b', width: 1024, height: 1024, images: [JPG.toString('base64')] });
    assert.equal(json.success, true);
    assert.equal(json.result.refs, 1);
    assert.equal(seen[0].model, '@cf/black-forest-labs/flux-2-klein-4b');
    const f = seen[0].form.get('input_image_0');
    assert.equal(f.type, 'image/jpeg');
    assert.deepEqual(Buffer.from(await f.arrayBuffer()), JPG);
    assert.equal(seen[0].form.get('prompt'), 'p');
    assert.equal(seen[0].form.get('width'), '1024');
    assert.equal(seen[0].form.get('input_image_1'), null);
  });
  test('without images: the same request and answer as before (no refs key)', async () => {
    const { json, seen } = await callWorker({ prompt: 'p', model: 'flux-2-klein-4b', width: 720, height: 1280 });
    assert.deepEqual(json, { success: true, result: { image: 'aW1n' } });
    assert.equal(seen[0].form.get('input_image_0'), null);
    assert.equal(seen[0].form.get('height'), '1280');
  });
  test('never on klein 9B (non-commercial licence); a non-JPEG is refused (the caller falls back)', async () => {
    const nine = await callWorker({ prompt: 'p', model: 'flux-2-klein-9b', images: [JPG.toString('base64')] });
    assert.equal(nine.json.result.refs, undefined);
    assert.equal(nine.seen[0].form.get('input_image_0'), null);
    const bad = await callWorker({ prompt: 'p', model: 'flux-2-klein-4b', images: [Buffer.from('not a jpeg').toString('base64')] });
    assert.equal(bad.res.status, 502);
    assert.equal(bad.json.success, false);
    assert.equal(bad.seen.length, 0);
  });
  test('schnell is unchanged', async () => {
    const { json, seen } = await callWorker({ prompt: 'p', steps: 4, images: [JPG.toString('base64')] });
    assert.deepEqual(json, { success: true, result: { image: 'aW1n' } });
    assert.deepEqual(seen[0].input, { prompt: 'p', steps: 4 });
  });
});

// ---- labels, library, test guard ----------------------------------------------------------------------------------
describe('honest labels and credits around a picture made from a photo', () => {
  test('ai-disclosure: a scene with ref_photo is a realistic AI visual (labelled), whatever the style says', () => {
    const spec = { format: 'facts', style: '3D animated devotional movie still', scenes: [{ prompt: KEDAR, ref_photo: 'footage/kedarnath/x.jpg' }, { endcard: true }] };
    assert.equal(aiDisclosure(spec).youtube, true);
    assert.equal(aiDisclosure({ ...spec, scenes: [{ prompt: KEDAR }, { endcard: true }] }).youtube, false);
    assert.equal(aiDisclosure({ format: 'long', style: 'pixar 3d animation', scenes: [{ prompt: KEDAR, img: 0 }], images: [{ prompt: KEDAR, ref_photo: 'footage/kedarnath/x.jpg' }] }).youtube, true);
  });
  test('the picture library never keeps a picture made from a photo', () => {
    const root = tmp();
    const file = path.join(root, 'scene.jpg');
    fs.writeFileSync(file, Buffer.alloc(30e3, 1));
    writeCheck(file, { checked: true, ok: true, problems: [], others: 0, visible: ['ganesh'] });
    writeRef(file, { ai: true, slug: 'moti-dungri-ganesh' });
    assert.deepEqual(keepPictures([{ file, prompt: GANESH, i: 0 }], { slug: 'r', root }), []);
    clearRef(file);
    assert.equal(keepPictures([{ file, prompt: GANESH, i: 0 }], { slug: 'r', root }).length, 1);
    fs.rmSync(root, { recursive: true, force: true });
  });
  test('the A/B test makes no picture 18:00-22:30 IST (production renders)', () => {
    assert.equal(productionWindow(new Date('2026-12-09T12:29:00Z')), false); // 17:59 IST
    assert.equal(productionWindow(new Date('2026-12-09T12:30:00Z')), true); // 18:00 IST
    assert.equal(productionWindow(new Date('2026-12-09T16:59:00Z')), true); // 22:29 IST
    assert.equal(productionWindow(new Date('2026-12-09T17:00:00Z')), false); // 22:30 IST
    assert.equal(productionWindow(new Date('2026-12-09T04:50:00Z')), false); // 10:20 IST
  });
});
