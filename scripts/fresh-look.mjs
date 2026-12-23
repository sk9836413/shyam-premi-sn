// No picture twice (owner, 23 Dec 2026: "image repeat mat karna warna flag hota h"; Instagram stopped recommending the
// account for unoriginal content). 23 Dec scan: 52 scenes of the last days had asked for the same picture as an earlier
// Short (the Sawaal sets, the Thursday / Saturday day status, the Ramayan source card), so the results looked alike. A
// scene whose prompt was used in the last DAYS days is now asked for in another composition, place and palette; the
// deity's look is never touched. Khatu Shyam ji's sheesh and the Dadi temples keep their exact prompts: their banks have
// their own no-repeat rule (scripts/daily-darshan.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DAYS = 60;
export const SAME = 0.75; // share of common words from which two prompts ask for the same picture
const KEEP = /\bsheesh\b|\bhead only\b|rani sati|dhandhan|trishul adorned with a red chunari/i;

const ANGLE = ['three-quarter view from the left', 'slight low angle looking up', 'three-quarter view from the right', 'straight-on symmetrical view', 'slightly raised angle looking down',
  'framed by softly blurred diyas in the foreground', 'subject placed on the left third of the picture', 'subject placed on the right third of the picture'];
const FAR = ['wide view with the whole surroundings visible', 'side view in profile'];
const PLACE = ['on a misty riverside ghat', 'in a pillared stone temple hall', 'in a courtyard garden full of flowers', 'under a huge old banyan tree', 'before snow-covered Himalayan peaks',
  'in a royal palace hall with carved arches', 'in a forest clearing with rays of light', 'on a hilltop above a valley of clouds'];
const PALETTE = ['deep blue and gold palette', 'soft pink and peach dawn palette', 'emerald green and gold palette', 'violet and amber dusk palette', 'white and silver moonlit palette', 'rich maroon and brass palette', 'fresh turquoise and saffron palette'];
const PLACED = /\b(temple|sanctum|ghat|river|sea|ocean|forest|garden|hill|mountain|palace|court|courtyard|ashram|hermitage|hut|village|battlefield|plain|room|house|home|kitchen|school|street|cave|field|road|stand|sky)\b/i;
const TIMED = /\b(dawn|sunrise|morning|evening|dusk|twilight|night|sunset|moonlit)\b/i;

const words = (t) => new Set(String(t || '').toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => w.length > 2));
export function similar(a, b) {
  const x = words(a), y = words(b);
  if (!x.size || !y.size) return 0;
  let n = 0;
  for (const w of x) if (y.has(w)) n++;
  return n / Math.max(x.size, y.size);
}
const hash = (s) => [...String(s)].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 7);

const seen = new Map();
/** [{ slug, prompt }] of the Shorts of the DAYS days before `day`, from story/published. */
export function earlier(day, dir = path.join(ROOT, 'story', 'published')) {
  const key = `${dir}|${day}`;
  if (seen.has(key)) return seen.get(key);
  const from = new Date(Date.parse(`${day}T00:00:00Z`) - DAYS * 864e5).toISOString().slice(0, 10);
  const out = [];
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.json') || f.slice(0, 10) < from || f.slice(0, 10) > day || /-trial\.json$/.test(f)) continue;
      try { const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); if (Array.isArray(j.scenes)) for (const s of j.scenes) if (s.prompt) out.push({ slug: f.slice(0, -5), prompt: s.prompt }); } catch { /* not a spec */ }
    }
  }
  seen.set(key, out);
  return out;
}

/** The prompt to ask for: unchanged when new, else the same subject in another composition. `look` = festival variant k. */
export function freshPrompt(prompt, { slug = '', look = 0, first = false, dir } = {}) {
  const day = /^\d{4}-\d{2}-\d{2}/.exec(slug)?.[0];
  if (!prompt || !day || KEEP.test(prompt)) return prompt;
  const uses = new Set(earlier(day, dir).filter((e) => e.slug !== slug && similar(e.prompt, prompt) >= SAME).map((e) => e.slug)).size + Number(look || 0);
  if (!uses) return prompt;
  const h = hash([...words(prompt)].slice(0, 12).join(' '));
  const angles = first ? ANGLE : [...ANGLE, ...FAR];
  const extra = [angles[(h + uses) % angles.length], ...(PLACED.test(prompt) ? [] : [PLACE[(h + 3 * uses) % PLACE.length]]), ...(TIMED.test(prompt) ? [] : [PALETTE[(h + 2 * uses) % PALETTE.length]])];
  return `${extra[0][0].toUpperCase()}${extra[0].slice(1)}: ${prompt.replace(/[.\s]+$/, '')}, ${extra.slice(1).join(', ') || 'a clearly different composition'}`;
}
