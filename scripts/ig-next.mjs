// When is the next queued Instagram Reel due? Used by .github/workflows/ig-timer.yml (owner, 3 Dec 2026: "aaj instagram
// me post nahi gya"). Instagram has no scheduled publishing, so a Reel queued as "ig: pending <ISO>" in
// automation/published.md only went out on the next workflow trigger: nothing runs between ~03:10 and 09:13 IST, so the
// 06:00-08:30 IST morning Reels went out together at ~09:14 IST (2-4 h late, 30 Nov-3 Dec), and the 30 Nov Kaal Bhairav
// Jayanti and 1 Dec Kalbhairav Ashtami statuses (due at night) were over 6 h late and skipped. The timer sleeps until
// each due time and dispatches ig-flush.yml, which runs `meta.mjs flush` under the same lock as daily.yml's own
// instagram job.
//   node scripts/ig-next.mjs [--log automation/published.md] [--after <epoch seconds>]
// Prints one JSON line: { next, at, pending, tooLate }. next = epoch seconds of the earliest Reel still worth posting
// (due after --after, at most 6 h late), or null. tooLate = queued Reels over 6 h late (flush marks them skipped).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { igQueue } from './meta.mjs';

export const LATE_LIMIT_MS = 6 * 3600e3; // meta.mjs FLUSH_LATE_MS: flush skips a Reel missed by more than this

/** The next Reel to publish: earliest due time after `afterMs`, ignoring Reels flush would skip as too late. */
export function nextDue(text, { now = Date.now(), afterMs = 0 } = {}) {
  const queue = igQueue(text).map((q) => ({ ...q, t: Date.parse(q.at) })).filter((q) => Number.isFinite(q.t));
  const tooLate = queue.filter((q) => now - q.t > LATE_LIMIT_MS).length;
  const live = queue.filter((q) => now - q.t <= LATE_LIMIT_MS && q.t > afterMs).sort((a, b) => a.t - b.t);
  const first = live[0];
  return { next: first ? Math.floor(first.t / 1000) : null, at: first ? first.at : null, pending: live.length, tooLate };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const arg = (name, dflt) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : dflt; };
  const log = arg('--log', 'automation/published.md');
  const afterMs = Number(arg('--after', '0')) * 1000 || 0;
  const text = fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '';
  console.log(JSON.stringify(nextDue(text, { afterMs })));
}
