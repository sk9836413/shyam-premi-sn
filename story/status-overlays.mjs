// Text overlays for the festival "WhatsApp status" Short (spec.format "status"): one transparent 1080x1920 PNG per
// scene, laid over the frame by render-story.mjs. Headless Chrome draws them, because ffmpeg's drawtext cannot shape
// Devanagari conjuncts and matras, and the end line carries an emoji.
//   scene.big     big Hindi blessing (Devanagari, gold; Devanagari in Tiro Devanagari Hindi bold, Roman in Yatra One: story/glyphs.mjs)
//   scene.line    one smaller Hindi line under it
//   scene.mantra  optional mantra / shloka line (Tiro Devanagari Hindi, saffron)
//   spec.cta      (loop status Shorts, scripts/status-engine.mjs) a red pill at the bottom of every scene, e.g.
//                 "स्टेटस पर लगाएं 📲"; scene 1's big is then the bold hook ("कल है खाटू श्याम जन्मोत्सव 🙏"), sized to fit
//   scene.cta     this scene's own pill instead of spec.cta (status-engine SUB_PILL on the middle scene: the subscribe ask)
//   end card      spec.endline (default "Apne parivaar ko bhejein 🙏 | Subscribe: Shyam Premi SN"), split at " | "
//   send card     spec.send { pre, big, pill } (loop status Shorts, research 20 Nov 2026: Instagram ranks sends per reach
//                 highest): the forwardable greeting of the last seconds ("आपको और आपके परिवार को" small, "<festival> की
//                 शुभकामनाएं 🙏" big, the pill "इसे अपने परिवार को भेजें 🙏"), makeSendOverlay -> overlay-send.png; render-story
//                 fades it in over the last scene's own overlay, then the loop fades into frame 0
// Fonts: brand/fonts (SIL OFL). Emoji: the system colour emoji font (CI installs fonts-noto-color-emoji).
// CHROME = path to Chrome/Edge if it is not found automatically.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DISPLAY, displayFaces, displayGate } from './glyphs.mjs';

const FONTS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../brand/fonts');
export const END_LINE = 'Apne parivaar ko bhejein 🙏 | Subscribe: Shyam Premi SN';

export function chrome() {
  const list = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const hit = list.find((p) => p && fs.existsSync(p));
  if (!hit) throw new Error('Chrome not found (set CHROME)');
  return hit;
}

const esc = (t) => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const font = (name, file) => `@font-face{font-family:'${name}';src:url('${pathToFileURL(path.join(FONTS, file)).href}')}`;

// Plan A looks of the daily darshan Shorts (spec.look, scripts/daily-darshan.mjs LOOKS): the same layout in other
// colours, so consecutive days don't look like one template. 'gold' (or none) = the original look.
const shade = (r, g, b) => `.panel{background:linear-gradient(to bottom,rgba(${r},${g},${b},0) 0%,rgba(${r},${g},${b},.78) 26%,rgba(${r},${g},${b},.9) 100%)}
    .panel.send{background:linear-gradient(to bottom,rgba(${r},${g},${b},0) 0%,rgba(${r},${g},${b},.82) 22%,rgba(${r},${g},${b},.93) 100%)}`;
export const LOOK_CSS = {
  gold: '',
  chandan: `${shade(60, 0, 12)}
    .big{color:#FFF3D6;text-shadow:0 0 16px rgba(255,200,120,.5),0 5px 0 #4a0010,0 8px 22px rgba(0,0,0,.85)}
    .mantra{color:#FFD9A0}.cta span{background:#7a0019;border-color:#FFF3D6}`,
  neel: `${shade(6, 12, 44)}
    .big{color:#FFE9A8;text-shadow:0 0 20px rgba(120,160,255,.55),0 5px 0 #0a1440,0 8px 22px rgba(0,0,0,.85)}
    .mantra{color:#BBD4FF}.cta span{background:#1a3a8a;border-color:#FFE9A8}`,
  kesar: `${shade(80, 26, 0)}
    .big{color:#FFFFFF;text-shadow:0 0 18px rgba(255,120,0,.8),0 5px 0 #8a3300,0 8px 22px rgba(0,0,0,.85)}
    .mantra{color:#FFE0B2}.cta span{background:#e65100;border-color:#FFFFFF}`,
};
export function overlayHtml(scene, spec) {
  const css = `${displayFaces((f) => pathToFileURL(path.join(FONTS, f)).href)}${font('Tiro', 'TiroDevanagariHindi-Regular.ttf')}
    html,body{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden}
    .nw{white-space:nowrap}
    .panel{position:absolute;left:0;right:0;bottom:0;height:640px;
      background:linear-gradient(to bottom,rgba(26,8,0,0) 0%,rgba(26,8,0,.78) 26%,rgba(26,8,0,.9) 100%)}
    .box{position:absolute;left:50px;right:50px;bottom:120px;text-align:center}
    .big{font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:118px;line-height:1.12;color:#FFD54A;
      text-shadow:0 0 18px rgba(255,140,0,.55),0 5px 0 #5a1f00,0 8px 22px rgba(0,0,0,.85)}
    .pre{font-weight:700;font-family:${DISPLAY},sans-serif;font-size:66px;line-height:1.1;color:#fff;margin-bottom:6px;
      text-shadow:0 3px 12px rgba(0,0,0,.95)}
    .line{font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:62px;line-height:1.3;color:#fff;margin-top:18px;
      text-shadow:0 3px 12px rgba(0,0,0,.95)}
    .mantra{font-family:'Tiro','Noto Color Emoji',serif;font-size:54px;line-height:1.35;color:#FFB74D;margin-top:22px;
      text-shadow:0 3px 10px rgba(0,0,0,.95)}
    .end{position:absolute;left:40px;right:40px;top:1210px;text-align:center}
    .e1{font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:86px;line-height:1.2;color:#FFD54A;
      text-shadow:0 4px 0 #3b1500,0 6px 18px rgba(0,0,0,.9)}
    .e2{display:inline-block;margin-top:40px;padding:18px 44px;border-radius:60px;background:#c4161c;
      font-weight:700;font-family:${DISPLAY},sans-serif;font-size:60px;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.6)}
    .panel.send{height:820px;background:linear-gradient(to bottom,rgba(26,8,0,0) 0%,rgba(26,8,0,.82) 22%,rgba(26,8,0,.93) 100%)}
    .cta{position:absolute;left:0;right:0;bottom:26px;text-align:center}
    .cta span{display:inline-block;padding:10px 38px;border-radius:50px;background:#c4161c;border:3px solid #FFD54A;
      font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:46px;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.6)}`;
  let body;
  if (scene.send) {
    const sd = scene.send;
    const len = [...String(sd.big || '')].length;
    const size = len <= 16 ? 108 : len <= 26 ? 94 : 80;
    body = `<div class="panel send"></div><div class="box" style="bottom:160px">${sd.pre ? `<div class="pre">${esc(sd.pre)}</div>` : ''}` +
      `<div class="big" style="font-size:${size}px">${esc(sd.big).replace(/(\S+)\s+(\S+)$/u, '<span class="nw">$1 $2</span>')}</div></div>` +
      `${sd.pill ? `<div class="cta"><span>${esc(sd.pill)}</span></div>` : ''}`;
  } else if (scene.endcard) {
    const [a, b] = String(spec.endline || END_LINE).split(' | ');
    body = `<div class="end"><div class="e1">${esc(a)}</div>${b ? `<div class="e2">${esc(b)}</div>` : ''}</div>`;
  } else {
    // Shorts feed audit (17 Nov 2026): the status Shorts with a short huge first-frame word ("शुभ धनतेरस", 118 px) kept
    // 85-106% of viewers at 3 s, the long hooks ("आज है छठ पूजा नहाय खाय 🙏", 84 px) 40-61%. So "आज है / कल है / परसों है"
    // is drawn as a small line above, and the festival name (what the viewer searched) is the big word (its emoji never wraps onto a line of its own).
    const [, pre = '', name = String(scene.big || '')] = String(scene.big || '').match(/^(आज है|कल है|परसों है)\s+(.+)$/) || [];
    const len = [...name].length;
    const size = len <= 14 ? 118 : len <= 22 ? 100 : 84; // a long hook still fits on two lines
    // A scene's own pill (the subscribe ask) is drawn ABOVE the text, at 1380-1460 px: the YouTube Shorts player covers
    // roughly the bottom fifth of the frame with the channel row (its own Subscribe button), title and sound line, so a
    // pill at the very bottom would sit behind them. spec.cta keeps its place at the bottom (unchanged since 11 Nov).
    const own = Boolean(scene.cta);
    const cta = scene.cta || spec.cta;
    body = `<div class="panel"></div><div class="box"${cta && !own ? ' style="bottom:150px"' : ''}>${pre ? `<div class="pre">${esc(pre)}</div>` : ''}${scene.big ? `<div class="big" style="font-size:${size}px">${esc(name).replace(/(\S+)\s+(\S+)$/u, '<span class="nw">$1 $2</span>')}</div>` : ''}` +
      `${scene.line ? `<div class="line">${esc(scene.line)}</div>` : ''}${scene.mantra ? `<div class="mantra">${esc(scene.mantra)}</div>` : ''}</div>` +
      `${cta ? `<div class="cta"${own ? ` style="bottom:${scene.mantra ? 560 : 460}px"` : ''}><span class="nw">${esc(cta)}</span></div>` : ''}`;
  }
  const look = LOOK_CSS[spec?.look] || '';
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}${look}</style></head><body>${body}</body></html>`;
}

function shoot(exe, page, png, label) {
  fs.rmSync(png, { force: true });
  const r = spawnSync(exe, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--default-background-color=00000000', '--window-size=1080,1920',
    '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(page).href], { encoding: 'utf8', timeout: 90000 });
  if (!fs.existsSync(png)) throw new Error(`overlay ${label}: Chrome made no PNG (${(r.stderr || '').trim().split('\n').pop()})`);
  return png;
}

/** Every text the overlays draw for this spec, as [{ where, text }] (for the text gate). */
export function overlayTexts(spec) {
  const out = [];
  const add = (where, text) => { if (text) out.push({ where, text: String(text) }); };
  (spec.scenes || []).forEach((s, i) => {
    add(`scene ${i + 1} big`, s.big); add(`scene ${i + 1} line`, s.line); add(`scene ${i + 1} mantra`, s.mantra); add(`scene ${i + 1} cta`, s.cta);
    if (s.endcard) String(spec.endline || END_LINE).split(' | ').forEach((t, k) => add(`end card ${k + 1}`, t));
  });
  if (spec.send) { add('send pre', spec.send.pre); add('send big', spec.send.big); add('send pill', spec.send.pill); }
  add('cta', spec.cta);
  return out;
}

/** Throws when an overlay text has a character no font of the display stack can draw (it would show as a box). */
export function overlayGate(spec) {
  const bad = displayGate(overlayTexts(spec), FONTS);
  if (bad.length) throw new Error(`text gate: ${bad.join('; ')}`);
}

/** Writes overlay-<i>.png into `work` for every scene; returns the paths (null where a scene has no text). */
export function makeOverlays(spec, work) {
  overlayGate(spec);
  const exe = chrome();
  return spec.scenes.map((scene, i) => {
    if (!scene.endcard && !scene.big && !scene.line && !scene.mantra) return null;
    const page = path.join(work, `overlay-${i}.html`);
    fs.writeFileSync(page, overlayHtml(scene, spec));
    return shoot(exe, page, path.join(work, `overlay-${i}.png`), i);
  });
}

/** The send card of a loop status Short (spec.send), or null: overlay-send.png in `work`. */
export function makeSendOverlay(spec, work) {
  if (!spec.send?.big) return null;
  overlayGate(spec);
  const page = path.join(work, 'overlay-send.html');
  fs.writeFileSync(page, overlayHtml({ send: spec.send }, spec));
  return shoot(chrome(), page, path.join(work, 'overlay-send.png'), 'send');
}

// Preview: node story/status-overlays.mjs <spec.json> <outdir>
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const out = path.resolve(process.argv[3] || '.');
  fs.mkdirSync(out, { recursive: true });
  console.log(JSON.stringify([...makeOverlays(spec, out), makeSendOverlay(spec, out)]));
}
