#!/usr/bin/env node
// The start pictures of a "Leele Ghode Ki Zubaani" story: tall (720x1280, full screen) and every one made with the series'
// reference picture (story/leela/ref.jpg), so the blue horse and Barbarik stay the same in every scene (owner, 24 Dec 2026:
// "video a6a bana h"; the first sample had a grey horse in the last scene). FLUX.2 klein through the media Worker; a picture
// with a wrong deity look is made again (scripts/deity-check.mjs), at most TRIES times.
//   node scripts/leela-pictures.mjs <spec.json> <out dir> [--only 4,5] [--ref picture.jpg] [--tries 1]
//   Another series' story too (story/kaka/ref.jpg, 25 Dec 2026: Gopal Kaka had a new face in every scene).      Env: MEDIA_URL, MEDIA_TOKEN, GEMINI_API_KEY
import fs from 'node:fs';
import path from 'node:path';
import { checkPicture } from './deity-check.mjs';
import { MODELS } from './flux.mjs';

const arg = (n) => { const k = process.argv.indexOf(n); return k > 0 ? process.argv[k + 1] : undefined; };
const TRIES = Number(arg('--tries')) || 3;
const [specFile, out] = process.argv.slice(2);
const at = process.argv.indexOf('--only');
const only = at > 0 ? new Set(process.argv[at + 1].split(',').map(Number)) : null;
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const ref = fs.readFileSync(arg('--ref') || path.join(path.dirname(specFile), 'ref.jpg')).toString('base64');
fs.mkdirSync(out, { recursive: true });
let failed = 0;
for (const [i, s] of spec.scenes.entries()) {
  const file = path.join(out, `${spec.slug}-${i}.jpg`);
  if (s.endcard || (only && !only.has(i)) || (!only && fs.existsSync(file))) continue;
  const withRef = /reference picture/.test(s.prompt);
  const prompt = `${withRef ? 'Image 0 is the reference picture of the characters: keep their colours, faces and ornaments exactly, in a new scene. ' : ''}${s.prompt}. ${spec.style}. Tall vertical composition, main subject in the upper two thirds.`;
  let done = false;
  for (let k = 0; k < TRIES && !done; k++) {
    try {
      const r = await fetch(`${process.env.MEDIA_URL}/ai/flux`, { method: 'POST', signal: AbortSignal.timeout(150e3),
        headers: { Authorization: `Bearer ${process.env.MEDIA_TOKEN}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: k ? `${prompt} Variation ${k + 1}.` : prompt, model: MODELS.klein.id, width: 720, height: 1280, ...(withRef ? { images: [ref] } : {}) }) });
      const j = await r.json().catch(() => ({}));
      if (!j.success || !j.result?.image) throw new Error(`HTTP ${r.status} ${JSON.stringify(j.errors || '').slice(0, 120)}`);
      fs.writeFileSync(file, Buffer.from(j.result.image, 'base64'));
      if (only) fs.copyFileSync(file, file.replace(/\.jpg$/, `-v${k + 1}.jpg`)); // asked for again: every version, to choose by eye
      const c = await checkPicture(file, s.prompt, { log: () => {} }).catch(() => null);
      done = c?.ok !== false && !(only && k < TRIES - 1);
      console.log(`scene ${i + 1}, try ${k + 1}: ${c?.ok !== false ? 'ok' : `wrong look (${(c.problems || []).join('; ').slice(0, 140)})`}`);
    } catch (e) { console.log(`scene ${i + 1}, try ${k + 1}: ${e.message}`); }
  }
  if (!done) failed++;
}
process.exitCode = failed ? 1 : 0;
