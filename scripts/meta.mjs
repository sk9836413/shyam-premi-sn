#!/usr/bin/env node
// Publishes Shyam Premi SN videos to the Facebook Page "SHYAM PREMI SKA" and Instagram @khatushyampremisn directly
// through the Meta Graph API (never-expiring Page token). Node built-ins only.
//
//   node scripts/meta.mjs check                      read-only: the Page and the Instagram account
//   node scripts/meta.mjs short --video <mp4> --scenes <json> [--video-url <hosted mp4>] [--publish-at 19:00|YYYY-MM-DDTHH:MM]
//                              [--fb-at now|HH:MM|YYYY-MM-DDTHH:MM | --no-fb] [--ig-at YYYY-MM-DDTHH:MM] [--dry-run]
//   node scripts/meta.mjs long --video <mp4> --scenes <json> --meta <out/slug.json> [--thumbnail <jpg>] [--publish-at 12:30] [--no-fb] [--dry-run]
//   node scripts/meta.mjs flush [--log automation/published.md] [--dry-run]
//   node scripts/meta.mjs withhold --fb-id <videoId>      a SCHEDULED Reel taken back (scripts/withhold.mjs): moved 27 days on,
//                              text prefixed [WITHHELD]; never deleted
//
// short  Facebook: a Reel when the video is vertical and 3-90 s (Meta's Reel limit), otherwise a normal Page video
//        (the 90-120 s Dadi aur Chhotu Short). Instagram: a Reel (the API takes 3 s to 15 min). Captions:
//        facebook_caption / instagram_caption. With --publish-at (IST, like youtube.mjs) at least 15 minutes ahead,
//        Facebook is SCHEDULED for that time and Instagram, which has no scheduled publishing, is queued: the line
//        "ig: pending <ISO>" goes into automation/published.md and `flush` publishes it from --video-url.
//        Facebook plan (scripts/fb.mjs; since 13 Nov 2026 every Short, 90 min apart): --fb-at gives Facebook its own
//        time ("now" = straight away) and --no-fb leaves Facebook out; Instagram keeps following --publish-at. Without
//        either flag Facebook follows --publish-at as before. The Facebook text is fbVideoCaption() (fb.mjs template)
//        plus, on regular Shorts, the samagri line (fbShortText; scripts/amazon.mjs withSamagri, no URL, not Instagram).
// long   The long katha video as a normal Facebook Page video (in-stream ads later), scheduled like YouTube:
//        youtube_title, the description with chapters, the Devanagari keywords and the AI disclaimer, and the same
//        Amazon.in section as YouTube (scripts/amazon.mjs; AMAZON_LINKS=off turns it off). No Instagram.
//        Page videos (long, movie parts, anything over 90 s) go up with the RESUMABLE chunked upload (fbVideoResumable;
//        one single POST of a 5-8 min video failed with 413 Request Entity Too Large). --dry-run shows the upload plan.
// flush  Publishes every queued Instagram Reel whose time is within 20 minutes (waits for it) and no more than
//        6 hours past; appends "- <slug> | instagram: <url | error ... | skipped ...>" (2 attempts at most).
//
// Trial Reels (Instagram): a spec with `ig_trial` ("SS_PERFORMANCE" | "MANUAL"; scripts/status-engine.mjs trialVariant)
//        is published as a Trial Reel: the container gets trial_params {graduation_strategy}, which the Graph API
//        documents for the standard (video_url) Reels upload only, so a trial Reel is always queued (--ig-at /
//        --publish-at) and published by `flush` from its hosted video_url; it goes to non-followers first.
// Duplicates: short, long and flush first look for the same caption/title among the Page's Reels, videos and scheduled
//        posts and the Instagram media of the last 36 h; a hit is reported as "(already posted, not repeated)".
// Env (GitHub secrets) or %USERPROFILE%\.shyampremisk\social.env: META_PAGE_ID, META_PAGE_TOKEN, IG_USER_ID,
// optional META_API_VERSION (default v27.0); MEDIA_URL for flush. Tokens are never printed (public logs).
// Prints one JSON line. Exit 0 = done or not configured; 1 = a platform failed (result says which).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { capHashtags, cleanSocial, fbLongText, fbVideoCaption, igHashtags } from './fb.mjs';
import { BHAJAN_LINE } from '../music/bhajan.mjs';
import { aiDisclosure, metaAiParam } from './ai-disclosure.mjs';
import { FB_MAX, withAmazon, withSamagri } from './amazon.mjs';

export const FB_REEL_MAX = 90;
export const IG_REEL_MAX = 15 * 60;
const MIN_SECONDS = 3;
const LEAD_MS = 15 * 60e3; // youtube.mjs publishes straight away when the time is under 15 minutes away
const FLUSH_AHEAD_MS = 20 * 60e3;
const FLUSH_LATE_MS = 6 * 3600e3;
const AI_LINE = 'Chitra AI dwara banaye gaye hain (sanketik). Awaaz aur animation AI se.';

const readEnv = (file) => (fs.existsSync(file)
  ? Object.fromEntries(fs.readFileSync(file, 'utf8').split(/\r?\n/).map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]))
  : {});
const KEYS = ['META_PAGE_ID', 'META_PAGE_TOKEN', 'IG_USER_ID', 'META_API_VERSION', 'MEDIA_URL'];
const env = {
  MEDIA_URL: 'https://shyam-premi-media.sk9836413.workers.dev',
  ...readEnv(path.join(os.homedir(), '.shyampremisk', 'social.env')),
  ...Object.fromEntries(KEYS.filter((k) => process.env[k]).map((k) => [k, process.env[k]])),
};
const VERSION = env.META_API_VERSION || 'v27.0';
const API = `https://graph.facebook.com/${VERSION}`;
const TOKEN = env.META_PAGE_TOKEN;
export const configured = () => Boolean(TOKEN && env.META_PAGE_ID);
const redact = (s) => (TOKEN ? String(s ?? '').split(TOKEN).join('<token>') : String(s ?? ''));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class GraphError extends Error {
  constructor(message, code) { super(redact(message)); this.code = code; }
}
// 190 = invalid token, 102 = session, 10 and 200-299 = permission: the direct path cannot work at all.
export const isAuthError = (code) => code === 190 || code === 102 || code === 10 || (code >= 200 && code < 300);

// ---------------------------------------------------------------- pure helpers (unit-tested)

/** "19:00" (today, IST) or "YYYY-MM-DDTHH:MM" (IST) -> epoch ms, or null when under 15 minutes away or past. */
export function istAt(hhmm, now = Date.now()) {
  if (!hhmm) return null;
  const day = String(hhmm).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  const hm = day ? [day[4], day[5]] : String(hhmm).match(/^(\d{1,2}):(\d{2})$/)?.slice(1);
  if (!hm) throw new Error(`Bad --publish-at ${hhmm} (HH:MM or YYYY-MM-DDTHH:MM, IST)`);
  const ist = new Date(now + 5.5 * 3600e3);
  const at = (day ? Date.UTC(+day[1], +day[2] - 1, +day[3], +hm[0], +hm[1])
    : Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), +hm[0], +hm[1])) - 5.5 * 3600e3;
  return at - now > LEAD_MS ? at : null;
}

/** What goes where for a Short. fbAt: Facebook's own time (epoch ms), null = now, 'skip' = no Facebook; undefined = publishAt. */
export function planShort({ seconds, width, height, publishAt = null, fbAt, igAt: igOwn, now = Date.now() }) {
  const vertical = height > width;
  const fb = fbAt === 'skip' ? 'skip' : vertical && seconds >= MIN_SECONDS && seconds <= FB_REEL_MAX ? 'reel' : 'video';
  const ig = seconds >= MIN_SECONDS && seconds <= IG_REEL_MAX ? 'reel' : 'skip';
  const ahead = (t) => (t && t - now > LEAD_MS ? t : null);
  const at = ahead(publishAt);
  const fbTime = fbAt === undefined ? at : fbAt === 'skip' ? null : ahead(fbAt);
  for (const t of [at, fbTime]) if (t && t - now > 29 * 86400e3) throw new Error('publish time more than 29 days ahead');
  const unix = fbTime ? String(Math.floor(fbTime / 1000)) : null;
  const fbSchedule = !unix || fb === 'skip' ? {} : fb === 'reel' ? { video_state: 'SCHEDULED', scheduled_publish_time: unix } : { published: 'false', scheduled_publish_time: unix };
  // igOwn (--ig-at, epoch ms or null = now): Instagram's own queue time (the dawn bhajan Short: YouTube 05:45, IG 06:00)
  const igTime = igOwn === undefined ? at : ahead(igOwn);
  return { fb, ig, fbSchedule, igAt: ig === 'reel' && igTime ? new Date(igTime).toISOString() : null };
}

/** --fb-at value -> planShort's fbAt: 'skip' (--no-fb), null ('now' or a time already past), epoch ms, undefined (no flag). */
export function fbAtOption(value, noFb = false, now = Date.now()) {
  if (noFb || value === 'skip') return 'skip';
  if (value === undefined || value === null || value === '') return undefined;
  if (value === 'now') return null;
  return istAt(value, now - LEAD_MS - 1) ?? null;
}

/** Facebook Page video copy of the long katha: title, description (+ chapters, Devanagari keywords, AI line). */
export function longPost(spec, meta = {}) {
  const title = String(spec.youtube_title || spec.title || '').replace(/[<>]/g, '').trim().slice(0, 255);
  if (!title) throw new Error('scenes.json has no youtube_title/title');
  const lines = String(spec.youtube_description || spec.summary || '').replace(/[<>]/g, '').trim().split('\n');
  const tags = /^(#[\p{L}\p{N}_]+\s*)+$/u.test(lines.at(-1)?.trim() || '') ? lines.pop() : null;
  const extra = [];
  const chapters = meta.chapters || [];
  if (chapters.length >= 3) {
    const stamp = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
    extra.push('', 'Adhyay (Chapters):', ...chapters.map((c, i) => `${stamp(i === 0 ? 0 : c.start)} ${c.title}`));
  }
  const body = lines.join('\n');
  const hindi = String(spec.youtube_tags || '').split(',').map((t) => t.trim()).filter((t) => /[ऀ-ॿ]/.test(t) && !body.includes(t));
  if (hindi.length) extra.push('', hindi.join(' | '));
  if (!/\bAI\b/.test(body.replace(BHAJAN_LINE, ''))) extra.push('', AI_LINE); // the bhajan line alone does not cover the pictures/voice
  return { title, description: [body, ...extra, ...(tags ? ['', tags] : [])].join('\n') };
}

/** The Facebook Page copy of a long video as posted: longPost, then fb.mjs fbLongText (no like/share/subscribe lines,
 *  the subject's 3 hashtags), then the same Amazon.in section as YouTube (scripts/amazon.mjs; never on Instagram). */
export function fbLongPost(spec, meta = {}, { env: e = process.env } = {}) {
  const post = longPost(spec, meta);
  post.description = withAmazon(fbLongText(post.description, spec), spec, { env: e });
  return post;
}

/** The Facebook text of a Short (Reel, or the Page video of a longer Short) as posted: fb.mjs fbVideoCaption, then the
 *  samagri line before its 3 hashtags (scripts/amazon.mjs withSamagri: no URL; regular Shorts only, never status, owner
 *  footage or sati; AMAZON_LINKS=off turns it off). Instagram (captions) never gets it. */
export function fbShortText(spec, { env: e = process.env } = {}) {
  const c = fbVideoCaption(spec);
  return { ...c, text: withSamagri(c.text, spec, { env: e, max: FB_MAX }) };
}

/**
 * The one genuine question of a Short's Facebook text (fb.mjs template, line 1: bhaav + question), e.g.
 * "आपके घर में ग्यारस पर क्या ख़ास होता है?". Empty when there is none.
 */
export function igQuestion(spec) {
  let first = '';
  try { first = String(fbVideoCaption(spec).text || '').split('\n')[0]; } catch { return ''; }
  const m = first.match(/([^🙏।!?]*\?)\s*$/u);
  return m ? m[1].trim() : '';
}

/**
 * Instagram captions without a question get the Facebook one (owner, 4 Dec 2026: comments are the weakest number on
 * Instagram and YouTube, about 1 comment per 40-55 likes). It goes after the opening lines (title, greeting), before
 * the forwardable line / AI line / hashtags. A plain question only, never "comment X" (Meta demotes comment bait).
 */
export function withQuestion(text, q) {
  const t = String(text || '');
  if (!q || t.includes('?')) return t;
  const lines = t.split('\n');
  const tail = /^#|भेजें|लगाएं|\bbhej(e|ei)n\b|\blagay?ein\b|\b(share|follow|like|subscribe)\b|^Chitra|^Awaaz|^Sangeet|\bAI\b|https?:/i;
  const at = lines.findIndex((l, i) => i > 0 && tail.test(l.trim()));
  lines.splice(at > 0 ? at : lines.length, 0, q);
  return lines.join('\n');
}

/** The Short's opening question (scene 1's big text when it asks one), the hook line of the Instagram caption. */
export function igHook(spec) {
  const big = String(spec?.scenes?.[0]?.big || spec?.hook || '').replace(/\s+/g, ' ').trim();
  return /\?\s*$/.test(big) && big.length <= 90 ? big : '';
}

/**
 * Owner, 21 Dec 2026 (the family's "viral strategy and caption rules"): every Instagram caption = (a) a hook question
 * first when the Short opens with one, (b) the caption's own lines, (c) one question at the end, (d) 5 subject
 * hashtags; never a forward / download / like-share-follow line, a link or the word "Status" (fb.mjs cleanSocial).
 */
export function withHook(text, hook) {
  const t = String(text || '');
  if (!hook || t.includes(hook)) return t;
  return `${hook}\n${t}`;
}

export function captions(spec) {
  const fallback = String(spec.youtube_description || spec.title || '').trim();
  return {
    facebook: cleanSocial(String(spec.facebook_caption || fallback).trim()),
    // the Khatu Shyam tags only on Khatu Shyam content (fb.mjs igHashtags; owner, 13 Nov 2026)
    // at most 5 hashtags (fb.mjs capHashtags; research 20 Nov 2026: short, relevant captions)
    instagram: capHashtags(igHashtags(withHook(withQuestion(cleanSocial(String(spec.instagram_caption || fallback).trim()), igQuestion(spec)), igHook(spec)), spec)).slice(0, 2200),
  };
}

/**
 * Instagram: 3 Reels a day from IG_PLAN_FROM (owner, 21 Dec 2026, after the family's plan: "video 2 nahi 3 rakho, 1
 * bhakt wala, 1 daily darshan jisme remix ho or 1 tathya wala"). Each slot has its kind and a minute that changes every
 * day (igSlots): darshan 06:30-07:30 IST (the daily darshan remix; else the owner's real footage or a festival Short),
 * tathya 12:00-13:00 (the Ramayan / pauranik facts Short) and bhakt 19:00-20:30 (the "Bhakt aur Bhagwan Ki Kahani"
 * Short, else "Jab Bhagwan ..."). A Short is queued for its kind's slot of its day; any other Short is not posted to
 * Instagram. When several wait for one slot, `flush` posts the first kind in the slot's list. Facebook and YouTube are
 * unchanged.
 */
export const IG_PLAN_FROM = '2026-12-22';
const IST_MS = 5.5 * 3600e3;
const istDay = (ms) => new Date(ms + IST_MS).toISOString().slice(0, 10);
const dayHash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const igKind = (slug) => String(slug || '').replace(/^\d{4}-\d{2}-\d{2}-/, '').split('-')[0];
export function igSlots(day) {
  const at = (hh, mm) => Date.parse(`${day}T00:00:00Z`) - IST_MS + (hh * 60 + mm) * 60e3;
  return [
    { key: 'darshan', at: at(6, 30 + (dayHash(`${day}m`) % 61)), kinds: ['darshanremix', 'owner', 'status', 'statusday'] },
    { key: 'tathya', at: at(12, dayHash(`${day}t`) % 61), kinds: ['facts'] },
    { key: 'bhakt', at: at(19, dayHash(`${day}e`) % 91), kinds: ['leela', 'raaz', 'kahani', 'jab', 'chintu', 'kaka'] },
  ];
}
/** The slot of a Short (its kind's slot on the day of `base`, epoch ms), at least 15 min after `now`; else null. */
export function igSlotFor(base, now = Date.now(), slug = '') {
  const s = igSlots(istDay(base)).find((x) => x.kinds.includes(igKind(slug)));
  return s && s.at - now > LEAD_MS ? s : null;
}
/** The slot a queued time belongs to (for flush; also an older queued time): null = outside the plan. */
export function igSlotOf(atMs) {
  const slots = igSlots(istDay(atMs));
  return slots.find((s) => s.at === atMs) || slots.find((s) => s.at >= atMs - 3600e3) || null;
}
const inPlan = (ms) => istDay(ms) >= IG_PLAN_FROM;
/** Higher first within a slot (its kinds in order); -1 = not this slot's kind. */
export function igRank(slug, slot = null) {
  const kinds = slot?.kinds || igSlots(IG_PLAN_FROM).flatMap((s) => s.kinds);
  const i = kinds.indexOf(igKind(slug));
  return i < 0 ? -1 : kinds.length - i;
}
/** The question line of a caption (the last line ending in "?"), for the channel's own first comment. */
export function captionQuestion(caption) {
  return String(caption || '').split('\n').map((l) => l.trim()).filter((l) => /\?$/.test(l) && !/^#/.test(l)).at(-1) || '';
}

/**
 * Owner, 21 Dec 2026: "Instagram me darshan wale post abhi pause rakho, darshan or Ramayan wale flag ho rahe hain".
 * Reels whose slug names a darshan (daily darshan series, temple darshan, owner darshan footage) or the Ramayan series
 * are not posted to Instagram, neither directly nor from the queue; YouTube and Facebook are unchanged. Remove the
 * pattern (or narrow it) to resume.
 */
export const IG_PAUSED = /darshan|ramayan/i;
// owner, 21 Dec 2026 (the 3-a-day plan): the daily darshan remix and the tathya (Ramayan facts) Short go to Instagram
export const IG_PAUSE_EXEMPT = new Set(['darshanremix', 'facts']);
/**
 * Owner, 23 Dec 2026 ("Haan, AI Reels roko"): Instagram stopped recommending the whole account for unoriginal content, so
 * from IG_ORIGINAL_FROM only the owner's own real footage (kind `owner`) goes to Instagram, one a day in the darshan slot.
 * No end date on purpose: the owner decides after about 14 days and an account review (then set IG_ORIGINAL_UNTIL to the
 * last day). YouTube and Facebook are unchanged.
 */
export const IG_ORIGINAL_FROM = Date.parse('2026-12-23T00:00:00+05:30');
export const IG_ORIGINAL_UNTIL = Infinity;
export const igOriginalOnly = (now = Date.now()) => now >= IG_ORIGINAL_FROM && now < IG_ORIGINAL_UNTIL;
/**
 * AI again on Instagram (owner, 23 Dec 2026, later the same day: "ai se dalo lekin repeat images mat karo"): only the story
 * series with their own characters (of 11 such Reels from 15 to 23 Dec, 9 stayed; the darshan, status and Sawaal Reels were
 * the flagged ones), one a day in the evening slot, and only a Short that passed the picture lock (scripts/picture-prints.mjs
 * leaves `picture_prints` in its spec; no lock, no Instagram).
 */
export const IG_STORY_KINDS = new Set(['leela', 'raaz', 'kahani', 'jab', 'chintu', 'kaka']);
export function igStoryOk(slug, spec = null) {
  if (!IG_STORY_KINDS.has(igKind(slug))) return false;
  let s = spec;
  if (!s) { try { s = JSON.parse(fs.readFileSync(new URL(`../story/published/${slug}.json`, import.meta.url), 'utf8')); } catch { return false; } }
  return Array.isArray(s.picture_prints) && s.picture_prints.length > 0;
}
/**
 * Owner, 24 Dec 2026: that day's real Shivling Reel was flagged too, "kyoki kai channel same video dalti h": from
 * IG_SHIVLING_PAUSED_FROM the owner's Shivling / Baidyanath Dham clips stay off Instagram; the owner's other clips (the Kanha
 * videos: "Kanha dal sakte ho wo mera personal content h") go on. YouTube and Facebook are unchanged. Set it to Infinity
 * when the owner says so.
 */
export const IG_SHIVLING_PAUSED_FROM = Date.parse('2026-12-24T12:00:00+05:30');
export const IG_SHIVLING = /baidyanath|bholenath|mahadev|shiv|jyotirling|mahakal/i;
const igOwnerOk = (slug, now) => igKind(slug) === 'owner' && !(now >= IG_SHIVLING_PAUSED_FROM && IG_SHIVLING.test(String(slug)));
export const igPaused = (slug, now = Date.now(), spec = null) => (igOriginalOnly(now) ? !igOwnerOk(slug, now) && !igStoryOk(slug, spec)
  : IG_PAUSED.test(String(slug || '')) && !IG_PAUSE_EXEMPT.has(igKind(slug)));
export const IG_PAUSE_NOTE = 'paused by the owner on 24 Dec 2026: only the owner\'s real footage (no Shivling clip) and the story series without a repeated picture go to Instagram';

/** Queued Instagram posts in published.md: [{ slug, at, attempts }] not yet published or given up. */
export function igQueue(text) {
  const queue = new Map();
  for (const line of text.split(/\r?\n/)) {
    const pending = line.match(/^- (\S+) \|.*\big: pending (\S+?)(?:\s|\||$)/);
    if (pending) { queue.set(pending[1], { slug: pending[1], at: pending[2], attempts: 0 }); continue; }
    const done = line.match(/^- (\S+) \| instagram: (.*)$/);
    if (done && queue.has(done[1])) {
      if (done[2].startsWith('error') && queue.get(done[1]).attempts < 1) queue.get(done[1]).attempts++;
      else queue.delete(done[1]);
    }
  }
  return [...queue.values()];
}

/** Same post text? Case, spaces, emoji and punctuation ignored; the first 160 characters decide (unit-tested). */
export function sameText(a, b) {
  const n = (t) => String(t || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim().slice(0, 160);
  return n(a).length >= 12 && n(a) === n(b);
}

/** One-line summary for automation/published.md. */
export function summarize(r) {
  if (r.status === 'not-configured') return 'meta not configured';
  const cell = (x) => (!x ? 'skipped' : x.skipped ? `skipped (${x.skipped})` : x.error ? `error ${x.error.slice(0, 120)}` : x.pending ? `pending ${x.pending}`
    : `${x.url || x.id}${x.duplicate ? ' (already posted, not repeated)' : x.scheduled ? ` (scheduled ${x.scheduled})` : ''}`);
  return `fb: ${cell(r.facebook)} | ig: ${cell(r.instagram)}`.replace(/\r?\n/g, ' ');
}

// ---------------------------------------------------------------- Graph API

async function graph(method, endpoint, params = {}, timeoutMs = 60000) {
  const body = new URLSearchParams({ ...params, access_token: TOKEN });
  const signal = AbortSignal.timeout(timeoutMs);
  const res = await (method === 'GET' ? fetch(`${API}/${endpoint}?${body}`, { signal }) : fetch(`${API}/${endpoint}`, { method, body, signal }))
    .catch((e) => { throw new GraphError(`${method} /${endpoint}: ${e.name === 'TimeoutError' ? 'timed out' : e.message}`); });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const e = json.error || {};
    throw new GraphError(`${method} /${endpoint}: ${e.message || res.statusText} (code ${e.code ?? res.status}${e.error_subcode ? `/${e.error_subcode}` : ''})`, e.code);
  }
  return json;
}

// Reels / IG resumable upload of the local file in one chunk.
async function rupload(url, file) {
  const data = fs.readFileSync(file);
  const res = await fetch(url, {
    method: 'POST', headers: { Authorization: `OAuth ${TOKEN}`, offset: '0', file_size: String(data.length) }, body: data, signal: AbortSignal.timeout(10 * 60000),
  }).catch((e) => { throw new GraphError(`upload: ${e.message}`); });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false || json.error || json.debug_info) {
    throw new GraphError(`upload failed: ${json.error?.message || json.debug_info?.message || res.statusText}`, json.error?.code);
  }
}

// Meta's AI label (is_ai_generated, Reels Publishing API finish step) when scripts/ai-disclosure.mjs says Meta requires
// it (AI voice, AI music or photorealistic AI video); `ai` = metaAiParam(spec), {} = no label.
async function fbReel(file, description, schedule, ai = { is_ai_generated: 'true' }) {
  const start = await graph('POST', `${env.META_PAGE_ID}/video_reels`, { upload_phase: 'start' });
  await rupload(start.upload_url || `https://rupload.facebook.com/video-upload/${VERSION}/${start.video_id}`, file);
  await graph('POST', `${env.META_PAGE_ID}/video_reels`, {
    upload_phase: 'finish', video_id: start.video_id, video_state: 'PUBLISHED', description, ...ai, ...schedule,
  });
  return { id: start.video_id, url: `https://www.facebook.com/reel/${start.video_id}`, type: 'reel', aiLabel: Boolean(ai.is_ai_generated) };
}

// A normal Page video: POST /{page}/videos has no AI-disclosure parameter (Graph API v27 reference, checked 20 Nov 2026),
// so the label is asked for afterwards on the video (is_ai_generated, the v27 edit field). Never fails the upload: a
// refusal is returned for the run log and the owner sets "AI info" in Meta Business Suite by hand.
export async function fbVideoAiLabel(id, ai, { post = graph } = {}) {
  if (!ai.is_ai_generated) return { aiLabel: false };
  try {
    await post('POST', id, { is_ai_generated: 'true' });
    return { aiLabel: true };
  } catch (e) {
    return { aiLabel: `not set by the API (${redact(e.message).slice(0, 120)}): add the AI label in Meta Business Suite` };
  }
}

// A normal Page video (the long katha, movie parts and other videos over the 90 s Reel limit), uploaded RESUMABLY in
// chunks (Graph API v27 POST /{page-id}/videos on graph-video.facebook.com: upload_phase start -> transfer ... ->
// finish, Page token). Until 13 Nov 2026 this was ONE multipart POST with the whole file as `source`, and every long
// video (7-9 Nov 2026, 5-8 min) failed with "POST /videos: Request Entity Too Large (code 413)". Now no request carries
// more than the chunk Facebook asks for (start_offset..end_offset of each answer). Meta's newer Resumable Upload API
// (POST /{app-id}/uploads -> fbuploader_video_file_chunk handle) needs the app id and a USER token, which this repo
// does not have (only the never-expiring Page token), so the Page-token chunked session is used.
export const FB_CHUNK_TRIES = 4; // per chunk (Facebook's own advice for error 6001 / 1363xxx: retry the same chunk)

/** One multipart POST to graph-video.facebook.com/<version>/<page>/videos (fields + optional Blob parts). */
async function videosPost(fields, blobs = {}) {
  const form = new FormData();
  form.append('access_token', TOKEN);
  for (const [k, v] of Object.entries(fields)) if (v !== undefined && v !== null) form.append(k, String(v));
  for (const [k, b] of Object.entries(blobs)) form.append(k, b.blob, b.name);
  const phase = fields.upload_phase || 'upload';
  const res = await fetch(`https://graph-video.facebook.com/${VERSION}/${env.META_PAGE_ID}/videos`, { method: 'POST', body: form, signal: AbortSignal.timeout(10 * 60000) })
    .catch((e) => { throw new GraphError(`POST /videos (${phase}): ${e.name === 'TimeoutError' ? 'timed out' : e.message}`); });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const e = json.error || {};
    throw new GraphError(`POST /videos (${phase}): ${e.error_user_msg || e.message || res.statusText} (code ${e.code ?? res.status}${e.error_subcode ? `/${e.error_subcode}` : ''})`, e.code);
  }
  return json;
}

/** The resumable upload itself; `post(fields, blobs)` is videosPost (a fake in scripts/meta.test.mjs). */
export async function fbVideoResumable(file, { title, description, thumb, schedule = {} }, { post = videosPost, wait = sleep } = {}) {
  const size = fs.statSync(file).size;
  const start = await post({ upload_phase: 'start', file_size: size });
  const session = start.upload_session_id;
  if (!session || start.start_offset === undefined) throw new GraphError(`POST /videos (start): no upload session in the answer (${JSON.stringify(start).slice(0, 120)})`);
  let from = Number(start.start_offset);
  let to = Number(start.end_offset);
  let chunks = 0;
  const fd = fs.openSync(file, 'r');
  try {
    while (from < to) {
      const buf = Buffer.alloc(to - from);
      fs.readSync(fd, buf, 0, buf.length, from);
      let res;
      for (let i = 1; !res; i++) {
        try {
          res = await post({ upload_phase: 'transfer', upload_session_id: session, start_offset: from },
            { video_file_chunk: { blob: new Blob([buf], { type: 'application/octet-stream' }), name: `chunk-${from}` } });
        } catch (e) {
          if (i >= FB_CHUNK_TRIES || isAuthError(e.code)) {
            await post({ upload_phase: 'cancel', upload_session_id: session }).catch(() => {});
            throw new GraphError(`${e.message} at byte ${from} of ${size} (chunk ${chunks + 1}, try ${i}; upload session cancelled)`, e.code);
          }
          await wait(3000 * i);
        }
      }
      const next = Number(res.start_offset);
      if (!(next > from) || Number.isNaN(Number(res.end_offset))) {
        await post({ upload_phase: 'cancel', upload_session_id: session }).catch(() => {});
        throw new GraphError(`POST /videos (transfer): the upload did not move on from byte ${from} (${JSON.stringify(res).slice(0, 120)})`);
      }
      from = next;
      to = Number(res.end_offset);
      chunks++;
    }
  } finally {
    fs.closeSync(fd);
  }
  const blobs = thumb && fs.existsSync(thumb) ? { thumb: { blob: await fs.openAsBlob(thumb, { type: 'image/jpeg' }), name: path.basename(thumb) } } : {};
  const fin = await post({ upload_phase: 'finish', upload_session_id: session, ...(title ? { title } : {}), description, ...schedule }, blobs);
  if (fin.success === false) throw new GraphError(`POST /videos (finish): Facebook answered success=false (${JSON.stringify(fin).slice(0, 120)})`);
  const id = start.video_id || fin.video_id || fin.id;
  return { id, url: `https://www.facebook.com/${env.META_PAGE_ID}/videos/${id}`, type: 'video', bytes: size, chunks };
}

const fbVideo = (file, opts) => fbVideoResumable(file, opts);
const fbVideoLabelled = async (file, opts, ai) => {
  const fb = await fbVideo(file, opts);
  return { ...fb, ...(await fbVideoAiLabel(fb.id, ai)) };
};

// Instagram: create the container, poll status_code until FINISHED (15 s steps, 10 minutes), then media_publish.
// is_ai_generated on the container = Instagram's AI label (Content Publishing API, changelog 22 Jun 2026); `ai` =
// metaAiParam(spec) from scripts/ai-disclosure.mjs, {} = no label.
export const TRIAL_STRATEGIES = ['MANUAL', 'SS_PERFORMANCE'];
/** The Reels container parameters (trial: a graduation strategy of TRIAL_STRATEGIES = a Trial Reel). */
export function igReelParams(caption, { ai = { is_ai_generated: 'true' }, trial = null, coverUrl = null } = {}) {
  const params = { media_type: 'REELS', share_to_feed: 'true', caption, ...ai };
  // the Reel cover = the Short's custom thumbnail (story/short-thumb.mjs, owner 5 Dec 2026), else Instagram's first frame
  if (coverUrl) params.cover_url = coverUrl;
  if (trial) {
    if (!TRIAL_STRATEGIES.includes(trial)) throw new Error(`ig_trial must be one of ${TRIAL_STRATEGIES.join(', ')} (got ${trial})`);
    params.trial_params = JSON.stringify({ graduation_strategy: trial });
    delete params.share_to_feed; // a trial reel goes to non-followers first, not to the followers' feed
  }
  return params;
}
// The Short's thumbnail (<video>-cover.jpg, story/short-thumb.mjs) hosted on the media Worker for the Reel's cover_url;
// null when there is none or hosting fails (the Reel then keeps its first frame). queued: the flush of a hosted Reel
// (its cover was hosted with the video: only checked).
export const coverName = (slug) => `${slug}-cover.jpg`;
async function reelCover({ video, slug, queued = false }) {
  try {
    const url = `${env.MEDIA_URL}/m/${coverName(slug)}`;
    if (queued) return (await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20e3) })).ok ? url : null;
    const file = video && video.replace(/.mp4$/i, '-cover.jpg');
    if (!file || !fs.existsSync(file) || !process.env.MEDIA_TOKEN) return null;
    const r = await fetch(url, { method: 'PUT', headers: { Authorization: `Bearer ${process.env.MEDIA_TOKEN}`, 'Content-Type': 'image/jpeg' }, body: fs.readFileSync(file), signal: AbortSignal.timeout(60e3) });
    return r.ok ? url : null;
  } catch { return null; }
}

// With a cover: if that container fails, the Reel is posted again without the cover (a cover never costs the post).
async function igReel(caption, opts) {
  if (!opts.coverUrl) return igReelOnce(caption, opts);
  try { return await igReelOnce(caption, opts); } catch (e) {
    console.error(`instagram: the Reel with cover_url failed (${redact(e.message)}), posting it without the cover`);
    return igReelOnce(caption, { ...opts, coverUrl: null });
  }
}
async function igReelOnce(caption, { file, videoUrl, ai = { is_ai_generated: 'true' }, trial = null, coverUrl = null }) {
  if (!env.IG_USER_ID) throw new Error('IG_USER_ID not set');
  if (trial && !videoUrl) throw new Error('a Trial Reel needs a hosted video_url (standard upload)');
  const params = igReelParams(caption, { ai, trial, coverUrl });
  const resumable = file && !trial;
  const container = await graph('POST', `${env.IG_USER_ID}/media`, resumable ? { ...params, upload_type: 'resumable' } : { ...params, video_url: videoUrl });
  if (resumable) await rupload(container.uri, file);
  const end = Date.now() + 10 * 60e3;
  for (;;) {
    const { status_code: code, status } = await graph('GET', container.id, { fields: 'status_code,status' });
    if (code === 'FINISHED') break;
    if (code === 'ERROR' || code === 'EXPIRED') throw new GraphError(`container ${code}${status ? ` (${status})` : ''}`);
    if (Date.now() > end) throw new GraphError('container not ready after 10 minutes');
    await sleep(15000);
  }
  const { id } = await graph('POST', `${env.IG_USER_ID}/media_publish`, { creation_id: container.id });
  const { permalink } = await graph('GET', id, { fields: 'permalink' }).catch(() => ({}));
  return { id, url: permalink || `https://www.instagram.com/khatushyampremisn/`, type: trial ? 'trial reel' : 'reel' };
}

// Duplicate guard (7 Nov 2026: the Diwali status Reel went to the Page twice, 18:48 and 19:32 IST): before posting,
// the Page's Reels, videos and scheduled posts and the Instagram media of the last 36 h are checked for the same
// caption/title; a hit is returned as {..., duplicate: true} and nothing is posted. A failed lookup posts as before.
const RECENT_MS = 36 * 3600e3;
export async function fbExisting(text, title) {
  const since = Date.now() - RECENT_MS;
  const fresh = (x) => !x.created_time || Date.parse(x.created_time) >= since;
  const [reels, videos, scheduled] = await Promise.all([
    graph('GET', `${env.META_PAGE_ID}/video_reels`, { fields: 'id,description,created_time', limit: '25' }).catch(() => ({ data: [] })),
    graph('GET', `${env.META_PAGE_ID}/videos`, { fields: 'id,title,description,created_time', limit: '25' }),
    graph('GET', `${env.META_PAGE_ID}/scheduled_posts`, { fields: 'id,message', limit: '50' }).catch(() => ({ data: [] })),
  ]);
  const hit = [...(reels.data || []), ...(videos.data || [])].filter(fresh)
    .find((v) => sameText(v.description, text) || (title && sameText(v.title, title)));
  if (hit) return { id: hit.id, url: `https://www.facebook.com/${env.META_PAGE_ID}/videos/${hit.id}`, duplicate: true };
  const post = (scheduled.data || []).find((p) => sameText(p.message, text));
  return post ? { id: post.id, url: `https://www.facebook.com/${post.id}`, scheduled: 'already scheduled', duplicate: true } : null;
}
export async function igExisting(caption) {
  if (!env.IG_USER_ID) return null;
  const { data = [] } = await graph('GET', `${env.IG_USER_ID}/media`, { fields: 'id,caption,timestamp,permalink', limit: '25' });
  const hit = data.find((m) => Date.parse(m.timestamp) >= Date.now() - RECENT_MS && sameText(m.caption, caption));
  return hit ? { id: hit.id, url: hit.permalink, type: 'reel', duplicate: true } : null;
}
/**
 * Takes back a SCHEDULED Facebook Reel / video before it goes public (scripts/withhold.mjs, 8 Dec 2026; the 2 Dec 2026
 * remake did it by hand): its description prefixed "[WITHHELD] " (the remake's duplicate check then does not match it)
 * and its scheduled time moved `days` on, on the video and on the Page's scheduled post for it. NOTHING IS DELETED (the
 * owner deletes it, or says so). Never throws: { id, moved, renamed, until, post?, errors[] }; moved false = it may still
 * go public at its old time.
 */
export async function fbWithhold(id, { now = Date.now(), days = 27, call = graph, pageId = env.META_PAGE_ID } = {}) {
  const out = { id: String(id), moved: false, renamed: false, errors: [] };
  const err = (what, e) => out.errors.push(`${what}: ${redact(String(e?.message || e)).slice(0, 160)}`);
  if (!/^\d{6,25}$/.test(out.id)) { out.errors.push(`not a Facebook video id: ${id}`); return out; }
  let v = {};
  try { v = await call('GET', out.id, { fields: 'id,description,published,scheduled_publish_time' }); } catch (e) { err('lookup', e); }
  if (v.published === true && !v.scheduled_publish_time) { out.errors.push('already public: not withheld'); return out; }
  const at = String(Math.floor(now / 1000) + days * 86400);
  out.until = new Date(Number(at) * 1000).toISOString();
  const mark = (t) => (String(t || '').startsWith('[WITHHELD]') ? String(t) : `[WITHHELD] ${t || ''}`.trim());
  try { await call('POST', out.id, { description: mark(v.description) }); out.renamed = true; } catch (e) { err('rename', e); }
  try { await call('POST', out.id, { scheduled_publish_time: at }); out.moved = true; } catch (e) { err('move video', e); }
  try {
    const { data = [] } = await call('GET', `${pageId}/scheduled_posts`, { fields: 'id,message,attachments{target{id}}', limit: '50' });
    const p = data.find((x) => (x.attachments?.data || []).some((a) => String(a.target?.id) === out.id) || (v.description && sameText(x.message, v.description)));
    if (p) { await call('POST', p.id, { scheduled_publish_time: at, message: mark(p.message) }); out.post = p.id; out.moved = true; }
  } catch (e) { err('scheduled post', e); }
  return out;
}

const orNull = (p) => p.catch((e) => { console.error(`::warning::Meta duplicate check failed (${redact(e.message)}); posting`); return null; });

function probe(file) {
  const ffprobe = (process.env.FFMPEG_PATH || 'ffmpeg').replace(/ffmpeg(\.exe)?$/, (m) => m.replace('ffmpeg', 'ffprobe'));
  const r = spawnSync(ffprobe, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffprobe: ${r.stderr || r.error?.message}`);
  const j = JSON.parse(r.stdout);
  return { seconds: Number(j.format.duration), width: j.streams[0].width, height: j.streams[0].height };
}

// ---------------------------------------------------------------- commands

/** Posts one Short; never throws. Used by publish.mjs and the status job. */
export async function postShort(opts) {
  if (!configured()) return { status: 'not-configured' };
  try {
    return await shortUnsafe(opts);
  } catch (e) {
    const error = redact(e.message);
    return { status: 'error', slug: opts.spec?.slug, error, summary: `meta error ${error.slice(0, 160)}` };
  }
}

async function shortUnsafe({ video, spec, videoUrl, publishAt, fbAt, igAt, noFb = false, dryRun = false }) {
  const info = probe(video);
  const plan = planShort({ ...info, publishAt: istAt(publishAt), fbAt: fbAtOption(fbAt, noFb), ...(igAt ? { igAt: istAt(igAt) } : {}) });
  const text = captions(spec);
  const fbText = fbShortText(spec);
  text.facebook = cleanSocial(fbText.text);
  const ai = metaAiParam(spec);
  if (dryRun) return { status: 'dry-run', version: VERSION, video: info, plan, facebook_caption: fbText, chars: { facebook: text.facebook.length, instagram: text.instagram.length }, aiLabel: aiDisclosure(spec).why.meta };
  const r = { status: 'ok', slug: spec.slug, seconds: Math.round(info.seconds), aiLabel: Boolean(ai.is_ai_generated) };
  const errors = [];
  const attempt = async (key, fn) => {
    try { r[key] = await fn(); } catch (e) { r[key] = { error: redact(e.message) }; errors.push(e); }
  };
  const scheduled = plan.fbSchedule.scheduled_publish_time ? { scheduled: new Date(+plan.fbSchedule.scheduled_publish_time * 1000).toISOString() } : {};
  if (plan.fb === 'skip') r.facebook = { skipped: 'not in the Facebook plan' };
  else {
    await attempt('facebook', async () => (await orNull(fbExisting(text.facebook))) || ({
      ...(plan.fb === 'reel' ? await fbReel(video, text.facebook, plan.fbSchedule, ai) : await fbVideoLabelled(video, { title: spec.title, description: text.facebook, schedule: plan.fbSchedule }, ai)),
      ...scheduled,
    }));
  }
  // Instagram 2-a-day plan (IG_PLAN_FROM): queued for its day's morning or evening slot, never posted straight away
  if (plan.ig === 'reel' && !igPaused(spec.slug, Date.now(), spec)) {
    const base = istAt(publishAt) || Date.now();
    if (inPlan(base)) {
      const slot = spec.ig_trial ? null : igSlotFor(base, Date.now(), spec.slug);
      plan.igAt = slot ? new Date(slot.at).toISOString() : null;
      if (!slot) plan.ig = 'skip';
      plan.igWhy = spec.ig_trial ? 'no trial Reels (owner, 21 Dec 2026: no duplicate posts)' : slot ? null : 'not one of the 3 daily Instagram Reels (darshan remix, tathya, bhakt kahani; owner 21 Dec 2026)';
    }
  }
  const igOff = igPaused(spec.slug, Date.now(), spec);
  const igDup = !igOff && plan.ig === 'reel' && env.IG_USER_ID ? await orNull(igExisting(text.instagram)) : null;
  if (igOff && plan.ig === 'reel') r.instagram = { skipped: IG_PAUSE_NOTE };
  else if (plan.igWhy) r.instagram = { skipped: plan.igWhy };
  else if (igDup) r.instagram = igDup;
  else if (plan.ig === 'reel' && env.IG_USER_ID) {
    if (plan.igAt) {
      if (!videoUrl) r.instagram = { error: 'no hosted video_url to publish from later' };
      else { await reelCover({ video, slug: spec.slug }); r.instagram = { pending: plan.igAt }; } // the cover is hosted now for the flush
    } else {
      const coverUrl = await reelCover({ video, slug: spec.slug });
      await attempt('instagram', () => igReel(text.instagram, spec.ig_trial ? { videoUrl, ai, trial: spec.ig_trial, coverUrl } : { file: video, ai, coverUrl }));
    }
  }
  if (errors.length) r.status = 'partial-failure';
  if (errors.length && errors.length === [r.facebook, r.instagram].filter((x) => x && !x.pending && !x.skipped).length && errors.some((e) => isAuthError(e.code))) r.authFailed = true;
  r.summary = summarize(r);
  return r;
}

async function postLong({ video, spec, meta, thumbnail, publishAt, noFb, dryRun }) {
  if (!configured()) return { status: 'not-configured' };
  if (noFb) return { status: 'ok', slug: spec.slug, facebook: { skipped: 'not in the Facebook plan' } };
  const post = fbLongPost(spec, meta);
  const at = istAt(publishAt);
  const schedule = at ? { published: 'false', scheduled_publish_time: String(Math.floor(at / 1000)) } : {};
  if (dryRun) {
    const bytes = fs.statSync(video).size;
    return { status: 'dry-run', version: VERSION, ...post, schedule, thumbnail: Boolean(thumbnail && fs.existsSync(thumbnail)), aiLabel: aiDisclosure(spec).why.meta,
      upload: { method: 'resumable', endpoint: `graph-video.facebook.com/${VERSION}/<page>/videos`, phases: ['start', 'transfer (chunks Facebook asks for)', 'finish'], bytes, mb: +(bytes / 1048576).toFixed(1) } };
  }
  try {
    const dup = await orNull(fbExisting(post.description, post.title));
    if (dup) return { status: 'ok', slug: spec.slug, facebook: dup };
    const fb = await fbVideoLabelled(video, { ...post, thumb: thumbnail, schedule }, metaAiParam(spec));
    return { status: 'ok', slug: spec.slug, facebook: { ...fb, ...(at ? { scheduled: new Date(at).toISOString() } : {}) } };
  } catch (e) {
    return { status: 'error', slug: spec.slug, error: redact(e.message), ...(isAuthError(e.code) ? { authFailed: true } : {}) };
  }
}

/** The channel's own question comment under a new Reel; false when there is none or it failed (never fatal). */
async function igAsk(mediaId, question) {
  if (!mediaId || !question) return false;
  try { await graph('POST', `${mediaId}/comments`, { message: question }); return true; } catch (e) {
    console.error(`instagram: question comment failed (${redact(e.message)})`);
    return false;
  }
}

/**
 * The queued Reels flush handles now: due within FLUSH_AHEAD_MS. In the 2-a-day plan (IG_PLAN_FROM) a Reel counts at
 * its slot's time (igSlotOf, also for one queued before the plan); per slot only the best one is posted (igRank) and
 * only when the slot has nothing posted yet, the others get `skip`. Also: never a second Reel of the same festival a day.
 */
export function igDue(text, now = Date.now(), festivalOf = () => '') {
  const queue = igQueue(text);
  const queuedAt = new Map();
  const posted = [];
  for (const line of String(text).split(/\r?\n/)) {
    const p = line.match(/^- (\S+) \|.*\big: pending (\S+?)(?:\s|\||$)/);
    if (p) queuedAt.set(p[1], p[2]);
    const d = line.match(/^- (\S+) \| instagram: (https?:\S+)/);
    if (d && queuedAt.has(d[1])) posted.push(d[1]);
  }
  const slotKey = (at) => { const ms = Date.parse(at); if (!inPlan(ms)) return null; const s = igSlotOf(ms); return s ? s.at : -1; };
  const postedSlots = new Set(posted.map((slug) => slotKey(queuedAt.get(slug))).filter((k) => k !== null));
  const postedFest = new Set(posted.map((slug) => `${istDay(Date.parse(queuedAt.get(slug)))}|${festivalOf(slug)}`).filter((k) => !k.endsWith('|')));
  const out = [];
  const groups = new Map();
  for (const q of queue) {
    const key = slotKey(q.at);
    if (key === null) { if (Date.parse(q.at) - now <= FLUSH_AHEAD_MS) out.push(q); continue; }
    if (key === -1) { out.push({ ...q, skip: 'no Instagram slot (3 a day, owner 21 Dec 2026)' }); continue; }
    if (key - now > FLUSH_AHEAD_MS) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ ...q, at: new Date(key).toISOString() });
  }
  for (const [key, list] of groups) {
    const slot = igSlotOf(key);
    list.sort((a, b) => igRank(b.slug, slot) - igRank(a.slug, slot));
    let open = !postedSlots.has(key);
    for (const q of list) {
      if (igRank(q.slug, slot) < 0) { out.push({ ...q, skip: `not the ${slot.key} Reel (3 a day: darshan remix, tathya, bhakt kahani; owner 21 Dec 2026)` }); continue; }
      const fest = festivalOf(q.slug);
      if (fest && postedFest.has(`${istDay(key)}|${fest}`)) { out.push({ ...q, skip: `the ${fest} post is already on Instagram today (one post a subject)` }); continue; }
      if (open && !igPaused(q.slug, now)) { out.push(q); open = false; if (fest) postedFest.add(`${istDay(key)}|${fest}`); continue; }
      out.push(igPaused(q.slug, now) ? q : { ...q, skip: 'another Reel took this Instagram slot (3 a day, owner 21 Dec 2026)' });
    }
  }
  return out.sort((a, b) => Boolean(a.skip) - Boolean(b.skip) || Date.parse(a.at) - Date.parse(b.at));
}

const festivalOfSlug = (slug) => {
  try { return String(JSON.parse(fs.readFileSync(path.join('story', 'published', `${slug}.json`), 'utf8')).festival || ''); } catch { return ''; }
};

async function flush({ log, dryRun }) {
  if (!configured()) return { status: 'not-configured' };
  if (!fs.existsSync(log)) return { status: 'ok', published: [] };
  const now = Date.now();
  const text = fs.readFileSync(log, 'utf8');
  const due = igDue(text, now, festivalOfSlug);
  const results = [];
  for (const q of due) {
    const late = Date.now() - Date.parse(q.at);
    let cell;
    if (late > FLUSH_LATE_MS) cell = `skipped (missed the ${q.at} slot by ${Math.round(late / 3600e3)} h)`;
    else if (igPaused(q.slug)) cell = `skipped (${IG_PAUSE_NOTE})`;
    else if (q.skip) cell = `skipped (${q.skip})`;
    else if (dryRun) cell = `dry-run (would publish at ${q.at})`;
    else {
      const specFile = path.join('story', 'published', `${q.slug}.json`);
      try {
        if (!fs.existsSync(specFile)) throw new Error(`${specFile} missing`);
        const wait = Date.parse(q.at) - Date.now();
        if (wait > 0) await sleep(wait);
        const qspec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
        const caption = captions(qspec).instagram;
        const dup = await orNull(igExisting(caption));
        const coverUrl = dup ? null : await reelCover({ slug: q.slug, queued: true });
        const reel = dup ? null : await igReel(caption, { videoUrl: `${env.MEDIA_URL}/m/${q.slug}.mp4`, ai: metaAiParam(qspec), trial: qspec.ig_trial || null, coverUrl });
        // the channel's own first comment: the caption's question, to start the conversation (owner, 21 Dec 2026;
        // the API cannot pin it: the owner pins it in the app)
        const asked = reel ? await igAsk(reel.id, captionQuestion(caption)) : false;
        cell = dup ? `${dup.url} (already posted, not repeated)` : `${reel.url}${qspec.ig_trial ? ` (trial reel, ${qspec.ig_trial})` : ''}${asked ? ' (question comment posted)' : ''}`;
      } catch (e) {
        cell = `error ${redact(e.message).slice(0, 160)}`;
      }
    }
    results.push({ slug: q.slug, at: q.at, instagram: cell });
    if (!dryRun) fs.appendFileSync(log, `- ${q.slug} | instagram: ${cell}`.replace(/\r?\n/g, ' ') + '\n');
  }
  return { status: results.some((r) => r.instagram.startsWith('error')) ? 'partial-failure' : 'ok', published: results };
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const dryRun = args.includes('--dry-run');
  const cmd = args[0];
  if (cmd === 'check') {
    if (!configured()) return { status: 'not-configured' };
    const page = await graph('GET', env.META_PAGE_ID, { fields: 'name,followers_count' });
    const ig = env.IG_USER_ID ? await graph('GET', env.IG_USER_ID, { fields: 'username,followers_count' }) : null;
    const limit = env.IG_USER_ID ? await graph('GET', `${env.IG_USER_ID}/content_publishing_limit`, { fields: 'quota_usage,config' }).catch(() => null) : null;
    return { status: 'ok', version: VERSION, page: { name: page.name, followers: page.followers_count }, instagram: ig && { username: ig.username, followers: ig.followers_count, published_24h: limit?.data?.[0]?.quota_usage } };
  }
  if (cmd === 'short' || cmd === 'long') {
    const video = opt('--video');
    const spec = JSON.parse(fs.readFileSync(opt('--scenes'), 'utf8'));
    if (!video || !fs.existsSync(video)) throw new Error(`video not found: ${video}`);
    const noFb = args.includes('--no-fb');
    if (cmd === 'short') return postShort({ video, spec, videoUrl: opt('--video-url'), publishAt: opt('--publish-at'), fbAt: opt('--fb-at'), igAt: opt('--ig-at'), noFb, dryRun });
    const meta = opt('--meta') ? JSON.parse(fs.readFileSync(opt('--meta'), 'utf8')) : {};
    return postLong({ video, spec, meta, thumbnail: opt('--thumbnail'), publishAt: opt('--publish-at'), noFb, dryRun });
  }
  if (cmd === 'flush') return flush({ log: opt('--log') || 'automation/published.md', dryRun });
  if (cmd === 'withhold') {
    if (!configured()) return { status: 'not-configured' };
    const facebook = await fbWithhold(opt('--fb-id'));
    return { status: facebook.moved ? 'ok' : 'partial-failure', facebook };
  }
  throw new Error('Usage: meta.mjs check | short ... | long ... | flush (see the header)');
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const r = await main();
    console.log(JSON.stringify(r));
    if (r.status === 'error' || r.status === 'partial-failure') process.exitCode = 1;
  } catch (e) {
    console.log(JSON.stringify({ status: 'error', error: redact(e.message) }));
    process.exitCode = 1;
  }
}
