// Deity look check: every AI picture that shows a deity is looked at by a vision model before a Short uses it (owner,
// 8 Dec 2026: "bhagwan ke bare me research karo or sare images proper banwao"; "free me jo use kar sakte h karo, video
// quality jitna achha hoga utna viral hoga"). The first run with the researched looks still showed it was needed: the
// Kaggle FLUX.1 schnell pictures of the 9 Dec Hanuman Short drew Hanuman ji with a human face and a beard, and klein 4B
// drew Shri Krishna fair in 2 of the Vidur Short's pictures, although every prompt asked for the right look.
// The check asks Gemini (free tier, the GEMINI_API_KEY the voices already use) whether a picture shows any of the
// mistakes automation/deity-looks.json lists under "never" for the deities its prompt names. A picture that fails is
// made again (Workers AI, klein first) up to SPS_DEITY_RETRIES times within the neuron budget; if it still fails the
// renderers show a stand-in (picture library, bank, temple photo) instead, never a wrong deity, unless only the plain
// background is left and the picture gate would stop the Short (then the AI picture stays: the upload never stops).
// Only checked, passing pictures that show the deity alone go into the picture library.
// Never throws: no key, no quota or a model error = "not checked" (the picture is used as before, but never kept).
// Off switch: repo variable DEITY_CHECK=off (env SPS_DEITY_CHECK). Models: SPS_VISION_MODELS (comma list, tried in order).
//   node scripts/deity-check.mjs <image> "<prompt>" [<image> "<prompt>" ...]     check pictures by hand (prints JSON)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOOKS_MARK, deitiesIn, deityLooks } from './deity-looks.mjs';

export const checkOn = (env = process.env) => !/^(off|0|false|no)$/i.test(String(env.SPS_DEITY_CHECK || '').trim());
export const retries = (env = process.env) => Math.max(0, Math.min(4, Number(env.SPS_DEITY_RETRIES ?? 2) || 0));
// The free tier answers 503 "high demand" in bursts (8 Dec 2026, every model around 19:30 IST): each model is asked
// again after SPS_VISION_WAITS seconds, then the next one is tried. gemini-2.5-flash is closed to new keys.
const MODELS = (env = process.env) => String(env.SPS_VISION_MODELS || 'gemini-3.5-flash,gemini-3.8-flash,gemini-3.6-flash,gemini-flash-latest,gemini-3.5-flash-lite,gemma-4-31b-it')
  .split(',').map((m) => m.trim()).filter(Boolean);
const BATCH = 4; // pictures per request (fewer requests on the free tier)
const WAITS = (env = process.env) => String(env.SPS_VISION_WAITS ?? '6,20').split(',').filter((x) => x.trim() !== '').map(Number).filter((n) => n >= 0);
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1e3));
// 640 px JPEG: enough to see a face, a beard or the arms, and a small request (falls back to the original bytes).
function small(bytes, env = process.env) {
  try {
    const r = spawnSync(env.FFMPEG_PATH || 'ffmpeg', ['-v', 'error', '-i', 'pipe:0', '-vf', "scale='min(640,iw)':-2", '-q:v', '4', '-f', 'mjpeg', 'pipe:1'],
      { input: bytes, maxBuffer: 32 << 20 });
    return r.status === 0 && r.stdout?.length > 1000 ? r.stdout : bytes;
  } catch { return bytes; }
}
const URL_ = 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent';

// ---- the result next to the picture: <image>.check.json --------------------------------------------------------------
export const checkFile = (img) => `${img}.check.json`;
export function readCheck(img) {
  try { return JSON.parse(fs.readFileSync(checkFile(img), 'utf8')); } catch { return null; }
}
export function writeCheck(img, result) {
  try { if (result) fs.writeFileSync(checkFile(img), `${JSON.stringify(result)}\n`); } catch { /* read-only dir: the check is only advice */ }
}
/** true when a picture was checked and failed: the renderers show a stand-in instead. */
export const rejected = (img) => readCheck(img)?.ok === false;

/** The deities a prompt names that have a "never" list (Khatu Shyam ji: the sheesh rule, scripts/shyam-darshan.mjs). */
export function checkedDeities(prompt) {
  const p = String(prompt || '').split(LOOKS_MARK)[0];
  const byKey = new Map(deityLooks().deities.map((d) => [d.key, d]));
  return deitiesIn(p).filter((k) => k !== 'khatu-shyam' && byKey.get(k)?.never?.length).slice(0, 3).map((k) => byKey.get(k));
}

/** A prompt for a second try: the look also first (models weigh the start of a prompt most), the scene and style kept. */
export function redoPrompt(prompt) {
  const ds = checkedDeities(prompt);
  if (!ds.length) return prompt;
  return `Exact traditional iconography: ${ds.map((d) => d.look.replace(/\.$/, '')).join('. ')}. ${String(prompt || '')}`;
}

const INTRO = 'You check AI-made pictures for a Hindu devotional video channel before they are published. For each numbered '
  + 'picture you get the deities it must show, each with its correct look and the mistakes to look for. For every listed '
  + 'deity say whether it is visible (false when it is not in the picture or too small or hidden to judge) and list ONLY '
  + 'the listed mistakes that are clearly visible, in a few words each. Judge the deity\'s iconography only: the picture may '
  + 'be a stylised 3D cartoon or painting, so soft or childlike proportions that come from the art style are not a '
  + 'mistake; skin colour, faces, beards, arms, heads and the listed attributes are. Also count the other people or '
  + 'beings clearly visible besides the listed deities (statues and tiny background figures count as 0). '
  + 'Reply with JSON only: {"pictures":[{"n":1,"others":0,"deities":[{"key":"hanuman","visible":true,"problems":[]}]}]}';

function partsFor(batch) {
  const parts = [{ text: INTRO }];
  batch.forEach((it, k) => {
    const lines = it.deities.map((d) => `- ${d.names[0]} (key "${d.key}"). Correct look: ${d.look} Mistakes to look for: ${d.never.join('; ')}.`);
    parts.push({ text: `Picture ${k + 1}. Deities it must show:\n${lines.join('\n')}` });
    parts.push({ inline_data: { mime_type: !it.small && /\.png$/i.test(it.file || '') ? 'image/png' : 'image/jpeg', data: it.bytes.toString('base64') } });
  });
  return parts;
}

function apiKey(env = process.env) {
  if (env.GEMINI_API_KEY) return env.GEMINI_API_KEY;
  try {
    const t = fs.readFileSync(path.join(os.homedir(), '.epifive', 'gemini.env'), 'utf8');
    return (t.match(/^\s*GEMINI_API_KEY\s*=\s*"?([^"\s]+)"?/m) || [])[1] || '';
  } catch { return ''; }
}

async function ask(batch, { env, fetchImpl, timeoutMs, log, wait }) {
  const key = apiKey(env);
  if (!key) return { error: 'no GEMINI_API_KEY' };
  let last = 'no model';
  for (const model of MODELS(env)) for (const pause of [0, ...WAITS(env)]) {
    if (pause) await wait(pause);
    try {
      const res = await fetchImpl(URL_.replace('{model}', model), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ role: 'user', parts: partsFor(batch) }], generationConfig: { responseMimeType: 'application/json', temperature: 0 } }),
        signal: AbortSignal.timeout(timeoutMs),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        last = `${model}: HTTP ${res.status} ${String(j?.error?.message || '').slice(0, 120)}`;
        log(`deity check: ${last}`);
        if ([429, 500, 503].includes(res.status) && !/PerDay/i.test(JSON.stringify(j))) continue; // busy: wait, ask again
        break; // 400 / 404 / a spent daily quota: the next model
      }
      const text = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
      const out = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
      if (!Array.isArray(out.pictures)) throw new Error('no "pictures" in the answer');
      return { model, pictures: out.pictures };
    } catch (e) { last = `${model}: ${e.message}`; log(`deity check: ${last}`); }
  }
  return { error: last };
}

/**
 * Checks pictures: items = [{ id, file | image (Buffer), prompt }]. Returns Map id -> result:
 *   { checked: true, ok, problems: ["hanuman: human beard"], others, visible: [keys], model, at }
 *   { checked: false, ok: true, why }   (no deity with a never list, the check is off, or the vision model failed)
 */
export async function checkPictures(items, { env = process.env, fetchImpl = fetch, timeoutMs = 90e3, log = () => {}, wait = sleep, shrink = small } = {}) {
  const results = new Map();
  const todo = [];
  for (const it of items || []) {
    const deities = checkedDeities(it.prompt);
    if (!checkOn(env)) { results.set(it.id, { checked: false, ok: true, why: 'check off (DEITY_CHECK=off)' }); continue; }
    if (!deities.length) { results.set(it.id, { checked: false, ok: true, why: 'no deity to check' }); continue; }
    let bytes = it.image;
    try { bytes ||= fs.readFileSync(it.file); } catch { results.set(it.id, { checked: false, ok: true, why: 'no picture file' }); continue; }
    const sm = shrink(bytes, env);
    todo.push({ ...it, deities, bytes: sm, small: sm !== bytes });
  }
  for (let s = 0; s < todo.length; s += BATCH) {
    const batch = todo.slice(s, s + BATCH);
    const got = await ask(batch, { env, fetchImpl, timeoutMs, log, wait });
    batch.forEach((it, k) => {
      if (got.error) { results.set(it.id, { checked: false, ok: true, why: got.error }); return; }
      const pic = got.pictures.find((p) => Number(p.n) === k + 1) || got.pictures[k];
      if (!pic) { results.set(it.id, { checked: false, ok: true, why: 'picture missing from the answer' }); return; }
      const keys = new Set(it.deities.map((d) => d.key));
      const ds = (pic.deities || []).filter((d) => keys.has(d.key));
      const problems = ds.flatMap((d) => (d.visible === false ? [] : (d.problems || []).filter(Boolean).map((p) => `${d.key}: ${String(p).slice(0, 80)}`)));
      results.set(it.id, { checked: true, ok: problems.length === 0, problems, others: Number(pic.others) || 0,
        visible: ds.filter((d) => d.visible !== false).map((d) => d.key), model: got.model, at: new Date().toISOString() });
    });
  }
  return results;
}

/** One picture (a Buffer or a file). */
export async function checkPicture(imageOrFile, prompt, opts = {}) {
  const it = Buffer.isBuffer(imageOrFile) ? { id: 'x', image: imageOrFile, prompt } : { id: 'x', file: imageOrFile, prompt };
  return (await checkPictures([it], opts)).get('x');
}

/**
 * Makes a picture and checks it; a picture that fails is made again (redoPrompt) while canSpend(neurons) allows, up to
 * retries(). flux = scripts/flux.mjs workersFlux (or a test double). Returns flux's { image, model, neurons (all tries),
 * square } plus check (null when no deity is named or the check is off) and tries. Throws only what flux throws on the
 * first try; a 4006 on a retry keeps the last picture.
 */
export async function verifiedFlux(prompt, { flux, w, h, log = () => {}, canSpend = () => true, env = process.env, check = checkPicture } = {}) {
  let got = await flux(prompt, { w, h, log });
  let neurons = got.neurons || 0;
  let tries = 1;
  if (!checkOn(env) || !checkedDeities(prompt).length) return { ...got, neurons, check: null, tries };
  let c = await check(got.image, prompt, { env, log });
  while (c.checked && !c.ok && tries <= retries(env) && canSpend(neurons + (got.neurons || 0))) {
    log(`deity check failed (${c.problems.join('; ')}), making it again`);
    try {
      const again = await flux(redoPrompt(prompt), { w, h, log });
      neurons += again.neurons || 0;
      tries++;
      const c2 = await check(again.image, prompt, { env, log });
      got = again; c = c2;
    } catch (e) { log(`deity check: retry failed: ${e.message}`); if (e.exhausted) got.exhausted = true; break; }
  }
  return { ...got, neurons, check: { ...c, tries }, tries };
}

const MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (MAIN) {
  const a = process.argv.slice(2);
  const items = [];
  for (let k = 0; k + 1 < a.length; k += 2) items.push({ id: path.basename(a[k]), file: a[k], prompt: a[k + 1] });
  const r = await checkPictures(items, { log: (m) => console.error(m) });
  console.log(JSON.stringify(Object.fromEntries(r), null, 1));
}
