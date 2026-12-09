#!/usr/bin/env node
// Facebook reach check (owner, 9 Dec 2026: "Facebook reach lagbhag zero hai ... isko bhi solve karwao"). READ-ONLY: only
// GET calls to the Graph API, nothing is posted, edited or deleted. Prints markdown: the Page's own settings, the last
// Reels with their privacy / publish state / plays, and the Page's daily views, so we can tell whether zero plays come
// from our side (privacy, unpublished, scheduled-but-never-live) or from Facebook's side (distribution limit, which only
// the Page's "Account status" in the Professional dashboard shows). Run it with .github/workflows/fb-check.yml.
//   node scripts/fb-check.mjs [--reels 40] [--days 28]

const VERSION = process.env.META_API_VERSION || 'v27.0';
const API = `https://graph.facebook.com/${VERSION}`;
const TOKEN = process.env.META_PAGE_TOKEN || '';
const PAGE = process.env.META_PAGE_ID || '';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const REELS = Math.min(100, Number(arg('--reels', 40)) || 40);
const DAYS = Math.min(90, Number(arg('--days', 28)) || 28);
const redact = (s) => (TOKEN ? String(s ?? '').split(TOKEN).join('<token>') : String(s ?? ''));
const cell = (s) => redact(s).replace(/\s+/g, ' ').replace(/\|/g, '/').slice(0, 60);

async function get(endpoint, params = {}) {
  const q = new URLSearchParams({ ...params, access_token: TOKEN });
  const res = await fetch(`${API}/${endpoint}?${q}`, { signal: AbortSignal.timeout(60000) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(redact(`${endpoint}: ${json.error?.message || res.statusText} (code ${json.error?.code ?? res.status})`));
  return json;
}
// Ask for several fields/metrics at once; if Facebook refuses the set, ask for each one alone and keep what works.
async function tolerant(endpoint, key, list, extra = {}) {
  try { return { data: await get(endpoint, { [key]: list.join(','), ...extra }), refused: [] }; } catch {
    const out = key === 'fields' ? {} : { data: [] }; const refused = [];
    for (const one of list) {
      try {
        const r = await get(endpoint, { [key]: one, ...extra });
        if (key === 'fields') Object.assign(out, r); else out.data.push(...(r.data || []));
      } catch (e) { refused.push(`${one} (${e.message.replace(/^.*?: /, '')})`); }
    }
    return { data: out, refused };
  }
}
const metric = (rows, name) => {
  const m = (rows || []).find((r) => r.name === name);
  const v = m?.values?.[0]?.value;
  return typeof v === 'number' ? v : (v && typeof v === 'object' ? Object.values(v).reduce((a, b) => a + (Number(b) || 0), 0) : null);
};
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor((s.length - 1) / 2)] : 0; };

async function main() {
  if (!TOKEN || !PAGE) { console.log('> **Owner step:** META_PAGE_ID / META_PAGE_TOKEN secrets are missing.'); return; }
  const out = [`## Facebook reach check (${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC, Graph ${VERSION}, read-only)`, ''];

  // 1. The Page itself.
  const page = await tolerant(PAGE, 'fields', ['name', 'is_published', 'fan_count', 'followers_count', 'verification_status', 'category',
    'is_permanently_closed', 'is_unclaimed', 'has_transitioned_to_new_page_experience', 'is_eligible_for_branded_content', 'link']);
  out.push('### Page', '', '| Field | Value |', '| --- | --- |');
  for (const [k, v] of Object.entries(page.data)) if (k !== 'id') out.push(`| ${k} | ${cell(JSON.stringify(v))} |`);
  if (page.refused.length) out.push('', `Not readable: ${page.refused.map(cell).join('; ')}`);

  // 2. Recent Reels: privacy, publish state, plays.
  const reels = await tolerant(`${PAGE}/video_reels`, 'fields', ['id', 'description', 'created_time', 'published', 'privacy', 'status', 'permalink_url', 'length'], { limit: String(REELS) });
  const list = reels.data.data || [];
  const METRICS = ['fb_reels_total_plays', 'blue_reels_play_count', 'post_impressions_unique', 'post_video_avg_time_watched', 'post_video_followers'];
  const rows = []; const refusedM = new Set();
  for (const r of list) {
    const ins = await tolerant(`${r.id}/video_insights`, 'metric', METRICS);
    ins.refused.forEach((x) => refusedM.add(x.split(' (')[0]));
    rows.push({ r, plays: metric(ins.data.data, 'fb_reels_total_plays') ?? metric(ins.data.data, 'blue_reels_play_count'),
      reach: metric(ins.data.data, 'post_impressions_unique'), avg: metric(ins.data.data, 'post_video_avg_time_watched'), fol: metric(ins.data.data, 'post_video_followers') });
  }
  const plays = rows.map((x) => x.plays ?? 0);
  const privacy = {}; const phase = {};
  for (const { r } of rows) {
    const p = r.privacy?.value || r.privacy?.description || 'unknown'; privacy[p] = (privacy[p] || 0) + 1;
    const s = [r.published === false ? 'unpublished' : 'published', r.status?.video_status, r.status?.publishing_phase?.status, r.status?.publishing_phase?.publish_status].filter(Boolean).join('/');
    phase[s] = (phase[s] || 0) + 1;
  }
  out.push('', `### Last ${rows.length} Reels`, '',
    `Plays: total ${plays.reduce((a, b) => a + b, 0)}, median ${median(plays)}, max ${Math.max(0, ...plays)}; Reels with 0 plays: ${plays.filter((p) => !p).length} of ${plays.length}.`,
    `Privacy: ${Object.entries(privacy).map(([k, v]) => `${k} ${v}`).join(', ') || '-'}. State: ${Object.entries(phase).map(([k, v]) => `${k} ${v}`).join(', ') || '-'}.`,
    '', '| Created (UTC) | Plays | Reach | Avg watch ms | Followers gained | Privacy | State | Text |', '| --- | ---: | ---: | ---: | ---: | --- | --- | --- |');
  for (const { r, plays: p, reach, avg, fol } of rows) {
    const st = [r.published === false ? 'unpublished' : '', r.status?.video_status, r.status?.publishing_phase?.publish_status].filter(Boolean).join('/');
    out.push(`| ${String(r.created_time || '').slice(0, 16).replace('T', ' ')} | ${p ?? '-'} | ${reach ?? '-'} | ${avg ?? '-'} | ${fol ?? '-'} | ${cell(r.privacy?.value || '-')} | ${cell(st || '-')} | ${cell(r.description || '')} |`);
  }
  if (reels.refused.length) out.push('', `Reel fields not readable: ${reels.refused.map(cell).join('; ')}`);
  if (refusedM.size) out.push('', `Reel metrics not readable: ${[...refusedM].join(', ')}`);

  // 3. Page views per day.
  const until = Math.floor(Date.now() / 1000); const since = until - DAYS * 86400;
  const pm = await tolerant(`${PAGE}/insights`, 'metric', ['page_media_view', 'page_video_views', 'page_daily_follows_unique', 'page_impressions_unique'], { period: 'day', since: String(since), until: String(until) });
  const byDay = {};
  for (const m of pm.data.data || []) for (const v of m.values || []) {
    const d = String(v.end_time || '').slice(0, 10); byDay[d] ??= {};
    byDay[d][m.name] = typeof v.value === 'number' ? v.value : Object.values(v.value || {}).reduce((a, b) => a + (Number(b) || 0), 0);
  }
  const names = [...new Set((pm.data.data || []).map((m) => m.name))];
  out.push('', `### Page per day (last ${DAYS} days)`, '', `| Day | ${names.join(' | ')} |`, `| --- |${names.map(() => ' ---: |').join('')}`);
  for (const d of Object.keys(byDay).sort()) out.push(`| ${d} | ${names.map((n) => byDay[d][n] ?? '-').join(' | ')} |`);
  if (pm.refused.length) out.push('', `Page metrics not readable: ${pm.refused.map(cell).join('; ')}`);

  // 4. Last photo/text posts (are they public, do they get seen?).
  const posts = await tolerant(`${PAGE}/published_posts`, 'fields', ['id', 'created_time', 'is_published', 'privacy', 'status_type', 'message'], { limit: '10' });
  out.push('', '### Last 10 posts', '', '| Created (UTC) | Type | Privacy | Views | Text |', '| --- | --- | --- | ---: | --- |');
  for (const p of posts.data.data || []) {
    let views = '-';
    try { views = metric((await get(`${p.id}/insights`, { metric: 'post_media_view' })).data, 'post_media_view') ?? '-'; } catch { /* metric not offered for this post */ }
    out.push(`| ${String(p.created_time || '').slice(0, 16).replace('T', ' ')} | ${cell(p.status_type || '-')} | ${cell(p.privacy?.value || p.privacy?.description || '-')} | ${views} | ${cell(p.message || '')} |`);
  }
  console.log(out.join('\n'));
}

main().catch((e) => { console.log(`Failed: ${redact(e.message)}`); process.exitCode = 1; });
