// The picture library: a picture source with no quota at all. Owner, 8 Dec 2026: "image multiple source se banao jo
// sabse best h priority wo rakho lekin kisi ki quota ya koi chij se upload nahi rukni chaiye".
// Every Short that passes the picture gate leaves its AI pictures of ONE deity in brand/photo-bank/deity-<key>/ (at most
// LIBRARY_MAX a deity; the workflow commits them with the Short). When a later Short gets no picture from Workers AI
// (klein, then schnell), Kaggle FLUX, the owner's real stills or the temple's real photos, animate/frames.mjs
// fallbackImage() shows a library picture of the deity its scene names (else of the Short's main deity) instead of the
// plain stand-in, so the picture gate (story/picture-gate.mjs, unchanged) does not stop the upload.
// Only pictures the deity look check (scripts/deity-check.mjs) passed and that show the deity alone are kept.
// Never a different deity: a scene that names two or more deities is not kept, and a picture is only taken from the
// folder of a deity named in the scene or, for a scene with no deity (a close-up of a bhakt, a diya), the Short's most
// named deity. The deity names come from scripts/deity-looks.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCheck } from './deity-check.mjs';
import { deitiesIn, deityLooks } from './deity-looks.mjs';
import { hashStr } from './seeds.mjs';

export const LIBRARY_MAX = 4; // ~150 KB each: about 40 deities x 4 = ~24 MB at most, no churn (full folders take no more)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const libraryDir = (key, root = ROOT) => path.join(root, 'brand', 'photo-bank', `deity-${key}`);
const jpgs = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f)).sort().map((f) => path.join(dir, f)) : []);

/** The deity a Short shows most (its scenes' prompts), or null. */
export function mainDeity(spec) {
  const n = {};
  for (const s of spec?.scenes || spec?.images || []) for (const k of deitiesIn(s.prompt || '')) n[k] = (n[k] || 0) + 1;
  for (const k of deitiesIn(`${spec?.deity || ''} ${spec?.title || ''}`)) n[k] = (n[k] || 0) + 2;
  return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
}

/** A library picture for a scene: { file, source } or null. i spreads the picks over the folder. */
export function libraryPicture(spec, prompt, i = 0, root = ROOT) {
  const named = deitiesIn(prompt || '');
  const keys = named.length ? named : [mainDeity(spec)].filter(Boolean);
  for (const k of keys) {
    const list = jpgs(libraryDir(k, root));
    // Spread by the Short's slug too (19 Dec 2026: no repeated pictures), so two Shorts that fall back on the same
    // deity's folder do not open on the same picture.
    if (list.length) return { file: list[(hashStr(spec?.slug || '') + i) % list.length], source: `library:${k}` };
  }
  return null;
}

/**
 * Keeps AI pictures of a single deity: items = [{ file, prompt, i, model? }] (only pictures a Short really showed and
 * that passed its picture gate). Returns the kept paths. Never throws.
 */
export function keepPictures(items, { slug, today = new Date().toISOString().slice(0, 10), root = ROOT, log = () => {} } = {}) {
  const kept = [];
  for (const it of items || []) {
    try {
      const keys = deitiesIn(it.prompt || '');
      if (keys.length !== 1 || !fs.existsSync(it.file) || fs.statSync(it.file).size < 20e3) continue;
      // Only a picture the deity look check passed, showing the deity alone (it stands in for any scene of that deity:
      // Vidur or a bhakt beside Shri Krishna would not fit another story). 9 Dec 2026: 4 Hanuman pictures with a beard.
      const c = readCheck(it.file);
      if (!c?.checked || !c.ok || (c.others ?? 1) > 0 || (c.visible && !c.visible.includes(keys[0]))) continue;
      // Never a picture made from a real photo (scripts/ref-photos.mjs): it shows one real temple's murti, and the
      // photo's credit would not travel with it.
      if (fs.existsSync(`${it.file}.ref.json`)) continue;
      const dir = libraryDir(keys[0], root);
      if (jpgs(dir).length >= LIBRARY_MAX) continue;
      const name = `${slug}-${it.i}.jpg`.replace(/[^\w.-]/g, '_');
      if (fs.existsSync(path.join(dir, name))) continue;
      fs.mkdirSync(dir, { recursive: true });
      fs.copyFileSync(it.file, path.join(dir, name));
      fs.writeFileSync(path.join(dir, name.replace(/\.jpe?g$/i, '.json')), `${JSON.stringify({ ai: true, source: `library: ${slug} scene ${it.i}${it.model ? ` (${it.model})` : ''}`, prompt: it.prompt, made: today }, null, 2)}\n`);
      kept.push(path.join(dir, name));
    } catch (e) { log(`library: ${e.message}`); }
  }
  return kept;
}

// The photo job's daily topup (scripts/photos.mjs topup, at most 2 Workers AI pictures a day, festivals first) also
// fills the library: one devotional portrait for each of these deities that has fewer than LIBRARY_SEED_MIN pictures.
export const LIBRARY_SEED = ['krishna', 'ram', 'hanuman', 'shiv', 'ganesh', 'durga', 'lakshmi', 'vishnu', 'radha', 'sita',
  'parvati', 'saraswati', 'bal-krishna', 'shani', 'surya', 'salasar-balaji', 'kali', 'jagannath'];
export const LIBRARY_SEED_MIN = 2;
/** Deity keys whose library folder still needs a seed portrait, in LIBRARY_SEED order. */
export function libraryWants(root = ROOT) {
  return LIBRARY_SEED.filter((k) => deityNames(k).length && jpgs(libraryDir(k, root)).length < LIBRARY_SEED_MIN);
}
const deityNames = (key) => deityLooks().deities.find((d) => d.key === key)?.names || [];
/** A seed portrait prompt for a deity (scripts/flux.mjs adds the researched look). */
export function libraryPrompt(key) {
  return `Devotional darshan portrait of ${deityNames(key)[0] || key}, the deity centred and fully in frame, a temple sanctum with brass diyas and marigold garlands behind`;
}
