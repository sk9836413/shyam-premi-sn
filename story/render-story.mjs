// Renders a narrated vertical story video from scenes.json:
//   node render-story.mjs scenes.json
// Images: FLUX.1-schnell on Cloudflare Workers AI (free daily allocation), cached in images/.
// Animated mode: a scene with "video" (an image-to-video clip, see animate/) uses that real motion,
// upscaled to the same 1080 px square, instead of the zoompan camera move; if the clip is missing or
// ANIMATED=0 is set, the scene falls back to the still image + zoompan.
// Real temple photos: when the spec names a `temple` and footage/<temple>/ holds licence-checked photos
// (scripts/real-photos.mjs: Wikimedia Commons, CC0 / PD / CC BY), scenes marked `real: true` (temple exterior or
// interior) show those photos with a gentle Ken Burns move instead of the AI image or clip, labelled "Asli photo:
// <author>", and every photo shown is credited at the end of the description and captions (the spec is updated).
// Status videos (spec.format "status", story/status/<date>.json): the festival "WhatsApp status" Short; each scene's
// big Hindi blessing, mantra and the end line are drawn by story/status-overlays.mjs (headless Chrome, so Devanagari
// and the emoji render correctly) and laid over the frame instead of the subtitles.
// Voice: edge-tts made human (voice/humanize.py: sentence-by-sentence mood prosody + jitter, pauses, soft breaths,
// EQ / de-ess / compression / a small room; SPS_HUMAN_VOICE=0 = the old single-request chain; Kokoro fallback).
// Music: synthesized drone + bell. Ambience (Nov 2026): a synthesized bed picked
// from the scenes (temple air, crowd murmur, diya crackle, distant bells at scene changes; no third-party audio),
// ducked under the voice with a sidechain compressor, then the whole mix to -14 LUFS.
// Look (Nov 2026, animate/REPORT.md section 10): a light warm grade + vignette, subtle temporal film grain and a
// sharpen pass on every scene picture (SPS_LOOK=0 turns it off). Upscaled stills from the Kaggle kernel
// (STILLS_DIR, default <spec dir>/stills/<scene>.jpg, Real-ESRGAN 2160 px) replace the 1024 px FLUX images, and
// enhanced clips (30 fps, 1080 px, already at the scene's length) are used as they are. Output: out/<slug>.mp4
// Cover frame (Nov 2026 hook study, story/cover.mjs): the first ~0.4 s carries 2-4 huge Devanagari words (spec.cover)
// over the moving scene-1 close-up, so the opening frame is thumbnail-grade; the hook text follows until 2.6 s, the
// voice starts at 0.12 s (no dead air) and long subtitles change every ~2-3 s instead of once per scene.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { creditLine, photosFor } from '../scripts/real-photos.mjs';
import { focusCrop, realScenesFor, relStill } from '../scripts/shyam-darshan.mjs';
import { framePrompt } from '../animate/kaggle.mjs';
import { coverGate, coverTexts, makeCover } from './cover.mjs';
import { drawLines, fitText, fontInfo, textGate } from './glyphs.mjs';
import { fallbackImage, iconography } from '../animate/frames.mjs';
import { workersFlux } from '../scripts/flux.mjs';
import { readCheck, rejected, verifiedFlux, writeCheck } from '../scripts/deity-check.mjs';
import { clearRef, readRef, refCredit, refLabel, writeRef } from '../scripts/ref-photos.mjs';
import { workersAiHeld } from '../scripts/resource-budget.mjs';
import { speakerVoice } from '../scripts/speakers.mjs';

const FF = process.env.FFMPEG_PATH || 'E:/tools/ffmpeg/bin/ffmpeg.exe';
const FFPROBE = FF.replace(/ffmpeg(\.exe)?$/, 'ffprobe$1');
const PYTHON = process.env.PYTHON || 'E:/tools/kokoro/venv/Scripts/python.exe';
const KOKORO = process.env.KOKORO_DIR || 'E:/tools/kokoro';
const ACCOUNT = process.env.CF_ACCOUNT_ID || 'cc7da560c73a0539ed32313476555d4a';
const FONT = process.env.SUB_FONT || 'C\\:/Windows/Fonts/segoeuib.ttf';
const FONT_INFO = fontInfo(FONT);
// TEXT GATE (owner, 2 Dec 2026: Hindi text faults): every ffmpeg-drawn text goes through safe(): fitted to the font
// (story/glyphs.mjs fitText: danda -> ".", emoji the font lacks dropped, no newline), then checked against the font's own
// character map. A character it still cannot draw stops the render (exit 4) instead of showing a box "□" in the video.
function safe(where, text) {
  const t = fitText(text, FONT_INFO);
  const bad = textGate([{ where, text: t }], FONT_INFO);
  if (bad.length) {
    console.error(`::error::text gate: ${bad.join('; ')} (the font ${FONT} has no glyph; not rendered, nothing is uploaded)`);
    process.exit(4);
  }
  return t;
}
const W = 1080, H = 1920, FPS = 30, FADE = 0.4;
// Title bar: shrink the font so "kicker | title" fits beside the logo (bold fonts are ~0.62 em per character).
const titleSize = (text) => Math.max(26, Math.min(40, Math.floor(860 / (0.62 * text.length))));
const LOGO_FILE = process.env.LOGO || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../brand/logo.png');
const LOGO = fs.existsSync(LOGO_FILE) ? LOGO_FILE : null;

const specFile = path.resolve(process.argv[2] || 'scenes.json');
const base = path.dirname(specFile);
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const work = path.join(base, 'build', spec.slug);
fs.mkdirSync(path.join(base, 'images'), { recursive: true });
fs.mkdirSync(work, { recursive: true });
const STATUS = spec.format === 'status';
// Bhakt ka Sawaal (scripts/sawaal-series.mjs, STORY.md section 15): its Devanagari text (the question, the verse, the
// meaning, the steps) is drawn as cards by story/sawaal-overlays.mjs instead of the Roman subtitles, and the question card
// is on screen from the first frame (no cover words before it).
const SAWAAL = spec.series === 'sawaal';
// Subtitle size: 50 px (the default), or spec.sub_size (facts Shorts: big Hinglish subtitles, 60 px); the wrap width follows.
const SUB_SIZE = Math.max(40, Math.min(72, Number(spec.sub_size) || 50));
const SUB_WRAP = Math.round((30 * 50) / SUB_SIZE);

// Real photos for the `real: true` scenes, in turn (none: those scenes keep the AI image).
const photos = photosFor(spec.temple);
const realIdx = spec.scenes.map((s, i) => (s.real && !s.endcard ? i : -1)).filter((i) => i >= 0);
// Shyam Baba's darshan scenes show the owner's REAL darshan stills (scripts/shyam-darshan.mjs; owner, 20 Nov 2026), before
// any temple photo or AI picture: no FLUX image, no animation, label "Asli darshan: Shyam Baba pandal, Shyam Premi SN".
const shyamReal = realScenesFor(spec);
const photoFor = (i) => shyamReal.get(i) || (photos.length && realIdx.includes(i) ? photos[realIdx.indexOf(i) % photos.length] : null);
const usedPhotos = [];
// AI pictures made from a licence-checked real photo (scripts/ref-photos.mjs; images/<slug>-<i>.jpg.ref.json): the
// photo is credited like a real photo (description / captions, and "AI chitra, photo: <author>" on screen), the scene
// gets `ref_photo` (scripts/ai-disclosure.mjs: a realistic AI visual), and it is never called a real photo.
const refOf = (i) => (photoFor(i) || fellBack.has(i) || spec.scenes[i]?.image || spec.scenes[i]?.endcard ? null
  : readRef(path.join(base, 'images', `${spec.slug}-${i}.jpg`)));
if (spec.temple) console.log(`real photos for ${spec.temple}: ${photos.length}${photos.length ? `, used on scenes ${realIdx.map((i) => i + 1).join(', ')}` : ''}`);
if (shyamReal.size) console.log(`Shyam Baba real darshan stills on scenes ${[...shyamReal.keys()].map((i) => i + 1).join(', ')}`);

function cfToken() {
  if (process.env.CF_API_TOKEN) return process.env.CF_API_TOKEN;
  const cfg = fs.readFileSync(path.join(process.env.APPDATA || '', 'xdg.config/.wrangler/config/default.toml'), 'utf8');
  return cfg.match(/oauth_token\s*=\s*"([^"]+)"/)[1];
}

const STILLS = process.env.STILLS_DIR ? path.resolve(process.env.STILLS_DIR) : path.join(base, 'stills');
const LOOK_ON = process.env.SPS_LOOK !== '0';
// Warm grade + soft vignette on the scene picture; grain is added last so it is not blurred by scaling.
const LOOK = LOOK_ON ? ',eq=contrast=1.05:saturation=1.07:gamma=0.98,colorbalance=rs=0.015:bs=-0.02:rm=0.02:bm=-0.025:rh=0.02:bh=-0.02,vignette=angle=PI/7' : '';
const GRAIN = LOOK_ON ? ',noise=c0s=5:c0f=t+u' : '';

// Workers AI out of neurons (4006) or down: animate/frames.mjs normally made the image on the Kaggle GPU already (the
// workflow runs it first); if not, a bank picture / real photo / plain background stands in (never a failed post).
const fellBack = new Map(); // scene index -> { file, photo?, source }
let workersAiDown = false;
let workersAiImages = 0;
let workersAiNeurons = 0; // as the budget counts them (scripts/flux.mjs neuronsFor)
const workersAiModels = {};
// Deity look check (scripts/deity-check.mjs): a picture marked wrong shows a stand-in (library, bank, temple photo) instead,
// unless only the plain background is left and the picture gate would stop the Short: then it comes back (keepRejected).
const keepRejected = new Set();
const wrongLook = (file, i) => new Error(`deity check: scene ${i + 1} shows a wrong look (${(readCheck(file)?.problems || []).join('; ').slice(0, 160)})`);
async function image(scene, i) {
  if (scene.image) return path.resolve(base, scene.image);
  if (fellBack.has(i)) return fellBack.get(i).file;
  try {
    return await workersImage(scene, i);
  } catch (e) {
    workersAiDown = workersAiDown || /4006|allocation|neurons/i.test(e.message);
    const fb = fallbackImage(spec, scene.prompt, i, work);
    console.log(`::warning::${e.message.slice(0, 200)}; scene ${i + 1} uses ${fb.source}`);
    fellBack.set(i, { ...fb, rejected: e.message.startsWith('deity check') });
    return fb.file;
  }
}
async function workersImage(scene, i) {
  // Real-ESRGAN 2160 px still from the Kaggle kernel (same picture as the clip's start frame), not during --prepare.
  const up = path.join(STILLS, `${i}.jpg`);
  if (!process.argv.includes('--prepare') && fs.existsSync(up)) return up;
  const file = path.join(base, 'images', `${spec.slug}-${i}.jpg`);
  if (fs.existsSync(file)) {
    if (rejected(file) && !keepRejected.has(i)) throw wrongLook(file, i);
    return file;
  }
  if (workersAiDown || process.env.SPS_WORKERS_AI === '0') throw new Error('Workers AI skipped (4006 earlier in this run or SPS_WORKERS_AI=0)');
  // animate/frames.mjs held this image back today for the neuron budget (scripts/resource-budget.mjs): bank / photo instead
  if (workersAiHeld(path.dirname(file))) throw new Error('Workers AI skipped (neuron budget: the evening darshan keeps its neurons)');
  // Lighting, lens and composition added to every image prompt (same neurons); SPS_FRAME_PROMPT=0 = the old prompt.
  const prompt = process.env.SPS_FRAME_PROMPT === '0' ? `${iconography(scene.prompt)}. ${spec.style}` : framePrompt({ ...scene, prompt: iconography(scene.prompt) }, spec);
  // In CI the media Worker runs the models through its AI binding (no Cloudflare API token needed): FLUX.2 klein 4B
  // first, FLUX.1 schnell when klein fails (scripts/flux.mjs). Locally: the Workers AI REST API (schnell) with the wrangler login.
  if (process.env.MEDIA_URL && process.env.MEDIA_TOKEN) {
    let got;
    try {
      // refs: a temple / murti scene may be made from a licence-checked real photo (scripts/ref-photos.mjs, REF_PHOTOS)
      got = await verifiedFlux(prompt, { flux: (p, o) => workersFlux(p, { ...o, refs: { temple: spec.temple || null } }), log: (m) => console.log(`image ${i}: ${m}`) });
    } catch (e) { throw new Error(`image ${i}: ${e.message}`); }
    fs.writeFileSync(file, got.image);
    if (got.check) writeCheck(file, got.check);
    writeRef(file, got.ref || null);
    workersAiImages++;
    workersAiNeurons += got.neurons;
    workersAiModels[got.model] = (workersAiModels[got.model] || 0) + 1;
    if (got.check?.ok === false && !keepRejected.has(i)) throw wrongLook(file, i);
    return file;
  }
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/ai/run/@cf/black-forest-labs/flux-1-schnell`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, steps: 4 }),
  });
  const j = await res.json().catch(() => ({ errors: [`HTTP ${res.status}`] }));
  if (!j.success) throw new Error(`image ${i}: ${JSON.stringify(j.errors)}`);
  fs.writeFileSync(file, Buffer.from(j.result.image, 'base64'));
  clearRef(file);
  workersAiImages++;
  workersAiNeurons += 326;
  workersAiModels.schnell = (workersAiModels.schnell || 0) + 1;
  return file;
}

// Voice: Microsoft's neural Hindi voices through edge-tts (much more natural than Kokoro, no account
// needed). Kokoro is the fallback when edge-tts fails. TTS_ENGINE=kokoro forces the old voice.
const EDGE_VOICES = { hm_omega: 'hi-IN-MadhurNeural', hf_alpha: 'hi-IN-SwaraNeural' };
let voiceExt = 'wav';

function ttsEdge() {
  return spec.scenes.map((s, i) => {
    const voice = EDGE_VOICES[s.voice || spec.voice || 'hm_omega'] || EDGE_VOICES.hm_omega;
    const out = path.join(work, `voice-${i}.mp3`);
    const r = spawnSync(PYTHON, ['-m', 'edge_tts', '--voice', voice, '--rate=+0%', '--text', s.tts, '--write-media', out], { encoding: 'utf8' });
    if (r.status !== 0 || !fs.existsSync(out)) throw new Error(`edge-tts line ${i}: ${(r.stderr || '').trim().split('\n').pop()}`);
    const d = spawnSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], { encoding: 'utf8' });
    return Number(d.stdout.trim());
  });
}

// Human chain (default since 10 Nov 2026): one batch through voice/humanize.py. Every scene after the first gets a
// 0.3 s lead (it may hold a soft breath) and is placed that much earlier, so the words still start where they did.
// Emotional / serious / mantra scenes hold 0.2 s longer before the next scene.
const HUMAN = process.env.SPS_HUMAN_VOICE !== '0';
const HUMAN_LEAD = 0.3;
const leads = spec.scenes.map(() => 0);
const extraHold = spec.scenes.map(() => 0);
const bhajanHold = spec.scenes.map(() => 0); // seconds the bhajan timeline adds to the last scene (outro / whole bars)
function ttsHuman() {
  // Gemini voice (voice/gemini_tts.py, 15 Nov 2026): the facts narrator role; any problem -> edge-tts (humanize.py).
  const gemini = spec.gemini_voice || (spec.format === 'facts' ? 'facts' : undefined);
  // Dialogue (kahani, 6 Dec 2026; scripts/speakers.mjs): a scene's `speaker` under the spec's `cast` picks its own
  // Gemini role and edge voice (narrator / bhakt / Bhagwan / saathi); other scenes keep the spec's narrator.
  const items = spec.scenes.map((s, i) => {
    const sp = speakerVoice(spec, s);
    const g = s.gemini_voice || sp.gemini || gemini; // a scene may name its own character voice (Leela series)
    return { text: s.tts, voice: sp.voice || s.voice || spec.voice || 'hm_omega', mood: s.mood, out: path.join(work, `voice-${i}.wav`), lead: i === 0 ? 0 : HUMAN_LEAD,
      ...(g ? { gemini: g } : {}) };
  });
  const job = path.join(work, 'voice-job.json');
  fs.writeFileSync(job, JSON.stringify({ items, concurrency: 5 }));
  const r = spawnSync(PYTHON, ['-I', path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../voice/humanize.py'), job],
    { encoding: 'utf8', env: { ...process.env, FFMPEG_PATH: FF, ...(spec.format === 'facts' ? { GEMINI_CHECK: 'facts' } : {}) }, maxBuffer: 1 << 24 });
  if (r.status !== 0) throw new Error(`humanize: ${(r.stderr || '').trim().split('\n').pop()}`);
  const res = JSON.parse(r.stdout.trim().split('\n').pop());
  const bad = res.find((x) => x.error);
  if (bad) throw new Error(`humanize: ${bad.error}`);
  const gem = (r.stderr || '').split('\n').find((l) => l.startsWith('{"gemini"'));
  if (gem) { spec.voice_engine = JSON.parse(gem).gemini; console.log(`voice engine: ${gem}`); }
  res.forEach((x, i) => { leads[i] = x.lead; extraHold[i] = ['emotional', 'serious', 'mantra'].includes(x.last_mood) ? 0.2 : 0; });
  return res.map((x) => x.speech_s);
}

// Chatterbox narration made on the Kaggle GPU (voice/chatterbox_tts.py): used when VOICE_DIR holds a voice.json in
// which every line succeeded; otherwise edge-tts (then Kokoro) makes the voice here.
function ttsPremade() {
  const dir = process.env.VOICE_DIR && path.resolve(process.env.VOICE_DIR);
  const meta = dir && path.join(dir, 'voice.json');
  if (!meta || !fs.existsSync(meta)) return null;
  const lines = JSON.parse(fs.readFileSync(meta, 'utf8')).lines;
  if (spec.scenes.some((_, i) => !lines.find((l) => l.i === i && l.ok) || !fs.existsSync(path.join(dir, `voice-${i}.wav`)))) return null;
  return spec.scenes.map((_, i) => {
    fs.copyFileSync(path.join(dir, `voice-${i}.wav`), path.join(work, `voice-${i}.wav`));
    return lines.find((l) => l.i === i).seconds;
  });
}

function tts() {
  const premade = !process.argv.includes('--prepare') && ttsPremade();
  if (premade) {
    console.log('voice: Chatterbox (made on Kaggle)');
    voiceExt = 'wav';
    return premade;
  }
  if (process.env.TTS_ENGINE !== 'kokoro' && HUMAN) {
    try {
      const durations = ttsHuman();
      voiceExt = 'wav';
      console.log('voice: edge-tts, human chain (voice/humanize.py)');
      return durations;
    } catch (e) {
      leads.fill(0); extraHold.fill(0);
      console.log(`human voice chain failed, using plain edge-tts: ${e.message}`);
    }
  }
  if (process.env.TTS_ENGINE !== 'kokoro') {
    try {
      const durations = ttsEdge();
      voiceExt = 'mp3';
      return durations;
    } catch (e) {
      console.log(`edge-tts failed, using Kokoro: ${e.message}`);
    }
  }
  return ttsKokoro();
}

function ttsKokoro() {
  const lines = path.join(work, 'lines.txt');
  fs.writeFileSync(lines, spec.scenes.map((s) => s.tts).join('\n'));
  const py = `
import soundfile as sf, json
from kokoro_onnx import Kokoro
k = Kokoro(r"${KOKORO}/kokoro-v1.0.onnx", r"${KOKORO}/voices-v1.0.bin")
out = []
for i, line in enumerate(open(r"${lines}", encoding="utf-8").read().split("\\n")):
    s, r = k.create(line, voice="${spec.voice || 'hm_omega'}", speed=0.9, lang="hi")
    sf.write(r"${work}/voice-%d.wav" % i, s, r)
    out.append(len(s) / r)
print(json.dumps(out))`;
  const r = spawnSync(PYTHON, ['-c', py], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout.trim().split('\n').pop());
}

// Wrap subtitle text to lines of at most n characters.
const wrap = (text, n = 30) => text.split(' ').reduce((lines, word) => {
  const last = lines[lines.length - 1];
  if (last && (last + ' ' + word).length <= n) lines[lines.length - 1] = `${last} ${word}`;
  else lines.push(word);
  return lines;
}, []).join('\n');

// Splits a subtitle into 2-3 parts when it is long and spoken for more than ~4.5 s, preferring breaks after punctuation;
// each part gets the share of the voice time its characters take ({ text, from: 0-1 }).
function subParts(sub, seconds) {
  const words = String(sub || '').split(' ').filter(Boolean);
  const n = words.length < 7 || seconds < 4.5 ? 1 : Math.min(3, Math.round(seconds / 2.6));
  if (n <= 1) return [{ text: sub || '', from: 0 }];
  const total = words.join(' ').length;
  const at = (k) => words.slice(0, k).join(' ').length; // characters before word k
  const cuts = [];
  for (let j = 1; j < n; j++) {
    let best = 0, cost = Infinity;
    for (let k = (cuts.at(-1) || 0) + 2; k <= words.length - 2; k++) {
      const c = Math.abs(at(k) - (total * j) / n) - (/[,.!?;:।]$/.test(words[k - 1]) ? total * 0.15 : 0);
      if (c < cost) { cost = c; best = k; }
    }
    if (best) cuts.push(best);
  }
  const bounds = [0, ...cuts, words.length];
  return bounds.slice(0, -1).map((k, j) => ({ text: words.slice(k, bounds[j + 1]).join(' '), from: k ? (at(k) + 1) / total : 0 }));
}

// Punch-in cadence (owner, 5 Dec 2026: "har 2-3 second me screen change ya kuch animation honi chahiye minimum"): every
// PUNCH_S the picture jumps 7% closer, then back (a two-camera cut on one picture), so no shot sits still longer than
// 2.5 s; scenes of 3.2 s or less already change at their cut. The text and overlays stay where they are.
const PUNCH_S = 2.5;
const PUNCH = Math.round(PUNCH_S * FPS);
const punch = (frames) => (frames > 3.2 * FPS ? `*(1+0.07*mod(floor(on/${PUNCH}),2))` : '');
const punchFilter = (frames, w, h, amount = 0.07) => (frames > 3.2 * FPS
  ? `,zoompan=z='1+${amount}*mod(floor(on/${PUNCH}),2)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${w}x${h}:fps=${FPS}` : '');
// Dynamic captions (owner, 5 Dec 2026: "dynamic caption honi chahiye"): the subtitle is shown 1-3 words at a time
// (max ~18 characters), each chunk timed by its share of the line's characters across the voice (the humanised voice
// has no word timestamps), popping in over 0.1 s and alternating white / gold, instead of one static block per ~2.6 s.
function capChunks(sub, seconds) {
  const words = String(sub || '').split(' ').filter(Boolean);
  if (!words.length) return [];
  const chunks = [];
  for (const w of words) {
    const last = chunks.at(-1);
    if (last && last.length < 3 && [...`${last.join(' ')} ${w}`].length <= 18 && !/[,.!?;:।]$/.test(last.at(-1))) last.push(w);
    else chunks.push([w]);
  }
  const total = words.join(' ').length;
  let before = 0;
  return chunks.map((c) => {
    const text = c.join(' ');
    const out = { text, from: before / total };
    before += text.length + 1;
    return out;
  }).map((c) => ({ ...c, from: Math.min(c.from, 1) * seconds }));
}
const CAP_SIZE = Math.min(80, Math.round(SUB_SIZE * 1.3));
const CAP_WRAP = Math.round((30 * 50) / CAP_SIZE);

const motion = (kind, frames) => ({
  in: `z='(1+0.14*on/${frames})${punch(frames)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`,
  out: `z='(1.14-0.14*on/${frames})${punch(frames)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`,
  pan: `z='1.14${punch(frames)}':x='(iw-iw/zoom)*on/${frames}':y='ih/2-(ih/zoom/2)'`,
})[kind] || `z='1${punch(frames)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`;

function run(args) {
  const r = spawnSync(FF, ['-y', '-hide_banner', '-loglevel', 'error', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr);
}

// The scene's animated clip, if it has one and animated mode is on.
const videoFor = (scene) => {
  if (!scene.video || process.env.ANIMATED === '0') return null;
  const file = path.resolve(base, scene.video);
  return fs.existsSync(file) ? file : (console.log(`no clip ${scene.video}, using the still image`), null);
};
const probeSeconds = (file) => Number(spawnSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }).stdout.trim());

// AI-sung bhajan (music/bhajan.mjs; repo variable BHAJAN_VOCALS=on): picked by deity / festival with a 5-day no-repeat.
// A festival status Short gets the bhajan as its whole soundtrack and NO narration; a narrated Short keeps its narration
// over the instrumental bed and ends on 8-15 s of the bhajan chorus after the last line. Voice and singing never overlap.
let bhajan = null;
// A bhajan Short (scripts/bhajan-short.mjs: spec.bhajan_id) is the song itself: it never renders without it.
if (process.env.BHAJAN_VOCALS === 'on' || spec.bhajan_id) {
  try { bhajan = (await import('../music/bhajan.mjs')).bhajanFor(spec); } catch (e) { console.log(`bhajan skipped: ${e.message}`); }
}
if (spec.bhajan_id && !bhajan) { console.error(`bhajan Short ${spec.slug}: bhajan ${spec.bhajan_id} missing`); process.exit(1); }
let BH_SONG = Boolean(bhajan && bhajan.mode === 'status');
function silentVoices() {
  spec.scenes.forEach((_, i) => run(['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '0.1', path.join(work, `voice-${i}.wav`)]));
  voiceExt = 'wav';
  console.log(`voice: none (the bhajan ${bhajan.meta.id} is the soundtrack)`);
  return spec.scenes.map(() => 0);
}
const durations = BH_SONG ? silentVoices() : tts();
// `hold` (status videos) keeps a scene on screen longer than its narration.
const sceneSeconds = (i) => Math.max(2.6, spec.scenes[i].hold || 0, durations[i] + 0.7 + extraHold[i]) + bhajanHold[i];

// --prepare: only make the FLUX images and measure each scene's length, for the image-to-video step
// (animate/kaggle.mjs prepare --plan). Writes build/<slug>/plan.json; the full render runs later.
if (process.argv.includes('--prepare')) {
  const plan = { slug: spec.slug, scenes: [] };
  for (const [i, scene] of spec.scenes.entries()) {
    if (scene.endcard || photoFor(i)) continue; // a real photo is shown as it is: no AI image, no animation
    const img = await image(scene, i);
    if (fellBack.has(i)) continue; // a bank picture / real photo stand-in is not animated (zoompan in the render)
    plan.scenes.push({ i, image: img, seconds: Number(sceneSeconds(i).toFixed(2)) });
  }
  console.log(`- Images (render-story --prepare): Workers AI ${workersAiImages} (${Object.entries(workersAiModels).map(([m, n]) => `${m} ${n}`).join(', ') || 'none'}; ~${workersAiNeurons} neurons counted), fallback ${fellBack.size}${fellBack.size ? ` (${[...fellBack.values()].map((f) => f.source).join(', ')})` : ''}`);
  fs.writeFileSync(path.join(work, 'plan.json'), JSON.stringify(plan, null, 2));
  console.log(JSON.stringify({ plan: path.join(work, 'plan.json'), scenes: plan.scenes.length }));
  process.exit(0);
}

// PICTURE GATE (owner, 2 Dec 2026: "ramayan wala image h hi nahi"): Ramayan Tathya 5 "Kevat ki shart" was rendered on
// 1 Dec with NO picture in any scene (Workers AI out of neurons, 4006, and the Kaggle FLUX session QUEUED_TOO_LONG, so
// every scene fell back to the plain background) and was scheduled. A Short whose own pictures are mostly the plain
// stand-in, or whose first picture is, is not rendered (exit 3): the job fails, nothing is uploaded, and a later run
// retries with fresh neurons or a free GPU. Scenes with a clip, a real photo or the end card need no picture.
// plainGate() is unit-tested (story/picture-gate.mjs); SPS_PLAIN_OK=1 skips the gate for a local test render.
// NO PICTURE TWICE (owner, 23 Dec 2026; scripts/picture-prints.mjs). A real photo an earlier Short showed gives its scene to
// a new picture; any other repeat shows one of this Short's own new pictures instead. Mostly repeats: not rendered.
let prints = null;
if (process.env.SPS_PRINTS !== '0' && !process.argv.includes('--prepare')) {
  prints = await import('../scripts/picture-prints.mjs');
  const known = prints.knownPrints(spec.slug);
  for (const [i, photo] of [...shyamReal]) {
    const slug = prints.seenIn(prints.printOf(photo.file, FF), known);
    if (slug) { console.log(`::warning::scene ${i + 1}: this real still was already in ${slug}; a new picture is made instead`); shyamReal.delete(i); }
  }
  for (let k = photos.length - 1; k >= 0; k--) if (prints.seenIn(prints.printOf(photos[k].file, FF), known)) photos.splice(k, 1);
  const items = [];
  for (const [i, s] of spec.scenes.entries()) {
    if (s.endcard) continue;
    const file = photoFor(i)?.file || videoFor(s) || await image(s, i);
    items.push({ i, file, print: prints.printOf(file, FF) });
  }
  const g = prints.printGate(items, known);
  if (!g.ok) {
    console.error(`::error::repeated pictures: ${g.why}; not rendered (nothing is uploaded; a later run makes new ones)`);
    process.exit(3);
  }
  for (const [i, j] of Object.entries(g.swap)) {
    console.log(`::warning::scene ${Number(i) + 1}: repeated picture (${g.why}); shows this Short's scene ${j + 1} picture`);
    const from = items.find((x) => x.i === j);
    const still = videoFor(spec.scenes[j]) ? await image(spec.scenes[j], j) : from.file;
    delete spec.scenes[i].video;
    delete spec.scenes[i].image;
    fellBack.set(Number(i), { file: still, source: `scene ${j + 1}` });
  }
  spec.picture_prints = [...new Set(items.filter((x) => !(x.i in g.swap)).map((x) => x.print).filter(Boolean))];
  fs.writeFileSync(specFile, `${JSON.stringify(spec, null, 2)}\n`);
}
if (process.env.SPS_PLAIN_OK !== '1') {
  const { plainGate } = await import('./picture-gate.mjs');
  const need = spec.scenes.map((s, i) => i).filter((i) => !spec.scenes[i].endcard && !photoFor(i) && !videoFor(spec.scenes[i]));
  for (const i of need) await image(spec.scenes[i], i);
  let gate = plainGate(need, (i) => fellBack.get(i)?.source === 'plain');
  // The deity check never stops an upload (owner: "upload nahi rukni chaiye"): pictures it rejected whose only stand-in
  // is the plain background come back when the gate would stop the Short without them.
  const back = gate.ok ? [] : need.filter((i) => fellBack.get(i)?.rejected && fellBack.get(i)?.source === 'plain');
  if (back.length) {
    for (const i of back) { keepRejected.add(i); fellBack.delete(i); await image(spec.scenes[i], i); }
    console.log(`::warning::deity check: ${back.length} picture(s) with a wrong look kept (scenes ${back.map((i) => i + 1).join(', ')}): only the plain background could replace them`);
    gate = plainGate(need, (i) => fellBack.get(i)?.source === 'plain');
  }
  if (!gate.ok) {
    console.error(`::error::picture gate: ${gate.why}; not rendered (nothing is uploaded; a later run retries)`);
    process.exit(3);
  }
  // The picture library (scripts/picture-library.mjs): this Short's own AI pictures of a single deity are kept for a
  // later Short that gets no picture from any generator. The job commits brand/photo-bank with the upload.
  if (process.env.GITHUB_ACTIONS) {
    const { keepPictures } = await import('../scripts/picture-library.mjs');
    const items = need.filter((i) => !fellBack.has(i) && !keepRejected.has(i) && !spec.scenes[i].image)
      .map((i) => ({ i, file: path.join(base, 'images', `${spec.slug}-${i}.jpg`), prompt: spec.scenes[i].prompt }));
    const kept = keepPictures(items, { slug: spec.slug, log: (m) => console.log(m) });
    if (kept.length) console.log(`picture library: kept ${kept.length} (${kept.map((f) => path.basename(path.dirname(f))).join(', ')})`);
  }
}

// Text gate, before any scene is rendered: every ffmpeg text (safe() exits 4) and every Chrome text (the cover words and
// the status overlays, drawn in the display stack of story/glyphs.mjs) must be drawable.
safe('title', `${spec.kicker}  |  ${spec.title}`);
if (spec.hook) safe('hook', spec.hook);
safe('sign-off', spec.signoff || 'Jai Shree Shyam');
spec.scenes.forEach((s, i) => {
  if (!STATUS && s.sub) safe(`subtitle ${i + 1}`, s.sub);
  if (typeof s.source_line === 'string' && s.source_line.trim()) safe(`source ${i + 1}`, s.source_line);
});
try {
  if (STATUS) (await import('./status-overlays.mjs')).overlayGate(spec);
  else coverGate(coverTexts(spec));
  if (SAWAAL) (await import('./sawaal-overlays.mjs')).sawaalGate(spec);
} catch (e) {
  console.error(`::error::${e.message} (not rendered, nothing is uploaded)`);
  process.exit(4);
}

const overlays = STATUS ? (await import('./status-overlays.mjs')).makeOverlays(spec, work)
  : SAWAAL ? (await import('./sawaal-overlays.mjs')).makeSawaalOverlays(spec, work) : [];
// Send card (loop status Shorts, scripts/status-engine.mjs spec.send; research 20 Nov 2026): over the LAST scene, its own
// overlay fades out and the forwardable greeting fades in for the final spec.send.seconds (default 3 s, the last 0.5 s
// of which cross-fade into frame 0 below), so the video ends on the line people forward to family.
const SEND = STATUS && spec.loop && spec.send?.big ? (await import('./status-overlays.mjs')).makeSendOverlay(spec, work) : null;
const SEND_SECONDS = Math.max(2, Math.min(4, Number(spec.send?.seconds) || 3));
// Status Shorts already open on the big blessing (shown from frame one below), so they need no extra cover.
let COVER = null;
if (!STATUS && !SAWAAL) {
  try { COVER = makeCover(spec, path.join(work, 'cover.png')); } catch (e) { console.log(`cover frame skipped: ${e.message}`); }
}
const COVER_END = 0.4; // seconds the cover words stay before they fade out (0.08 s)
const VOICE_START = 0.12; // the first line starts almost at once: no dead air
// Bhajan timeline (before the scenes are cut: the outro holds the last scene longer, a status song rounds up to bars).
let bhPlan = null;
if (bhajan) {
  const { shortTimeline } = await import('../music/bhajan.mjs');
  const secs = spec.scenes.map((_, i) => sceneSeconds(i));
  const at = secs.map((_, i) => secs.slice(0, i).reduce((a, x) => a + x - FADE, 0));
  const total0 = secs.reduce((a, x) => a + x, 0) - FADE * (secs.length - 1);
  const voiceEnd = BH_SONG ? 0 : Math.max(0, ...spec.scenes.map((_, i) => at[i] + (i === 0 ? VOICE_START : FADE + 0.15) - leads[i]
    + (probeSeconds(path.join(work, `voice-${i}.${voiceExt}`)) || durations[i] + 0.5)));
  bhPlan = shortTimeline({ mode: bhajan.mode === 'status' ? 'status' : 'outro', voiceEnd, total: total0, track: bhajan.track });
  if (!bhPlan) {
    if (spec.bhajan_id) { console.error(`bhajan Short ${spec.slug}: the song (${bhajan.track.seconds} s from ${bhajan.track.chorus_at} s) is shorter than the scenes (${total0.toFixed(1)} s)`); process.exit(1); }
    console.log(`bhajan ${bhajan.meta.id}: does not fit (voice ends ${voiceEnd.toFixed(1)} s), instrumental only`);
    if (BH_SONG) { tts().forEach((d, i) => { durations[i] = d; }); BH_SONG = false; } // back to the narrated status Short
    bhajan = null;
  } else {
    bhajanHold[spec.scenes.length - 1] += bhPlan.extend;
    console.log(`bhajan: ${bhajan.meta.id} (${bhajan.meta.match} match, ${bhajan.mode}) ${bhPlan.start}-${(bhPlan.start + bhPlan.dur).toFixed(2)} s of ${bhPlan.total} s, voice ends ${voiceEnd.toFixed(2)} s`);
  }
}
const clips = [];
// The scene-1 picture (and its face focus) for the Short's custom thumbnail (story/short-thumb.mjs).
let thumbSrc = null, thumbFocus = null;
for (const [i, scene] of spec.scenes.entries()) {
  const photo = scene.endcard ? null : photoFor(i);
  const vid = scene.endcard || photo ? null : videoFor(scene);
  // Status: the scene's overlay (big blessing / mantra / end line) fades in over the finished frame.
  const ov = overlays[i] && fs.existsSync(overlays[i]) ? overlays[i] : null;
  const ovIn = ov ? ['-loop', '1', '-framerate', String(FPS), '-t', String(30), '-i', ov] : [];
  // Scene 1 of a status Short shows its blessing from the first frame (that frame is the cover); later scenes fade it in.
  const lastScene = i === spec.scenes.length - 1;
  // (the send card's start is set below, once the scene's length is known)
  let sendAt = 0;
  const send = SEND && lastScene && !scene.endcard && fs.existsSync(SEND) ? SEND : null;
  const sendIn = send ? ['-loop', '1', '-framerate', String(FPS), '-t', String(30), '-i', send] : [];
  const ovOut = () => (send ? `,fade=t=out:st=${sendAt.toFixed(2)}:d=0.4:alpha=1` : '');
  const withSend = (n) => (send ? `[vsnd];[${n}:v]format=rgba,fade=t=in:st=${sendAt.toFixed(2)}:d=0.45:alpha=1[snd];[vsnd][snd]overlay=0:0:shortest=1` : '');
  const withOverlay = (n) => (ov ? `[vpre];[${n}:v]format=rgba${i === 0 ? '' : ',fade=t=in:st=0.25:d=0.6:alpha=1'}${ovOut()}[ovl];[vpre][ovl]overlay=0:0:shortest=1` : '') + withSend(n + (ov ? 1 : 0));
  const cover = i === 0 && COVER && !scene.endcard;
  const coverIn = cover ? ['-loop', '1', '-framerate', String(FPS), '-t', '1', '-i', COVER] : [];
  const withCover = (n) => (cover ? `[vcov];[${n}:v]format=rgba,fade=t=out:st=${COVER_END}:d=0.08:alpha=1[cov];[vcov][cov]overlay=0:0:eof_action=pass` : '');
  const coverAt = (LOGO ? 2 : 1) + (ov ? 1 : 0) + (send ? 1 : 0);
  let animated = false;
  // Tight pacing keeps Shorts short (viewers who finish and replay are what YouTube rewards).
  const seconds = sceneSeconds(i);
  const frames = Math.round(seconds * FPS);
  sendAt = Math.max(1.2, seconds - SEND_SECONDS);
  const titleFile = path.join(work, 'title.txt');
  fs.writeFileSync(titleFile, safe('title', `${spec.kicker}  |  ${spec.title}`));
  const esc = (p) => p.replace(/\\/g, '/').replace(/:/g, '\\:');
  const clip = path.join(work, `clip-${i}.mp4`);
  // Subtitles: a long line is split into 2-3 parts timed to the voice, so the on-screen text changes every ~2-3 s.
  const voiceAt = i === 0 ? VOICE_START : FADE + 0.15;
  const parts = subParts(scene.sub, durations[i]);
  // Every wrapped block is drawn one line per drawtext (story/glyphs.mjs drawLines): the runner's ffmpeg drew each "\n"
  // as a box "□" at the end of the line (Ramayan Tathya 4, 1 Dec 2026).
  // (a scene without voice spreads its chunks over the scene; DYNAMIC_CAPTIONS=0 brings back the 2-3 part blocks)
  const capSecs = durations[i] > 1 ? durations[i] : Math.max(1, seconds - voiceAt - 0.4);
  const chunks = process.env.DYNAMIC_CAPTIONS === '0' ? null : capChunks(scene.sub, capSecs);
  const subtitle = STATUS || SAWAAL ? 'null' : chunks?.length ? chunks.map((p, k) => {
    const a = k === 0 ? (cover ? COVER_END : 0) : voiceAt + p.from;
    const b = k === chunks.length - 1 ? 999 : voiceAt + chunks[k + 1].from;
    return drawLines({ font: FONT, esc, lines: wrap(safe(`subtitle ${i + 1}`, p.text), CAP_WRAP).split('\n'),
      files: (n) => path.join(work, `sub-${i}-${k}-${n}.txt`), size: CAP_SIZE, color: k % 2 ? '0xFFE27A' : 'white', y: 1385,
      box: '0x000000@0.62', pad: [12, 26], extra: `alpha='min(1,(t-${a.toFixed(2)})/0.1)':enable='between(t,${a.toFixed(2)},${b.toFixed(2)})'` }).filter;
  }).join(',') : parts.map((p, k) => {
    const a = k === 0 ? (cover ? COVER_END : 0) : voiceAt + p.from * durations[i];
    const b = k === parts.length - 1 ? 999 : voiceAt + parts[k + 1].from * durations[i];
    return drawLines({ font: FONT, esc, lines: wrap(safe(`subtitle ${i + 1}`, p.text), SUB_WRAP).split('\n'),
      files: (n) => path.join(work, `sub-${i}-${k}-${n}.txt`), size: SUB_SIZE, color: 'white', y: 1385,
      box: '0x000000@0.55', pad: [10, 22], extra: `enable='between(t,${a.toFixed(2)},${b.toFixed(2)})'` }).filter;
  }).join(',');
  // Hook: big text over the first scene until 2.6 s (after the cover words), the moment viewers decide whether to keep
  // watching. It sits on the lower part of the picture so the deity's face stays clear.
  const hook = i === 0 && spec.hook && !STATUS
    ? `,${drawLines({ font: FONT, esc, lines: wrap(safe('hook', spec.hook), 18).split('\n'), files: (n) => path.join(work, `hook-${n}.txt`),
      // anchored by its last line just above the subtitle box (y 1385 - 10): a 3-line hook from y 1075 used to cover
      // the first subtitle line (Ramayan Tathya 4)
      size: 84, color: '0xFFE27A', y: { bottom: 1345 }, box: '0x1a0b00@0.72', pad: [14, 34],
      extra: `enable='between(t,${cover ? COVER_END - 0.04 : 0},2.6)'` }).filter}`
    : '';
  // Countdown Shorts (facts variant "list"): the item number as a big gold badge on the picture's top-left corner.
  const itemBadge = Number.isInteger(scene.item) && !scene.endcard
    ? `,drawtext=fontfile='${FONT}':text='${scene.item}':fontsize=150:fontcolor=0xFFD54A:borderw=8:bordercolor=0x2a0900:box=1:boxcolor=0xB71C1C@0.92:boxborderw=28:x=70:y=290`
    : '';
  // Ramayan Ke Rochak Tathya (STORY.md section 11): the scene's primary source line ("Valmiki Ramayan, Sundar Kand,
  // Sarga 49") on a gold-on-maroon band in the upper third for the whole scene. Drawn by ffmpeg, never by the image model.
  const hasSource = typeof scene.source_line === 'string' && scene.source_line.trim() && !scene.endcard;
  const badge = (hasSource
    ? `,${drawLines({ font: FONT, esc, lines: wrap(safe(`source ${i + 1}`, scene.source_line), 24).split('\n'),
      files: (n) => path.join(work, `source-${i}-${n}.txt`), size: 58, color: '0xFFE7A8', y: 330, box: '0x4a0d0d@0.86', pad: [12, 26] }).filter}`
    : '') + itemBadge;
  const encode =['-map', '[v]', '-frames:v', String(frames), '-r', String(FPS), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', clip];
  if (scene.endcard && LOGO) {
    // End card: the channel logo on deep blue, fading in, with the sign-off line.
    const signFile = path.join(work, 'signoff.txt');
    fs.writeFileSync(signFile, safe('sign-off', spec.signoff || 'Jai Shree Shyam'));
    run(['-f', 'lavfi', '-i', `color=c=0x0b1430:s=${W}x${H}:r=${FPS}:d=${seconds.toFixed(2)}`,
      '-loop', '1', '-framerate', String(FPS), '-t', seconds.toFixed(2), '-i', LOGO, ...ovIn, '-filter_complex', [
      `[1:v]scale=820:820,format=rgba,fade=t=in:st=0:d=0.9:alpha=1[lg]`,
      `[0:v][lg]overlay=(W-w)/2:${STATUS ? 220 : 330}${punchFilter(frames, W, H, 0.05)},` +
        `drawtext=fontfile='${FONT}':textfile='${esc(signFile)}':expansion=none:fontsize=76:fontcolor=0xFFD877:x=(w-text_w)/2:y=${STATUS ? 1090 : 1210},${subtitle}${withOverlay(2)}[v]`,
    ].join(';'), ...encode]);
  } else {
    if (vid) {
      // Animated clip: stretched up to 1.3x slower when it is shorter than the narration, then the last
      // frame is held; the same moving clip, blurred, fills the background.
      const slow = Math.min(1.3, Math.max(1, seconds / (probeSeconds(vid) || seconds)));
      // An enhanced clip is already 1080 px (Real-ESRGAN): only a light sharpen; a raw 704 px clip keeps the old one.
      const big = Number(spawnSync(FFPROBE, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width', '-of', 'csv=p=0', vid], { encoding: 'utf8' }).stdout.trim()) >= 1000;
      try {
        run(['-i', vid, ...(LOGO ? ['-i', LOGO] : []), ...ovIn, ...sendIn, ...coverIn, '-filter_complex', [
          `[0:v]setpts=${slow.toFixed(3)}*PTS,fps=${FPS},tpad=stop_mode=clone:stop_duration=${seconds.toFixed(2)},` +
            `trim=duration=${seconds.toFixed(2)},setpts=PTS-STARTPTS,format=yuv420p,split[a][b]`,
          `[a]scale=${H}:${H},crop=${W}:${H},boxblur=28:4,eq=brightness=-0.18[bgl]`,
          `[b]${spec.full_frame ? `scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}` : `scale=${W}:${W}:flags=lanczos`},${big ? 'unsharp=3:3:0.3' : 'unsharp=5:5:0.6'}${LOOK}${GRAIN}${punchFilter(frames, W, spec.full_frame ? H : W)}[fg]`,
          ...(LOGO ? [`[1:v]scale=124:124[lg]`] : []),
          `[bgl][fg]overlay=0:${spec.full_frame ? 0 : 250}${LOGO ? '[base];[base][lg]overlay=36:110' : ''},` +
            `drawtext=fontfile='${FONT}':textfile='${esc(titleFile)}':expansion=none:fontsize=${titleSize(`${spec.kicker}  |  ${spec.title}`)}:fontcolor=0xFFE7A8:x=${LOGO ? 180 : '(w-text_w)/2'}:y=152,${subtitle}${hook}${badge}${withOverlay(LOGO ? 2 : 1)}${withCover(coverAt)}[v]`,
        ].join(';'), ...encode]);
        animated = true;
        if (i === 0) { thumbSrc = path.join(work, 'thumb-src.png'); try { run(['-i', vid, '-frames:v', '1', thumbSrc]); } catch { thumbSrc = null; } }
      } catch (e) {
        console.log(`animated scene ${i + 1} failed, using zoompan: ${e.message.split('\n')[0]}`);
      }
    }
    // Still path (and fallback): blurred cover background + the square scene image with a slow camera
    // move + subtitles, with the channel logo as a small watermark next to the title.
    if (!animated) {
      // A real photo (any aspect) is cover-cropped to the square; an AI image is already square. A stand-in picture
      // (fellBack: bank / real photo / plain) may have any aspect too; a real photo stand-in is credited like `real`.
      const img = photo ? photo.file : await image(scene, i);
      const fb = photo ? null : fellBack.get(i);
      const shot = photo || fb?.photo || null;
      if (i === 0) { thumbSrc = img; thumbFocus = shot?.focus || null; }
      const anyAspect = Boolean(photo || fb);
      // A picture with a focus point (Shyam Baba's real stills: the face and mukut) is cropped around it, not the centre.
      const at = (w, h) => {
        if (!shot?.focus || !Array.isArray(shot.size)) return '';
        const k = Math.max(w / shot.size[0], h / shot.size[1]);
        const c = focusCrop(shot, Math.round(shot.size[0] * k), Math.round(shot.size[1] * k), w, h);
        return `:${c.x}:${c.y}`;
      };
      const cover = (w, h) => (anyAspect ? `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}${at(w, h)},setsar=1` : `scale=${h}:${h},crop=${w}:${h}`);
      let credit = '';
      if (shot) {
        if (!usedPhotos.includes(shot)) usedPhotos.push(shot);
        spec.scenes[i].real_image = relStill(shot); // scripts/ai-disclosure.mjs: a real picture is not an AI visual
        const cf = path.join(work, `photo-${i}.txt`);
        fs.writeFileSync(cf, safe('photo credit', (shot.label || `Asli photo: ${shot.author}`).slice(0, 60)));
        credit = `,drawtext=fontfile='${FONT}':textfile='${esc(cf)}':expansion=none:fontsize=26:fontcolor=white@0.9:box=1:boxcolor=0x000000@0.45:boxborderw=8:x=w-text_w-24:y=1290`;
      }
      const refShown = shot ? null : refOf(i);
      if (refShown) {
        spec.scenes[i].ref_photo = refShown.rel || refShown.url || true;
        const cf = path.join(work, `ref-${i}.txt`);
        fs.writeFileSync(cf, safe('photo credit', refLabel(refShown)));
        credit = `,drawtext=fontfile='${FONT}':textfile='${esc(cf)}':expansion=none:fontsize=26:fontcolor=white@0.9:box=1:boxcolor=0x000000@0.45:boxborderw=8:x=w-text_w-24:y=1290`;
      }
      run(['-i', img, ...(LOGO ? ['-i', LOGO] : []), ...ovIn, ...sendIn, ...coverIn, '-filter_complex', [
        `[0:v]${cover(W, H)},boxblur=28:4,eq=brightness=-0.18[bg]`,
        `[0:v]${spec.full_frame ? `scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,setsar=1` : anyAspect ? cover(2160, 2160) : 'scale=2160:2160:flags=lanczos'},zoompan=${motion(scene.motion, frames)}:d=${frames}:s=${W}x${spec.full_frame ? H : W}:fps=${FPS}${shot ? '' : `,unsharp=3:3:0.3${LOOK}${GRAIN}`}[fg]`,
        `[bg]loop=loop=${frames}:size=1,fps=${FPS}[bgl]`,
        ...(LOGO ? [`[1:v]scale=124:124[lg]`] : []),
        `[bgl][fg]overlay=0:${spec.full_frame ? 0 : 250}:shortest=1${LOGO ? '[base];[base][lg]overlay=36:110' : ''},` +
          `drawtext=fontfile='${FONT}':textfile='${esc(titleFile)}':expansion=none:fontsize=${titleSize(`${spec.kicker}  |  ${spec.title}`)}:fontcolor=0xFFE7A8:x=${LOGO ? 180 : '(w-text_w)/2'}:y=152${credit},${subtitle}${hook}${badge}${withOverlay(LOGO ? 2 : 1)}${withCover(coverAt)}[v]`,
      ].join(';'), ...encode]);
    }
  }
  clips.push({ file: clip, seconds, voice: path.join(work, `voice-${i}.${voiceExt}`) });
  console.log(`scene ${i + 1}/${spec.scenes.length}: ${seconds.toFixed(1)}s${animated ? ' (animated)' : photo ? ' (real photo)' : fellBack.has(i) ? ` (stand-in: ${fellBack.get(i).source})` : ''}`);
}

// Join with crossfades; place each narration line at its scene's start; add music.
let total = clips[0].seconds;
const f = [];
let prev = '0:v';
for (let i = 1; i < clips.length; i++) {
  f.push(`[${prev}][${i}:v]xfade=transition=fade:duration=${FADE}:offset=${(total - FADE).toFixed(2)}[x${i}]`);
  total += clips[i].seconds - FADE;
  prev = `x${i}`;
}
const n = clips.length;
// Scene start times (the voice timing below uses the same arithmetic).
const starts = clips.map((_, i) => clips.slice(0, i).reduce((a, c) => a + c.seconds - FADE, 0));
// Ambience bed, all synthesized here: which layers depends on the scenes (spec.ambience overrides: temple | aarti |
// nature | quiet | none).
const words = spec.scenes.map((s) => `${s.prompt || ''} ${s.animate || ''}`).join(' ').toLowerCase();
const PLACE = /temple|mandir|courtyard|devotee|darshan|murti/;
// Facts Shorts (15 Nov 2026, the viral "kya aap jaante hain" sound): a synthesized cinematic bed (voice/beds.py "facts":
// tension pad + heartbeat pulse, a boom on the cover, a whoosh into the hook, a riser landing on the reveal, a temple bell
// at the moral) replaces the drone, the ambience and the library track. SOUND_BEDS=off = the old bed.
const FACTS_BED = spec.format === 'facts' && process.env.SOUND_BEDS !== 'off' && !BH_SONG;
const amb = BH_SONG || FACTS_BED ? 'none' : spec.ambience || (/aarti|diya|lamp|flame/.test(words) && PLACE.test(words) ? 'aarti'
  : PLACE.test(words) ? 'temple' : /forest|grove|river|mountain|field|village|sky|garden/.test(words) ? 'nature' : 'quiet');
const T = total.toFixed(2);
// Music engine (music/engine.mjs, off unless the repo variable MUSIC_ENGINE=on): a licence-checked library track takes
// the drone's place in the ducked bed; any problem keeps the drone. The pick is saved as spec.music (7-day no-repeat).
let music = null;
if (process.env.MUSIC_ENGINE === 'on' && !BH_SONG && !FACTS_BED) {
  try { music = (await import('../music/engine.mjs')).musicFor(spec); } catch (e) { console.log(`music engine skipped: ${e.message}`); }
  if (music) { spec.music = music.meta; console.log(`music: ${music.meta.id} (${music.meta.mood})`); }
}
const layers = amb === 'none' ? [] : [
  // temple air / wind: brown noise, low-passed, slowly breathing
  `anoisesrc=color=brown:amplitude=0.6:seed=7:d=${T},lowpass=f=${amb === 'nature' ? 900 : 380},tremolo=f=0.11:d=0.55,volume=${amb === 'nature' ? 0.16 : 0.09}`,
  // distant crowd murmur: band-passed pink noise with syllable-rate and phrase-rate modulation
  ...(['temple', 'aarti'].includes(amb) ? [`anoisesrc=color=pink:amplitude=0.5:seed=11:d=${T},bandpass=f=520:width_type=h:w=520,tremolo=f=3.3:d=0.55,tremolo=f=0.31:d=0.6,lowpass=f=1400,volume=0.07`] : []),
  // diya crackle: sparse random clicks, band-limited
  ...(['aarti', 'temple'].includes(amb) ? [`aevalsrc='if(lt(random(0),${amb === 'aarti' ? 0.0009 : 0.0004}),(random(1)-0.5)*1.4,0)':s=48000:d=${T},highpass=f=1800,lowpass=f=7500,volume=${amb === 'aarti' ? 0.5 : 0.3}`] : []),
];
let bedWav = null;
if (FACTS_BED) {
  const at = (k) => (k >= 0 && k < starts.length ? starts[k] : null);
  const reveal = spec.scenes.findIndex((sc) => sc.reveal === true);
  const moral = spec.scenes.findIndex((sc) => sc.moral === true);
  const events = {
    boom: [0.05], whoosh: [0.45],
    swell: [at(reveal > 0 ? reveal : Math.round(spec.scenes.length * 0.6))].filter((x) => x != null && x > 3),
    bell: [at(moral)].filter((x) => x != null).map((x) => x + 0.15),
  };
  bedWav = path.join(work, 'bed.wav');
  const r = spawnSync(PYTHON, ['-I', path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../voice/beds.py'), '--kind', spec.bed === 'devotional' ? 'devotional' : 'facts',
    '--dur', (total + 0.5).toFixed(2), '--events', JSON.stringify(events), '--seed', String([...spec.slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100000, 7)), '--out', bedWav],
  { encoding: 'utf8' });
  if (r.status !== 0 || !fs.existsSync(bedWav)) { console.log(`facts bed failed, using the drone: ${(r.stderr || '').trim().split('\n').pop()}`); bedWav = null; }
  else console.log(`music: synthesized ${spec.bed === 'devotional' ? 'devotional (tanpura) ' : ''}facts bed (${JSON.stringify(events)})`);
}
// Distant temple bell (inharmonic partials) at each later scene change.
const bellAt = amb === 'quiet' || amb === 'none' ? [] : starts.slice(1).filter((t) => t > 1 && t < total - 2.5);
const bell2 = `aevalsrc='0.20*sin(2*PI*587*t)*exp(-1.6*t)+0.12*sin(2*PI*1620*t)*exp(-2.4*t)+0.07*sin(2*PI*3170*t)*exp(-3.6*t)+0.04*sin(2*PI*5240*t)*exp(-5*t)':s=48000:d=4`;
const drone = `aevalsrc='0.09*sin(2*PI*138.59*t)*(1+0.25*sin(2*PI*0.18*t))+0.06*sin(2*PI*207.65*t)*(1+0.25*sin(2*PI*0.23*t))+0.045*sin(2*PI*277.18*t)|0.09*sin(2*PI*138.59*t+0.4)*(1+0.25*sin(2*PI*0.21*t))+0.06*sin(2*PI*207.65*t+0.3)+0.045*sin(2*PI*277.18*t+0.2)':s=48000:d=${total.toFixed(2)}`;
const bell = `aevalsrc='0.45*sin(2*PI*1046*t)*exp(-2.2*t)+0.25*sin(2*PI*2093*t)*exp(-3.5*t)+0.15*sin(2*PI*1568*t)*exp(-2.8*t)':s=48000:d=4`;
let start = 0;
const mix = [];
clips.forEach((c, i) => {
  if (i > 0) start += clips[i - 1].seconds - FADE;
  const ms = Math.max(0, Math.round((start + (i === 0 ? VOICE_START : FADE + 0.15) - leads[i]) * 1000));
  f.push(`[${n + 2 + i}:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.7,adelay=${ms}|${ms}[v${i}]`);
  mix.push(`[v${i}]`);
});
// Voice bus; music + ambience bus ducked under it (sidechain), then the whole mix normalised to -14 LUFS.
const A0 = 2 * n + 2; // first ambience input
f.push(`${mix.join('')}amix=inputs=${n}:duration=longest:normalize=0,apad=whole_dur=${T},asplit=2[vox][key]`);
f.push(`[${n}:a]${bedWav ? `aformat=sample_rates=48000:channel_layouts=stereo,volume=0.8,atrim=duration=${T}` : music ? `${music.filter},atrim=duration=${T}` : `volume=${BH_SONG ? 0 : 0.5}`}[dr]`,
  `[${n + 1}:a]aformat=channel_layouts=stereo${BH_SONG || bedWav ? ',volume=0' : ''}[bl]`);
layers.forEach((_, k) => f.push(`[${A0 + k}:a]aformat=sample_rates=48000:channel_layouts=stereo[am${k}]`));
bellAt.forEach((t, k) => { const ms = Math.round(t * 1000); f.push(`[${A0 + layers.length + k}:a]aformat=channel_layouts=stereo,adelay=${ms}|${ms}[bb${k}]`); });
const bedIns = ['[dr]', '[bl]', ...layers.map((_, k) => `[am${k}]`), ...bellAt.map((_, k) => `[bb${k}]`)];
// Outro bhajan: the bed fades out just before the chorus comes in (never under the singing).
const bedFade = bhajan && !BH_SONG ? `,afade=t=out:st=${bhPlan.bedFadeAt}:d=1.2` : '';
f.push(`${bedIns.join('')}amix=inputs=${bedIns.length}:duration=first:normalize=0${bedFade}[bed]`);
f.push('[bed][key]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=450:makeup=1[duck]');
// A loop status Short only dips for 0.25 s at the end (feed audit 17 Nov 2026: a longer fade-out is an audible gap at the
// replay point; the song is back at full level on frame 0 of the replay), then replays.
// Every other Short loops too since 5 Dec 2026 (owner: "seamless loop ye sab viral hote h"): its end card fades into
// frame 0 the same way and the sound only dips for 0.8 s. LOOP_ALL=0 brings back the 2 s fade and no loop.
const LOOP = Boolean(STATUS && spec.loop) || (!STATUS && process.env.LOOP_ALL !== '0');
const OUTFADE = STATUS && spec.loop ? 0.25 : LOOP ? 0.8 : 2;
const BH = A0 + layers.length + bellAt.length; // bhajan input (after the bells)
if (bhajan) {
  const ms = Math.round(bhPlan.start * 1000);
  f.push(`[${BH}:a]aresample=48000,aformat=sample_rates=48000:channel_layouts=stereo,atrim=duration=${bhPlan.dur},afade=t=in:d=${BH_SONG ? 0.04 : 0.3}${ms ? `,adelay=${ms}|${ms}` : ''},apad=whole_dur=${T}[bh]`);
}
f.push(`[duck][vox]${bhajan ? '[bh]' : ''}amix=inputs=${bhajan ? 3 : 2}:duration=first:normalize=0,atrim=duration=${T},afade=t=out:st=${(total - OUTFADE).toFixed(2)}:d=${OUTFADE},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`);
fs.mkdirSync(path.join(base, 'out'), { recursive: true });
const out = path.join(base, 'out', `${spec.slug}.mp4`);
run([
  ...clips.flatMap((c) => ['-i', c.file]), ...(bedWav ? ['-i', bedWav] : music ? music.input : ['-f', 'lavfi', '-i', drone]), '-f', 'lavfi', '-i', bell, ...clips.flatMap((c) => ['-i', c.voice]),
  ...layers.flatMap((l) => ['-f', 'lavfi', '-i', l]), ...bellAt.flatMap(() => ['-f', 'lavfi', '-i', bell2]),
  ...(bhajan ? ['-ss', String(bhPlan.from), '-i', bhajan.track.file] : []),
  '-filter_complex', f.join(';'), '-map', `[${prev}]`, '-map', '[a]',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-crf', '23', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2',
  '-t', total.toFixed(2), '-movflags', '+faststart', out,
]);
// Loop status Shorts (scripts/status-engine.mjs, spec.loop): the last 0.5 s cross-fades into the video's own first frame
// (the hook), so YouTube's automatic replay continues seamlessly instead of jumping from an end card to the start.
if (LOOP) {
  const first = path.join(work, 'loop-first.png');
  run(['-i', clips[0].file, '-frames:v', '1', first]);
  const X = 0.5;
  const tmp = path.join(work, 'loop.mp4');
  run(['-i', out, '-loop', '1', '-framerate', String(FPS), '-t', (X + 0.1).toFixed(2), '-i', first, '-filter_complex',
    `[1:v]format=yuv420p,setsar=1,fps=${FPS},settb=1/${FPS}[t];[0:v]format=yuv420p,setsar=1,fps=${FPS},settb=1/${FPS}[m];[m][t]xfade=transition=fade:duration=${X}:offset=${(total - X).toFixed(2)},trim=duration=${total.toFixed(2)}[v]`,
    '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-crf', '23', '-c:a', 'copy', '-movflags', '+faststart', tmp]);
  fs.renameSync(tmp, out);
  console.log('loop: the last 0.5 s fades into the first frame');
}
// The Short's custom thumbnail (owner 5 Dec 2026): out/<slug>-cover.jpg, which scripts/youtube.mjs uploads instead of the
// frame at 0.1 s. SHORT_THUMB=0 turns it off; any failure leaves the old frame.
if (process.env.SHORT_THUMB !== '0' && !spec.scenes[0]?.endcard) {
  const { makeShortThumb } = await import('./short-thumb.mjs');
  const t = makeShortThumb(spec, thumbSrc, out.replace(/.mp4$/i, '-cover.jpg'), { focus: thumbFocus || undefined, ffmpeg: FF });
  console.log(t ? `thumbnail: ${path.basename(t)}` : 'thumbnail: none (the frame at 0.1 s is used)');
}
if (bhajan) {
  const { discloseBhajan } = await import('../music/bhajan.mjs');
  spec.bhajan = { ...bhajan.meta, from: bhPlan.from, start: bhPlan.start, seconds: bhPlan.dur, narration: !BH_SONG };
  discloseBhajan(spec);
}
if ((music || bhajan) && !usedPhotos.length) fs.writeFileSync(specFile, `${JSON.stringify(spec, null, 2)}\n`);
// Credit every real photo shown: "Photo: <author>, <licence>, via Wikimedia Commons (<file page>)".
// Shyam Baba's real stills: "Asli darshan: Shyam Baba ka pandal (sajavat), Shyam Premi SN ne khud record kiya; Khatu
// mandir nahi" (once). When EVERY picture of the video was real, the description's AI-picture sentence would be untrue:
// it becomes "Chitra: asli darshan, koi AI chitra nahi." (the voice / music AI lines stay; ai-disclosure.mjs decides the flags).
// AI pictures made from a real photo (refOf, scripts/ref-photos.mjs; also the animated scenes whose start frame it was):
// that photo's author too, as "AI chitra (sanketik), asli photo par adharit (AI se badla gaya): Photo: <author>, ...".
const usedRefs = [];
spec.scenes.forEach((s, i) => { const r = refOf(i); if (r) { s.ref_photo ||= r.rel || r.url || true; usedRefs.push(r); } });
if (usedPhotos.length || usedRefs.length) {
  const credit = [...new Set([...usedPhotos.map(creditLine), ...usedRefs.map(refCredit)])].join('\n');
  const allReal = spec.scenes.every((s) => s.endcard || s.real_image);
  for (const k of ['youtube_description', 'instagram_caption', 'facebook_caption']) {
    if (spec[k] && !spec[k].includes(credit)) spec[k] = `${spec[k].trimEnd()}\n\n${credit}`;
    if (spec[k] && allReal) spec[k] = spec[k].replace(/Chitra AI (dwara|se) banaye gaye hain \(sanketik\)\.?/gi, 'Chitra: asli darshan, koi AI chitra nahi.');
  }
  fs.writeFileSync(specFile, `${JSON.stringify(spec, null, 2)}\n`);
}
console.log(JSON.stringify({ out, seconds: Number(total.toFixed(1)), scenes: n, real_photos: usedPhotos.length, ref_photos: usedRefs.length, ambience: amb, look: LOOK_ON,
  workers_ai_images: workersAiImages, models: workersAiModels, neurons: workersAiNeurons, stand_ins: [...fellBack.values()].map((f) => f.source) }));
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- Images (render): Workers AI ${workersAiImages} (${Object.entries(workersAiModels).map(([m, n]) => `${m} ${n}`).join(', ') || 'none'}; ~${workersAiNeurons} neurons counted), stand-ins ${fellBack.size}${fellBack.size ? ` (${[...fellBack.values()].map((f) => f.source).join(', ')})` : ''}
`);
}
