#!/usr/bin/env node
// Which Instagram posts of automation/published.md are no longer on the account (owner, 23 Dec 2026: "jitne delete hue h
// sab flag hue the"): read-only, slugs and dates only, to see what the flagged ones had in common.
//   node scripts/ig-missing.mjs        Env: META_PAGE_TOKEN, IG_USER_ID (repo secrets)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const idOf = (url) => /instagram\.com\/(?:reel|p|tv)\/([\w-]+)/.exec(String(url || ''))?.[1] || null;
/** Map shortcode -> { slug, trial } of every Instagram post in published.md. */
export function postedOnInstagram(text) {
  const out = new Map();
  for (const line of String(text).split(/\r?\n/)) {
    const slug = /^- (\S+) \|/.exec(line)?.[1];
    if (!slug) continue;
    for (const m of line.matchAll(/(?:ig|instagram): (https:\/\/www\.instagram\.com\/\S+)( \(trial)?/g)) { const id = idOf(m[1]); if (id) out.set(id, { slug, trial: Boolean(m[2]) }); }
  }
  return out;
}
/** Counts per format and the missing slugs. */
export function compare(posted, live) {
  const by = {};
  const missing = [];
  for (const [id, p] of posted) {
    const kind = p.slug.replace(/^\d{4}-\d{2}-\d{2}-/, '').split('-')[0] + (p.trial ? ' (trial)' : '');
    by[kind] ??= { posted: 0, missing: 0 };
    by[kind].posted++;
    if (!live.has(id)) { by[kind].missing++; missing.push(p.slug + (p.trial ? ' (trial)' : '')); }
  }
  return { by, missing };
}

async function main() {
  const { META_PAGE_TOKEN: token, IG_USER_ID: ig } = process.env;
  if (!token || !ig) throw new Error('META_PAGE_TOKEN / IG_USER_ID missing');
  const live = new Set();
  let url = `https://graph.facebook.com/v21.0/${ig}/media?fields=permalink,timestamp&limit=100`;
  let oldest = '';
  for (let k = 0; url && k < 12; k++) {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const j = await r.json();
    if (!r.ok) throw new Error(`Instagram HTTP ${r.status}: ${String(j.error?.message || '').slice(0, 120)}`);
    for (const m of j.data || []) { const id = idOf(m.permalink); if (id) live.add(id); oldest = m.timestamp || oldest; }
    url = j.paging?.next ? j.paging.next.replace(/access_token=[^&]+&?/, '') : null;
  }
  const { by, missing } = compare(postedOnInstagram(fs.readFileSync('automation/published.md', 'utf8')), live);
  console.log(`live on the account: ${live.size}, oldest ${oldest.slice(0, 10)}`);
  for (const [k, v] of Object.entries(by).sort((a, b) => b[1].missing - a[1].missing)) console.log(`${k}: ${v.missing} missing of ${v.posted}`);
  console.log(`missing (${missing.length}):`);
  for (const s of missing) console.log(`  ${s}`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error(e.message.replace(/EAA\w+/g, '***')); process.exitCode = 1; });
