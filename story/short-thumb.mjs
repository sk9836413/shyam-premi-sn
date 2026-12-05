// Custom thumbnail of every Short (owner, 5 Dec 2026: "shorts me bhi thumbnail"). Decode of 233 viral devotional
// Shorts (viral-radar, 5 Dec 2026): the deity's face shown big (63%), warm cinematic light (43%), a golden glow (the
// best median views), no text (36%) or ONE short bold line, and never a band across the face. Our old thumbnail was the
// frame at 0.1 s: a small picture under a big text panel and pill. This one is the scene-1 picture full-bleed, face in
// the upper half with a soft golden halo, and at most two short lines of gold words in the middle-lower band (kept inside
// the centre 1080x1350, so the 4:5 / square crops of search and Instagram keep them).
// Written as out/<slug>-cover.jpg: scripts/youtube.mjs coverFrame() uploads that file with thumbnails.set instead of
// the frame at 0.1 s (and falls back to the frame if it is missing).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { coverWords } from './cover.mjs';
import { DISPLAY, displayFaces, displayGate, fitInkScript } from './glyphs.mjs';
import { chrome } from './status-overlays.mjs';

const FONTS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../brand/fonts');
const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** The thumbnail words: the Short's cover words without emoji, at most ~26 characters ("" = picture only). */
export function thumbWords(spec) {
  let w = String(coverWords(spec) || '').replace(EMOJI, '').replace(/\s+/g, ' ').trim();
  if ([...w].length > 26) w = w.replace(/^(आज है|कल है|परसों है)\s+/, '');
  if ([...w].length > 26) w = w.split(' ').slice(0, 3).join(' ');
  return [...w].length > 26 ? '' : w;
}

// Two lines at most, split where the halves are closest in length.
function twoLines(text) {
  const w = text.split(' ').filter(Boolean);
  if (w.length < 2 || [...text].length <= 11) return [text];
  let best = [text], diff = Infinity;
  for (let k = 1; k < w.length; k++) {
    const a = w.slice(0, k).join(' '), b = w.slice(k).join(' ');
    if (Math.abs(a.length - b.length) < diff) { diff = Math.abs(a.length - b.length); best = [a, b]; }
  }
  return best;
}

/** The page: picture (file path), focus { x, y } in 0-1 of the picture (the face), words. */
export function shortThumbHtml({ picture, focus = { x: 0.5, y: 0.32 }, words = '' }) {
  const fx = Math.round(focus.x * 100), fy = Math.round(focus.y * 100);
  const lines = words ? twoLines(words) : [];
  const urlOf = (f) => pathToFileURL(path.join(FONTS, f)).href;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${displayFaces(urlOf)}
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1080px; height: 1920px; overflow: hidden; background: #1a0700; }
  .bg { position: absolute; inset: -60px; background: url('${pathToFileURL(picture).href}') center / cover no-repeat; filter: blur(34px) brightness(.55) saturate(1.2); }
  .pic { position: absolute; left: 0; right: 0; top: 0; height: 1580px; background: url('${pathToFileURL(picture).href}') ${fx}% ${fy}% / cover no-repeat;
    filter: saturate(1.18) contrast(1.06) brightness(1.04); -webkit-mask-image: linear-gradient(180deg, #000 78%, transparent 100%); }
  .warm { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,170,60,.10), rgba(120,30,0,.06) 45%, rgba(40,6,0,.80) 100%); mix-blend-mode: normal; }
  .halo { position: absolute; left: 50%; top: 31%; width: 1250px; height: 1250px; transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(255,214,120,.42) 0%, rgba(255,170,60,.18) 34%, transparent 62%); mix-blend-mode: screen; }
  .vig { position: absolute; inset: 0; box-shadow: inset 0 0 260px 60px rgba(20,4,0,.75); }
  .words { position: absolute; left: 50px; right: 50px; top: 1120px; height: 440px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .w { height: ${lines.length > 1 ? 205 : 260}px; font-family: ${DISPLAY}, 'Noto Color Emoji', sans-serif; font-weight: 700; white-space: nowrap; max-width: 980px; width: 980px; text-align: center;
    color: #ffd45a; background: linear-gradient(180deg, #fff3b0 0%, #ffd45a 45%, #f0a020 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 2px #2a0800) drop-shadow(0 0 2px #2a0800) drop-shadow(0 6px 10px rgba(0,0,0,.85)) drop-shadow(0 0 28px rgba(255,150,40,.55)); }
  </style></head><body><div class="bg"></div><div class="pic"></div><div class="warm"></div><div class="halo"></div><div class="vig"></div>
  ${lines.length ? `<div class="words">${lines.map((l) => `<div class="w">${esc(l)}</div>`).join('')}</div>${fitInkScript('.w', lines.length > 1 ? 175 : 210, 70)}` : ''}
  </body></html>`;
}

/**
 * Writes <outJpg> (1080x1920 JPEG, under 2 MB) or returns null on any failure (the upload then uses the frame at 0.1 s).
 * picture: the scene-1 still (or the clip's first frame), focus: the face position in it.
 */
export function makeShortThumb(spec, picture, outJpg, { focus, ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg' } = {}) {
  try {
    if (!picture || !fs.existsSync(picture)) return null;
    let words = thumbWords(spec);
    if (words && displayGate([{ where: 'thumbnail', text: words }], FONTS).length) words = '';
    const work = path.join(path.dirname(outJpg), `.thumb-${spec.slug}`);
    fs.mkdirSync(work, { recursive: true });
    const page = path.join(work, 'thumb.html');
    fs.writeFileSync(page, shortThumbHtml({ picture: path.resolve(picture), focus, words }));
    const png = path.join(work, 'thumb.png');
    spawnSync(chrome(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox', '--allow-file-access-from-files',
      '--force-device-scale-factor=1', '--window-size=1080,1920', '--virtual-time-budget=4000', `--screenshot=${png}`, pathToFileURL(page).href],
    { encoding: 'utf8', timeout: 90000 });
    if (!fs.existsSync(png)) return null;
    spawnSync(ffmpeg, ['-v', 'error', '-y', '-i', png, '-q:v', '3', outJpg], { encoding: 'utf8' });
    fs.rmSync(work, { recursive: true, force: true });
    return fs.existsSync(outJpg) && fs.statSync(outJpg).size < 2e6 ? outJpg : null;
  } catch (e) {
    console.log(`short thumbnail skipped: ${e.message}`);
    return null;
  }
}
