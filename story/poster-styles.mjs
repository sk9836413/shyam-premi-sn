// Eight poster designs and eight colour sets for the Shorts' posters (owner, 23 Dec 2026: "poster ek jaise na lage ...
// video ka hook different rakho sabhi ka"). Until then every Short had the same one: gold words on a brown fade at the
// same height. The design and the colours come from the day and the slot, so the Shorts of one day differ from each other
// and the same slot gets another design for eight days. The deity's face always stays clear of the words.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DISPLAY, displayFaces, fitInkScript } from './glyphs.mjs';
import { chrome } from './status-overlays.mjs';

export const DESIGNS = ['ribbon', 'top', 'arch', 'card', 'split', 'round', 'frame', 'clean'];
// deep = dark ground, bright = accent block, ink = words on light, gold = lines
export const COLOURS = [
  { deep: '#6b0f1a', bright: '#c81d3a', light: '#fff4dc', ink: '#6b0f1a', gold: '#ffcf5c' }, // maroon
  { deep: '#0d2a66', bright: '#1c55c9', light: '#eef4ff', ink: '#0d2a66', gold: '#ffd76a' }, // royal blue
  { deep: '#0b4a35', bright: '#0f8a5f', light: '#effaf0', ink: '#0b4a35', gold: '#ffd76a' }, // emerald
  { deep: '#8a3300', bright: '#f26a00', light: '#fff3e2', ink: '#8a2c00', gold: '#ffe08a' }, // saffron
  { deep: '#42125f', bright: '#8a2fc0', light: '#f9efff', ink: '#42125f', gold: '#ffd76a' }, // purple
  { deep: '#064a57', bright: '#00899b', light: '#e9fbfd', ink: '#064a57', gold: '#ffc857' }, // peacock
  { deep: '#7a0f4b', bright: '#d62a7e', light: '#fff0f6', ink: '#7a0f4b', gold: '#ffdc7a' }, // rani pink
  { deep: '#3d2a00', bright: '#e0a100', light: '#fffbe6', ink: '#4a3200', gold: '#fff0a8' }, // haldi
];
// the day's slots in the order they go out: neighbours never share a design
const SLOTS = ['status', 'morning', 'darshanremix', 'owner', 'statusday', 'evening', 'sawaal', 'kahani', 'facts', 'jab', 'chintu', 'kaka', 'eve', 'bhajan', 'movie', 'noon', 'kalyug', 'ranisati', 'dhandhan', 'shyamdaily', 'shyamkripa', 'shyamvachan', 'shyamsandhya'];

/** { design, colours } for a Short's slug ("2026-12-24-evening-..."). */
export function posterStyle(slug = '') {
  const m = /^(\d{4}-\d{2}-\d{2})-([a-z]+)/.exec(slug);
  const day = m ? Math.floor(Date.parse(`${m[1]}T00:00:00Z`) / 864e5) : 0;
  const known = m ? SLOTS.indexOf(m[2]) : -1;
  const i = known >= 0 ? known : [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 23;
  return { design: DESIGNS[(day * 3 + i) % DESIGNS.length], colours: COLOURS[(day * 5 + i * 3) % COLOURS.length] };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Up to three lines of similar length (one line up to 11 characters, two up to 29). */
export function posterLines(text) {
  const w = String(text).split(/\s+/).filter(Boolean);
  const len = [...String(text)].length;
  const n = Math.min(w.length, len <= 11 ? 1 : len <= 29 ? 2 : 3);
  if (n <= 1) return [w.join(' ')];
  let best = null, score = Infinity;
  const walk = (start, left, acc) => {
    if (left === 1) {
      const all = [...acc, w.slice(start).join(' ')];
      const s = Math.max(...all.map((l) => [...l].length));
      if (s < score) { score = s; best = all; }
      return;
    }
    for (let k = start + 1; k <= w.length - left + 1; k++) walk(k, left - 1, [...acc, w.slice(start, k).join(' ')]);
  };
  walk(0, n, []);
  return best;
}

// Where the words sit in each design: top, height (px of 1920), the colour of the words and of their edge.
const box = (design, c) => ({
  ribbon: { top: 1130, height: 440, color: '#ffffff', edge: c.deep },
  top: { top: 150, height: 430, color: '#ffffff', edge: c.deep },
  arch: { top: 1200, height: 440, color: c.gold, edge: c.deep },
  card: { top: 1150, height: 440, color: c.ink, edge: null },
  split: { top: 1190, height: 460, color: '#ffffff', edge: c.deep },
  round: { top: 170, height: 430, color: c.ink, edge: null },
  frame: { top: 1180, height: 430, color: c.gold, edge: c.deep },
  clean: { top: 1180, height: 460, color: '#ffffff', edge: '#1a0a00' },
})[design];

const rays = (a, b) => `repeating-conic-gradient(from 0deg at 50% 42%, ${a} 0deg 9deg, ${b} 9deg 18deg)`;

/** The page of one poster. picture = file path, focus = the face in it (0-1), words may be empty (picture only). */
export function posterHtml({ picture, focus = { x: 0.5, y: 0.32 }, words = '', style, fonts }) {
  const { design, colours: c } = style;
  const src = pathToFileURL(path.resolve(picture)).href;
  const at = `${Math.round(focus.x * 100)}% ${Math.round(focus.y * 100)}%`;
  const lines = words ? posterLines(words) : [];
  const b = box(design, c);
  const h = Math.floor(b.height / Math.max(1, lines.length));
  const pic = `background: url('${src}') ${at} / cover no-repeat; filter: saturate(1.12) contrast(1.04) brightness(1.05);`;
  // Full-bleed: a face below the upper part is brought up (the picture grows from its bottom edge), clear of the words.
  const zoom = focus.y > 0.42 ? Math.min(1.7, 0.6 / (1 - Math.min(focus.y, 0.9))) : 1;
  const full = `<div class="p" style="inset:0;${pic}transform-origin:${Math.round(focus.x * 100)}% 100%;transform:scale(${Math.max(1, zoom).toFixed(3)})"></div>`;
  const art = {
    ribbon: `${full}<div class="p" style="left:-80px;right:-80px;top:${b.top - 45}px;height:${b.height + 90}px;transform:rotate(-4deg);background:linear-gradient(90deg,${c.bright},${c.deep});border-top:10px solid ${c.gold};border-bottom:10px solid ${c.gold};box-shadow:0 18px 50px rgba(0,0,0,.45)"></div>`,
    top: `<div class="p" style="inset:0;background:${c.deep}"></div><div class="p" style="left:0;right:0;top:590px;bottom:0;${pic}"></div><div class="p" style="left:0;right:0;top:0;height:700px;background:linear-gradient(180deg,${c.bright} 0%,${c.deep} 78%,transparent 100%)"></div>`,
    arch: `<div class="p" style="inset:0;background:${rays(c.deep, c.bright)}"></div><div class="p" style="inset:0;background:radial-gradient(circle at 50% 42%,transparent 30%,${c.deep} 85%)"></div><div class="p" style="left:110px;right:110px;top:240px;height:910px;border-radius:430px 430px 36px 36px;border:14px solid ${c.gold};box-shadow:0 0 0 10px ${c.deep},0 0 90px ${c.gold};${pic}"></div>`,
    card: `${full}<div class="p" style="left:60px;right:60px;top:${b.top - 50}px;height:${b.height + 100}px;background:${c.light};border-radius:44px;border-bottom:18px solid ${c.bright};box-shadow:0 24px 70px rgba(0,0,0,.5)"></div>`,
    split: `<div class="p" style="left:0;right:0;top:0;height:1130px;${pic}"></div><div class="p" style="left:0;right:0;top:1120px;bottom:0;background:linear-gradient(180deg,${c.bright},${c.deep});border-top:16px solid ${c.gold}"></div>`,
    round: `<div class="p" style="inset:0;background:${rays(c.light, '#ffffff')}"></div><div class="p" style="left:70px;top:680px;width:940px;height:940px;border-radius:50%;border:18px solid ${c.bright};box-shadow:0 0 0 12px ${c.gold},0 30px 80px rgba(0,0,0,.35);${pic}"></div>`,
    frame: `${full}<div class="p" style="inset:0;border:54px solid ${c.deep};box-shadow:inset 0 0 0 8px ${c.gold}"></div><div class="p" style="left:0;right:0;top:${b.top - 45}px;height:${b.height + 90}px;background:${c.deep};border-top:8px solid ${c.gold};border-bottom:8px solid ${c.gold}"></div>`,
    clean: `${full}<div class="p" style="left:0;right:0;bottom:0;height:900px;background:linear-gradient(0deg,rgba(0,0,0,.72),transparent)"></div>`,
  }[design];
  const edge = b.edge ? `-webkit-text-stroke: 14px ${b.edge}; paint-order: stroke fill;` : '';
  const urlOf = (f) => pathToFileURL(path.join(fonts, f)).href;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${displayFaces(urlOf)}
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1080px; height: 1920px; overflow: hidden; background: ${c.deep}; }
  .p { position: absolute; }
  .words { position: absolute; left: 90px; width: 900px; top: ${b.top}px; height: ${b.height}px; display: flex; flex-direction: column; justify-content: center; }
  .w { height: ${h}px; width: 900px; font-family: ${DISPLAY}, sans-serif; font-weight: 700; white-space: nowrap; text-align: center; color: ${b.color}; ${edge} }
  </style></head><body>${lines.length ? art : full}
  ${lines.length ? `<div class="words">${lines.map((l) => `<div class="w">${esc(l)}</div>`).join('')}</div>${fitInkScript('.w', Math.min(230, Math.floor(h * 0.86)), 50)}` : ''}</body></html>`;
}

/** The hook for the first seconds of a real-footage reel: a transparent 1080x1920 PNG in the poster's colours. */
export function hookOverlay({ words, slug, png, faceLow = false, fonts = path.join(path.dirname(fileURLToPath(import.meta.url)), '../brand/fonts') }) {
  const c = posterStyle(slug).colours;
  const lines = posterLines(words);
  const h = lines.length > 2 ? 125 : 160;
  const urlOf = (f) => pathToFileURL(path.resolve(fonts, f)).href;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${displayFaces(urlOf)}
  * { margin: 0; box-sizing: border-box; } html, body { width: 1080px; height: 1920px; overflow: hidden; background: transparent; }
  .b { position: absolute; left: 60px; width: 860px; top: ${faceLow ? 250 : 1130}px; padding: 26px 30px; background: ${c.deep}; border-left: 16px solid ${c.gold}; border-radius: 22px; box-shadow: 0 16px 44px rgba(0,0,0,.45); }
  .w { height: ${h}px; width: 780px; font-family: ${DISPLAY}, sans-serif; font-weight: 700; white-space: nowrap; text-align: center; color: #fff; }
  </style></head><body><div class="b">${lines.map((l) => `<div class="w">${esc(l)}</div>`).join('')}</div>${fitInkScript('.w', Math.floor(h * 0.84), 44)}</body></html>`;
  const page = png.replace(/\.png$/i, '.html');
  fs.writeFileSync(page, html);
  spawnSync(chrome(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox', '--allow-file-access-from-files', '--default-background-color=00000000',
    '--force-device-scale-factor=1', '--window-size=1080,1920', '--virtual-time-budget=4000', `--screenshot=${png}`, pathToFileURL(page).href], { encoding: 'utf8', timeout: 90000 });
  if (!fs.existsSync(png)) throw new Error('Chrome made no hook picture');
  return png;
}
