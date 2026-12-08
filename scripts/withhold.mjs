#!/usr/bin/env node
// Takes back a scheduled Short before it goes public and has it made again (owner, 8 Dec 2026: "mujhe manual kuch na
// karna pare sab automatic ho", "sab automatic github/cloud run me ho"): the deity look check (scripts/deity-check.mjs)
// found wrong pictures in two Shorts already scheduled for 9 Dec. Done by hand on 15 Nov and 2 Dec 2026; now automatic.
//
//   node scripts/withhold.mjs run --slug <slug> --reason "<why>" [--dry-run]
//        YouTube: private, publishAt removed, title prefixed [withheld] (scripts/youtube.mjs withholdVideo);
//        Facebook: the scheduled Reel's time moved 27 days on and its text prefixed [WITHHELD] (scripts/meta.mjs
//        fbWithhold); Instagram: not posted. Appends to automation/published.md
//          - <slug> | withheld: <reason>; YouTube <id> kept private, ...; Facebook ...
//          - <slug> | instagram: skipped (withheld: <reason>; the remake is queued instead)
//        which frees the slot and the slug for the remake (scripts/upload-guard.mjs withheld()). NOTHING IS DELETED (a
//        moved Facebook Reel waits for the owner). Refuses a Short already public or going public within 20 minutes.
//   node scripts/withhold.mjs pending      withheld facts Shorts of today or later that still need their remake (JSON)
//   node scripts/withhold.mjs mark --slug <slug> --text "<remake: ...>"   appends "- <slug> | <text>" to published.md
// .github/workflows/remake-short.yml runs these and the remake itself (daily.yml slot=facts facts_spec=<spec>, the same
// job, picture gate, deity check and pronunciation gate as every facts Short), retrying hourly until it is uploaded.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { withheld } from './upload-guard.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'automation', 'published.md');
export const LEAD_MS = 20 * 60e3; // never touch a Short this close to going public (it may already be on its way)
export const MAX_TRIES = 4; // remake dispatches per withheld Short
export const RUNNING_MS = 4 * 3600e3; // a dispatched remake without an outcome line is "running" this long

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const oneLine = (s) => String(s).replace(/\s*\r?\n\s*/g, ' ').replace(/\|/g, '/').trim();

/** The Short's last upload in published.md: { youtubeId, publicAt, fbId, igAt } or null. */
export function lastUpload(pub, slug) {
  let hit = null;
  for (const line of String(pub).split(/\r?\n/)) {
    const m = line.match(new RegExp(`^- ${esc(slug)} \\| youtube: (https?://\\S+)(?: \\(public at (\\S+?)\\))?`));
    if (!m) continue;
    const id = m[1].match(/(?:shorts\/|youtu\.be\/|[?&]v=)([\w-]{6,20})/)?.[1] || null;
    const fbId = line.match(/fb: https?:\/\/(?:www\.)?facebook\.com\/(?:reel\/|[^\s/]+\/videos\/)(\d+)/)?.[1] || null;
    const igAt = line.match(/\big: pending (\S+?)(?:\s|\||$)/)?.[1] || null;
    hit = { youtubeId: id, publicAt: m[2] || null, fbId, igAt };
  }
  return hit;
}

/**
 * Withholds one Short. yt(id) / fb(id) do the work (scripts/youtube.mjs withholdVideo, scripts/meta.mjs fbWithhold).
 * Returns { status: ok | already | refused | error, lines[], youtube?, facebook?, why? }; lines go to published.md.
 */
export async function withholdShort({ pub, slug, reason, now = Date.now(), yt, fb, dryRun = false }) {
  if (!slug || !reason) return { status: 'refused', why: 'need --slug and --reason', lines: [] };
  if (withheld(pub).has(slug)) return { status: 'already', why: `${slug} is already withheld`, lines: [] };
  const up = lastUpload(pub, slug);
  if (!up?.youtubeId) return { status: 'refused', why: `published.md has no YouTube upload of ${slug}`, lines: [] };
  if (!up.publicAt) return { status: 'refused', why: `${slug} was uploaded public (no "public at"): not withheld`, lines: [] };
  if (Date.parse(up.publicAt) - now < LEAD_MS) return { status: 'refused', why: `${slug} goes public at ${up.publicAt}: too late to withhold`, lines: [] };
  if (dryRun) return { status: 'dry-run', would: up, lines: [] };
  let youtube;
  try {
    youtube = await yt(up.youtubeId);
  } catch (e) {
    return { status: 'error', why: `YouTube ${up.youtubeId}: ${oneLine(e.message)}`, lines: [] };
  }
  const facebook = up.fbId ? await fb(up.fbId).catch((e) => ({ id: up.fbId, moved: false, errors: [oneLine(e.message)] })) : null;
  const fbText = !facebook ? 'no Facebook Reel'
    : facebook.moved ? `Facebook Reel ${facebook.id} moved to ${String(facebook.until).slice(0, 10)}${facebook.renamed ? ' and marked [WITHHELD]' : ''}${facebook.post ? ` (scheduled post ${facebook.post})` : ''} (owner: delete it)`
      : `Facebook Reel ${facebook.id} NOT withheld (${oneLine((facebook.errors || []).join('; ')).slice(0, 200)}): it may still go public at its time`;
  const lines = [
    `- ${slug} | withheld: ${oneLine(reason)}; YouTube ${youtube.id} kept private, publishAt removed, title prefixed [withheld]; ${fbText}; remade by .github/workflows/remake-short.yml`,
    `- ${slug} | instagram: skipped (withheld: ${oneLine(reason).slice(0, 80)}; the remake is queued instead)`,
  ];
  return { status: 'ok', lines, youtube, facebook };
}

/** The facts spec file (story/facts/*.json) whose slug is `slug`, relative to root; null if none. */
export function specOf(slug, root = ROOT) {
  const dir = path.join(root, 'story', 'facts');
  if (!fs.existsSync(dir)) return null;
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json')).sort()) {
    try { if (JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).slug === slug) return `story/facts/${f}`; } catch { /* not a spec */ }
  }
  return null;
}

/**
 * Withheld Shorts of `today` (IST) or later that still need their remake: [{ slug, spec, tries }]. Skips a Short whose
 * remake is running (a "remake: dispatched run" line without an outcome, under RUNNING_MS old) or tried MAX_TRIES times.
 */
export function pendingRemakes({ pub, today, now = Date.now(), spec = specOf }) {
  const held = withheld(pub);
  const out = [];
  for (const slug of held) {
    if (slug.slice(0, 10) < today) continue;
    const file = spec(slug);
    if (!file) continue;
    let tries = 0;
    let running = null;
    let after = false;
    for (const line of String(pub).split(/\r?\n/)) {
      if (line.startsWith(`- ${slug} | withheld:`)) { after = true; tries = 0; running = null; continue; }
      if (!after) continue;
      const d = line.match(new RegExp(`^- ${esc(slug)} \\| remake: dispatched run (\\S+) at (\\S+)`));
      if (d) { tries++; running = { run: d[1], at: Date.parse(d[2]) }; continue; }
      const o = line.match(new RegExp(`^- ${esc(slug)} \\| remake: run (\\S+) `));
      if (o && running?.run === o[1]) running = null;
    }
    if (running && now - running.at < RUNNING_MS) continue;
    if (tries >= MAX_TRIES) continue;
    out.push({ slug, spec: file, tries });
  }
  return out;
}

const istToday = (now = Date.now()) => new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);

async function main() {
  const args = process.argv.slice(2);
  const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
  const pub = fs.readFileSync(PUB, 'utf8');
  if (args[0] === 'pending') return { status: 'ok', pending: pendingRemakes({ pub, today: istToday() }) };
  if (args[0] === 'mark') {
    const slug = opt('--slug');
    const text = oneLine(opt('--text') || '');
    if (!slug || !/^remake: /.test(text)) throw new Error('usage: mark --slug <slug> --text "remake: ..."');
    fs.appendFileSync(PUB, `${pub.endsWith('\n') ? '' : '\n'}- ${slug} | ${text}\n`);
    return { status: 'ok' };
  }
  if (args[0] === 'run') {
    const { withholdVideo } = await import('./youtube.mjs');
    const { fbWithhold } = await import('./meta.mjs');
    const r = await withholdShort({
      pub, slug: opt('--slug'), reason: opt('--reason'), dryRun: args.includes('--dry-run'),
      yt: (id) => withholdVideo(process.env, id), fb: (id) => fbWithhold(id),
    });
    if (r.lines.length) fs.appendFileSync(PUB, `${pub.endsWith('\n') ? '' : '\n'}${r.lines.join('\n')}\n`);
    return { ...r, spec: specOf(opt('--slug')) };
  }
  throw new Error('usage: node scripts/withhold.mjs run --slug S --reason R [--dry-run] | pending | mark --slug S --text T');
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const r = await main();
    console.log(JSON.stringify(r));
    if (r.status === 'error' || r.status === 'refused') process.exitCode = 1;
  } catch (e) {
    console.log(JSON.stringify({ status: 'error', error: e.message }));
    process.exitCode = 1;
  }
}
