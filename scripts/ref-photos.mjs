// Reference photos for FLUX.2 [klein] 4B (owner, 9 Dec 2026): viewers swipe away our AI darshan pictures, while the
// owner's own real darshan photos get ~4x the views (36-47 vs 11). Copying photos from the internet (Google, other
// channels, temple trusts) is not allowed. So a picture of a temple or its murti may instead be made by klein 4B with a
// FREE-LICENSED real photo as its reference image (Workers AI input_image_0, sent through the media Worker /ai/flux as
// `images`): the real architecture / murti look is kept, the framing, light, diyas and flowers are new, and it stays an
// AI picture, labelled as one (scripts/ai-disclosure.mjs, "AI chitra ... (sanketik)").
//
// Which photo: footage/ref-photos.json lists, per temple (footage/<slug>/), the photos a person looked at and found
// clean enough to be a model's reference, each as "exterior", "interior" or "murti", plus the deity of the temple's
// murti. Every one must also pass scripts/real-photos.mjs photosFor() (its .licence.json: CC0, Public Domain or CC BY
// with a named author) and come from Wikimedia Commons or Openverse. The scene's own words pick the kind (murti / idol /
// statue / sanctum = murti; hall / inside / interior = interior; temple / mandir / shikhara ... = exterior); a scene with
// none of them, a close-up of hands, or a kind the temple has no photo of gets NO reference (today's picture). A murti
// scene must name the temple's deity or no deity at all (never Ganesh ji's murti under a Hanuman scene).
// Never: Shri Khatu Shyam ji / Barbarik (owner: never drawn or AI-edited), the owner's own pandal stills, the sati
// temples (Rani Sati, Dhandhan), or any prompt that names them, whatever the switch or the list says.
// Credit: a picture made from a photo gets <image>.ref.json beside it; the renderers credit the photo's author wherever
// a real photo is credited (description / captions: refCredit(), on screen: refLabel(), "AI chitra, photo: <author>",
// never "Asli photo"), the scene gets `ref_photo` (ai-disclosure.mjs: a realistic AI visual, labelled), and the picture
// library never keeps it (its credit would not travel with it).
// Switch: repo variable REF_PHOTOS (env SPS_REF_PHOTOS): on / 1 / true / yes = use them; unset or anything else = OFF.
// scripts/flux.mjs falls back to today's picture on any failure (no photo, ffmpeg, the Worker, a 3030, a 5xx).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { FOOTAGE, creditLine, photosFor, resolveSlug } from './real-photos.mjs';
import { LOOKS_MARK, deitiesIn } from './deity-looks.mjs';

export const refPhotosOn = (env = process.env) => /^(on|1|true|yes)$/i.test(String(env.SPS_REF_PHOTOS || '').trim());

// Workers AI: "All input images must be smaller than 512x512" (FLUX.2 klein changelog, 15 Jan 2026). 496 px keeps
// clear of the edge; one input tile = 5.37 neurons (pricing page, 9 Dec 2026).
export const REF_MAX = 496;
export const REF_TILE_NEURONS = 5.37;

// ---- never ----------------------------------------------------------------------------------------------------------
export const NEVER_TEMPLES = new Set(['khatu-shyam-mandir', 'shyam-baba-pandal-darshan', 'rani-sati-dadi', 'dhandhan-sati-dadi']);
const NEVER_WORDS = /khatu|\bshyam\b|barbari|sheesh|\bsati\b|\bdadi\b|jhunjhunu|dhandhan/i;
const NEVER_DEITIES = new Set(['khatu-shyam', 'barbarik', 'rani-sati']);
/** true for anything of Shri Khatu Shyam ji / Barbarik or a sati temple: never a reference photo. */
export function neverRef(prompt, slug = '') {
  const p = String(prompt || '').split(LOOKS_MARK)[0];
  if (slug && (NEVER_TEMPLES.has(slug) || NEVER_TEMPLES.has(resolveSlug(slug)) || NEVER_WORDS.test(slug))) return true;
  return NEVER_WORDS.test(p) || deitiesIn(p).some((k) => NEVER_DEITIES.has(k));
}

// ---- what the scene shows -------------------------------------------------------------------------------------------
const MURTI = /\b(murti|moorti|murthi|idol|statue|vigraha|sanctum|garbh(a)?[\s-]?griha|shringar)\b/i;
const INTERIOR = /\b(interior|inside|hall|mandapa?m?|corridor|ceiling)\b/i;
const EXTERIOR = /\b(temples?|mandir|shikhara?|spires?|fa[cç]ade|gopurams?|domes?|dham|jyotirling(a|am)?|courtyard|gateway|exterior|skyline)\b/i;
const CLOSE = /\bclose[\s-]?up\b|\bmacro\b|\bhands?\b/i;
/** 'murti' | 'interior' | 'exterior' | null: what kind of reference the scene could use (the look text is ignored). */
export function sceneKind(prompt) {
  const p = String(prompt || '').split(LOOKS_MARK)[0];
  if (MURTI.test(p)) return 'murti';
  if (CLOSE.test(p)) return null; // a close-up of hands, a diya or a garland: the temple is not what it shows
  if (INTERIOR.test(p)) return 'interior';
  if (EXTERIOR.test(p)) return 'exterior';
  return null;
}

// ---- the list -------------------------------------------------------------------------------------------------------
const lists = new Map();
/** footage/ref-photos.json of a root: { <slug>: { deity?, photos: { <file>: kind } } } (empty when missing or broken). */
export function refList(root = FOOTAGE) {
  if (!lists.has(root)) {
    let j = {};
    try { j = JSON.parse(fs.readFileSync(path.join(root, 'ref-photos.json'), 'utf8')); } catch { /* none */ }
    lists.set(root, Object.fromEntries(Object.entries(j).filter(([k, v]) => !k.startsWith('_') && v && typeof v.photos === 'object')));
  }
  return lists.get(root);
}

let temples;
const templesJson = () => (temples ||= (() => { try { return JSON.parse(fs.readFileSync(path.join(FOOTAGE, 'temples.json'), 'utf8')); } catch { return {}; } })());
/** The listed temple a prompt names (footage/temples.json `must`, not `not`), when exactly one does; else null. */
export function templeIn(prompt, root = FOOTAGE) {
  const p = String(prompt || '').split(LOOKS_MARK)[0];
  const hits = Object.keys(refList(root)).filter((slug) => {
    const t = templesJson()[slug];
    if (!t?.must) return false;
    try { return new RegExp(t.must, 'i').test(p) && !(t.not && new RegExp(t.not, 'i').test(p)); } catch { return false; }
  });
  return hits.length === 1 ? hits[0] : null;
}

const hash = (s) => [...String(s)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
const FREE = /^(cc0|public domain|cc by( \d(\.\d)?)?)$/i;
const SOURCE = /^(wikimedia commons|openverse\/)/i;

/**
 * The reference photo for one picture, or null: { slug, name, kind, file (absolute), rel (footage/...), source, author,
 * licence, licence_url, url, title, attribution }. temple = the spec's temple (any alias); without one, the listed temple
 * the prompt names. Never throws.
 */
export function refPhotoFor(prompt, { temple = null, root = FOOTAGE } = {}) {
  try {
    const slug = temple ? resolveSlug(temple) : templeIn(prompt, root);
    if (!slug || neverRef(prompt, slug)) return null;
    const entry = refList(root)[slug];
    const kind = sceneKind(prompt);
    if (!entry || !kind) return null;
    if (kind === 'murti') {
      const named = deitiesIn(String(prompt || '').split(LOOKS_MARK)[0]);
      if (named.length && !(entry.deity && named.every((k) => k === entry.deity))) return null;
    }
    const want = new Set(Object.entries(entry.photos).filter(([, k]) => k === kind).map(([f]) => f));
    const ok = photosFor(slug, root).filter((p) => want.has(path.basename(p.file)) && FREE.test(String(p.licence || '').trim())
      && SOURCE.test(String(p.source || '')) && p.author && !/^(own|permission)/i.test(String(p.licence || '')));
    if (!ok.length) return null;
    const p = ok[hash(String(prompt || '').split(LOOKS_MARK)[0]) % ok.length];
    const name = String(templesJson()[slug]?.name || slug).split(',')[0];
    return { slug, name, kind, file: p.file, rel: path.relative(path.dirname(root), p.file).split(path.sep).join('/'), source: p.source,
      author: p.author, licence: p.licence, licence_url: p.licence_url || '', url: p.url || '', title: p.title || '', attribution: p.attribution || '' };
  } catch { return null; }
}

// ---- the prompt -----------------------------------------------------------------------------------------------------
// The reference goes FIRST (models weigh the start of a prompt most), then the scene as it would be written without it
// (with the deity look from scripts/deity-looks.mjs). Only positive words: image models often draw what a prompt says
// "no" to (animate/REPORT.md).
const KEEP = {
  exterior: (n) => `Image 0 is a real photograph of ${n}. Keep this real temple exactly as it is in image 0: the same architecture, shikhara and roof shapes, stone colour, carvings and setting.`,
  interior: (n) => `Image 0 is a real photograph taken inside ${n}. Keep this real interior exactly as it is in image 0: the same pillars, walls, colours and decoration.`,
  murti: (n) => `Image 0 is a real photograph of the murti at ${n}. Keep this real murti exactly as it is in image 0: the same face, form, colour, crown, ornaments and shringar.`,
};
/** The klein prompt for a picture made from a reference photo. */
export function refPrompt(prompt, ref) {
  const keep = (KEEP[ref?.kind] || KEEP.exterior)(ref?.name || 'the temple');
  return `${keep} Make a new devotional picture of it, with new framing and light; use image 0 only for the place and the murti, not for its people or signs. The picture: ${String(prompt || '').trim()}`;
}

/** The photo as a JPEG that fits inside REF_MAX x REF_MAX (Buffer), or null (no ffmpeg, unreadable file). */
export function shrinkRef(file, env = process.env, max = REF_MAX) {
  try {
    const r = spawnSync(env.FFMPEG_PATH || 'ffmpeg', ['-v', 'error', '-i', file, '-vf',
      `scale='min(${max},iw)':'min(${max},ih)':force_original_aspect_ratio=decrease:flags=lanczos`, '-frames:v', '1', '-q:v', '3', '-f', 'mjpeg', 'pipe:1'],
    { maxBuffer: 16 << 20 });
    return r.status === 0 && r.stdout?.length > 2000 && r.stdout[0] === 0xff && r.stdout[1] === 0xd8 ? r.stdout : null;
  } catch { return null; }
}

// ---- after the picture: sidecar and credits -------------------------------------------------------------------------
/** What a picture made from a reference photo keeps about it (the sidecar; absolute paths dropped). */
export function refRecord(ref, extra = {}) {
  if (!ref) return null;
  const { file, ...rest } = ref;
  return { ai: true, ...rest, ...extra };
}
export const refFile = (img) => `${img}.ref.json`;
export function readRef(img) {
  try { return img ? JSON.parse(fs.readFileSync(refFile(img), 'utf8')) : null; } catch { return null; }
}
export function writeRef(img, ref) {
  try { if (ref) fs.writeFileSync(refFile(img), `${JSON.stringify(ref, null, 2)}\n`); else fs.rmSync(refFile(img), { force: true }); } catch { /* read-only dir */ }
}
export const clearRef = (img) => writeRef(img, null);

/** The description / caption line: the photo's author and licence, and that the picture is an AI change of it (CC BY). */
export const refCredit = (ref) => `AI chitra (sanketik), asli photo par adharit (AI se badla gaya): ${creditLine(ref)}`;
/** The on-screen line (ASCII only, so the text gate never stops a render over a name). */
export function refLabel(ref) {
  const a = String(ref?.author || '').trim();
  return (/^[\x20-\x7E]{1,40}$/.test(a) ? `AI chitra, photo: ${a}` : 'AI chitra, photo credit: description').slice(0, 60);
}
