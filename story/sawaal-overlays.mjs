// Text cards of the "Bhakt ka Sawaal" Short (spec.series "sawaal"; scripts/sawaal-series.mjs, STORY.md section 15): one
// transparent 1080x1920 PNG per scene, laid over the frame by story/render-story.mjs in place of the subtitles. Headless
// Chrome draws them (ffmpeg's drawtext cannot shape Devanagari conjuncts and matras), in the display stack of
// story/glyphs.mjs (Tiro Devanagari Hindi; the verse in its plain face), like story/status-overlays.mjs.
//   card.kind "question"  the devotee's question, big and gold, with the small "भक्त का सवाल" label: scene 1, shown from
//                         the first frame (render-story fades in only the later cards), so it is on screen in second one
//   card.kind "verse"     the exact verse from the bank (line by line) and its reference ("श्रीमद्भगवद्गीता 2.63")
//   card.kind "meaning"   the simple Hindi meaning under the label "गीता का जवाब" / "मानस का जवाब"
//   card.kind "steps"     2-3 numbered practical steps under "क्या करें?"
//   card.kind "end"       the warm close and the like / share / subscribe pill, under the channel logo of the end card
// The cards sit in the lower part of the frame (above the Shorts player's own title area), the picture stays above them.
// Preview: node story/sawaal-overlays.mjs <spec.json> <outdir>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DISPLAY, displayFaces, displayGate } from './glyphs.mjs';
import { chrome } from './status-overlays.mjs';

const FONTS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../brand/fonts');
const esc = (t) => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const len = (t) => [...String(t || '')].length;

/** Font size of a text block by its length (a longer text gets smaller type, so it stays within ~4 lines). */
export const sizeFor = (text, steps) => (steps.find(([max]) => len(text) <= max) || steps.at(-1))[1];

export function cardHtml(scene) {
  const c = scene.card || {};
  const css = `${displayFaces((f) => pathToFileURL(path.join(FONTS, f)).href)}
    @font-face{font-family:'TiroPlain';src:url('${pathToFileURL(path.join(FONTS, 'TiroDevanagariHindi-Regular.ttf')).href}')}
    html,body{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden}
    .panel{position:absolute;left:0;right:0;bottom:0;height:820px;
      background:linear-gradient(to bottom,rgba(26,8,0,0) 0%,rgba(26,8,0,.80) 22%,rgba(26,8,0,.93) 100%)}
    .box{position:absolute;left:56px;right:56px;bottom:190px;text-align:center}
    .label{display:inline-block;padding:8px 34px;border-radius:44px;background:#c25400;border:3px solid #FFD54A;
      font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:44px;color:#fff;margin-bottom:22px;
      box-shadow:0 5px 16px rgba(0,0,0,.6)}
    .q{font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;line-height:1.22;color:#FFD54A;
      text-shadow:0 0 16px rgba(255,140,0,.5),0 4px 0 #5a1f00,0 7px 20px rgba(0,0,0,.9)}
    .ref{display:inline-block;padding:8px 30px;border-radius:12px;background:rgba(90,16,16,.92);border:2px solid #FFD54A;
      font-weight:700;font-family:${DISPLAY},sans-serif;font-size:42px;color:#FFE7A8;margin-top:22px}
    .verse{font-family:'TiroPlain',serif;line-height:1.5;color:#FFD54A;text-shadow:0 3px 10px rgba(0,0,0,.95)}
    .verse div{margin:4px 0}
    .text{font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;line-height:1.38;color:#fff;
      text-shadow:0 3px 12px rgba(0,0,0,.95)}
    .steps{text-align:left}
    .step{display:flex;align-items:flex-start;margin:14px 0}
    .n{flex:0 0 74px;height:74px;border-radius:50%;background:#c4161c;border:3px solid #FFD54A;color:#fff;text-align:center;
      font-weight:700;font-family:${DISPLAY},sans-serif;font-size:44px;line-height:70px;margin-right:22px}
    .st{font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:50px;line-height:1.32;color:#fff;
      text-shadow:0 3px 12px rgba(0,0,0,.95);padding-top:2px}
    .pill{display:inline-block;margin-top:30px;padding:14px 40px;border-radius:56px;background:#c4161c;border:3px solid #FFD54A;
      font-weight:700;font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-size:50px;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.6)}`;
  let body = '';
  if (c.kind === 'question') {
    const size = sizeFor(c.text, [[16, 104], [24, 92], [32, 82], [Infinity, 72]]);
    body = `<div class="panel"></div><div class="box"><div class="label">${esc(c.label)}</div><div class="q" style="font-size:${size}px">${esc(c.text)}</div></div>`;
  } else if (c.kind === 'verse') {
    const lines = String(c.text || '').split('\n');
    const longest = Math.max(...lines.map(len));
    const size = longest <= 30 ? 58 : longest <= 40 ? 52 : 46;
    body = `<div class="panel"></div><div class="box"><div class="verse" style="font-size:${size}px">${lines.map((l) => `<div>${esc(l)}</div>`).join('')}</div>` +
      `<div class="ref">${esc(c.ref)}</div></div>`;
  } else if (c.kind === 'meaning') {
    const size = sizeFor(c.text, [[60, 60], [85, 54], [Infinity, 50]]);
    body = `<div class="panel"></div><div class="box"><div class="label">${esc(c.label)}</div><div class="text" style="font-size:${size}px">${esc(c.text)}</div></div>`;
  } else if (c.kind === 'steps') {
    body = `<div class="panel"></div><div class="box"><div class="label">${esc(c.label)}</div><div class="steps">` +
      (c.steps || []).map((s) => `<div class="step"><div class="n">${esc(s.n)}</div><div class="st">${esc(s.text)}</div></div>`).join('') + '</div></div>';
  } else if (c.kind === 'end') {
    // the end card's channel logo and sign-off are drawn by render-story (logo 330-1150 px, sign-off at 1210 px)
    const size = sizeFor(c.text, [[30, 64], [Infinity, 56]]);
    body = `<div class="box" style="bottom:170px"><div class="q" style="font-size:${size}px">${esc(c.text)}</div>${c.pill ? `<div class="pill">${esc(c.pill)}</div>` : ''}</div>`;
  }
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;
}

/** Every text the cards draw, as [{ where, text }] (for the text gate; a verse is checked line by line). */
export function sawaalTexts(spec) {
  const out = [];
  const add = (where, text) => { if (text !== undefined && text !== null && String(text) !== '') out.push({ where, text: String(text) }); };
  (spec.scenes || []).forEach((s, i) => {
    const c = s.card || {};
    add(`scene ${i + 1} label`, c.label);
    String(c.text || '').split('\n').forEach((t, k) => add(`scene ${i + 1} text ${k + 1}`, t));
    add(`scene ${i + 1} reference`, c.ref);
    (c.steps || []).forEach((st, k) => { add(`scene ${i + 1} step ${k + 1}`, st.text); add(`scene ${i + 1} step ${k + 1} number`, st.n); });
    add(`scene ${i + 1} pill`, c.pill);
  });
  return out;
}

/** Throws when a card text has a character no font of the display stack can draw (it would show as a box). */
export function sawaalGate(spec) {
  const missing = (spec.scenes || []).map((s, i) => (s.card?.kind ? null : `scene ${i + 1} has no card`)).filter(Boolean);
  if (missing.length) throw new Error(`text gate: ${missing.join('; ')}`);
  const bad = displayGate(sawaalTexts(spec), FONTS);
  if (bad.length) throw new Error(`text gate: ${bad.join('; ')}`);
}

function shoot(exe, page, png, label) {
  fs.rmSync(png, { force: true });
  const r = spawnSync(exe, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--default-background-color=00000000', '--window-size=1080,1920',
    '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(page).href], { encoding: 'utf8', timeout: 90000 });
  if (!fs.existsSync(png)) throw new Error(`sawaal card ${label}: Chrome made no PNG (${(r.stderr || '').trim().split('\n').pop()})`);
  return png;
}

/** Writes sawaal-<i>.png into `work` for every scene; returns the paths. */
export function makeSawaalOverlays(spec, work) {
  sawaalGate(spec);
  const exe = chrome();
  return spec.scenes.map((scene, i) => {
    const page = path.join(work, `sawaal-${i}.html`);
    fs.writeFileSync(page, cardHtml(scene));
    return shoot(exe, page, path.join(work, `sawaal-${i}.png`), i);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const out = path.resolve(process.argv[3] || '.');
  fs.mkdirSync(out, { recursive: true });
  console.log(JSON.stringify(makeSawaalOverlays(spec, out)));
}
