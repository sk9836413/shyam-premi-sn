// Clips of an earlier Leela run, made ready for a new edit (leela-pilot.yml, input `reuse`).
//   node scripts/leela-clips.mjs keep <spec> <clips dir> [--redo 3,6]   drop the clips to be made again; a clip that
//        Kaggle squeezed to a square goes back to 1080x1920 (nothing is cropped); a scene's `clip_end` (seconds) cuts
//        the bad end off, with `clip_bounce` what is left plays forward and then backward (no jump); a scene with
//        `still` drops its clip and shows its picture with a slow camera move; the scenes that keep a clip get `video`
//   node scripts/leela-clips.mjs only <spec> <out spec> --redo 3,6      a spec that animates only those scenes
//   node scripts/leela-clips.mjs add <spec> <checked spec> <clips dir>  take the accepted new clips into the spec
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [cmd, specFile, b, c] = process.argv.slice(2);
const k = process.argv.indexOf('--redo');
const redo = new Set(k > 0 && process.argv[k + 1] ? process.argv[k + 1].split(',').map((x) => Number(x.trim())) : []);
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const save = (f, s) => fs.writeFileSync(f, JSON.stringify(s, null, 1));
const FF = process.env.FFMPEG_PATH || 'ffmpeg';
const spec = read(specFile);

if (cmd === 'keep') {
  spec.scenes.forEach((s, i) => {
    const f = path.join(b, `${i}.mp4`);
    delete s.video;
    if (!fs.existsSync(f)) return;
    if (redo.has(i) || s.still) { fs.rmSync(f); return; }
    const info = spawnSync(FF, ['-i', f], { encoding: 'utf8' }).stderr;
    const [, w, h] = info.match(/Video:.*?, (\d{3,5})x(\d{3,5})/) || [];
    if (spec.full_frame && (w === h || s.clip_end)) {
      const tmp = path.join(b, `tall-${i}.mp4`);
      const r = spawnSync(FF, ['-v', 'error', '-y', ...(s.clip_end ? ['-t', String(s.clip_end)] : []), '-i', f, '-an',
        '-vf', `scale=1080:1920:flags=lanczos,setsar=1${s.clip_end && s.clip_bounce ? ',split[f][r];[r]reverse[b];[f][b]concat=n=2:v=1' : ''}`, '-c:v', 'libx264', '-crf', '15', '-pix_fmt', 'yuv420p', tmp], { encoding: 'utf8' });
      if (r.status !== 0) throw new Error(`clip ${i}: ${r.stderr}`);
      fs.renameSync(tmp, f);
    }
    s.video = `clips/${i}.mp4`;
  });
  save(specFile, spec);
} else if (cmd === 'only') {
  spec.scenes.forEach((s, i) => { delete s.video; if (!redo.has(i)) delete s.animate; });
  save(b, spec);
} else if (cmd === 'add') {
  read(b).scenes.forEach((s, i) => {
    if (!s.video) return;
    fs.copyFileSync(path.join(c, `${i}.mp4`), path.join(path.dirname(specFile), 'clips', `${i}.mp4`));
    spec.scenes[i].video = `clips/${i}.mp4`;
  });
  save(specFile, spec);
} else throw new Error('keep | only | add');
console.log(JSON.stringify({ cmd, video: spec.scenes.map((s, i) => (s.video ? i : null)).filter((x) => x !== null) }));
