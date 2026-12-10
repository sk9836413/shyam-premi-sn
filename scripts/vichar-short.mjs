#!/usr/bin/env node
// "Aaj ka vichar" as a YouTube Short (owner, 3 Dec 2026: "youtube me bhi dal sakte ho to dal do", after the daily vichar
// photo with Shyam Baba's picture went to Facebook 09:00 / Instagram 10:43, scripts/photos.mjs post 2).
// The SAME quote and picture as the day's photo post (story/photos/<date>/plan.json, post 2), on the vichar card at 9:16
// (photo-cards.mjs, card.height VICHAR_TALL_H), as a 15 s video: a slow 4% zoom and a calm CC0 instrumental from
// music/library (licence-checked human recordings; no AI music, no AI voice). YouTube only (Facebook and Instagram already
// get the photo), public at VICHAR_AT IST (youtube.mjs publishAt), upload-guard slot `vichar` (its own cap of 1, outside
// the daily Shorts cap). Made by .github/workflows/photos.yml (step "Vichar Short on YouTube") on the evening run that
// builds tomorrow's posts; a run on the day before 18:00 IST makes a missing one and publishes it at once.
// Honesty: the owner's real pandal still is credited ("Khatu mandir nahi", no AI flag); a bank picture (AI, or the
// owner's mailed picture without camera data) says "Chitra AI dwara banaya gaya hai (sanketik)" and is declared to
// YouTube as synthetic (ai-disclosure.mjs: photo-bank pictures = realistic AI visuals).
//
//   node scripts/vichar-short.mjs due                       dates to make now (space separated; today before 18:00 IST, tomorrow from 17:00)
//   node scripts/vichar-short.mjs make --date D [--out DIR]  card + video + spec -> one JSON line { slug, video, spec, at, card }
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { VICHAR_TALL_H, cardHtml, imageSize, renderCards } from './photo-cards.mjs';
import { addDays, istDate, istHour } from './photos.mjs';
import { focusCss } from './shyam-darshan.mjs';
import { VICHAR_SLOT } from './upload-guard.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const VICHAR_AT = '09:00';
// The YouTube vichar Short stops after VICHAR_SHORT_UNTIL (owner, 10 Dec 2026: "Haan, badal do"; ~7 views a Short): three
// more Khatu Shyam ji status loops (scripts/daily-darshan.mjs) went in instead. The vichar photo posts (photos.yml) go on.
export const VICHAR_SHORT_UNTIL = '2026-12-10';
export const SECONDS = 15;
export const FPS = 30;
export const PLAYLIST = 'Aaj Ka Vichar | आज का विचार';
const LIB = (root) => path.join(root, 'music', 'library');
const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rel = (root, f) => path.relative(root, f).split(path.sep).join('/');

/** Calm CC0 / public-domain instrumentals of music/library (cc-*, mood "calm"): [{ id, title, licence, file }]. */
export function calmTracks(root = ROOT) {
  const dir = LIB(root);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^cc-.*\.licence\.json$/.test(f)).sort().flatMap((f) => {
    try {
      const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      const file = path.join(dir, `${j.id}.ogg`);
      return (j.moods || []).includes('calm') && j.kind === 'instrumental' && /^(CC0|Public Domain)/i.test(String(j.licence || '')) && fs.existsSync(file)
        ? [{ id: j.id, title: j.title, licence: j.licence, file }] : [];
    } catch { return []; }
  });
}
/** One track a day, rotating (two consecutive days never share one while there are two or more). */
export const pickTrack = (date, list) => (list.length ? list[Math.round(Date.parse(`${date}T00:00:00Z`) / 86400e3) % list.length] : null);

// Whole words only, at most 44 characters (the slug is also the file name and the log key).
const slugify = (s) => {
  const words = String(s).normalize('NFKD').replace(/[^\w\s-]/g, '').trim().toLowerCase().split(/[\s_-]+/).filter(Boolean);
  let out = '';
  for (const w of words) {
    const next = out ? `${out}-${w}` : w;
    if (next.length > 44 && out) break;
    out = next;
  }
  return out.slice(0, 44).replace(/-+$/, '');
};
export const slugFor = (date, q) => `${date}-${VICHAR_SLOT}-${slugify(q.roman || q.source || 'aaj-ka-vichar') || 'aaj-ka-vichar'}`;
const shortSource = (src) => String(src || '').replace(/\s*\(.*?\)\s*/g, ' ').trim();

/** "<roman first words> | आज का विचार 🪔 <source> #Shorts" (max 100): the searched words of the quote first. */
export function titleFor(q) {
  const roman = String(q.roman || '').trim();
  const head = roman.length > 52 ? `${roman.slice(0, roman.lastIndexOf(' ', 52))}…` : roman;
  const full = `${head} | आज का विचार 🪔 ${shortSource(q.source)} #Shorts`;
  return full.length <= 100 ? full : `${head} | आज का विचार 🪔 #Shorts`;
}

const TOPIC_TAGS = [
  [/गीता/, ['gita updesh', 'bhagavad gita shlok', 'gita gyan', 'shri krishna updesh']],
  [/कबीर/, ['kabir ke dohe', 'kabir das ke dohe', 'sant kabir']],
  [/रहीम/, ['rahim ke dohe', 'rahim das ke dohe']],
  [/रामचरितमानस|तुलसी/, ['ramcharitmanas chaupai', 'tulsidas ke dohe', 'ramayan chaupai']],
  [/हनुमान/, ['hanuman chalisa', 'jai hanuman']],
  [/मीरा/, ['meera bai', 'meera ke pad']],
  [/श्याम/, ['haare ka sahara', 'shyam baba status']],
];
export function tagsFor(q) {
  const own = TOPIC_TAGS.filter(([re]) => re.test(`${q.source} ${q.dev}`)).flatMap(([, t]) => t);
  return [...new Set(['aaj ka vichar', 'aaj ka suvichar', 'suvichar', ...own, 'hindi suvichar', 'jai shree shyam', 'khatu shyam', 'shyam baba', 'bhakti', 'shorts'])].join(', ');
}

/** The YouTube description: the quote, its source, the Roman line and meaning, the picture line, the music credit. */
export function descriptionFor({ q, real, credit, track }) {
  return [
    'आज का विचार 🪔',
    `“${String(q.dev).split(/\s*\n\s*/).join(' ')}”`,
    `— ${q.source}`,
    ...(q.roman ? [q.roman] : []),
    ...(q.meaning ? [`Matlab: ${q.meaning}`] : []),
    '',
    real ? `Chitra: ${String(credit || 'Shyam Baba ke asli darshan, Shyam Premi SN ne khud record kiye; Khatu mandir nahi').replace(/\.$/, '')}.` : 'Chitra AI dwara banaya gaya hai (sanketik).',
    ...(track ? [`Sangeet: ${track.title} (${String(track.licence).split(/[;(]/)[0].trim()}). Awaaz nahi.`] : []),
    'Roz subah ek naya vichar, Shyam Baba ke darshan ke saath. Jai Shree Shyam 🙏',
    '',
    '#AajKaVichar #JaiShreeShyam #KhatuShyam #Suvichar #Shorts',
  ].join('\n');
}

/** The vichar of `date` from the day's photo plan (post 2): { q, picture: { file, real, credit, focus, size } | null }. */
export function vicharOf(date, root = ROOT) {
  const f = path.join(root, 'story', 'photos', date, 'plan.json');
  if (!fs.existsSync(f)) return null;
  const e = (JSON.parse(fs.readFileSync(f, 'utf8')).posts || []).find((p) => p.kind === 'vichar' && p.quoteText?.dev);
  if (!e) return null;
  const ph = e.photos?.[0];
  const picture = ph && fs.existsSync(path.join(root, ph.file)) ? { file: ph.file, real: true, credit: ph.credit || '', focus: ph.focus, size: ph.size }
    : e.bank && fs.existsSync(path.join(root, e.bank)) ? { file: e.bank, real: false } : null;
  return { q: e.quoteText, picture };
}

/** The upload spec (youtube.mjs metaFromScenes / ai-disclosure.mjs / upload-guard). */
export function specFor({ date, q, picture, track }) {
  const slug = slugFor(date, q);
  return {
    slug, date, format: VICHAR_SLOT, kind: VICHAR_SLOT, slot: VICHAR_SLOT, quote: q,
    youtube_title: titleFor(q),
    youtube_description: descriptionFor({ q, real: Boolean(picture?.real), credit: picture?.credit, track }),
    youtube_tags: tagsFor(q),
    playlist: PLAYLIST,
    // ai-disclosure.mjs: a real still (`real_image`, footage/) is no AI visual; a photo-bank picture is declared
    scenes: picture ? [{ image: picture.file, ...(picture.real ? { real_image: picture.file } : {}) }] : [],
    music: track ? { id: track.id, title: track.title, licence: track.licence } : null,
    publish_at: `${date}T${VICHAR_AT}`,
  };
}

/** Dates whose vichar Short should be made now: today until 18:00 IST, tomorrow from 17:00 IST; only days whose photo plan
 *  has the vichar (PHOTO_SLOTS includes 2) and whose Short is not in automation/log.md yet. */
export function due({ now = Date.now(), root = ROOT } = {}) {
  const today = istDate(now);
  const h = istHour(now);
  const log = fs.existsSync(path.join(root, 'automation', 'log.md')) ? fs.readFileSync(path.join(root, 'automation', 'log.md'), 'utf8') : '';
  return [...(h < 18 ? [today] : []), ...(h >= 17 ? [addDays(today, 1)] : [])]
    .filter((d) => d <= VICHAR_SHORT_UNTIL && vicharOf(d, root) && !new RegExp(`^${d} \\| ${VICHAR_SLOT} \\|`, 'm').test(log));
}

const ffmpegBin = () => process.env.FFMPEG_PATH || (fs.existsSync('E:/tools/ffmpeg/bin/ffmpeg.exe') ? 'E:/tools/ffmpeg/bin/ffmpeg.exe' : 'ffmpeg');

/** The ffmpeg arguments: the card looped for SECONDS with a slow 4% zoom (rendered at 2x so the text does not shimmer),
 *  the track faded in and out. */
export function ffmpegArgs({ card, audio, out, seconds = SECONDS, fps = FPS }) {
  const frames = seconds * fps;
  return ['-v', 'error', '-y', '-loop', '1', '-framerate', String(fps), '-t', String(seconds), '-i', card, '-i', audio,
    '-filter_complex', `[0:v]scale=2160:3840,zoompan=z='1+0.04*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${fps},format=yuv420p[v];`
      + `[1:a]atrim=0:${seconds},asetpts=N/SR/TB,afade=t=in:st=0:d=1,afade=t=out:st=${seconds - 1.5}:d=1.5[a]`,
    '-map', '[v]', '-map', '[a]', '-t', String(seconds), '-r', String(fps), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out];
}

export async function make(date, { out = path.join(ROOT, 'story', 'photos', date, 'out'), root = ROOT } = {}) {
  const v = vicharOf(date, root);
  if (!v) throw new Error(`${date}: no vichar in story/photos/${date}/plan.json`);
  if (!v.picture) throw new Error(`${date}: the vichar has no Shyam Baba picture (no Short without one)`);
  const track = pickTrack(date, calmTracks(root));
  if (!track) throw new Error('no calm CC0 track in music/library');
  fs.mkdirSync(out, { recursive: true });
  const spec = specFor({ date, q: v.q, picture: v.picture, track });
  const img = path.join(root, v.picture.file);
  const card = path.join(out, 'vichar-short.jpg');
  const [r] = await renderCards([{ html: cardHtml({ kind: 'vichar', big: 'आज का विचार', quote: v.q.dev, source: v.q.source, meaning: v.q.meaning,
    image: img, ai: !v.picture.real, size: v.picture.size || imageSize(img), credit: v.picture.real ? v.picture.credit : '',
    focus: v.picture.real ? focusCss(v.picture) : null, height: VICHAR_TALL_H }), file: card, height: VICHAR_TALL_H }]);
  if (r?.overflow) console.error(`::warning::${date}: the vichar Short card overflows`);
  const video = path.join(out, `${spec.slug}.mp4`);
  const ff = spawnSync(ffmpegBin(), ffmpegArgs({ card, audio: track.file, out: video }), { encoding: 'utf8' });
  if (ff.status !== 0 || !fs.existsSync(video)) throw new Error(`ffmpeg: ${(ff.stderr || ff.error?.message || '').slice(-300)}`);
  const file = path.join(out, `${spec.slug}.json`);
  fs.writeFileSync(file, `${JSON.stringify(spec, null, 2)}\n`);
  return { slug: spec.slug, video: rel(root, video), spec: rel(root, file), card: rel(root, card), at: spec.publish_at, title: spec.youtube_title, music: track.id, real: v.picture.real };
}

async function main() {
  const argv = process.argv.slice(2);
  const opt = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : undefined; };
  if (argv[0] === 'due') return due().join(' ');
  if (argv[0] === 'make') {
    const date = opt('date');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) throw new Error('make --date YYYY-MM-DD');
    return JSON.stringify(await make(date, opt('out') ? { out: path.resolve(opt('out')) } : {}));
  }
  throw new Error('Usage: vichar-short.mjs due | make --date D [--out DIR]');
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  main().then((x) => { if (x) console.log(x); }).catch((e) => { console.log(JSON.stringify({ status: 'error', error: e.message })); process.exitCode = 1; });
}
