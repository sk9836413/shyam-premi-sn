// The lock behind "no photo or video twice" (owner, 23 Dec 2026: "koi photo video repeat nahi karni h"). Every picture a
// Short shows leaves a fingerprint (64-bit difference hash: the same for a resized, recoloured or re-encoded copy) in its
// published spec (`picture_prints`); story/render-story.mjs refuses a picture whose print an earlier Short already has.
// automation/picture-prints.json holds the prints of the pictures used before 23 Dec 2026.
//   node scripts/picture-prints.mjs add <label> <file> [...]     add pictures to that list
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const LEDGER = path.join(ROOT, 'automation', 'picture-prints.json');
export const NEAR = 8; // bits of 64 that may differ: the same picture, or the next frame of the same darshan (23 Dec 2026: other pictures 9-31)

/** The print of a picture (or of a clip's first frame) as 16 hex digits, or null when it cannot be read or is blank. */
export function printOf(file, ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg') {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-frames:v', '1', '-vf', 'scale=9:8:flags=area,format=gray', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 20 });
  const p = r.stdout;
  if (r.status !== 0 || !p || p.length < 72) return null;
  if (Math.max(...p.subarray(0, 72)) - Math.min(...p.subarray(0, 72)) < 12) return null; // a plain background is no picture
  let bits = '';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += p[y * 9 + x] > p[y * 9 + x + 1] ? 1 : 0;
  return BigInt(`0b${bits}`).toString(16).padStart(16, '0');
}
export function distance(a, b) {
  let v = BigInt(`0x${a}`) ^ BigInt(`0x${b}`), n = 0;
  while (v) { n += Number(v & 1n); v >>= 1n; }
  return n;
}
/** [{ print, slug }] of every earlier Short (story/published) and the ledger; never the Short itself or its trial. */
export function knownPrints(slug, { dir = path.join(ROOT, 'story', 'published'), ledger = LEDGER } = {}) {
  const own = String(slug || '').replace(/-trial$/, '');
  const out = [];
  if (fs.existsSync(ledger)) for (const [label, list] of Object.entries(JSON.parse(fs.readFileSync(ledger, 'utf8')).prints || {})) for (const print of list) out.push({ print, slug: label });
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.json') || f.replace(/(-trial)?\.json$/, '') === own) continue;
      const text = fs.readFileSync(path.join(dir, f), 'utf8');
      if (!text.includes('"picture_prints"')) continue;
      try { for (const print of JSON.parse(text).picture_prints || []) out.push({ print, slug: f.slice(0, -5) }); } catch { /* not a spec */ }
    }
  }
  return out;
}
/** The earlier Short that showed this picture, or null. */
export const seenIn = (print, known) => (print ? known.find((k) => distance(k.print, print) <= NEAR)?.slug || null : null);

/**
 * The decision for one Short: items = [{ i, print, real }] of its scenes in order. Returns { repeats: [{ i, slug }], swap:
 * { i: j } (scene i shows scene j's new picture instead), ok, why }. Not ok: under half of the scenes have a new picture.
 */
export function printGate(items, known) {
  const repeats = items.map((x) => ({ i: x.i, slug: seenIn(x.print, known) })).filter((x) => x.slug);
  const bad = new Set(repeats.map((x) => x.i));
  const fresh = items.filter((x) => !bad.has(x.i));
  const ok = !repeats.length || (fresh.length > 0 && fresh.length >= items.length / 2);
  const swap = {};
  if (ok) repeats.forEach((x, k) => { swap[x.i] = fresh[k % fresh.length].i; });
  return { repeats, swap, ok, why: repeats.map((x) => `scene ${x.i + 1} = ${x.slug}`).join(', ') };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href && process.argv[2] === 'add') {
  const [label, ...files] = process.argv.slice(3);
  const j = fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, 'utf8')) : { note: 'Pictures already used (scripts/picture-prints.mjs). Never remove a print: it would let the picture come back.', prints: {} };
  const prints = files.map((f) => printOf(f)).filter(Boolean);
  j.prints[label] = [...new Set([...(j.prints[label] || []), ...prints])];
  fs.writeFileSync(LEDGER, `${JSON.stringify(j, null, 1)}\n`);
  console.log(`${label}: ${prints.length} of ${files.length}`);
}
