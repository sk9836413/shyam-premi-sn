// On-screen text safety (owner, 2 Dec 2026: Hindi text faults in the Shorts). Three rules for every text we draw:
//   1. ffmpeg drawtext gets ONE line per filter, never a newline: the CI runner's ffmpeg (HarfBuzz drawtext, Ubuntu
//      26.04) drew "\n" as a missing-glyph box "□" at the end of every wrapped subtitle / hook / source line
//      (Ramayan Tathya 4, G0hJ2WGWxUs). drawLines() writes each line to its own text file and stacks the boxes.
//   2. Every character must be in the font that draws it (cmapOf reads the font's own character map). fitText() first
//      swaps the few safe stand-ins (danda -> full stop, no-break space -> space, zero-width marks and emoji the font
//      lacks are dropped); textGate() then fails the render if anything is still missing, so a "□" is never uploaded.
//   3. A space must have width: Yatra One maps the no-break space (U+00A0) to a ZERO-width glyph, so the status
//      overlays' "keep the last word on its line" NBSP made "दादी जी का दरबार" read "दादी जी कादरबार". zeroSpaces()
//      finds such spaces in a font; the overlays now keep words together with a nowrap span and a normal space.
//   4. A text box must not cut the ink: Devanagari matras rise above the line box, and the covers' overflow:hidden
//      cut the top of "जी" (it read "जो"). Chrome boxes are sized by fitInk() (the real ink), not by the line box.
// No dependency: a small TrueType/OpenType reader (cmap formats 4 and 12, hmtx advances; .ttc takes its first font).
import fs from 'node:fs';

const cache = new Map();

/** ffmpeg's escaped font path ('C\\:/Windows/Fonts/x.ttf') as a normal file path. */
export const fontPath = (font) => String(font || '').replace(/\\:/g, ':');

/** { cps: Set<code point>, advance: (cp) => advance width or null, upm, ascent, descent } for a .ttf / .otf / .ttc. */
export function fontInfo(file) {
  const key = fontPath(file);
  if (cache.has(key)) return cache.get(key);
  const b = fs.readFileSync(key);
  let base = 0;
  if (b.toString('latin1', 0, 4) === 'ttcf') base = b.readUInt32BE(12); // first font of a collection
  const n = b.readUInt16BE(base + 4);
  const tables = {};
  for (let i = 0; i < n; i++) {
    const r = base + 12 + i * 16;
    tables[b.toString('latin1', r, r + 4)] = b.readUInt32BE(r + 8);
  }
  if (tables.cmap == null) throw new Error(`${key}: no cmap table`);
  const gidOf = new Map(); // code point -> glyph id
  const cm = tables.cmap;
  const subs = [];
  for (let i = 0; i < b.readUInt16BE(cm + 2); i++) {
    const r = cm + 4 + i * 8;
    subs.push({ pid: b.readUInt16BE(r), eid: b.readUInt16BE(r + 2), off: cm + b.readUInt32BE(r + 4) });
  }
  // Prefer the full-Unicode table (format 12), then the BMP one (format 4).
  const pick = (fmt) => subs.find((s) => b.readUInt16BE(s.off) === fmt && (s.pid === 3 || s.pid === 0));
  const s12 = pick(12), s4 = pick(4);
  if (s12) {
    const groups = b.readUInt32BE(s12.off + 12);
    for (let g = 0; g < groups; g++) {
      const r = s12.off + 16 + g * 12;
      const start = b.readUInt32BE(r), end = b.readUInt32BE(r + 4), gid = b.readUInt32BE(r + 8);
      for (let c = start; c <= end && c - start < 0x30000; c++) if (gid + c - start) gidOf.set(c, gid + c - start);
    }
  } else if (s4) {
    const o = s4.off, segX2 = b.readUInt16BE(o + 6);
    const ends = o + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ranges = deltas + segX2;
    for (let s = 0; s < segX2 / 2; s++) {
      const end = b.readUInt16BE(ends + s * 2), start = b.readUInt16BE(starts + s * 2);
      const delta = b.readInt16BE(deltas + s * 2), ro = b.readUInt16BE(ranges + s * 2);
      for (let c = start; c <= end && c !== 0xffff; c++) {
        let gid;
        if (!ro) gid = (c + delta) & 0xffff;
        else {
          const at = ranges + s * 2 + ro + (c - start) * 2;
          gid = b.readUInt16BE(at);
          if (gid) gid = (gid + delta) & 0xffff;
        }
        if (gid) gidOf.set(c, gid);
      }
    }
  } else throw new Error(`${key}: no Unicode cmap (format 4/12)`);
  const upm = tables.head != null ? b.readUInt16BE(tables.head + 18) : 1000;
  const hhea = tables.hhea;
  const ascent = hhea != null ? b.readInt16BE(hhea + 4) : upm * 0.8;
  const descent = hhea != null ? b.readInt16BE(hhea + 6) : -upm * 0.2;
  const metrics = hhea != null ? b.readUInt16BE(hhea + 34) : 0;
  const advance = (cp) => {
    const gid = gidOf.get(cp);
    if (gid == null || tables.hmtx == null || !metrics) return null;
    return b.readUInt16BE(tables.hmtx + Math.min(gid, metrics - 1) * 4);
  };
  const info = { file: key, cps: new Set(gidOf.keys()), advance, upm, ascent, descent };
  cache.set(key, info);
  return info;
}

const ZERO_WIDTH = /[\u200B\u200C\u200D\u2060\uFEFF\uFE0E\uFE0F]/gu;
const EMOJI = /\p{Extended_Pictographic}/u;
// Safe stand-ins, used only when the font lacks the character itself.
const STAND_IN = { '\u0964': '.', '\u0965': '.', '\u00A0': ' ', '\u202F': ' ', '\u2018': "'", '\u2019': "'", '\u201C': '"',
  '\u201D': '"', '\u2013': '-', '\u2014': '-', '\u2026': '...', '\u20B9': 'Rs ' };

/** Characters of `text` the font has no glyph for (newlines and tabs count: drawtext draws them as boxes). */
export function missingGlyphs(text, font) {
  const { cps } = typeof font === 'string' ? fontInfo(font) : font;
  return [...new Set([...String(text)].filter((ch) => !cps.has(ch.codePointAt(0)) || /[\n\r\t]/.test(ch)))];
}

/** The text as the font can draw it: one line, NFC, safe stand-ins for characters the font lacks, no zero-width marks. */
export function fitText(text, font) {
  const { cps } = typeof font === 'string' ? fontInfo(font) : font;
  const DROP = '\x01', STOP = '\x02'; // a dropped emoji takes one space with it; a danda stand-in sits on its word
  return [...String(text ?? '').normalize('NFC').replace(/[\r\n\t]+/g, ' ').replace(ZERO_WIDTH, '')]
    .map((ch) => {
      if (cps.has(ch.codePointAt(0))) return ch;
      const s = STAND_IN[ch];
      if (s === '.') return STOP;
      return s ?? (EMOJI.test(ch) ? DROP : ch);
    })
    .join('').replace(/ ?\x01/g, '').replace(/ *\x02/g, '.')
    .trim(); // double spaces stay (the "kicker  |  title" bar uses them)
}

/** Space characters the font draws with no width (U+00A0 in Yatra One): text in that font must not use them. */
export function zeroSpaces(font) {
  const f = typeof font === 'string' ? fontInfo(font) : font;
  return [0x20, 0xa0, 0x2002, 0x2003, 0x2009, 0x202f].filter((cp) => f.cps.has(cp) && f.advance(cp) === 0);
}

const hex = (ch) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;

/**
 * The text gate: `texts` is [{ where, text }]; returns the problems ([] = all drawable). Each problem names the place,
 * the text and the missing characters, e.g. 'subtitle 3: "..." has U+0915 क'.
 */
export function textGate(texts, font) {
  const f = typeof font === 'string' ? fontInfo(font) : font;
  const out = [];
  for (const { where, text } of texts) {
    const miss = missingGlyphs(text, f);
    const zero = [...String(text)].filter((ch) => /\s/.test(ch) && ch !== '\n' && f.cps.has(ch.codePointAt(0)) && f.advance(ch.codePointAt(0)) === 0);
    if (miss.length || zero.length) {
      out.push(`${where}: "${String(text).slice(0, 60)}" has ${[...miss, ...new Set(zero)].map((ch) => `${hex(ch)} ${/\s/.test(ch) ? '(space)' : ch}`).join(', ')}`);
    }
  }
  return out;
}

/** Line height in px of the font at `size` (ascender to descender, what drawtext's y_align=font box uses). */
export const lineHeight = (font, size) => {
  const f = typeof font === 'string' ? fontInfo(font) : font;
  return Math.ceil(((f.ascent - f.descent) / f.upm) * size);
};

/**
 * ffmpeg drawtext filters for a block of lines, ONE filter per line (no newline ever reaches drawtext), each line
 * centred (or at `x`). With `box`, every line gets its own box (pad = [vertical, horizontal] px), stacked `gap` px
 * apart, so the lines read as one caption block; without, lines are `spacing` px apart.
 *   font    the ffmpeg font path (escaped as in the filter)
 *   lines   ['line 1', 'line 2'] (already wrapped and fitted)
 *   files   (k) => path of the k-th line's text file (written here)
 *   y       top of the first line's text (number or ffmpeg expression), or { bottom: expr } = the last line ends there
 * Returns { filter, height } (height = first text top to last text bottom).
 */
export function drawLines({ font, esc, lines, files, size, color, y, x = '(w-text_w)/2', box = null, pad = [10, 22], gap = 4, spacing = 12, extra = '' }) {
  const lh = lineHeight(font, size);
  const [pv, ph] = pad;
  const pitch = lh + (box ? 2 * pv + gap : spacing);
  const height = lines.length * pitch - (pitch - lh);
  const top = typeof y === 'object' && y ? `(${y.bottom})-${height}` : String(y);
  const filter = lines.map((line, k) => {
    const file = files(k);
    fs.writeFileSync(file, line);
    return `drawtext=fontfile='${font}':textfile='${esc(file)}':expansion=none:fontsize=${size}:fontcolor=${color}:y_align=font:` +
      (box ? `box=1:boxcolor=${box}:boxborderw=${pv}|${ph}:` : '') + `x=${x}:y=${top}+${k * pitch}${extra ? `:${extra}` : ''}`;
  }).join(',');
  return { filter, height };
}

// ---- Chrome-drawn Devanagari (covers, status overlays, loop status, photo cards, stories, compile cards) ------------
// Yatra One (the brand display face) draws "जी" with its short ii-matra, which reads as "जो" (Ramayan Tathya 4 cover,
// "लक्ष्मण जी ने"), and its no-break space has no width ("दादी जी कादरबार"). Devanagari is therefore drawn in Tiro
// Devanagari Hindi (OFL, brand/fonts; already the repo's choice for libass mantra text, where Yatra dropped the
// anusvara), bold, through a unicode-range face that only covers Devanagari (+ the no-break space); Latin, digits and
// punctuation stay in Yatra One, so the Roman look of the channel is unchanged. Use:
//   css:  displayFaces(urlOf)   (urlOf(fileName) -> file URL of brand/fonts/<fileName>)
//   rule: font-family:${DISPLAY},'Noto Color Emoji',sans-serif;font-weight:700
export const DEV_RANGE = 'U+0900-097F,U+00A0,U+1CD0-1CFF,U+200C-200D,U+25CC,U+A830-A83F,U+A8E0-A8FF';
const inDevRange = (cp) => (cp >= 0x900 && cp <= 0x97f) || cp === 0xa0 || (cp >= 0x1cd0 && cp <= 0x1cff) || cp === 0x200c ||
  cp === 0x200d || cp === 0x25cc || (cp >= 0xa830 && cp <= 0xa83f) || (cp >= 0xa8e0 && cp <= 0xa8ff);
export const DISPLAY = "'TiroDeva','Yatra'";
export const TIRO_FILE = 'TiroDevanagariHindi-Regular.ttf';
export const YATRA_FILE = 'YatraOne-Regular.ttf';
// The Yatra face claims every weight, so font-weight:700 bolds only the Tiro (Devanagari) runs (Chrome's synthetic bold).
export const displayFaces = (urlOf) => `@font-face{font-family:'TiroDeva';src:url('${urlOf(TIRO_FILE)}');font-weight:400;unicode-range:${DEV_RANGE}}` +
  `@font-face{font-family:'Yatra';src:url('${urlOf(YATRA_FILE)}');font-weight:100 900}`;

const EMOJI_PART = /[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}\u{20E3}\u{FE0F}\u{200D}]/u;

/**
 * Gate for Chrome-drawn text in the display stack: every character must be drawable by Tiro (Devanagari range) or Yatra
 * One, or be part of an emoji (the colour-emoji font draws it), and no space may be zero-width. `fontsDir` = brand/fonts.
 * Returns the problems ([] = fine).
 */
export function displayGate(texts, fontsDir) {
  const tiro = fontInfo(`${fontsDir}/${TIRO_FILE}`), yatra = fontInfo(`${fontsDir}/${YATRA_FILE}`);
  const out = [];
  for (const { where, text } of texts) {
    const bad = new Set();
    for (const ch of String(text ?? '')) {
      const cp = ch.codePointAt(0);
      if (/[\n\r\t]/.test(ch)) { bad.add(ch); continue; }
      const face = inDevRange(cp) && tiro.cps.has(cp) ? tiro : yatra.cps.has(cp) ? yatra : null;
      if (!face) { if (!EMOJI_PART.test(ch)) bad.add(ch); continue; }
      if (/\s/.test(ch) && face.advance(cp) === 0) bad.add(ch);
    }
    if (bad.size) out.push(`${where}: "${String(text).slice(0, 60)}" has ${[...bad].map((ch) => `${hex(ch)} ${/\s/.test(ch) ? '(space)' : ch}`).join(', ')}`);
  }
  return out;
}

// ---- Fitting a one-line text into its box by its INK, not its line box -----------------------------------------------
// The cover / band / jaikara boxes used line-height 1.08-1.15 with overflow:hidden and shrank the font until the LINE
// box fitted. Devanagari draws above and below that box: with Yatra One as the first font (ascent 0.99 em, descent
// 0.49 em) a 1.1 line box ends 0.80 em above the baseline, but the top of ि ी े ै ो ौ ं reaches 0.87-0.98 em and the
// conjunct stacks (क्ष्म, द्ध, कृ) go 0.15-0.46 em below it. So the box cut the top of the ii-matra off: "जी" drew as a
// stub that reads "जो" (Ramayan Tathya 4 cover, 1 Dec 2026). fitInk() measures the real ink (canvas measureText actual
// bounding box, after the web fonts have loaded, plus the text stroke), picks the biggest size whose ink fits the box,
// and centres the ink in it; the boxes no longer clip. It runs in the page (headless Chrome), never in Node.
export async function fitInk(sel, max, min) {
  const els = [...document.querySelectorAll(sel)];
  for (const el of els) {
    const cs = getComputedStyle(el);
    await document.fonts.load(`${cs.fontWeight} ${max}px ${cs.fontFamily}`, el.textContent);
  }
  await document.fonts.ready;
  const ctx = document.createElement('canvas').getContext('2d');
  for (const el of els) {
    const cs = getComputedStyle(el);
    el.style.fontSize = `${max}px`;
    const W = cs.maxWidth !== 'none' ? Math.min(parseFloat(cs.maxWidth), el.parentElement.clientWidth) : el.clientWidth;
    const H = el.clientHeight;
    const stroke = parseFloat(cs.webkitTextStrokeWidth) || 0;
    const ink = (s) => {
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${s}px ${cs.fontFamily}`;
      const m = ctx.measureText(el.textContent);
      return { w: Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + stroke,
        up: m.actualBoundingBoxAscent + stroke / 2, down: m.actualBoundingBoxDescent + stroke / 2 };
    };
    let s = max, m = ink(s);
    while (s > min && (m.w > W || m.up + m.down > H)) { s -= 2; m = ink(s); }
    el.style.fontSize = `${s}px`;
    el.style.lineHeight = `${H}px`;
    el.style.overflow = 'visible';
    // where the baseline sits, then move the line so the ink is centred in the box
    const mark = document.createElement('span');
    mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.appendChild(mark);
    const base = mark.getBoundingClientRect().top - el.getBoundingClientRect().top;
    mark.remove();
    el.style.transform = `translateY(${((H - m.up - m.down) / 2 - (base - m.up)).toFixed(1)}px)`;
    el.dataset.ink = `${s}px ${Math.round(m.up + m.down)}/${H}`;
  }
}
/** The <script> that runs fitInk(sel, max, min) in a page. */
export const fitInkScript = (sel, max, min) => `<script>(${fitInk.toString()})(${JSON.stringify(sel)}, ${max}, ${min});</script>`;

// ---- libass (jukebox / mantra long videos): Devanagari runs of a Yatra One style are switched to Tiro bold --------
const DEV_CH = '\\u{0900}-\\u{097F}\\u{1CD0}-\\u{1CFF}\\u{A8E0}-\\u{A8FF}\\u{200C}\\u{200D}';
const DEV_RUN = new RegExp(`[${DEV_CH}]+(?:[ \\u{00A0},!?.'"-]+[${DEV_CH}]+)*`, 'gu');
/** ASS text (already escaped, no braces) with each Devanagari run in Tiro Devanagari Hindi bold, then back to the style. */
export const assDev = (text) => String(text).replace(DEV_RUN, (run) => `{\\fnTiro Devanagari Hindi\\b1}${run}{\\r}`);
