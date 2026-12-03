#!/usr/bin/env node
// One-off cleanup (owner, 3 Dec 2026): remove every line that links to a given domain from posts that are already
// published. Shyam Premi SN never links another brand's site, but the 6-11 Nov 2026 Diwali-season posts still carried
// an old greeting-card link in their descriptions and captions.
//   node scripts/strip-links.mjs --domain <domain> [--dry-run]
// Finds the posts whose saved text mentions the domain (story/published/*.json with their YouTube / Facebook / Instagram
// links in automation/published.md, and automation/photos/*.json), then reads the LIVE text of each and drops the lines
// that contain the domain:
//   - YouTube: videos.update (snippet; title, tags and languages kept as they are),
//   - Facebook videos / Reels: the video description,
//   - Facebook photo posts: the message of the photo's Page post.
// Instagram captions cannot be edited through the API: their URLs are listed for the owner to edit in the app.
// Prints one JSON summary. --dry-run reads and reports without saving anything.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/** The text without the lines that contain `domain` (case-insensitive); blank-line runs left behind collapse to one. */
export function stripLines(text, domain) {
  const d = String(domain).toLowerCase();
  const lines = String(text ?? '').split('\n');
  const kept = lines.filter((l) => !l.toLowerCase().includes(d));
  const removed = lines.length - kept.length;
  if (!removed) return { text: String(text ?? ''), removed: 0 };
  return { text: kept.join('\n').replace(/\n{3,}/g, '\n\n').trim(), removed };
}

const ytId = (s) => s?.match(/(?:shorts\/|youtu\.be\/|[?&]v=)([\w-]{6,})/)?.[1];
const fbVideoId = (s) => s?.match(/facebook\.com\/(?:reel\/|\d+\/videos\/)(\d+)/)?.[1];
const igUrl = (s) => s?.match(/https:\/\/www\.instagram\.com\/(?:reel|p)\/[\w-]+\/?/)?.[0];

/** What to clean: the published posts whose saved text mentions `domain`, with their platform ids. */
export function findTargets({ domain, stories = {}, photos = {}, log = '' }) {
  const d = String(domain).toLowerCase();
  const out = { youtube: [], facebook: [], fbPhotos: [], instagram: [] };
  const seen = new Set();
  const add = (list, item, key) => { if (key && !seen.has(key)) { seen.add(key); list.push(item); } };
  for (const [slug, spec] of Object.entries(stories)) {
    if (!JSON.stringify(spec).toLowerCase().includes(d)) continue;
    for (const line of log.split('\n').filter((l) => l.startsWith(`- ${slug} |`))) {
      const yt = ytId(line.match(/\byoutube: (\S+)/)?.[1]);
      add(out.youtube, { slug, id: yt }, yt && `yt:${yt}`);
      const fb = fbVideoId(line.match(/\bfb: (\S+)/)?.[1]);
      add(out.facebook, { slug, id: fb }, fb && `fb:${fb}`);
      const ig = igUrl(line.match(/\binstagram: (\S+)/)?.[1]);
      add(out.instagram, { slug, url: ig }, ig && `ig:${ig}`);
    }
  }
  for (const [date, day] of Object.entries(photos)) {
    for (const p of day.posts || []) {
      if (!String(p.caption || '').toLowerCase().includes(d)) continue;
      add(out.fbPhotos, { date, n: p.n, id: p.fb?.id }, p.fb?.id && `fbp:${p.fb.id}`);
      add(out.instagram, { date, n: p.n, url: p.ig?.url }, p.ig?.url && `ig:${p.ig.url}`);
    }
  }
  return out;
}

function readJsonDir(dir, pick = (f) => f.endsWith('.json')) {
  if (!fs.existsSync(dir)) return {};
  return Object.fromEntries(fs.readdirSync(dir).filter(pick).map((f) => [f.replace(/\.json$/, ''), JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))]));
}

const readEnvFile = (file) => (fs.existsSync(file)
  ? Object.fromEntries(fs.readFileSync(file, 'utf8').split(/\r?\n/).map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]))
  : {});

async function youtubeApi() {
  const KEYS = ['YT_CLIENT_ID', 'YT_CLIENT_SECRET', 'YT_REFRESH_TOKEN'];
  const env = { ...readEnvFile(path.join(os.homedir(), '.shyampremisk', 'youtube.env')), ...Object.fromEntries(KEYS.filter((k) => process.env[k]).map((k) => [k, process.env[k]])) };
  if (KEYS.every((k) => process.env[`SHYAM_${k}`])) KEYS.forEach((k) => { env[k] = process.env[`SHYAM_${k}`]; });
  const t = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET, refresh_token: env.YT_REFRESH_TOKEN, grant_type: 'refresh_token' }) }).then((r) => r.json());
  if (!t.access_token) throw new Error(`YouTube token: ${t.error || 'none'}`);
  return async (u, o = {}) => {
    const j = await fetch(`https://www.googleapis.com/youtube/v3/${u}`, { ...o, headers: { Authorization: `Bearer ${t.access_token}`, 'Content-Type': 'application/json' } }).then((r) => r.json());
    if (j.error) throw new Error(`YouTube ${u.split('?')[0]}: ${j.error.message}`);
    return j;
  };
}

function graphApi() {
  const env = { ...readEnvFile(path.join(os.homedir(), '.shyampremisk', 'social.env')), ...process.env };
  if (!env.META_PAGE_TOKEN) throw new Error('META_PAGE_TOKEN not set');
  const api = `https://graph.facebook.com/${env.META_API_VERSION || 'v27.0'}`;
  return async (method, endpoint, params = {}) => {
    const body = new URLSearchParams({ ...params, access_token: env.META_PAGE_TOKEN });
    const res = await (method === 'GET' ? fetch(`${api}/${endpoint}?${body}`) : fetch(`${api}/${endpoint}`, { method, body }));
    const j = await res.json().catch(() => ({}));
    if (!res.ok || j.error) throw new Error(`${method} /${endpoint}: ${j.error?.message || res.statusText} (code ${j.error?.code ?? res.status})`);
    return j;
  };
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
  const domain = opt('--domain');
  const dry = args.includes('--dry-run');
  if (!domain || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) throw new Error('--domain <domain> is required');
  const targets = findTargets({
    domain,
    stories: readJsonDir('story/published'),
    photos: readJsonDir('automation/photos', (f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)),
    log: fs.existsSync('automation/published.md') ? fs.readFileSync('automation/published.md', 'utf8') : '',
  });
  const result = { domain, dryRun: dry, youtube: [], facebook: [], fbPhotos: [], instagramToEditInApp: targets.instagram.map((x) => x.url) };
  const run = async (list, item, fn) => {
    try { list.push({ ...item, ...(await fn()) }); } catch (e) { list.push({ ...item, error: e.message.slice(0, 200) }); }
  };

  if (targets.youtube.length) {
    const yt = await youtubeApi();
    const me = (await yt('channels?part=snippet&mine=true')).items?.[0]?.snippet?.title || '';
    if (!/shyam/i.test(me)) throw new Error(`YouTube token belongs to "${me}", not the Shyam Premi SN channel`);
    for (const t of targets.youtube) {
      await run(result.youtube, t, async () => {
        const v = (await yt(`videos?part=snippet&id=${t.id}`)).items?.[0];
        if (!v) return { status: 'not found' };
        const s = stripLines(v.snippet.description, domain);
        if (!s.removed) return { status: 'clean' };
        if (dry) return { status: 'would edit', removed: s.removed };
        const { title, categoryId, tags, defaultLanguage, defaultAudioLanguage } = v.snippet;
        await yt('videos?part=snippet', { method: 'PUT', body: JSON.stringify({ id: t.id, snippet: { title, categoryId, tags, defaultLanguage, defaultAudioLanguage, description: s.text } }) });
        return { status: 'edited', removed: s.removed };
      });
    }
  }

  if (targets.facebook.length || targets.fbPhotos.length) {
    const graph = graphApi();
    for (const t of targets.facebook) {
      await run(result.facebook, t, async () => {
        const v = await graph('GET', t.id, { fields: 'description' });
        const s = stripLines(v.description, domain);
        if (!s.removed) return { status: 'clean' };
        if (dry) return { status: 'would edit', removed: s.removed };
        await graph('POST', t.id, { description: s.text });
        return { status: 'edited', removed: s.removed };
      });
    }
    for (const t of targets.fbPhotos) {
      await run(result.fbPhotos, t, async () => {
        const p = await graph('GET', t.id, { fields: 'name,page_story_id' });
        const post = p.page_story_id ? await graph('GET', p.page_story_id, { fields: 'message' }) : null;
        const s = stripLines(post ? post.message : p.name, domain);
        if (!s.removed) return { status: 'clean', post: p.page_story_id || null };
        if (dry) return { status: 'would edit', removed: s.removed, post: p.page_story_id || null };
        if (p.page_story_id) await graph('POST', p.page_story_id, { message: s.text });
        else await graph('POST', t.id, { name: s.text });
        return { status: 'edited', removed: s.removed, post: p.page_story_id || null };
      });
    }
  }
  console.log(JSON.stringify(result, null, 1));
  if ([...result.youtube, ...result.facebook, ...result.fbPhotos].some((x) => x.error)) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
