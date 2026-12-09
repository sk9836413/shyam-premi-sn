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
// Reference photos (owner, 9 Dec 2026; scripts/ref-photos.mjs; repo variable REF_PHOTOS, default OFF): a caller that
// credits them (opts.refs = { temple }: animate/frames.mjs, story/render-story.mjs, story/render-long.mjs) may get a
// temple / murti picture made by klein with a licence-checked real photo of that temple as image 0. Order then:
// klein + photo -> klein (today's request) -> schnell. The media Worker must answer `refs: 1` (it took the photo); an
// older Worker that dropped it gives a picture made from the words alone, which is not used (once per run and Worker).
// Never for Khatu Shyam ji / Barbarik or a sati temple. The result's `ref` (the photo's licence record) goes into
// <image>.ref.json for the credits; the picture is still an AI picture and labelled as one.
import { deityPrompt } from './deity-looks.mjs';
import { REF_TILE_NEURONS, refPhotoFor, refPhotosOn, refPrompt, refRecord, shrinkRef } from './ref-photos.mjs';

export const MODELS = {
  klein: { id: 'flux-2-klein-4b', name: 'FLUX.2 klein 4B' },
  schnell: { id: 'flux-1-schnell', name: 'FLUX.1 schnell' },
};
const TILE = 512;
const tiles = (w, h) => Math.ceil(w / TILE) * Math.ceil(h / TILE);
// klein takes any size in multiples of 16 (the media Worker clamps to 256..1536); schnell is always 1024 px square.
const side = (v) => Math.min(1536, Math.max(256, Math.round((Number(v) || 1024) / 16) * 16));

/**
 * Neurons the budget counts for one picture: klein 1024 px = 209, klein 720x1280 = 313, + about 11 for each reference
 * photo (one input tile, 5.37 neurons, counted twice like the rest); schnell 326 (8 steps: 652).
 */
export function neuronsFor(model, { w = 1024, h = 1024, steps = 4, refs = 0 } = {}) {
  if (model === 'klein') return Math.ceil(2 * (26.05 * tiles(side(w), side(h)) + REF_TILE_NEURONS * Math.max(0, Number(refs) || 0)));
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

// Media Workers (by URL) that answered a reference request without `refs: 1` (an older worker.js): not asked again this run.
const refIgnored = new Set();

/** The reference photo for this picture as { ref, b64 }, or null (switch off, no listed photo, no ffmpeg). Never throws. */
function referenceFor(prompt, refs, { env, url, log, shrink }) {
  if (!refs || !refPhotosOn(env) || refIgnored.has(url)) return null;
  try {
    const ref = refPhotoFor(prompt, { temple: refs.temple || null, ...(refs.root ? { root: refs.root } : {}) });
    if (!ref) return null;
    const bytes = shrink(ref.file, env);
    if (!bytes) { log(`reference photo ${ref.rel}: could not be resized, picture made without it`); return null; }
    return { ref, b64: Buffer.from(bytes).toString('base64') };
  } catch (e) { log(`reference photo: ${e.message}`); return null; }
}

/**
 * One picture: { image: Buffer, model, neurons, square, tried[], ref? }. The prompt gets the researched look of every deity it
 * names (scripts/deity-looks.mjs; a look already in the prompt is not added twice). Throws when no model made it; err.exhausted = the
 * day's neurons are used up (try no other Workers AI picture this run), err.tried = one line per model.
 * refs = { temple } (only from callers that credit the photo): with REF_PHOTOS on, a temple / murti scene is first made
 * from a licence-checked real photo (scripts/ref-photos.mjs); `ref` = that photo's record, for <image>.ref.json.
 */
export async function workersFlux(prompt, { w = 1024, h = 1024, steps = 4, order = modelOrder(), url = process.env.MEDIA_URL,
  token = process.env.MEDIA_TOKEN, timeoutMs = 120e3, log = () => {}, headers = {}, refs = null, env = process.env, shrink = shrinkRef } = {}) {
  if (!url || !token) throw Object.assign(new Error('Workers AI: no MEDIA_URL / MEDIA_TOKEN'), { tried: [] });
  const reference = order.includes('klein') ? referenceFor(prompt, refs, { env, url, log, shrink }) : null;
  prompt = deityPrompt(prompt);
  const tried = [];
  let last;
  let wasted = 0; // neurons of a picture an older Worker made without the photo (not used)
  const tries = order.flatMap((key) => (key === 'klein' && reference ? [[key, true], [key, false]] : [[key, false]]));
  for (const [key, withRef] of tries) {
    const m = MODELS[key];
    if (!m) continue;
    const body = key === 'klein'
      ? { prompt: withRef ? refPrompt(prompt, reference.ref) : prompt, model: m.id, width: side(w), height: side(h), ...(withRef ? { images: [reference.b64] } : {}) }
      : { prompt, steps };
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
    if (j.success && j.result?.image && withRef && Number(j.result.refs) !== 1) {
      // An older media Worker dropped the photo: this picture came from the words alone (and a prompt about image 0).
      refIgnored.add(url);
      wasted += neuronsFor(key, { w, h, steps });
      const msg = `${m.name} + reference photo: the media Worker did not take the photo (deploy media-deploy/worker.js); made again without it`;
      tried.push(msg);
      log(msg);
      continue;
    }
    if (j.success && j.result?.image) {
      return { image: Buffer.from(j.result.image, 'base64'), model: key, neurons: wasted + neuronsFor(key, { w, h, steps, refs: withRef ? 1 : 0 }),
        square: key === 'schnell' || side(w) === side(h), tried, ...(withRef ? { ref: refRecord(reference.ref, { model: m.id, made: new Date().toISOString().slice(0, 10) }) } : {}) };
    }
    const msg = `${m.name}${withRef ? ' + reference photo' : ''} ${status}: ${JSON.stringify(j.errors || j).slice(0, 200)}`;
    tried.push(msg);
    log(msg);
    last = new Error(msg);
    if (EXHAUSTED.test(msg)) { last.exhausted = true; break; }
  }
  last = last || new Error('Workers AI: no image model in SPS_IMAGE_MODEL');
  last.tried = tried;
  throw last;
}
