// No two Shorts open the same way (owner, 23 Dec 2026: "video ka hook different rakho sabhi ka"). Compares the opening
// words of a new Short with every Short of the last days (story/published): "सब साथ छोड़ दें… पर <name>" ran on 21 and 23 Dec.
import fs from 'node:fs';
import path from 'node:path';

export const DAYS = 21;
const words = (t) => String(t || '').normalize('NFC').replace(/[^\p{L}\p{M}\s]/gu, ' ').split(/\s+/).filter(Boolean);
/** The first three words of the opening line; '' when it is shorter. */
export const opening = (spec) => { const w = words(spec.scenes?.[0]?.tts); return w.length >= 3 ? w.slice(0, 3).join(' ') : ''; };

/** The slug of a Short of the last DAYS days that opens with the same three words, or null. */
export function sameOpening(spec, { dir = 'story/published', days = DAYS } = {}) {
  const mine = opening(spec);
  const day = String(spec.slug || '').slice(0, 10);
  if (!mine || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !fs.existsSync(dir)) return null;
  const from = new Date(Date.parse(`${day}T00:00:00Z`) - days * 864e5).toISOString().slice(0, 10);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && x.slice(0, 10) >= from && x.slice(0, 10) <= day).sort().reverse()) {
    if (f === `${spec.slug}.json`) continue;
    try { if (opening(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))) === mine) return f.replace(/\.json$/, ''); } catch { /* not a spec */ }
  }
  return null;
}
