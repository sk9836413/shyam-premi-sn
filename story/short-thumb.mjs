// Custom thumbnail of every Short (owner, 5 Dec 2026: "shorts me bhi thumbnail"). Decode of 233 viral devotional
// Shorts (viral-radar, 5 Dec 2026): the deity's face shown big (63%), warm cinematic light (43%), a golden glow (the
// best median views), no text (36%) or ONE short bold line, and never a band across the face. Our old thumbnail was the
// frame at 0.1 s: a small picture under a big text panel and pill. Since 23 Dec 2026 the design changes with the day and
// the slot (story/poster-styles.mjs); before that every Short had the scene-1 picture full-bleed, face in
// the upper half with a soft golden halo, and at most two short lines of gold words in the middle-lower band (kept inside
// the centre 1080x1350, so the 4:5 / square crops of search and Instagram keep them).
// Written as out/<slug>-cover.jpg: scripts/youtube.mjs coverFrame() uploads that file with thumbnails.set instead of
// the frame at 0.1 s (and falls back to the frame if it is missing).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { coverWords } from './cover.mjs';
import { displayGate } from './glyphs.mjs';
import { posterHtml, posterStyle } from './poster-styles.mjs';
import { chrome } from './status-overlays.mjs';

const FONTS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../brand/fonts');
const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu;

/** The thumbnail words: the Short's cover words without emoji, at most ~26 characters ("" = picture only). */
export function thumbWords(spec) {
  let w = String(coverWords(spec) || '').replace(EMOJI, '').replace(/\s+/g, ' ').trim();
  if ([...w].length > 26) w = w.replace(/^(आज है|कल है|परसों है)\s+/, '');
  if ([...w].length > 26) w = w.split(' ').slice(0, 3).join(' ');
  return [...w].length > 26 ? '' : w;
}

/**
 * The poster's words: a Short that opens with a question or an exclamation shows that line (it is the hook, and no two
 * Shorts share it); otherwise the cover words. Up to 40 characters, three lines.
 */
export function posterWords(spec) {
  if (spec.poster) return String(spec.poster).trim();
  if (spec.format !== 'status') {
    const first = String(spec.scenes?.[0]?.tts || '').replace(EMOJI, '').match(/^[^?!।…]*[?!]/)?.[0]?.replace(/\s+/g, ' ').trim() || '';
    const n = [...first].length;
    if (n >= 10 && n <= 40) return first;
  }
  return thumbWords(spec);
}

/**
 * Writes <outJpg> (1080x1920 JPEG, under 2 MB) or returns null on any failure (the upload then uses the frame at 0.1 s).
 * picture: the scene-1 still (or the clip's first frame), focus: the face position in it.
 */
export function makeShortThumb(spec, picture, outJpg, { focus, ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg' } = {}) {
  try {
    if (!picture || !fs.existsSync(picture)) return null;
    const drawable = (w) => w && !displayGate([{ where: 'thumbnail', text: w }], FONTS).length;
    const words = [posterWords(spec), thumbWords(spec)].find(drawable) || '';
    const work = path.join(path.dirname(outJpg), `.thumb-${spec.slug}`);
    fs.mkdirSync(work, { recursive: true });
    const page = path.join(work, 'thumb.html');
    fs.writeFileSync(page, posterHtml({ picture, focus, words, style: posterStyle(spec.slug), fonts: FONTS }));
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
