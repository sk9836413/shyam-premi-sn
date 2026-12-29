#!/usr/bin/env node
// The picture lock for a finished story video (story-publish.yml): one frame every 4 s is compared with every picture an
// earlier Short showed (scripts/picture-prints.mjs); a repeat stops the upload. The prints go into the published spec.
//   node scripts/story-prints.mjs <spec.json> <video.mp4> <out spec.json>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { distance, knownPrints, NEAR, printOf } from './picture-prints.mjs';

const [specFile, video, out] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prints-'));
const r = spawnSync(process.env.FFMPEG_PATH || 'ffmpeg', ['-v', 'error', '-i', video, '-vf', 'fps=1/4', path.join(dir, '%02d.png')], { encoding: 'utf8' });
if (r.status !== 0) throw new Error(r.stderr);
const frames = fs.readdirSync(dir).sort();
if (spec.scenes.at(-1).endcard) frames.pop(); // the logo card is on every Short
const prints = [...new Set(frames.map((f) => printOf(path.join(dir, f))).filter(Boolean))];
const known = knownPrints(spec.slug);
const repeats = prints.flatMap((p) => known.filter((k) => distance(p, k.print) <= NEAR).map((k) => k.slug));
if (!prints.length || repeats.length) { console.error(`picture lock: ${repeats.length ? `already shown in ${[...new Set(repeats)].join(', ')}` : 'no frame read'}`); process.exit(1); }
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `${JSON.stringify({ ...spec, picture_prints: prints }, null, 2)}\n`);
console.log(`- Picture lock: ${prints.length} new pictures, none shown before`);
