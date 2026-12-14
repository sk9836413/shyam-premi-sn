#!/usr/bin/env node
// Uploads the day's story video to the Shyam Premi SN YouTube channel (a Short, or the daily long katha).
//
//   node scripts/youtube.mjs auth [--client <client_secret.json>]   one-time, on the PC (pick the Shyam Premi SN channel)
//   node scripts/youtube.mjs check
//   node scripts/youtube.mjs find --title "<youtube_title>" [--hours 36]   read-only: the same title among recent uploads
//   node scripts/youtube.mjs upload --video <mp4> --scenes story/today/scenes.json [--publish-at 19:00 | 2026-11-06T06:00] [--kind evening] [--dry-run] [--allow-duplicate]
//        (Instagram-first kinds, YT_MORNING_AT below, go public on YouTube at the next morning time instead of --publish-at)
//   node scripts/youtube.mjs upload --long --video <mp4> --scenes story/long/scenes.json --meta <out/slug.json>
//        [--thumbnail <jpg>] [--publish-at 15:00]   regular video, chapters from --meta, scheduled at that IST time
//   node scripts/youtube.mjs withhold --id <videoId>   takes back a SCHEDULED upload before it goes public (a remake
//        follows, scripts/withhold.mjs): private, publishAt removed, title prefixed [withheld]; nothing is deleted.
//   node scripts/youtube.mjs playlist-ensure [--add <videoId,...>]   the public "Bhakti Geet | Shyam Bhajan | भक्ति गीत"
//        playlist (created once, idempotent; scripts/bhakti-seo.mjs); --add puts already-uploaded BHAJAN videos in it
//
// Quota (developers.google.com/youtube/v3/determine_quota_cost, updated 2026-10-15): videos.insert has its
// own bucket (100 calls a day, 1 per call). From the shared 10,000 units: playlists.list 1, playlistItems.insert
// 50, thumbnails.set 50, playlists.insert 50 (rare). A Short costs ~51 units and the long video ~101: about 200
// a day for Shyam, far under its 4,500 share of the Google project it shares with EpiFive.
// quotaExceeded / uploadLimitExceeded print {"status":"quota"} and exit 3, so the caller can retry later.
//
// Credentials: environment (GitHub secrets) or %USERPROFILE%\.shyampremisk\youtube.env:
// YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN. The OAuth client defaults to the one already
// set up on this PC (%USERPROFILE%\.epifive\youtube-client.json); only its id/secret are reused.
// Dormant override: SHYAM_YT_CLIENT_ID / SHYAM_YT_CLIENT_SECRET / SHYAM_YT_REFRESH_TOKEN, when all three are
// set, replace the YT_* values (for a separate Google project later; `auth --client <json>` makes them).
// Shorts also get their cover frame (the thumbnail-grade first frame, story/cover.mjs) as the custom thumbnail. Tested
// 6 Nov 2026 on a Short of this channel: thumbnails.set returns 200 and YouTube serves the image as hqdefault /
// maxresdefault (search results, the watch page, suggestions); the portrait Shorts-feed frame (oar2) stays YouTube's
// own pick, which is why the frame itself must be strong too. --no-cover-thumbnail turns it off.
// Duplicates: before every upload the channel's uploads of the last 36 h are checked for the same title (see
// findRecentUpload); a hit returns {"status":"ok","duplicate":true,"youtube":{the existing video}} and uploads nothing.
// Prints one JSON line. Exit code 0 = done (or not configured), 1 = failure.
import { exec, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { aiDisclosure } from './ai-disclosure.mjs';
import { YT_MAX as YT_DESCRIPTION_MAX, withAmazon, withSamagri } from './amazon.mjs';
import { BHAKTI_PLAYLIST, BHAKTI_PLAYLIST_DESCRIPTION, isBhajanVideo, thirdPartyNames } from './bhakti-seo.mjs';

const ENV_FILE = path.join(os.homedir(), '.shyampremisk', 'youtube.env');
const DEFAULT_CLIENT = path.join(os.homedir(), '.epifive', 'youtube-client.json');
const KEYS = ['YT_CLIENT_ID', 'YT_CLIENT_SECRET', 'YT_REFRESH_TOKEN'];
// upload: post Shorts; readonly: stats; force-ssl: read and reply to comments; yt-analytics.readonly: watch-time and
// the search terms that bring viewers (scripts/trend-signals.mjs; until a re-auth it falls back to view counts).
const SCOPES = [
  'https://www.googleapis.com/auth/youtube.upload',
  'https://www.googleapis.com/auth/youtube.readonly',
  'https://www.googleapis.com/auth/youtube.force-ssl',
  'https://www.googleapis.com/auth/yt-analytics.readonly',
].join(' ');
const CATEGORY_PEOPLE_BLOGS = '22';

const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

function loadEnv() {
  const file = fs.existsSync(ENV_FILE)
    ? Object.fromEntries(fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/).map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]))
    : {};
  const env = { ...file, ...Object.fromEntries(KEYS.filter((k) => process.env[k]).map((k) => [k, process.env[k]])) };
  if (KEYS.every((k) => process.env[`SHYAM_${k}`])) KEYS.forEach((k) => { env[k] = process.env[`SHYAM_${k}`]; });
  return env;
}

async function json(res, what) {
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) {
    const e = body.error;
    const reason = typeof e === 'object' ? e.errors?.[0]?.reason : undefined;
    const err = new Error(`${what}: ${(typeof e === 'object' ? e.message : body.error_description || e) || res.statusText} (HTTP ${res.status}${reason ? `, ${reason}` : ''})`);
    err.quota = /quotaExceeded|uploadLimitExceeded|dailyLimitExceeded/.test(`${reason} ${err.message}`);
    throw err;
  }
  return body;
}

async function accessToken(env) {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET, refresh_token: env.YT_REFRESH_TOKEN, grant_type: 'refresh_token' }),
  });
  return (await json(res, 'Token refresh')).access_token;
}

async function channel(token) {
  const res = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', { headers: { Authorization: `Bearer ${token}` } });
  const { items = [] } = await json(res, 'Channel lookup');
  return items[0] ? { id: items[0].id, title: items[0].snippet.title, handle: items[0].snippet.customUrl } : null;
}

// YouTube chapters: timestamps in the description, the first at 0:00.
const stamp = (sec) => {
  const t = Math.floor(sec);
  const [h, m, x] = [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60];
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`;
};

// YouTube's altered / synthetic content disclosure (videos.insert status.containsSyntheticMedia, Data API v3): decided
// per video by scripts/ai-disclosure.mjs (owner, 20 Nov 2026: exactly what YouTube requires; AI-sung bhajans / mantra
// takes and realistic AI visuals = true, stylized art with an AI narrator = false). A video with a bhajan can never go
// up without it.
export function syntheticMedia(spec = {}) {
  return aiDisclosure(spec).youtube;
}

/** Status Shorts (festival + day status; scripts/status-engine.mjs SHARE_LINE, owner 16 Nov 2026): the spec's
 *  `share_line` is the description's LAST line, whatever was added after it (download link, festival links, bhajan
 *  line, chapters). YouTube only: Facebook's bait rule forbids share asks (scripts/fb.mjs). */
// Status Shorts also say what subscribing gives (owner, 17 Nov 2026: Gopashtami status brought 2 subscribers). A plain
// benefit line, not a reward for subscribing (YouTube's incentivization rules).
export const SUBSCRIBE_LINE = '🔔 हर एकादशी और त्योहार का नया स्टेटस पाने के लिए चैनल सब्सक्राइब करें 🙏';

export function withShareLine(description, spec = {}) {
  const line = String(spec.share_line || '').replace(/[<>]/g, '').trim();
  if (!line) return description;
  const rest = String(description || '').split('\n').filter((l) => l.trim() !== line && l.trim() !== SUBSCRIBE_LINE).join('\n').trimEnd();
  const tail = `${SUBSCRIBE_LINE}\n${line}`;
  return rest ? `${rest}\n\n${tail}` : tail;
}

export function metaFromScenes(file, metaFile) {
  const s = JSON.parse(fs.readFileSync(file, 'utf8'));
  const title = String(s.youtube_title || '').replace(/[<>]/g, '').trim();
  let description = String(s.youtube_description || '').replace(/[<>]/g, '').trim();
  // Long videos only (upload --long): the Amazon.in section before the hashtags (scripts/amazon.mjs; Shorts, status,
  // owner footage and Rani Sati / sati themes never; repo variable AMAZON_LINKS=off turns it off). Chapters follow.
  if (metaFile) {
    const { chapters = [] } = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
    const chap = chapters.length >= 3 ? `\n\nAdhyay (Chapters):\n${chapters.map((c, i) => `${stamp(i === 0 ? 0 : c.start)} ${c.title}`).join('\n')}` : '';
    description = withAmazon(description, s, { max: YT_DESCRIPTION_MAX - chap.length }) + chap;
  } else {
    // Shorts: no link possible, so one text line (no URL) before the hashtags pointing to the samagri links on the
    // channel (scripts/amazon.mjs withSamagri; regular Shorts only, never status / owner footage / sati; same switch).
    description = withSamagri(description, s, { max: YT_DESCRIPTION_MAX });
  }
  description = withShareLine(description, s);
  // Other channels' / organisations' names never go up (YouTube spam & deceptive-practices policy; scripts/bhakti-seo.mjs):
  // such a tag is dropped, such a title or description stops the upload.
  const tags = String(s.youtube_tags || '').split(',').map((t) => t.replace(/[<>]/g, '').trim()).filter((t) => t && !thirdPartyNames(t).length);
  const named = thirdPartyNames(`${title} ${description}`);
  if (named.length) throw new Error(`youtube_title/description name another channel or organisation (${named.join(', ')}): remove it`);
  while (tags.join(',').length > 450) tags.pop();
  if (!title || title.length > 100) throw new Error(`youtube_title must be 1-100 characters (is ${title.length})`);
  return { title, description, tags, synthetic: syntheticMedia(s) };
}

// The long video (and the evening Short, made early) is uploaded private with publishAt (today at the given IST time); when that time is under
// 15 minutes away or already past, it is published straight away.
// "YYYY-MM-DDTHH:MM" (IST) sets another day, e.g. a festival status Short made the evening before for 06:00.
function publishAt(hhmm) {
  if (!hhmm) return null;
  const day = hhmm.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})$/);
  const [h, m] = (day ? day[4] : hhmm).split(':').map(Number);
  const ist = new Date(Date.now() + 5.5 * 3600e3);
  const at = (day ? Date.UTC(Number(day[1]), Number(day[2]) - 1, Number(day[3]), h, m)
    : Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), h, m)) - 5.5 * 3600e3;
  return at - Date.now() > 15 * 60e3 ? new Date(at).toISOString() : null;
}

// containsSyntheticMedia = scripts/ai-disclosure.mjs's decision (meta.synthetic); a meta without it is declared (unsure = label).
export function uploadStatus(meta, opts = {}) {
  return {
    ...(opts.publishAt ? { privacyStatus: 'private', publishAt: opts.publishAt } : { privacyStatus: 'public' }),
    selfDeclaredMadeForKids: false, embeddable: true, containsSyntheticMedia: meta.synthetic !== false,
  };
}

async function upload(env, videoFile, meta, opts = {}) {
  const token = await accessToken(env);
  const data = fs.readFileSync(videoFile);
  const start = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Length': String(data.length),
      'X-Upload-Content-Type': 'video/mp4',
    },
    body: JSON.stringify({
      snippet: { title: meta.title, description: meta.description, tags: meta.tags, categoryId: CATEGORY_PEOPLE_BLOGS, defaultLanguage: 'hi', defaultAudioLanguage: 'hi' },
      status: uploadStatus(meta, opts),
    }),
  });
  if (!start.ok) await json(start, 'Upload session');
  const location = start.headers.get('location');
  if (!location) throw new Error('Upload session: no upload URL returned');
  const video = await json(await fetch(location, { method: 'PUT', headers: { 'Content-Type': 'video/mp4' }, body: data }), 'Video upload');
  return {
    id: video.id,
    url: opts.long ? `https://youtu.be/${video.id}` : `https://youtube.com/shorts/${video.id}`,
    privacy: video.status?.privacyStatus,
    ...(opts.publishAt ? { publishAt: opts.publishAt } : {}),
  };
}

// Second lock against duplicate uploads (scripts/upload-guard.mjs is the first): on 7 Nov 2026 two runs uploaded the
// Diwali status Short (cxLIaA38kKE, bUAZevyVvHE). Before uploading, the channel's newest uploads are listed
// (channels.list + playlistItems.list + videos.list, 3 units); a video with the same title (case, spaces and punctuation
// ignored) added in the last 36 h means another run already uploaded it, and that video is returned instead
// ({"status":"ok","duplicate":true}), so the caller records it and posts nothing again. --allow-duplicate skips the check.
const sameTitle = (a, b) => {
  const n = (t) => String(t || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  return n(a) !== '' && n(a) === n(b);
};

async function findRecentUpload(env, title, hours = 36) {
  const token = await accessToken(env);
  const get = async (endpoint, what) => json(await fetch(`https://www.googleapis.com/youtube/v3/${endpoint}`, { headers: { Authorization: `Bearer ${token}` } }), what);
  const ch = await get('channels?part=contentDetails&mine=true', 'Channel lookup');
  const uploads = ch.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploads) return null;
  const { items = [] } = await get(`playlistItems?part=snippet&maxResults=25&playlistId=${uploads}`, 'Recent uploads');
  const since = Date.now() - hours * 3600e3;
  const hit = items.find((i) => Date.parse(i.snippet?.publishedAt) >= since && sameTitle(i.snippet?.title, title));
  if (!hit) return null;
  const id = hit.snippet.resourceId.videoId;
  const status = (await get(`videos?part=status&id=${id}`, 'Video lookup')).items?.[0]?.status || {};
  return { id, privacy: status.privacyStatus, ...(status.publishAt ? { publishAt: status.publishAt } : {}) };
}

// The status fields a videos.update may send (the read-only ones such as uploadStatus or madeForKids are left out).
const WRITABLE_STATUS = ['license', 'embeddable', 'publicStatsViewable', 'selfDeclaredMadeForKids', 'containsSyntheticMedia'];

/**
 * Takes back a scheduled upload before it goes public (8 Dec 2026, scripts/withhold.mjs; done by hand on 15 Nov and 2 Dec):
 * private with no publishAt (it never goes public by itself), title prefixed "[withheld] " (so the remake's duplicate check
 * does not match it), description, tags, language and the AI / made-for-kids flags kept. Nothing is deleted. Refuses a
 * video that is already public. Returns { id, privacy, publishAt, title, was: { privacy, publishAt } }.
 */
export async function withholdVideo(env, id, { fetchImpl = fetch, token } = {}) {
  if (!/^[\w-]{6,20}$/.test(String(id || ''))) throw new Error(`not a YouTube video id: ${id}`);
  const auth = { Authorization: `Bearer ${token || await accessToken(env)}` };
  const api = 'https://www.googleapis.com/youtube/v3/videos';
  const v = (await json(await fetchImpl(`${api}?part=snippet,status&id=${id}`, { headers: auth }), 'Video lookup')).items?.[0];
  if (!v) throw new Error(`video ${id} is not on the channel`);
  if (v.status?.privacyStatus === 'public') throw new Error(`video ${id} is already public: not withheld`);
  const sn = v.snippet || {};
  const title = sn.title.startsWith('[withheld]') ? sn.title : `[withheld] ${sn.title}`.slice(0, 100);
  const snippet = { title, categoryId: sn.categoryId, description: sn.description || '' };
  for (const k of ['tags', 'defaultLanguage', 'defaultAudioLanguage']) if (sn[k]) snippet[k] = sn[k];
  const status = { privacyStatus: 'private' };
  for (const k of WRITABLE_STATUS) if (v.status?.[k] !== undefined) status[k] = v.status[k];
  const r = await json(await fetchImpl(`${api}?part=snippet,status`, {
    method: 'PUT', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ id, snippet, status }),
  }), 'Video update');
  return { id, privacy: r.status?.privacyStatus, publishAt: r.status?.publishAt || null, title: r.snippet?.title, was: { privacy: v.status?.privacyStatus, publishAt: v.status?.publishAt || null } };
}

// Custom thumbnails need a phone-verified channel; a failure is reported, never fatal.
async function setThumbnail(env, videoId, file) {
  const token = await accessToken(env);
  await json(await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${videoId}`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'image/jpeg' }, body: fs.readFileSync(file),
  }), 'Thumbnail');
  return true;
}

// Each Short also goes into its deity's public playlist (created when missing), so a viewer who liked
// one katha finds the next one. Best effort: a failure is reported, not thrown.
function playlistApi(token) {
  return (url, init = {}) => fetch(`https://www.googleapis.com/youtube/v3/${url}`, {
    ...init, headers: { Authorization: `Bearer ${token}`, ...(init.body ? { 'Content-Type': 'application/json' } : {}) },
  });
}
// The channel's playlist with this exact title, created (public) when missing: { id, created }. Every page is read
// (1 unit each), so it stays idempotent past 50 playlists.
async function ensurePlaylist(api, title, description) {
  let page = '';
  do {
    const r = await json(await api(`playlists?part=snippet&mine=true&maxResults=50${page ? `&pageToken=${page}` : ''}`), 'Playlist lookup');
    const hit = (r.items || []).find((p) => p.snippet.title === title);
    if (hit) return { id: hit.id, created: false };
    page = r.nextPageToken || '';
  } while (page);
  const id = (await json(await api('playlists?part=snippet,status', {
    method: 'POST',
    body: JSON.stringify({ snippet: { title, description: description || `${title}: Shyam Premi SN ki kathayein. Jai Shree Shyam 🙏`, defaultLanguage: 'hi' }, status: { privacyStatus: 'public' } }),
  }), 'Playlist create')).id;
  return { id, created: true };
}
// A playlist created a moment ago answers playlistNotFound for a few seconds (seen 13 Nov 2026), and YouTube sometimes
// answers a passing "The operation was aborted. (HTTP 409, SERVICE_UNAVAILABLE)" (4 Dec 2026, the first kahani Short)
// or a 5xx / backendError: retry those (8, 16, 24 s).
export const PLAYLIST_RETRY = /playlistNotFound|SERVICE_UNAVAILABLE|backendError|aborted|HTTP 5\d\d/;
async function insertItem(api, playlistId, videoId) {
  for (let k = 0; ; k++) {
    try {
      return await json(await api('playlistItems?part=snippet', {
        method: 'POST', body: JSON.stringify({ snippet: { playlistId, resourceId: { kind: 'youtube#video', videoId } } }),
      }), 'Playlist add');
    } catch (e) {
      if (k >= 3 || !PLAYLIST_RETRY.test(e.message)) throw e;
      await new Promise((r) => setTimeout(r, 8000 * (k + 1)));
    }
  }
}
// The YouTube ids of the latest uploads (newest first, at most n) whose spec (story/published/<slug>.json) has this
// playlist, from automation/published.md. A Short whose playlist add failed for good is put in when the next Short of
// its playlist uploads (4 Dec 2026).
export function earlierInPlaylist(title, { root = '.', n = 6, except } = {}) {
  let log;
  try { log = fs.readFileSync(path.join(root, 'automation/published.md'), 'utf8'); } catch { return []; }
  const out = [];
  for (const line of log.split(/\r?\n/).reverse()) {
    const m = line.match(/^- (\S+) \| youtube: https:\/\/(?:youtube\.com\/shorts\/|youtu\.be\/)([\w-]{11})\b/);
    if (!m || m[2] === except || out.includes(m[2])) continue;
    let spec;
    try { spec = JSON.parse(fs.readFileSync(path.join(root, 'story/published', `${m[1]}.json`), 'utf8')); } catch { continue; }
    if (spec.playlist !== title) continue;
    out.push(m[2]);
    if (out.length >= n) break;
  }
  return out;
}
// Adds videoId, then up to 2 of `earlier` the playlist does not have yet (100 units at most, so a backlog never eats the
// shared quota; the next uploads catch up). A failure there is reported, not thrown.
// { title, backfilled, backfillErrors, units }
async function addToPlaylist(env, videoId, title, description, earlier = []) {
  const api = playlistApi(await accessToken(env));
  const { id, created } = await ensurePlaylist(api, title, description);
  await insertItem(api, id, videoId);
  const res = { title, backfilled: [], backfillErrors: [], units: 0 };
  if (!earlier.length || created) return res;
  const have = new Set([videoId]);
  let page = '';
  do {
    const r = await json(await api(`playlistItems?part=contentDetails&maxResults=50&playlistId=${id}${page ? `&pageToken=${page}` : ''}`), 'Playlist items');
    (r.items || []).forEach((i) => have.add(i.contentDetails.videoId));
    res.units += 1;
    page = r.nextPageToken || '';
  } while (page);
  for (const v of earlier.filter((x) => !have.has(x)).slice(0, 2)) {
    res.units += 50;
    try { await insertItem(api, id, v); res.backfilled.push(v); } catch (e) { res.backfillErrors.push(`${v}: ${e.message}`); }
  }
  return res;
}
// `playlist-ensure`: the Bhakti Geet playlist exists (created once), plus the --add ids that are not in it yet.
async function bhaktiPlaylist(env, add = []) {
  const api = playlistApi(await accessToken(env));
  const { id, created } = await ensurePlaylist(api, BHAKTI_PLAYLIST, BHAKTI_PLAYLIST_DESCRIPTION);
  const have = new Set();
  let page = '';
  if (!created) do {
    const r = await json(await api(`playlistItems?part=contentDetails&maxResults=50&playlistId=${id}${page ? `&pageToken=${page}` : ''}`), 'Playlist items');
    (r.items || []).forEach((i) => have.add(i.contentDetails.videoId));
    page = r.nextPageToken || '';
  } while (page);
  const added = [];
  for (const v of add.filter((x) => x && !have.has(x))) {
    await insertItem(api, id, v);
    added.push(v);
  }
  return { status: 'ok', playlist: BHAKTI_PLAYLIST, id, url: `https://www.youtube.com/playlist?list=${id}`, created, items: have.size + added.length, added };
}

async function auth(clientFile) {
  const raw = JSON.parse(fs.readFileSync(clientFile, 'utf8'));
  const client = raw.installed || raw.web;
  if (!client) throw new Error(`${clientFile} is not an OAuth client JSON`);
  const server = http.createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const redirect = `http://127.0.0.1:${server.address().port}`;
  const url = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
    client_id: client.client_id, redirect_uri: redirect, response_type: 'code', scope: SCOPES,
    access_type: 'offline', prompt: 'consent select_account',
  })}`;
  exec(process.platform === 'win32' ? `start "" "${url}"` : `xdg-open "${url}"`);
  console.error('A browser window opened. Sign in and choose the Shyam Premi SN channel, then allow access.');
  const code = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('No response from the browser within 15 minutes')), 15 * 60 * 1000);
    server.on('request', (req, res) => {
      const q = new URL(req.url, redirect).searchParams;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(q.get('code') ? '<h2>YouTube connected. You can close this tab.</h2>' : `<h2>Failed: ${q.get('error') || 'no code'}</h2>`);
      clearTimeout(timer);
      q.get('code') ? resolve(q.get('code')) : reject(new Error(`Google returned: ${q.get('error') || 'no code'}`));
    });
  }).finally(() => server.close());
  const tokens = await json(await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ code, client_id: client.client_id, client_secret: client.client_secret, redirect_uri: redirect, grant_type: 'authorization_code' }),
  }), 'Code exchange');
  if (!tokens.refresh_token) throw new Error('Google did not return a refresh token; run auth again');
  const ch = await channel(tokens.access_token);
  fs.mkdirSync(path.dirname(ENV_FILE), { recursive: true });
  fs.writeFileSync(ENV_FILE, `YT_CLIENT_ID=${client.client_id}\nYT_CLIENT_SECRET=${client.client_secret}\nYT_REFRESH_TOKEN=${tokens.refresh_token}\n`);
  return { status: 'ok', channel: ch, wrote: ENV_FILE };
}

// The Short's first frame (0.1 s, after the cover words are drawn) as a JPEG next to the video; null if ffmpeg fails.
function coverFrame(video) {
  const out = video.replace(/\.mp4$/i, '') + '-cover.jpg';
  if (fs.existsSync(out)) return out;
  const ff = process.env.FFMPEG_PATH || (fs.existsSync('E:/tools/ffmpeg/bin/ffmpeg.exe') ? 'E:/tools/ffmpeg/bin/ffmpeg.exe' : 'ffmpeg');
  const r = spawnSync(ff, ['-v', 'error', '-y', '-ss', '0.1', '-i', video, '-frames:v', '1', '-q:v', '3', out], { encoding: 'utf8' });
  return r.status === 0 && fs.existsSync(out) && fs.statSync(out).size < 2e6 ? out : null;
}

// Instagram-first formats (owner, 14 Dec 2026; YouTube 12-13 Dec: day/devotional status Shorts public 06:00-13:00 IST
// averaged ~70 views, the same channel's 18:00-21:00 IST Shorts 0-12, while on Instagram the evening Sandhya Darshan,
// Sawaal, katha and Ramayan Reels got the best reach). Facebook and Instagram keep their evening times; on YouTube these
// go public at the NEXT morning time below instead (today if that time is still over 15 minutes away). Spread 30 min
// apart around the fixed morning uploads (06:00 status, 06:30/07:00 daily darshan, 07:15 owner, 07:30 statusday,
// 08:00 Kailash / POV, 08:30 Rani Sati, 10:30 Dhandhan / festival-morning darshan). Key: --kind, else the spec's
// slot, else its series, else the file name's prefix ("2026-12-13-evening-..." -> evening).
export const YT_MORNING_AT = { shyamsandhya: '09:00', evening: '09:30', sawaal: '10:00', kahani: '11:00', ramayan: '11:30', jab: '12:00' };

export function ytKind(spec = {}, file = '', kind) {
  if (kind) return String(kind);
  if (spec.slot) return String(spec.slot);
  if (spec.series) return String(spec.series);
  const m = path.basename(String(file)).match(/^\d{4}-\d{2}-\d{2}-([a-z]+)-/);
  return m ? m[1] : '';
}

/** The ISO publishAt for an Instagram-first kind (next morning slot, IST), or null when the kind keeps its own time. */
export function ytMorningAt(kind, now = Date.now()) {
  const hm = YT_MORNING_AT[kind];
  if (!hm) return null;
  const [h, m] = hm.split(':').map(Number);
  const ist = new Date(now + 5.5 * 3600e3);
  let at = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), h, m) - 5.5 * 3600e3;
  if (at - now <= 15 * 60e3) at += 24 * 3600e3;
  return new Date(at).toISOString();
}

async function main() {
  const command = args[0];
  if (command === 'auth') return auth(option('--client') ?? DEFAULT_CLIENT);
  const env = loadEnv();
  if (!KEYS.every((k) => env[k])) return { status: 'not-configured', envFile: ENV_FILE };
  if (command === 'check') return { status: 'ok', channel: await channel(await accessToken(env)) };
  if (command === 'playlist-ensure') return bhaktiPlaylist(env, String(option('--add') || '').split(',').map((x) => x.trim()));
  if (command === 'find') return { status: 'ok', match: await findRecentUpload(env, option('--title'), Number(option('--hours') || 36)) };
  if (command === 'withhold') return { status: 'ok', youtube: await withholdVideo(env, option('--id')) };
  if (command === 'upload') {
    const video = option('--video');
    const scenes = option('--scenes');
    if (!video || !scenes) throw new Error('Usage: youtube.mjs upload --video <mp4> --scenes <scenes.json>');
    const long = args.includes('--long');
    if (long && !option('--meta')) throw new Error('--long needs --meta <out/slug.json> for the chapters');
    const meta = metaFromScenes(scenes, option('--meta'));
    const morning = long ? null : ytMorningAt(ytKind(JSON.parse(fs.readFileSync(scenes, 'utf8')), scenes, option('--kind')));
    const opts = { long, publishAt: morning || publishAt(option('--publish-at')) };
    if (args.includes('--dry-run')) return { status: 'dry-run', ...meta, ...opts };
    if (!args.includes('--allow-duplicate')) {
      let dup = null;
      try { dup = await findRecentUpload(env, meta.title); } catch (e) { console.error(`::warning::YouTube duplicate check failed (${e.message}); uploading`); }
      if (dup) {
        console.error(`::warning::"${meta.title}" is already on the channel (${dup.id}, uploaded in the last 36 h): not uploading it again`);
        return { status: 'ok', duplicate: true, youtube: { ...dup, url: long ? `https://youtu.be/${dup.id}` : `https://youtube.com/shorts/${dup.id}` }, units: 3 };
      }
    }
    let youtube;
    try {
      youtube = await upload(env, video, meta, opts);
    } catch (e) {
      if (!e.quota) throw e;
      process.exitCode = 3;
      return { status: 'quota', error: e.message };
    }
    youtube.synthetic = meta.synthetic; // the AI disclosure sent (scripts/ai-disclosure.mjs), for the run log
    let units = 52; // playlists.list 1 + playlistItems.insert 50 + token/misc; videos.insert uses its own bucket
    const thumb = option('--thumbnail') || (!long && !args.includes('--no-cover-thumbnail') ? coverFrame(video) : null);
    if (thumb) {
      units += 50;
      try { youtube.thumbnail = await setThumbnail(env, youtube.id, thumb); } catch (e) { youtube.thumbnailError = e.message; }
    }
    const spec = JSON.parse(fs.readFileSync(scenes, 'utf8'));
    if (spec.playlist) {
      try {
        const r = await addToPlaylist(env, youtube.id, spec.playlist, undefined, earlierInPlaylist(spec.playlist, { except: youtube.id }));
        youtube.playlist = r.title;
        units += r.units;
        if (r.backfilled.length) youtube.playlistBackfilled = r.backfilled;
        if (r.backfillErrors.length) youtube.playlistBackfillError = r.backfillErrors.join('; ');
      } catch (e) { youtube.playlistError = e.message; }
    }
    // Bhajan videos (bhajan Shorts, the jukebox) also go into the Bhakti Geet playlist (scripts/bhakti-seo.mjs).
    if (isBhajanVideo(spec)) {
      units += 51;
      try { youtube.bhaktiPlaylist = (await addToPlaylist(env, youtube.id, BHAKTI_PLAYLIST, BHAKTI_PLAYLIST_DESCRIPTION)).title; } catch (e) { youtube.bhaktiPlaylistError = e.message; }
    }
    return { status: 'ok', youtube, units };
  }
  throw new Error('Usage: youtube.mjs auth|check|upload (see the top of this file)');
}

// CLI only when run directly (the tests import syntheticMedia / metaFromScenes / uploadStatus).
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(await main()));
  } catch (e) {
    console.log(JSON.stringify({ status: 'error', error: e.message }));
    process.exitCode = 1;
  }
}
