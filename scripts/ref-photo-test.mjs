#!/usr/bin/env node
// Reference photo A/B test (owner, 9 Dec 2026; .github/workflows/ref-photo-test.yml, workflow_dispatch only). For each
// case the SAME scene is made twice with FLUX.2 klein 4B through the media Worker (scripts/flux.mjs): once as today
// (words only) and once with the temple's licence-checked real photo as image 0 (scripts/ref-photos.mjs). Then the deity
// look check (scripts/deity-check.mjs) runs on every picture. READ-ONLY: nothing is uploaded, posted or committed; the
// pictures, the source photo, its licence record and the results go to <out> for the workflow artifact.
// Guards (Workers AI neurons are shared with production): at most --max pictures (default 6, never more than 12; a
// failed call counts too), no picture between 18:00 and 22:30 IST (production renders then), and none while a
// daily.yml / remake-short.yml run is in progress or queued (checked before every pair; the run stops, results kept).
// Never Khatu Shyam ji / Barbarik or a sati temple (scripts/ref-photos.mjs refuses them anyway).
//   node scripts/ref-photo-test.mjs --out out/ref-test [--max 6] [--cases kedarnath,trimbakeshwar,moti-dungri-ganesh]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { workersFlux } from './flux.mjs';
import { checkPictures } from './deity-check.mjs';
import { neverRef, refPhotoFor, refPrompt, refCredit, shrinkRef } from './ref-photos.mjs';
import { deityPrompt } from './deity-looks.mjs';

export const CASES = {
  kedarnath: 'Kedarnath temple at dawn after fresh snow, rows of small brass aarti diyas glowing on the stone steps, marigold garlands on the doorway, soft golden sunrise light on the shikhara, snow peaks behind, a peaceful devotional photograph',
  trimbakeshwar: 'Trimbakeshwar Jyotirlinga temple at dusk during the evening aarti, rows of brass diyas along the courtyard, marigold torans, warm lamp light on the dark carved stone shikharas, a peaceful devotional photograph',
  somnath: 'Somnath Jyotirlinga temple by the sea at sunrise, brass diyas along the parapet, saffron flags, marigold garlands, soft golden light on the carved shikhara, a peaceful devotional photograph',
  'moti-dungri-ganesh': 'Darshan of the Moti Dungri Ganesh ji murti in his golden sanctum during the morning aarti, a brass aarti thali with glowing diyas in front, fresh marigold and rose garlands, soft incense smoke, a devotional photograph',
  jakhu: 'The Jakhu Hanuman ji statue above the deodar forest of Shimla at sunrise, small brass diyas and marigold garlands at its feet, soft mist, warm golden light, a devotional photograph',
};
export const HARD_MAX = 12;

/** true between 18:00 and 22:30 IST (production renders): no test picture then. */
export function productionWindow(now = new Date()) {
  const ist = new Date(now.getTime() + 330 * 60e3);
  const m = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  return m >= 18 * 60 && m < 22 * 60 + 30;
}

/** daily.yml / remake-short.yml runs in progress or queued (GitHub API; null = could not ask). */
async function productionBusy({ repo = process.env.GITHUB_REPOSITORY, token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN } = {}) {
  if (!repo || !token) return null;
  let n = 0;
  for (const wf of ['daily.yml', 'remake-short.yml']) for (const status of ['in_progress', 'queued']) {
    const r = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${wf}/runs?status=${status}&per_page=20`,
      { headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' } });
    if (!r.ok) return null;
    n += (await r.json()).total_count || 0;
  }
  return n;
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
  const out = path.resolve(opt('--out', 'out/ref-test'));
  const max = Math.max(0, Math.min(HARD_MAX, Number(opt('--max', 6)) || 0));
  const cases = String(opt('--cases', 'kedarnath,trimbakeshwar,moti-dungri-ganesh')).split(',').map((s) => s.trim()).filter(Boolean);
  fs.mkdirSync(out, { recursive: true });
  const summary = { started: new Date().toISOString(), max_pictures: max, pictures: 0, calls: 0, neurons_counted: 0, cases: [], stopped: null };
  const save = () => fs.writeFileSync(path.join(out, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);
  const env = { ...process.env, SPS_REF_PHOTOS: 'on' };
  const made = [];
  for (const slug of cases) {
    const scene = CASES[slug];
    const c = { temple: slug, prompt: scene };
    summary.cases.push(c);
    if (!scene) { c.error = 'unknown case'; continue; }
    if (neverRef(scene, slug)) { c.error = 'never a reference (Khatu Shyam ji / sati temple)'; continue; }
    if (summary.calls + 2 > max) { summary.stopped = `picture cap ${max} reached`; break; }
    if (productionWindow()) { summary.stopped = '18:00-22:30 IST: production renders now'; break; }
    const busy = await productionBusy();
    if (busy === null && process.env.GITHUB_ACTIONS) { summary.stopped = 'could not ask GitHub whether production runs'; break; }
    if (busy) { summary.stopped = `${busy} daily.yml / remake-short.yml run(s) in progress or queued`; break; }
    const ref = refPhotoFor(scene, { temple: slug });
    if (!ref) { c.error = 'no listed reference photo for this scene (footage/ref-photos.json)'; continue; }
    const dir = path.join(out, slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(ref.file, path.join(dir, `source-${path.basename(ref.file)}`));
    const sent = shrinkRef(ref.file);
    if (sent) fs.writeFileSync(path.join(dir, 'source-as-sent.jpg'), sent);
    const licSide = ref.file.replace(/\.jpe?g$/i, '.licence.json');
    if (fs.existsSync(licSide)) fs.copyFileSync(licSide, path.join(dir, 'source.licence.json'));
    c.ref = { file: ref.rel, kind: ref.kind, author: ref.author, licence: ref.licence, licence_url: ref.licence_url, url: ref.url, credit: refCredit(ref) };
    fs.writeFileSync(path.join(dir, 'prompts.txt'), `WITHOUT reference:\n${deityPrompt(scene)}\n\nWITH reference (image 0 = ${ref.rel}):\n${refPrompt(deityPrompt(scene), ref)}\n`);
    for (const withRef of [true, false]) { // the photo first: an older media Worker is found after 2 pictures, not 3
      const name = withRef ? 'with-ref' : 'no-ref';
      const log = (m) => console.log(`${slug} ${name}: ${m}`);
      summary.calls++;
      try {
        const got = await workersFlux(scene, { order: ['klein'], log, env, ...(withRef ? { refs: { temple: slug } } : {}) });
        summary.calls += got.tried.filter((t) => /did not take the photo/.test(t)).length;
        summary.pictures += 1 + got.tried.filter((t) => /did not take the photo/.test(t)).length;
        summary.neurons_counted += got.neurons;
        const file = path.join(dir, `${name}.jpg`);
        fs.writeFileSync(file, got.image);
        c[name] = { file: path.relative(out, file).split(path.sep).join('/'), model: got.model, neurons_counted: got.neurons, ref_used: Boolean(got.ref), tried: got.tried };
        made.push({ id: `${slug}/${name}`, file, prompt: scene, c, name });
        if (withRef && !got.ref) {
          c[name].note = 'the media Worker did not take the photo: deploy media-deploy/worker.js first';
          summary.stopped = 'the media Worker does not take reference photos yet (media-deploy/worker.js not deployed)';
        }
      } catch (e) {
        c[name] = { error: e.message.slice(0, 300), tried: e.tried || [] };
        if (e.exhausted) summary.stopped = 'Workers AI daily neurons used up (4006)';
      }
      save();
      if (summary.stopped) break;
    }
    if (summary.stopped) break;
  }
  // Deity look check on every picture (scene prompt = what the picture must show; a temple-only scene names no deity).
  if (made.length) {
    const res = await checkPictures(made.map((m) => ({ id: m.id, file: m.file, prompt: m.prompt })), { log: (m) => console.log(m) });
    for (const m of made) m.c[m.name].deity_check = res.get(m.id) || null;
  }
  summary.neurons_priced = Math.round(summary.neurons_counted / 2);
  summary.finished = new Date().toISOString();
  save();
  const rows = ['| case | reference photo | without | with | deity check (without / with) |', '|---|---|---|---|---|'];
  const dc = (x) => (!x?.deity_check ? '-' : x.deity_check.checked ? (x.deity_check.ok ? 'ok' : `WRONG: ${x.deity_check.problems.join('; ')}`) : `not checked (${x.deity_check.why})`);
  for (const c of summary.cases) {
    rows.push(`| ${c.temple} | ${c.ref ? `${c.ref.file} (${c.ref.licence}, ${c.ref.author})` : c.error || '-'} | ${c['no-ref']?.error ? 'failed' : c['no-ref'] ? 'made' : '-'} | ${c['with-ref']?.error ? 'failed' : c['with-ref'] ? (c['with-ref'].ref_used ? 'made from the photo' : 'made WITHOUT the photo') : '-'} | ${dc(c['no-ref'])} / ${dc(c['with-ref'])} |`.replace(/\n/g, ' '));
  }
  const md = `### Reference photo A/B test\n\n${rows.join('\n')}\n\nPictures: ${summary.pictures} (cap ${max}); neurons counted ${summary.neurons_counted} (~${summary.neurons_priced} priced)${summary.stopped ? `; stopped: ${summary.stopped}` : ''}\n`;
  fs.writeFileSync(path.join(out, 'summary.md'), md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  console.log(md);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
