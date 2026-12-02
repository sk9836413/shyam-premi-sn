// story/glyphs.mjs and its use in the renderers (owner, 2 Dec 2026: Hindi text faults in the Shorts):
//   "□" at the end of wrapped subtitle lines, "जी" drawn like "जो" on covers, "दादी जी कादरबार" without its space.
// Run: node --test scripts/glyphs.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DISPLAY, assDev, displayGate, drawLines, fitInk, fitInkScript, fitText, fontInfo, lineHeight, missingGlyphs, textGate, zeroSpaces } from '../story/glyphs.mjs';
import { overlayHtml, overlayTexts } from '../story/status-overlays.mjs';
import { coverGate, coverTexts } from '../story/cover.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONTS = path.join(ROOT, 'brand/fonts');
const YATRA = path.join(FONTS, 'YatraOne-Regular.ttf');
const TIRO = path.join(FONTS, 'TiroDevanagariHindi-Regular.ttf');
const NBSP = String.fromCharCode(0xa0);
const DANDA = String.fromCharCode(0x964);
// A Latin-only font, like DejaVu Sans Bold on the runner (printable ASCII + the no-break space).
const LATIN = { cps: new Set([...Array.from({ length: 95 }, (_, k) => 32 + k), 0xa0]), advance: () => 600, upm: 1000, ascent: 900, descent: -250 };
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('the font reader: Yatra One has Devanagari but a zero-width no-break space; Tiro has a real one', () => {
  const y = fontInfo(YATRA), t = fontInfo(TIRO);
  assert.ok(y.cps.has(0x91c) && y.cps.has(0x940) && t.cps.has(0x91c));
  assert.deepEqual(zeroSpaces(y), [0xa0]); // the cause of "दादी जी कादरबार"
  assert.deepEqual(zeroSpaces(t), []);
  assert.ok(t.advance(0xa0) > 0 && y.advance(0x20) > 0);
  assert.equal(lineHeight(t, 50), 50);
});

test('fitText: one line, danda as a full stop, emoji the font lacks dropped with their space', () => {
  assert.equal(fitText(`Jai Siyaram${DANDA} aur`, LATIN), 'Jai Siyaram. aur');
  assert.equal(fitText('Jai Shree Shyam 🙏 ki', LATIN), 'Jai Shree Shyam ki');
  assert.equal(fitText('Lakshman ji ne\nkaun', LATIN), 'Lakshman ji ne kaun');
  assert.equal(fitText('Ramayan Tathya 4/60  |  Lakshman ji', LATIN), 'Ramayan Tathya 4/60  |  Lakshman ji'); // the title bar keeps its double spaces
  assert.equal(fitText(`Jai Siyaram${DANDA}`, fontInfo(TIRO)), `Jai Siyaram${DANDA}`); // a font with the danda keeps it
});

test('the text gate: a newline or a character the font has no glyph for is a problem, fitted Roman text is not', () => {
  assert.deepEqual(missingGlyphs('a\nb', LATIN), ['\n']);
  assert.deepEqual(textGate([{ where: 'subtitle 1', text: fitText('Sugriv ne Shri Ram ko Sita ji ke gire hue aabhushan dikhaye.', LATIN) }], LATIN), []);
  const bad = textGate([{ where: 'subtitle 2', text: fitText('Jai राम', LATIN) }], LATIN);
  assert.equal(bad.length, 1);
  assert.match(bad[0], /subtitle 2: .*U\+0930 र/);
});

test('drawLines: one drawtext per line, no newline in any text file, boxes stacked below each other', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sps-glyphs-'));
  const esc = (p) => p.replace(/\\/g, '/').replace(/:/g, '\\:');
  const { filter, height } = drawLines({ font: TIRO, esc, lines: ['Lakshman ji ne', 'kaun se gehne', 'pehchaane?'], files: (n) => path.join(dir, `l-${n}.txt`),
    size: 50, color: 'white', y: 1385, box: '0x000000@0.55', pad: [10, 22], extra: "enable='between(t,0,2)'" });
  const parts = filter.split(/,(?=drawtext=)/);
  assert.equal(parts.length, 3);
  for (const [k, p] of parts.entries()) {
    assert.match(p, /expansion=none/);
    assert.match(p, /boxborderw=10\|22/);
    assert.match(p, new RegExp(`y=1385\\+${k * (50 + 24)}(:|$)`));
    assert.match(p, /enable='between\(t,0,2\)'/);
    assert.ok(!fs.readFileSync(path.join(dir, `l-${k}.txt`), 'utf8').includes('\n'));
  }
  assert.equal(height, 3 * 50 + 2 * 24);
  const bottom = drawLines({ font: TIRO, esc, lines: ['a', 'b'], files: (n) => path.join(dir, `b-${n}.txt`), size: 50, color: 'white', y: { bottom: 'h-58' } });
  assert.match(bottom.filter, /y=\(h-58\)-112\+0/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the renderers never hand drawtext a newline (each wrapped block goes through drawLines)', () => {
  for (const f of ['story/render-story.mjs', 'story/render-long.mjs']) {
    const src = read(f);
    assert.ok(!/line_spacing=/.test(src), `${f}: a multi-line drawtext is back`);
    assert.ok(src.includes("from './glyphs.mjs'") && /function safe\(where, text\)/.test(src), `${f}: the text gate`);
    assert.match(src, /process\.exit\(4\)/);
  }
  const story = read('story/render-story.mjs');
  const gate = story.indexOf("safe('title'");
  assert.ok(gate > 0 && gate < story.indexOf('Still path (and fallback)'), 'the gate runs before the scenes are rendered');
  assert.ok(story.indexOf('coverGate(coverTexts(spec))') < story.indexOf('const overlays = STATUS'));
});

test('Chrome-drawn Devanagari: Tiro bold through a Devanagari-only face, Roman stays Yatra One, no Yatra-only rules left', () => {
  for (const f of ['story/cover.mjs', 'story/status-overlays.mjs', 'story/render-loop.mjs', 'scripts/photo-cards.mjs', 'scripts/stories.mjs', 'scripts/facts-compile.mjs']) {
    const src = read(f);
    assert.ok(!/font-family:'Yatra',/.test(src), `${f} still draws Devanagari in Yatra One`);
    assert.ok(!src.includes(NBSP), `${f} has a no-break space`);
    assert.match(src, /displayFaces\(/);
  }
  assert.equal(DISPLAY, "'TiroDeva','Yatra'");
});

test('status overlay: "दादी जी का दरबार" keeps its spaces (no-break space gone, last two words held by a nowrap span)', () => {
  const html = overlayHtml({ big: 'दादी जी का दरबार' }, { scenes: [] });
  assert.ok(!html.includes(NBSP));
  assert.match(html, /<span class="nw">का दरबार<\/span>/);
  assert.match(html, /font-family:'TiroDeva';src:url\('[^']+TiroDevanagariHindi-Regular\.ttf'\);font-weight:400;unicode-range:U\+0900-097F/);
  assert.match(html, /\.big\{font-weight:700;font-family:'TiroDeva','Yatra'/);
  const send = overlayHtml({ send: { big: 'विवाह उत्सव की बधाई 🙏' } }, { scenes: [] });
  assert.match(send, /<span class="nw">बधाई 🙏<\/span>/);
});

test('display gate: Devanagari, Roman, emoji and the no-break space pass; a newline or a script no font has fails', () => {
  const ok = [{ where: 'big', text: `दादी जी का${NBSP}दरबार 🙏🏽` }, { where: 'end', text: 'Apne parivaar ko bhejein 🙏 | Subscribe: Shyam Premi SN' }];
  assert.deepEqual(displayGate(ok, FONTS), []);
  assert.equal(displayGate([{ where: 'x', text: 'a\nb' }], FONTS).length, 1);
  assert.match(displayGate([{ where: 'x', text: 'जय 中' }], FONTS)[0], /U\+4E2D/);
  // the Vivah Utsav and Ramayan covers of 1-2 Dec 2026 are drawable
  assert.deepEqual(displayGate(coverTexts({ cover_lines: ['लक्ष्मण जी ने', 'कौन से गहने', 'पहचाने?'] }), FONTS), []);
  assert.throws(() => coverGate([{ where: 'cover', text: 'जय 中' }]), /text gate/);
  const spec = { scenes: [{ big: 'आज है रानी सती दादी विवाह उत्सव 🙏', line: 'जय दादी माँ, कृपा बनी रहे 🙏' }, { endcard: true }], cta: 'स्टेटस पर लगाएं 📲' };
  assert.deepEqual(displayGate(overlayTexts(spec), FONTS), []);
  assert.ok(overlayTexts(spec).some((t) => t.where === 'end card 2'));
});

test('fitInk: the biggest size whose ink (plus stroke) fits the box, after the fonts load; the ink is centred', async () => {
  // A page with one 940x140 band text (the facts cover line 1); ink grows linearly with the size: width 4 em,
  // 0.95 em above the baseline (the top of "जी"), 0.3 em below; text stroke 6 px; the baseline sits 100 px down.
  const loads = [];
  const style = {}, dataset = {};
  const el = { textContent: 'लक्ष्मण जी ने', style, dataset, clientWidth: 940, clientHeight: 140, parentElement: { clientWidth: 1000 },
    appendChild: () => {}, getBoundingClientRect: () => ({ top: 0 }) };
  const mark = { style: {}, remove: () => {}, getBoundingClientRect: () => ({ top: 100 }) };
  const ctx = { font: '', measureText() {
    const s = parseFloat(this.font.match(/(\d+(?:\.\d+)?)px/)[1]);
    return { width: 4 * s, actualBoundingBoxLeft: 0, actualBoundingBoxRight: 4 * s, actualBoundingBoxAscent: 0.95 * s, actualBoundingBoxDescent: 0.3 * s };
  } };
  const saved = { document: globalThis.document, getComputedStyle: globalThis.getComputedStyle };
  globalThis.document = { querySelectorAll: () => [el], fonts: { load: async (f, t) => { loads.push([f, t]); }, ready: Promise.resolve() },
    createElement: (tag) => (tag === 'canvas' ? { getContext: () => ctx } : mark) };
  globalThis.getComputedStyle = () => ({ fontWeight: '700', fontStyle: 'normal', fontFamily: '"TiroDeva", Yatra, sans-serif', maxWidth: 'none', webkitTextStrokeWidth: '6px' });
  try {
    await fitInk('.b1 .t', 120, 60);
  } finally { Object.assign(globalThis, saved); }
  assert.deepEqual(loads, [['700 120px "TiroDeva", Yatra, sans-serif', 'लक्ष्मण जी ने']]);
  assert.equal(style.fontSize, '106px'); // 1.25 * 106 + 6 = 138.5 <= 140; 108 would be 141
  assert.equal(style.lineHeight, '140px');
  assert.equal(style.overflow, 'visible');
  const dy = parseFloat(style.transform.match(/translateY\((-?[\d.]+)px\)/)[1]);
  const top = 100 + dy - (0.95 * 106 + 3); // ink top after the move
  assert.ok(Math.abs(top - (140 - 138.5) / 2) < 0.1, `ink top ${top}`);
});

test('Chrome text boxes are sized by their ink: no line-box fit with overflow:hidden is left on a text rule', () => {
  const s = fitInkScript('.b1 .t', 120, 60);
  assert.match(s, /^<script>\(async function fitInk\(sel, max, min\)/);
  assert.match(s, /actualBoundingBoxAscent/);
  assert.ok(s.endsWith(')(".b1 .t", 120, 60);</script>'));
  // a text rule (.t / .l) that clips: (?:...) lets the rule contain ${...} template expressions
  const clips = /\.(t|l)\{(?:[^}]|\$\{[^}]*\})*?overflow:hidden/;
  for (const f of ['story/cover.mjs', 'story/render-loop.mjs', 'scripts/facts-compile.mjs']) {
    const src = read(f);
    assert.ok(!clips.test(src), `${f}: a text box still clips its ink`);
    assert.match(src, /fitInkScript\(/);
    assert.ok(!/scrollHeight\s*>\s*el\.clientHeight/.test(src), `${f}: the old line-box fit`);
  }
  assert.match(read('story/render-loop.mjs'), /line-height:1\.5;width:940px;max-height:340px;text-align:center\}/);
  // the Short's hook is anchored above the first subtitle line instead of covering it
  assert.match(read('story/render-story.mjs'), /y: \{ bottom: 1345 \}, box: '0x1a0b00@0\.72'/);
});

test('libass (jukebox / mantra): Devanagari runs of the Yatra One styles switch to Tiro bold, Roman stays', () => {
  assert.equal(assDev('Jai Shree Shyam | श्याम बाबा, जय हो! bhajan'),
    'Jai Shree Shyam | {\\fnTiro Devanagari Hindi\\b1}श्याम बाबा, जय हो{\\r}! bhajan');
  assert.equal(assDev('Bhajan 3'), 'Bhajan 3');
  const juke = read('scripts/jukebox.mjs');
  assert.match(juke, /YATRA_STYLES\.has\(style\) \? assDev\(assEsc\(text\)\)/);
  assert.match(read('scripts/mantra-long.mjs'), /YATRA_STYLES\.has\(style\) \? assDev\(assText\(text\)\)/);
});
