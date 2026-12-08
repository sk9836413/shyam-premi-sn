// scripts/flux.mjs: Workers AI pictures, FLUX.2 klein 4B first, FLUX.1 schnell when klein fails (owner, 8 Dec 2026).
// Run: node --test scripts/flux.test.mjs
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { modelOrder, neuronsFor, workersFlux } from './flux.mjs';

const ok = { status: 200, json: async () => ({ success: true, result: { image: Buffer.from('jpg').toString('base64') } }) };
const fail = (msg, status = 502) => ({ status, json: async () => ({ success: false, errors: [msg] }) });
async function withFetch(answers, fn) {
  const real = globalThis.fetch;
  const bodies = [];
  globalThis.fetch = async (url, init) => { bodies.push(JSON.parse(init.body)); return answers[bodies.length - 1]; };
  try { return await fn(bodies); } finally { globalThis.fetch = real; }
}
const opts = { url: 'https://media.invalid', token: 'test' };

describe('model order and the off switch (repo variable IMAGE_MODEL -> SPS_IMAGE_MODEL)', () => {
  test('default: klein, then schnell', () => {
    assert.deepEqual(modelOrder({}), ['klein', 'schnell']);
    assert.deepEqual(modelOrder({ SPS_IMAGE_MODEL: '' }), ['klein', 'schnell']);
  });
  test('schnell (or off) = the old schnell-only path; klein = klein only', () => {
    assert.deepEqual(modelOrder({ SPS_IMAGE_MODEL: 'schnell' }), ['schnell']);
    assert.deepEqual(modelOrder({ SPS_IMAGE_MODEL: 'OFF' }), ['schnell']);
    assert.deepEqual(modelOrder({ SPS_IMAGE_MODEL: 'klein' }), ['klein']);
  });
});

describe('neurons counted per picture (about 2x the Cloudflare price, like schnell has always been counted)', () => {
  test('klein 1024 px = 4 tiles x 26.05 x 2; 9:16 720x1280 = 6 tiles', () => {
    assert.equal(neuronsFor('klein'), 209);
    assert.equal(neuronsFor('klein', { w: 720, h: 1280 }), 313);
  });
  test('schnell stays 326 at 4 steps (8 steps: twice that)', () => {
    assert.equal(neuronsFor('schnell'), 326);
    assert.equal(neuronsFor('schnell', { steps: 8 }), 652);
  });
  test('a klein picture always counts less than a schnell picture, so the same budget never makes fewer pictures', () => {
    assert.ok(neuronsFor('klein') < neuronsFor('schnell'));
    assert.ok(neuronsFor('klein', { w: 720, h: 1280 }) < neuronsFor('schnell', { steps: 6 }));
  });
});

describe('workersFlux: best model first, never a stop', () => {
  test('klein answers: one call with the klein model and the asked size', async () => {
    await withFetch([ok], async (bodies) => {
      const got = await workersFlux('a brass diya on a wooden stand', { ...opts, order: ['klein', 'schnell'], w: 720, h: 1280 });
      assert.equal(got.model, 'klein');
      assert.equal(got.neurons, 313);
      assert.equal(got.square, false);
      assert.deepEqual(bodies, [{ prompt: 'a brass diya on a wooden stand', model: 'flux-2-klein-4b', width: 720, height: 1280 }]);
    });
  });
  test('klein flagged (3030) or down: schnell makes the picture', async () => {
    await withFetch([fail('3030: flagged'), ok], async (bodies) => {
      const got = await workersFlux('a brass diya on a wooden stand', { ...opts, order: ['klein', 'schnell'] });
      assert.equal(got.model, 'schnell');
      assert.equal(got.tried.length, 1);
      assert.deepEqual(bodies[1], { prompt: 'a brass diya on a wooden stand', steps: 4 });
    });
  });
  test('4006 (the day\'s neurons are used up): no second Workers AI call, err.exhausted for the caller\'s next source', async () => {
    await withFetch([fail('4006: you have used up your daily free allocation of 10,000 neurons', 429), ok], async (bodies) => {
      await assert.rejects(workersFlux('x', { ...opts, order: ['klein', 'schnell'] }), (e) => e.exhausted === true && e.tried.length === 1);
      assert.equal(bodies.length, 1);
    });
  });
  test('off switch: schnell only, the old request body', async () => {
    await withFetch([ok], async (bodies) => {
      const got = await workersFlux('x', { ...opts, order: modelOrder({ SPS_IMAGE_MODEL: 'schnell' }) });
      assert.equal(got.model, 'schnell');
      assert.deepEqual(bodies, [{ prompt: 'x', steps: 4 }]);
    });
  });
  test('both fail (not 4006): one error naming both models', async () => {
    await withFetch([fail('5xx'), fail('timeout')], async () => {
      await assert.rejects(workersFlux('x', { ...opts, order: ['klein', 'schnell'] }), (e) => !e.exhausted && e.tried.length === 2);
    });
  });
});

describe('licence: never FLUX.2 dev or FLUX.2 klein 9B (non-commercial)', () => {
  test('no production code asks for them (the media Worker still accepts 9B, nobody may send it)', () => {
    const roots = ['scripts', 'story', 'animate', 'characters', 'voice', 'music'];
    const hits = [];
    const walk = (d) => {
      if (!fs.existsSync(d)) return;
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) { if (!/node_modules|^out$|dataset|library|^cast$/.test(e.name)) walk(p); continue; }
        if (!/\.(mjs|js|py)$/.test(e.name) || /\.test\./.test(e.name)) continue;
        const s = fs.readFileSync(p, 'utf8');
        // Workers AI slugs and the Hugging Face repo names (the Kaggle kernels: animate/kaggle/*.py, story/movie_kernel.py)
        if (/flux-2-klein-9b|flux-2-dev|FLUX\.2-klein-9B|FLUX\.2-dev|klein-9b/i.test(s.replace(/\/\/.*$/gm, '').replace(/#.*$/gm, ''))) hits.push(p);
      }
    };
    roots.forEach(walk);
    assert.deepEqual(hits, []);
  });
});

describe('Kaggle frames (animate/kaggle/flux_frames.py): klein 4B first, schnell for the rest (8 Dec 2026)', () => {
  test('frames.mjs asks the kernel for klein 4B (KAGGLE_MODEL or SPS_KAGGLE_MODEL), never with IMAGE_MODEL=schnell', async () => {
    const { KAGGLE_MODEL, kaggleSettings } = await import('../animate/frames.mjs');
    const kleinCfg = { size: 1024, steps: 8, model: 'klein', klein_steps: 4 };
    const schnellCfg = { size: 1024, steps: 8 };
    assert.deepEqual(kaggleSettings({}), KAGGLE_MODEL === 'klein' ? kleinCfg : schnellCfg);
    assert.deepEqual(kaggleSettings({ SPS_KAGGLE_MODEL: 'klein' }), kleinCfg);
    assert.deepEqual(kaggleSettings({ SPS_KAGGLE_MODEL: 'schnell' }), schnellCfg);
    assert.deepEqual(kaggleSettings({ SPS_KAGGLE_MODEL: 'klein', SPS_IMAGE_MODEL: 'schnell' }), schnellCfg);
  });
  test('the kernel loads only the Apache-2.0 klein 4B and keeps schnell as the fallback', () => {
    const py = fs.readFileSync(path.join('animate', 'kaggle', 'flux_frames.py'), 'utf8');
    assert.match(py, /KLEIN = "black-forest-labs\/FLUX\.2-klein-4B"/);
    assert.match(py, /cfg\.get\("model"\) == "klein"/);
    assert.match(py, /SPS_FLUX_ONLY/); // schnell makes only what klein left
    assert.match(py, /weights_only=True/);
    assert.doesNotMatch(py, /weights_only=False/);
    assert.match(fs.readFileSync(path.join('animate', 'kaggle', 'frames_kernel.py'), 'utf8'), /diffusers>=0\.37/); // Flux2KleinPipeline
  });
});
