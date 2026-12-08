// Workers AI pictures through the media Worker (/ai/flux), the best model first. Owner, 8 Dec 2026: "image multiple
// source se banao jo sabse best h priority wo rakho lekin kisi ki quota ya koi chij se upload nahi rukni chaiye".
// Order for one picture:
//   1. FLUX.2 [klein] 4B (@cf/black-forest-labs/flux-2-klein-4b, Apache-2.0). It follows the prompt far better: in the
//      8 Dec A/B on 3 real scenes, schnell gave Shri Ram and Shabari beards and left Arjun out; klein drew them as
//      written. Cloudflare price: $0.000287 per 512 px output tile = 26.05 neurons a tile, no per-step charge, so a
//      1024x1024 picture (4 tiles) is ~104 neurons. About 8-10 s a picture.
//   2. FLUX.1 schnell, 4 steps (4.80 neurons a tile + 9.60 a tile-step = ~173 for 1024 px), 2-4 s. Used whenever klein
//      fails (3030 "flagged", 5xx, timeout).
//   A 4006 (the day's 10,000 free neurons are used up, account-wide) skips the rest of this chain: the caller goes on to
//   its next source (Kaggle FLUX, the picture bank, a real photo; animate/frames.mjs fallbackImage).
// Never FLUX.2 dev or FLUX.2 klein 9B: their licence is non-commercial.
// Neurons are COUNTED at about twice the price, as the budget has always counted schnell (326 counted, ~173 priced), so
// a day on klein never spends more real neurons than the old schnell plan and still makes ~1.5x the pictures
// (scripts/resource-budget.mjs). Off switch, no code change: repo variable IMAGE_MODEL (env SPS_IMAGE_MODEL):
//   schnell = FLUX.1 schnell only (the path before 8 Dec)   klein = klein only   unset / anything else = klein, then schnell
import { deityPrompt } from './deity-looks.mjs';

export const MODELS = {
  klein: { id: 'flux-2-klein-4b', name: 'FLUX.2 klein 4B' },
  schnell: { id: 'flux-1-schnell', name: 'FLUX.1 schnell' },
};
const TILE = 512;
const tiles = (w, h) => Math.ceil(w / TILE) * Math.ceil(h / TILE);
// klein takes any size in multiples of 16 (the media Worker clamps to 256..1536); schnell is always 1024 px square.
const side = (v) => Math.min(1536, Math.max(256, Math.round((Number(v) || 1024) / 16) * 16));

/** Neurons the budget counts for one picture: klein 1024 px = 209, klein 720x1280 = 313; schnell 326 (8 steps: 652). */
export function neuronsFor(model, { w = 1024, h = 1024, steps = 4 } = {}) {
  if (model === 'klein') return Math.ceil(2 * 26.05 * tiles(side(w), side(h)));
  return Math.round(326 * Math.max(1, steps / 4));
}

/** The models to try, in order, from SPS_IMAGE_MODEL (repo variable IMAGE_MODEL). */
export function modelOrder(env = process.env) {
  const v = String(env.SPS_IMAGE_MODEL || '').trim().toLowerCase();
  if (v === 'schnell' || v === 'off' || v === 'flux-1-schnell') return ['schnell'];
  if (v === 'klein' || v === 'flux-2-klein-4b') return ['klein'];
  return ['klein', 'schnell'];
}

export const EXHAUSTED = /4006|daily free allocation|neurons/i;

/**
 * One picture: { image: Buffer, model, neurons, square, tried[] }. The prompt gets the researched look of every deity it
 * names (scripts/deity-looks.mjs; a look already in the prompt is not added twice). Throws when no model made it; err.exhausted = the
 * day's neurons are used up (try no other Workers AI picture this run), err.tried = one line per model.
 */
export async function workersFlux(prompt, { w = 1024, h = 1024, steps = 4, order = modelOrder(), url = process.env.MEDIA_URL,
  token = process.env.MEDIA_TOKEN, timeoutMs = 120e3, log = () => {}, headers = {} } = {}) {
  if (!url || !token) throw Object.assign(new Error('Workers AI: no MEDIA_URL / MEDIA_TOKEN'), { tried: [] });
  prompt = deityPrompt(prompt);
  const tried = [];
  let last;
  for (const key of order) {
    const m = MODELS[key];
    if (!m) continue;
    const body = key === 'klein' ? { prompt, model: m.id, width: side(w), height: side(h) } : { prompt, steps };
    let status = 0;
    let j = {};
    try {
      const r = await fetch(`${url}/ai/flux`, {
        method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(body), signal: AbortSignal.timeout(timeoutMs),
      });
      status = r.status;
      j = await r.json().catch(() => ({}));
    } catch (e) { status = e.message; }
    if (j.success && j.result?.image) {
      return { image: Buffer.from(j.result.image, 'base64'), model: key, neurons: neuronsFor(key, { w, h, steps }), square: key === 'schnell' || side(w) === side(h), tried };
    }
    const msg = `${m.name} ${status}: ${JSON.stringify(j.errors || j).slice(0, 200)}`;
    tried.push(msg);
    log(msg);
    last = new Error(msg);
    if (EXHAUSTED.test(msg)) { last.exhausted = true; break; }
  }
  last = last || new Error('Workers AI: no image model in SPS_IMAGE_MODEL');
  last.tried = tried;
  throw last;
}
