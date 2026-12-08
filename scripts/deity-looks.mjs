// How every deity must look in a picture (owner, 8 Dec 2026: "bhagwan ke bare me research karo or sare images proper
// banwao"). automation/deity-looks.json holds, per deity, the popular calendar-art / temple murti form (skin colour,
// arms and what they hold, clothes, crown, vahana, marks), what the image models get wrong ("never") and the sources it
// was checked against. deityPrompt() adds the look of every deity a prompt names, so every picture source (Workers AI
// klein / schnell, Kaggle FLUX, the photo posts, the Veo kit, the long video) draws the same, correct form.
// Khatu Shyam ji stays the SHEESH only (animate/frames.mjs iconography, scripts/shyam-darshan.mjs SHEESH_LOOK).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'automation', 'deity-looks.json');
let data = null;
/** { general: [...], deities: [{ key, names, look, arms, never, replaces?, sources }] } */
export function deityLooks() {
  if (!data) {
    try { data = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { data = { general: [], deities: [] }; }
    for (const d of data.deities) {
      // whole words, any case; "Kali" is never "Kali Yuga"
      const alts = d.names.map((n) => n.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s-]+')).join('|');
      d.re = new RegExp(`(?<![\\w-])(?:${alts})(?![\\w-])${d.key === 'kali' ? '(?!\\s*yug)' : ''}`, 'i');
    }
  }
  return data;
}

/** Keys of the deities a text names, in the order they first appear (a more exact form replaces the general one). */
export function deitiesIn(text) {
  const t = String(text || '');
  const found = [];
  for (const d of deityLooks().deities) {
    const m = d.re.exec(t);
    if (m) found.push({ key: d.key, at: m.index, replaces: d.replaces || [] });
  }
  const dropped = new Set(found.flatMap((f) => f.replaces));
  return found.filter((f) => !dropped.has(f.key)).sort((a, b) => a.at - b.at).map((f) => f.key);
}

// The looks go after this marker; a prompt that already has it is only read up to it (so a second call, or a name inside
// a look, never adds anything). Only the positive look goes in: image models often DRAW what a prompt says "no" to
// (FLUX ignored "no beard", animate/REPORT.md), so each look already says "clean-shaven", "exactly four arms" and so
// on, and the never-lists stay for review and for a negative prompt where a model has one.
export const LOOKS_MARK = '. Iconography: ';

/** The prompt with the look of each deity it names (at most 3). Idempotent. */
export function deityPrompt(prompt, { max = 3 } = {}) {
  const p = String(prompt || '');
  if (p.includes(LOOKS_MARK)) return p;
  const keys = deitiesIn(p).filter((k) => k !== 'khatu-shyam').slice(0, max);
  const byKey = new Map(deityLooks().deities.map((d) => [d.key, d]));
  const looks = keys.map((k) => byKey.get(k)).filter((d) => d && !p.includes(d.look));
  if (!looks.length) return p;
  return `${p.replace(/[.\s]+$/, '')}${LOOKS_MARK}${looks.map((d) => d.look.replace(/\.$/, '')).join('. ')}.`;
}

/** What must never be drawn for the deities a prompt names (a negative prompt, where a model takes one). */
export function deityNever(prompt) {
  const p = String(prompt || '').split(LOOKS_MARK)[0];
  const byKey = new Map(deityLooks().deities.map((d) => [d.key, d]));
  return deitiesIn(p).flatMap((k) => byKey.get(k)?.never || []);
}
