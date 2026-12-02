// Proof frames for the on-screen text fixes (owner, 2 Dec 2026: "□" at subtitle line ends, "जी" drawn like "जो",
// "दादी जी कादरबार"). Renders single stills (no video) into <outdir>, the old way next to the production code:
//   subtitle-old.png   one drawtext per block, lines joined by "\n" (the runner's ffmpeg drew a box at every line end)
//   subtitle-new.png   story/glyphs.mjs drawLines, exactly as story/render-story.mjs calls it (subtitle, hook, source)
//   cover-old.png      story/cover.mjs factsCover as it was before the fix (git ${BEFORE}): Yatra One in a 1.1 line box with
//                      overflow:hidden, which cut the top of the ii-matra off ("लक्ष्मण जी ने" read "जो")
//   cover-new.png      story/cover.mjs factsCover today (Devanagari in Tiro Devanagari Hindi bold, sized by its ink)
//   overlay-old.png    story/status-overlays.mjs makeOverlays before the fix (Yatra One + the no-break space: "कादरबार")
//   overlay-new.png    story/status-overlays.mjs overlayHtml today
// node scripts/text-proof.mjs <outdir>     (SUB_FONT / FFMPEG_PATH / CHROME as for the renderers;
// .github/workflows/text-proof.yml runs it on the GitHub runner, where the box appeared)
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { drawLines, fitText, fontInfo } from '../story/glyphs.mjs';
import { factsCover } from '../story/cover.mjs';
import { chrome, overlayHtml } from '../story/status-overlays.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// main before the text fix (2 Dec 2026); its renderer modules are loaded from git for the 'old' pictures
const BEFORE = process.env.PROOF_BEFORE || '279b86c';
const before = async (file) => {
  const tmp = path.join(ROOT, path.dirname(file), `.before-${path.basename(file)}`);
  fs.writeFileSync(tmp, execFileSync('git', ['show', `${BEFORE}:${file}`], { cwd: ROOT }));
  try { return await import(pathToFileURL(tmp).href); } finally { fs.rmSync(tmp, { force: true }); }
};
const FF = process.env.FFMPEG_PATH || (fs.existsSync('E:/tools/ffmpeg/bin/ffmpeg.exe') ? 'E:/tools/ffmpeg/bin/ffmpeg.exe' : 'ffmpeg');
const FONT = process.env.SUB_FONT || 'C\\:/Windows/Fonts/segoeuib.ttf';
const out = path.resolve(process.argv[2] || 'proof');
const work = path.join(out, 'work');
fs.mkdirSync(work, { recursive: true });
const esc = (p) => p.replace(/\\/g, '/').replace(/:/g, '\\:');
const ff = (args) => {
  const r = spawnSync(FF, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr);
};
const wrap = (text, n) => text.split(' ').reduce((lines, word) => {
  const last = lines[lines.length - 1];
  if (last && (last + ' ' + word).length <= n) lines[lines.length - 1] = `${last} ${word}`;
  else lines.push(word);
  return lines;
}, []);
const fit = (t) => fitText(t, fontInfo(FONT));

// ---- ffmpeg text (Ramayan Tathya 4, 1 Dec 2026: the same strings, sizes and places as story/render-story.mjs) -------
// One 1080x1920 frame each, cropped to y 300-1600: the source line (y 330), the hook and the first subtitle (y 1385).
const SUB = 'Lakshman ji ne Mata Sita ke kaun se gehne pehchaane the?';
const HOOK = 'Lakshman ji ne kaun se gehne pehchaane?';
const SRC = 'Valmiki Ramayan, Kishkindha Kand, Sarga 6';
const bg = ['-f', 'lavfi', '-i', 'color=c=0x6a3a10:s=1080x1920', '-frames:v', '1'];
const old = (name, text, opts) => {
  const f = path.join(work, `${name}.txt`);
  fs.writeFileSync(f, text);
  return `drawtext=fontfile='${FONT}':textfile='${esc(f)}':${opts}`;
};
ff([...bg, '-vf', [
  old('old-src', wrap(SRC, 24).join('\n'), 'fontsize=58:fontcolor=0xFFE7A8:line_spacing=12:box=1:boxcolor=0x4a0d0d@0.86:boxborderw=26:x=(w-text_w)/2:y=330'),
  old('old-hook', wrap(HOOK, 18).join('\n'), 'fontsize=84:fontcolor=0xFFE27A:line_spacing=14:box=1:boxcolor=0x1a0b00@0.72:boxborderw=34:x=(w-text_w)/2:y=1075'),
  old('old-sub', wrap(SUB, 30).join('\n'), 'fontsize=50:fontcolor=white:line_spacing=12:box=1:boxcolor=0x000000@0.55:boxborderw=22:x=(w-text_w)/2:y=1385'),
].join(',') + ',crop=1080:1300:0:300', path.join(out, 'subtitle-old.png')]);
ff([...bg, '-vf', [
  drawLines({ font: FONT, esc, lines: wrap(fit(SRC), 24), files: (n) => path.join(work, `src-${n}.txt`), size: 58, color: '0xFFE7A8', y: 330, box: '0x4a0d0d@0.86', pad: [12, 26] }).filter,
  drawLines({ font: FONT, esc, lines: wrap(fit(HOOK), 18), files: (n) => path.join(work, `hook-${n}.txt`), size: 84, color: '0xFFE27A', y: { bottom: 1345 }, box: '0x1a0b00@0.72', pad: [14, 34] }).filter,
  drawLines({ font: FONT, esc, lines: wrap(fit(SUB), 30), files: (n) => path.join(work, `sub-${n}.txt`), size: 50, color: 'white', y: 1385, box: '0x000000@0.55', pad: [10, 22] }).filter,
].join(',') + ',crop=1080:1300:0:300', path.join(out, 'subtitle-new.png')]);

// ---- Chrome text ----------------------------------------------------------------------------------------------------
const shot = (html, png, w, h) => {
  const page = path.join(work, `${path.basename(png, '.png')}.html`);
  fs.writeFileSync(page, html);
  spawnSync(chrome(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--default-background-color=00000000', `--window-size=${w},${h}`, '--virtual-time-budget=4000',
    `--screenshot=${png}`, pathToFileURL(page).href], { encoding: 'utf8', timeout: 90000 });
  if (!fs.existsSync(png)) throw new Error(`Chrome made no ${png}`);
  return png;
};
// A transparent 1080x1920 overlay over a brown background, cropped to the text area.
const flatten = (png, dest, crop) => ff(['-f', 'lavfi', '-i', 'color=c=0x6a3a10:s=1080x1920', '-i', png, '-filter_complex', `[0][1]overlay,crop=${crop}`, '-frames:v', '1', dest]);
const oldDir = path.join(work, 'old');
fs.mkdirSync(oldDir, { recursive: true });

// Facts cover: the 1 Dec 2026 lines (Ramayan Tathya 4), drawn by the old and by today's story/cover.mjs.
const lines = ['लक्ष्मण जी ने', 'कौन से गहने', 'पहचाने?'];
(await before('story/cover.mjs')).factsCover({ cover_lines: lines }, path.join(oldDir, 'cover.png'));
flatten(path.join(oldDir, 'cover.png'), path.join(out, 'cover-old.png'), '1080:560:0:270');
factsCover({ cover_lines: lines }, path.join(work, 'cover-new.png'));
flatten(path.join(work, 'cover-new.png'), path.join(out, 'cover-new.png'), '1080:560:0:270');

// Status overlay: the Vivah Utsav big line, drawn by the old and by today's story/status-overlays.mjs.
const big = 'दादी जी का दरबार';
const [oldOverlay] = (await before('story/status-overlays.mjs')).makeOverlays({ scenes: [{ big, line: 'लक्ष्मण जी ने' }] }, oldDir);
flatten(oldOverlay, path.join(out, 'overlay-old.png'), '1080:420:0:1380');
shot(overlayHtml({ big, line: 'लक्ष्मण जी ने' }, { scenes: [] }), path.join(work, 'overlay-new.png'), 1080, 1920);
flatten(path.join(work, 'overlay-new.png'), path.join(out, 'overlay-new.png'), '1080:420:0:1380');

fs.rmSync(work, { recursive: true, force: true });
console.log(JSON.stringify(fs.readdirSync(out).filter((f) => f.endsWith('.png')).map((f) => path.join(out, f))));
