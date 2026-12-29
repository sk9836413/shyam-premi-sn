#!/usr/bin/env node
// Daily darshan series (owner, 30 Nov 2026: "Instagram, Facebook and YouTube teeno pe daily 1-1 video EXTRA jana chaiye,
// 3 series: 1 Teda Gela Dadi (Dhandhan Sati Dadi), 1 Khatu Shyam ji, 1 Rani Sati Dadi. Baki jo jaise chal rha h wo
// chalne do"): THREE EXTRA status-loop Shorts every day, one per series, each on YouTube + Facebook Reel + Instagram
// Reel. Nothing else in the plan changes: the daily Shorts cap (day-plan CAP, upload-guard DAILY_CAP), the other slots,
// times, Kaggle and Workers AI are untouched.
//   series            slot (upload-guard, own cap 1)  public (IST)  pictures
//   Khatu Shyam ji    shyamdaily                       06:30         the owner's REAL stills (footage/shyam-baba-pandal-darshan)
//   Rani Sati Dadi    ranisati                         08:30         AI bank brand/photo-bank/rani-sati-dadi (sanketik)
//   Dhandhan Dadi     dhandhan                         10:30         AI bank brand/photo-bank/dhandhan-sati-dadi (sanketik)
//   Khatu Shyam ji    shyamkripa / shyamvachan /       07:00 / 13:00 the owner's REAL stills, own offset (owner, 10 Dec 2026: in place of
//                     shyamsandhya                     / 21:00       the jab / kahani / YouTube vichar Shorts; SERIES_FROM 11 Dec 2026)
// Format = the channel's status loop (status-engine compose: 3 scenes x STATUS_HOLD, bold Hindi hook on frame 0, the
// darshan picture first, "स्टेटस पर लगाएं", the send line at the end), themes in status-themes.mjs DAILY_THEMES. Names,
// hooks, lines and pictures rotate by DAY number, so two consecutive days never share a title, a hook or a picture.
// No daily image generation and no Kaggle: the pictures are made once (the banks) or real. Soundtrack: no AI bhajan
// (`no_bhajan`: sati rule for the Dadi series; Khatu bhajans stay for the existing Khatu Shorts' 5-day rotation), the
// licence-checked music/library track (MUSIC_ENGINE) under the narration.
// Labels: the Dadi pictures carry "Chitra AI dwara banaye gaye hain (sanketik)" (description, Instagram caption; fb.mjs
// adds it on Facebook); the all-real Khatu Short says "Chitra: asli darshan, koi AI chitra nahi" with the pandal credit
// (never "Khatu mandir"). Sati-temple rules on both Dadi series (scripts/validate.mjs): darshan, temple and bhakti only,
// the legend only as a neutral "मान्यता", never the act, a mela / yatra / procession / amavasya, praise or fire; no Amazon
// link (scripts/amazon.mjs); comment replies keep their fixed neutral sati rule (scripts/comments.mjs). Owner, 30 Nov
// 2026: NO Sati Nivaran Adhiniyam 1987 disclaimer on these daily Dadi Shorts (so they never mention the practice at all).
// Times: DAILY_DARSHAN_AT. Made by .github/workflows/daily-darshan.yml, which daily.yml calls on every trigger: from
// 17:00 IST tomorrow's three (rendered the evening before, YouTube publishAt). CATCH-UP (owner, 1 Dec 2026: a missed
// video goes out the same day): every run on the day first makes today's missing ones (not in log.md); one whose time
// has passed is published at once (dueSeries `catchup`), one still ahead keeps its time. The upload-guard claim and the
// cap of 1 per series still apply. A catch-up or a failed series writes one line to the run summary and to
// automation/growth.md "## Daily darshan series" (addNotice; the repo's owner report, no new secret).
//
//   node scripts/daily-darshan.mjs due [--day D] [--now] [--series S] [--dry] [--out items.tsv]   what to make now
//        (one TSV line per Short: slot, day, at, publish_at (empty = publish now), catchup (1 or empty); GITHUB_OUTPUT count=)
//   node scripts/daily-darshan.mjs notice --line "..." [--key K]   one owner notice line into automation/growth.md
//   node scripts/daily-darshan.mjs spec --slot S --day D --out <dir>/<slug>.json   the spec (picture paths relative to it)
//   node scripts/daily-darshan.mjs plan [--from D] [--days N]   titles and pictures per day (dry overview)
import { ONE_FROM } from './one-a-day.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DARSHAN_SLOTS } from './upload-guard.mjs';
import { COMMENT_PILL, STATUS_HOLD, compose, dayTitle } from './status-engine.mjs';
import { DAILY_THEMES, SPECIAL_THEMES } from './status-themes.mjs';
import { KHATU_DARSHAN_PROMPT, relStill, shyamStills } from './shyam-darshan.mjs';
import { workersFlux } from './flux.mjs';
import { verifiedFlux } from './deity-check.mjs';
import { workersAiAllowance } from './resource-budget.mjs';
import { creditLine } from './real-photos.mjs';

export const DAILY_DARSHAN_FROM = '2026-12-01';
// PAUSE (owner, 18 Dec 2026: "daily post me format or image repeat karna band karo, wo flag ho rahe hain duplicate content
// me, Shyam Baba or Rani Sati wale, jisse account suspend ho gaya tha"; the owner deleted that day's videos). From this
// day on no daily darshan Short and no special is made, catch-ups included, until the series are rebuilt with real
// variety and the owner switches them back on (set it to '' then). dueSeries({ pausedFrom: '' }) ignores it (tests).
// Off again since Plan A (below, owner 18 Dec 2026), whose picture rule makes nothing until fresh pictures exist.
export const DAILY_DARSHAN_PAUSED_FROM = ONE_FROM; // one video a day (one-a-day.mjs)

// PLAN A (owner, 18 Dec 2026: "Plan A: kam aur alag"), for days from PLAN_A_FROM:
// - Fewer: Khatu Shyam ji ONE Short a day (shyamdaily, 06:30; shyamkripa / shyamvachan / shyamsandhya stop), Rani Sati
//   Dadi on Tuesday and Friday, Dhandhan Dadi on Wednesday and Saturday (DARSHAN_WEEKDAYS, IST, 0 = Sunday).
// - No repeated picture: a Short never uses a picture that any Short of the same group (the Khatu series together, each
//   Dadi series on its own) used in the last PIC_GAP_DAYS days. When the bank has too few fresh pictures the day is
//   skipped (a warning in the run summary asks for new photos): never a repeat.
// - Different look: the overlay colours (LOOKS, story/status-overlays.mjs) and the scene motions rotate by day; the
//   Khatu Short draws its title, hooks and lines from all four Khatu themes (20 hooks), so text repeats only after weeks.
export const PLAN_A_FROM = '2026-12-19';
export const DARSHAN_WEEKDAYS = { shyamdaily: [0, 1, 2, 3, 4, 5, 6], ranisati: [2, 5], dhandhan: [3, 6] };
export const PIC_GAP_DAYS = 3650; // never again (owner, 23 Dec 2026: "koi photo repeat nahi karni h"); 30 days before
export const LOOKS = ['gold', 'chandan', 'neel', 'kesar'];
export const MOTION_SETS = [['in', 'pan', 'out'], ['out', 'in', 'pan'], ['pan', 'out', 'in'], ['in', 'out', 'pan']];
// AI TOP-UP (owner, 18 Dec 2026: "fresh pictures na hon to ai se image banwa lo"): when the next TOPUP_LOOKAHEAD days of
// Plan A need more fresh pictures than a group has, `topup` (the daily-darshan job, before `due`) makes new Workers AI
// FLUX pictures into the series' bank (topup-*.jpg + .json { ai, series, role, prompt, made }), at most
// DARSHAN_TOPUP_PER_DAY a day and within resource-budget's allowance for slot `darshan` (0 until the day's evening
// darshan is logged, so the evening and festival Shorts keep their neurons). Every prompt is a varied scene (time of day,
// flowers, framing), never a copy of an earlier picture; Khatu Shyam ji only in the SHEESH darshan prompt, the Dadi
// series never an idol, a human figure or fire. AI pictures carry the AI (sanketik) picture line like the Dadi banks.
export const DARSHAN_TOPUP_PER_DAY = 6;
// With Kaggle (secret KAGGLE_API_TOKEN and DARSHAN_KAGGLE=1; one account for the channel since 23 Dec 2026, owner) the pictures
// are made on its GPU first (animate/frames.mjs, kernel sps-frames-darshan, FLUX klein / schnell) and Workers AI only
// makes what Kaggle did not, within the budget allowance; no neurons used means a higher daily cap.
export const DARSHAN_TOPUP_PER_DAY_KAGGLE = 12;
export const TOPUP_LOOKAHEAD = 3;
export const TOPUP_DIR = { shyamdaily: 'khatu-darshan', ranisati: 'rani-sati-dadi', dhandhan: 'dhandhan-sati-dadi' };
// pictures a Short needs per role (Khatu: 1 real darshan face + 2 darbar / jyot pictures; Dadi: 1 darshan lead + 2 temple
// pictures). Owner check of the first top-up, 18 Dec 2026: the AI drew Khatu Shyam ji with neck and chest (never: SHEESH
// only) and a full Krishna figure into a Dhandhan picture. So AI makes only pictures WITHOUT any figure (AI_ROLES): never
// Khatu Shyam ji's face (the owner's real stills only) and never Dhandhan Dadi's mukh; Rani Sati's lead is the adorned
// trishul (no face), so it may be AI. Every top-up picture must pass figureGate (no person, deity, idol, statue, face).
export const ROLE_NEED = { shyamdaily: { face: 1, other: 2 }, ranisati: { lead: 1, rest: 2 }, dhandhan: { lead: 1, rest: 2 } };
export const AI_ROLES = { shyamdaily: ['other'], ranisati: ['lead', 'rest'], dhandhan: ['rest'] };
// The daily remix (REMIX_FROM) takes ONE picture of each group a day: the top-up keeps one AI-makeable role topped up.
export const REMIX_NEED = { shyamdaily: { other: 1 }, ranisati: { lead: 1 }, dhandhan: { rest: 1 } };
const NO_FIGURE = 'no people, no person, no god or goddess figure, no Krishna, no deity, no idol, no murti, no statue, no bust, no face, no text';
const VARY = {
  time: ['at dawn in soft golden sunrise light', 'in the warm glow of the evening aarti', 'at night lit only by small brass diyas', 'in bright clear morning light', 'in gentle afternoon light through a carved window'],
  flowers: ['with orange marigold garlands', 'with red rose petals scattered around', 'with strings of white jasmine', 'with yellow and orange genda flowers', 'with mixed red and yellow rose petals'],
  frame: ['close-up view', 'wide view', 'slightly low angle view', 'soft depth of field, centred composition', 'symmetrical frontal view'],
};
const KHATU_OTHER = [
  'A glowing akhand jyot brass lamp in a Shyam Baba darbar, a silver and gold carved backdrop softly blurred behind it, no deity figure, no people',
  'Saffron and blue Shyam nishan flags with a small peacock feather tied on top, leaning on a decorated temple wall, no people, no deity figure',
  'A brass puja thali with a lit diya, kumkum, rice, a coconut, rose and marigold flowers on a red cloth in front of a carved silver darbar, no deity figure, no people',
  'A carved silver and gold darbar canopy hung with heavy rose and marigold garlands and small hanging bells, the centre softly out of focus, no deity figure, no people',
  'Rows of small clay diyas glowing on white marble temple steps with flower rangoli, no people, no deity figure',
];
const hashStr = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const pickOf = (list, seed) => list[hashStr(seed) % list.length];
/** A varied prompt for one new picture of a series' role (deterministic by seed). */
export function topupPrompt(slot, role, seed) {
  const vary = `${pickOf(VARY.time, `${seed}t`)}, ${pickOf(VARY.flowers, `${seed}f`)}, ${pickOf(VARY.frame, `${seed}c`)}`;
  if (slot === 'shyamdaily') {
    if (role === 'face') throw new Error('Khatu Shyam ji darshan faces are never AI top-ups (the owner\'s real stills only)');
    return `${pickOf(KHATU_OTHER, `${seed}o`)}, ${vary}; ${NO_FIGURE}`;
  }
  const t = DAILY_THEMES[SERIES[slot]];
  const base = pickOf(role === 'lead' ? t.pictures.lead : t.pictures.rest, `${seed}b`).prompt;
  return `${base}, ${vary}; no idol, no statue, no human figure, no fire beyond small diyas, ${NO_FIGURE}`;
}

/** The AI top-up pictures of a series ([{ kind: 'bank', file, dir, role, prompt }], sorted by name). */
export function topupPicturesFor(slot, root = ROOT) {
  const dirName = TOPUP_DIR[slot];
  const dir = dirName && path.join(root, 'brand', 'photo-bank', dirName);
  if (!dir || !fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^topup-.*\.jpg$/i.test(f)).sort().flatMap((f) => {
    try {
      const m = JSON.parse(fs.readFileSync(path.join(dir, f.replace(/\.jpg$/i, '.json')), 'utf8'));
      return m.ai === true && m.series === slot && !m.withdrawn ? [{ kind: 'bank', file: f.replace(/\.jpg$/i, ''), dir: dirName, role: m.role, prompt: m.prompt }] : [];
    } catch { return []; }
  });
}

/** What the next TOPUP_LOOKAHEAD days lack: [{ slot, role, day }] in day order (one entry per missing picture). */
export function topupWants(today, { root = ROOT, used = (slot, d) => usedPictures(slot, d, { root }), pools = (slot) => rolePools(slot, root) } = {}) {
  const wants = [];
  for (const slot of Object.keys(ROLE_NEED)) {
    const days = Array.from({ length: TOPUP_LOOKAHEAD }, (_, i) => addDays(today, i + 1))
      .filter((d) => d >= PLAN_A_FROM && (onPlanA(slot, d) || (d >= REMIX_FROM && REMIX_PARTS.includes(slot))));
    if (!days.length) continue;
    // remix days need one AI-makeable picture of each group a day (REMIX_NEED); the series days their full trio
    const need = days[0] >= REMIX_FROM ? REMIX_NEED[slot] : ROLE_NEED[slot];
    const u = used(slot, days[0]);
    const pool = pools(slot);
    // the days a role AI cannot make (Khatu's face, Dhandhan's mukh) can still fill: no AI pictures for days beyond them
    const fill = Math.min(days.length, ...Object.entries(need).filter(([r]) => !AI_ROLES[slot].includes(r))
      .map(([r, per]) => Math.floor((pool[r] || []).filter((n) => !u.has(n)).length / per)));
    days.splice(fill);
    if (!days.length) continue;
    for (const [role, per] of Object.entries(need)) {
      if (!AI_ROLES[slot].includes(role)) continue;
      const fresh = (pool[role] || []).filter((n) => !u.has(n)).length;
      const missing = per * days.length - fresh;
      for (let i = 0; i < missing; i++) wants.push({ slot, role, day: days[Math.min(days.length - 1, Math.floor(i / per))] });
    }
  }
  return wants.sort((a, b) => a.day.localeCompare(b.day) || a.slot.localeCompare(b.slot));
}

/** The picture names of each role a series can use (real stills / photos, the banks, the AI top-ups). */
export function rolePools(slot, root = ROOT) {
  const extra = topupPicturesFor(slot, root);
  const names = (role) => extra.filter((p) => p.role === role).map((p) => p.file);
  if (slot === 'shyamdaily') {
    const list = shyamStills({ face: false });
    return { face: [...list.filter((x) => x.deity_face).map((s) => picName(relStill(s))), ...names('face')], other: [...list.filter((x) => !x.deity_face).map((s) => picName(relStill(s))), ...names('other')] };
  }
  const t = DAILY_THEMES[SERIES[slot]];
  return { lead: [...realPhotosFor(t.temple, root).map((p) => p.name), ...t.pictures.lead.map((p) => picName(p.file)), ...ownerBankFor(t.bank, root).map((p) => p.file), ...names('lead')],
    rest: [...t.pictures.rest.map((p) => picName(p.file)), ...names('rest')] };
}

/**
 * Vision gate for every top-up picture (Gemini, the deity check's models): kept only when it shows no person (hands
 * allowed), no god / goddess figure, idol, murti, statue or bust, no face of any kind and no text. No key or no answer =
 * NOT kept (fail closed). { ok, why }.
 */
export const GATE_MODELS = (env = process.env) => String(env.SPS_VISION_MODELS || 'gemini-3.5-flash,gemini-3.8-flash,gemini-3.6-flash,gemini-flash-latest,gemini-3.5-flash-lite').split(',').map((m) => m.trim()).filter(Boolean);
export const GATE_ASK = 'Look at this picture carefully. Answer only JSON: {"person": true/false, "deity_or_idol": true/false, "face": true/false, "text": true/false, "what": "a few words"}. '
  + 'person = any human or human body (hands or folded hands alone do NOT count). deity_or_idol = any god or goddess figure, idol, murti, statue, bust, sculpted or painted figure, even small or in the background. '
  + 'face = any face at all (human, deity, statue, painting, mask). text = any letters or writing.';
export const gateVerdict = (a) => (a && typeof a === 'object' ? (a.person || a.deity_or_idol || a.face || a.text ? { ok: false, why: `shows ${['person', 'deity_or_idol', 'face', 'text'].filter((k) => a[k]).join(', ')}: ${String(a.what || '').slice(0, 80)}` } : { ok: true, why: String(a.what || '').slice(0, 80) }) : { ok: false, why: 'no answer' });
export async function figureGate(file, { env = process.env, fetchImpl = fetch } = {}) {
  const key = env.GEMINI_API_KEY;
  if (!key) return { ok: false, why: 'no GEMINI_API_KEY (not kept)' };
  const data = fs.readFileSync(file).toString('base64');
  let last = 'no model';
  for (const model of GATE_MODELS(env)) {
    try {
      const res = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, signal: AbortSignal.timeout(90e3),
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: GATE_ASK }, { inline_data: { mime_type: 'image/jpeg', data } }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0 } }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { last = `${model}: HTTP ${res.status}`; continue; }
      const text = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
      return { ...gateVerdict(JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1))), model };
    } catch (e) { last = `${model}: ${String(e.message).slice(0, 80)}`; }
  }
  return { ok: false, why: `vision check failed (${last}); not kept` };
}
const dropPicture = (file) => { for (const f of [file, `${file}.check.json`, file.replace(/\.jpg$/i, '.json')]) fs.rmSync(f, { force: true }); };

/** Makes the missing pictures (Workers AI), at most the day's cap and the budget allowance. */
export async function topup({ now = Date.now(), root = ROOT, log = console.log, env = process.env, gate = figureGate } = {}) {
  const today = new Date(now + IST).toISOString().slice(0, 10);
  const allowance = workersAiAllowance('darshan', { log: read(path.join(root, 'automation', 'log.md')), now });
  const madeToday = Object.keys(TOPUP_DIR).flatMap((s) => topupPicturesFor(s, root)).filter((p) => p.file.startsWith(`topup-${today}-`)).length;
  const kaggle = env.DARSHAN_KAGGLE === '1' && Boolean(env.KAGGLE_API_TOKEN);
  let left = kaggle ? DARSHAN_TOPUP_PER_DAY_KAGGLE - madeToday : Math.min(allowance.max, DARSHAN_TOPUP_PER_DAY - madeToday);
  const wants = topupWants(today, { root });
  const made = [];
  if (!wants.length) { log('darshan topup: enough fresh pictures for the next days'); return { made }; }
  if (kaggle && left > 0) {
    const { ensureImages } = await import('../animate/frames.mjs');
    const jobs = wants.slice(0, left).map((w, i) => {
      const name = `topup-${today}-${w.slot}-${w.role}-${String(madeToday + i + 1).padStart(2, '0')}`;
      const dir = path.join(root, 'brand', 'photo-bank', TOPUP_DIR[w.slot]);
      fs.mkdirSync(dir, { recursive: true });
      return { id: name, out: path.join(dir, `${name}.jpg`), prompt: topupPrompt(w.slot, w.role, name), w: 1024, h: 1024, want: w, dir: TOPUP_DIR[w.slot], name };
    });
    let ledger = {};
    try {
      ledger = await ensureImages(jobs, { kaggleFirst: true, workersAfter: allowance.max > 0, allowance: allowance.max, slot: 'darshan', waitMin: 40, log });
    } catch (e) { log(`darshan topup: Kaggle / Workers AI failed: ${String(e.message).slice(0, 200)}`); }
    for (const j of jobs) {
      if (!fs.existsSync(j.out)) continue;
      const g = await gate(j.out, { env });
      if (!g.ok) { dropPicture(j.out); log(`darshan topup ${j.name}: not kept (${g.why})`); continue; }
      fs.writeFileSync(path.join(path.dirname(j.out), `${j.name}.json`), `${JSON.stringify({ ai: true, source: `${j.source || 'kaggle'} (daily darshan Plan A top-up)`, series: j.want.slot, role: j.want.role, prompt: j.prompt, made: today }, null, 2)}\n`);
      made.push(`${j.dir}/${j.name}.jpg`);
    }
    log(`darshan topup (Kaggle first): made ${made.length} of ${wants.length} wanted (kaggle ${ledger.kaggle || 0}, workers-ai ${ledger.workers_ai || 0})`);
    return { made, wanted: wants.length, kaggle: ledger.kaggle || 0, workers_ai: ledger.workers_ai || 0 };
  }
  if (left <= 0) { log(`darshan topup: ${wants.length} picture(s) wanted, none made now (${madeToday} made today; ${allowance.why})`); return { made, wanted: wants.length }; }
  for (const w of wants) {
    if (left <= 0) break;
    const dir = path.join(root, 'brand', 'photo-bank', TOPUP_DIR[w.slot]);
    fs.mkdirSync(dir, { recursive: true });
    const name = `topup-${today}-${w.slot}-${w.role}-${String(madeToday + made.length + 1).padStart(2, '0')}`;
    const prompt = topupPrompt(w.slot, w.role, name);
    try {
      const got = await verifiedFlux(prompt, { flux: (p, o) => workersFlux(p, { ...o, steps: 8, url: env.MEDIA_URL, token: env.MEDIA_TOKEN }), w: 1024, h: 1024, log: (m) => log(`flux: ${m}`) });
      if (got.check?.checked && !got.check.ok) { log(`darshan topup ${name}: not kept (deity check: ${got.check.problems.join('; ')})`); left--; continue; }
      fs.writeFileSync(path.join(dir, `${name}.jpg`), got.image);
      const g = await gate(path.join(dir, `${name}.jpg`), { env });
      if (!g.ok) { dropPicture(path.join(dir, `${name}.jpg`)); log(`darshan topup ${name}: not kept (${g.why})`); left--; continue; }
      fs.writeFileSync(path.join(dir, `${name}.json`), `${JSON.stringify({ ai: true, source: `workers-ai ${got.model === 'klein' ? 'flux-2-klein-4b' : 'flux-1-schnell'} (media Worker /ai/flux), daily darshan Plan A top-up`, series: w.slot, role: w.role, prompt, made: today }, null, 2)}\n`);
      made.push(`${TOPUP_DIR[w.slot]}/${name}.jpg`);
      left--;
    } catch (e) {
      log(`darshan topup ${name}: ${String(e.message).replace(/Bearer \S+/g, 'Bearer ***')}`);
      break; // usually the day's neurons: stop for today
    }
  }
  log(`darshan topup: made ${made.length} of ${wants.length} wanted (${made.join(', ') || 'none'})`);
  return { made, wanted: wants.length };
}

const weekday = (date) => new Date(`${date}T12:00:00Z`).getUTCDay();
// REMIX (owner, 21 Dec 2026: "sabhi mila ke remix me karo", "roz 1 remix"): from REMIX_FROM ONE daily darshan Short
// (slot darshanremix, 06:30) with one picture of each: Khatu Shyam ji (the owner's real stills), Rani Sati Dadi and
// Dhandhan Dadi, in place of the three series' own Shorts. Plan A's rules stay: no picture used in the last
// PIC_GAP_DAYS days by its group (the remix counts for every group), the look and motions rotate, the sati-temple rules
// (no channel ask, no Amazon, AI label) apply because two of the three are sati temples.
export const REMIX_SLOT = 'darshanremix';
export const REMIX_FROM = '2026-12-22';
export const REMIX_PARTS = ['shyamdaily', 'ranisati', 'dhandhan'];
export const onPlanA = (slot, date) => {
  if (date >= REMIX_FROM) return slot === REMIX_SLOT;
  if (slot === REMIX_SLOT) return false;
  return (DARSHAN_WEEKDAYS[slot] || []).includes(weekday(date));
};
// Public times (IST). One place to change them.
export const DAILY_DARSHAN_AT = { shyamdaily: '06:30', shyamkripa: '07:00', ranisati: '08:30', dhandhan: '10:30', shyamvachan: '13:00', shyamsandhya: '21:00', darshanremix: '06:30' };
export const SERIES = {
  shyamdaily: 'daily-khatu-shyam', shyamkripa: 'daily-khatu-kripa', ranisati: 'daily-rani-sati-dadi', dhandhan: 'daily-dhandhan-sati-dadi',
  shyamvachan: 'daily-khatu-vachan', shyamsandhya: 'daily-khatu-sandhya', darshanremix: 'daily-darshan-remix',
};
// The three more Khatu Shyam ji series (owner, 10 Dec 2026: "Haan, badal do"; status-themes.mjs, above DAILY_THEMES'
// additions): in place of the jab (08:00), kahani (13:00) and YouTube vichar (09:00) Shorts, which stop after 10 Dec 2026.
// A series is made from its SERIES_FROM day (never a catch-up of a day before it).
export const SERIES_FROM = { shyamkripa: '2026-12-11', shyamvachan: '2026-12-11', shyamsandhya: '2026-12-11' };
// The Khatu Shyam ji series (the subscribe and comment pills; never the two Sati Dadi series).
export const KHATU_SLOTS = ['shyamdaily', 'shyamkripa', 'shyamvachan', 'shyamsandhya'];
export const EVENING_FROM_H = 17; // from 17:00 IST a run makes TOMORROW's three
export const LEAD_MIN = 20; // scheduled only while its time is this far ahead (render + upload ~5-10 min); else made now
export const AI_PICS_LINE = 'Chitra AI dwara banaye gaye hain (sanketik).';
// Subscribe pill of the middle scene (status-engine SUB_PILL, owner 5 Dec 2026): the Khatu Shyam ji series only.
// The two Sati Dadi series carry no channel ask (sati-temple rules: darshan and bhakti only, nothing that promotes).
export const DARSHAN_SUB_PILL = 'रोज़ बाबा के दर्शन 🔔 सब्सक्राइब करें';
export const subPillFor = (series) => (KHATU_SLOTS.includes(series) ? DARSHAN_SUB_PILL : null);
// Comment pill of the last scene (status-engine COMMENT_PILL, owner 5 Dec 2026): the Khatu Shyam ji series only.
export const commentPillFor = (series) => (KHATU_SLOTS.includes(series) ? COMMENT_PILL : null);
// Festival SPECIALS (owner, 1 Dec 2026: "kal Rani Sati Dadi ka shaadi ka din hai, utsav hoga, log status bhajan video
// khojenge" and "rani sati wala aaj post hoga tab kal views aayenge"): extra status loops of a series for one utsav,
// public BEFORE and on the day so search finds them (status-themes.mjs SPECIAL_THEMES, variant k). They use the
// ordinary Short slots (eve / statusday / status on their public day), so they count against the daily Shorts cap
// (upload-guard DAILY_CAP), never against the series' own cap of 1, and the upload-guard claim stops a second copy.
// dueSeries adds them like the series (catch-up when the time has passed; --now publishes at once).
export const SPECIALS = [
  { theme: 'rani-sati-vivah-utsav', series: 'ranisati', festival: '2026-12-02', items: [
    { slot: 'eve', day: '2026-12-01', at: '22:30', k: 0 },
    { slot: 'statusday', day: '2026-12-01', at: '23:00', k: 1 },
    { slot: 'status', day: '2026-12-02', at: '05:30', k: 2 },
  ] },
];
/** The special of slot + public day, or null: { ...item, theme, series, festival }. */
export const specialFor = (slot, day, specials = SPECIALS) => {
  for (const sp of specials) for (const it of sp.items) if (it.slot === slot && it.day === day) return { ...it, theme: sp.theme, series: sp.series, festival: sp.festival };
  return null;
};
export const REAL_PICS_LINE = 'Chitra: asli darshan, koi AI chitra nahi.';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IST = 5.5 * 3600e3;
const dayNo = (date) => Math.round(Date.parse(`${date}T00:00:00Z`) / 864e5);
const addDays = (date, n) => new Date(Date.parse(`${date}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const noEmoji = (t) => String(t).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };
const posix = (p) => p.split(path.sep).join('/');

/**
 * What to make in this run: { day, days, now_ist, items: [{ slot, theme, day, at, publish_at, catchup? }], skipped }.
 * Days: the given one, else TODAY, plus TOMORROW from EVENING_FROM_H IST (today's first). A slot already in log.md
 * ("<day> | <slot> |") is skipped. CATCH-UP (owner, 1 Dec 2026: "aaj ka video kyo nahi gaya" -> a missed video goes
 * out the same day): today's Short whose time has passed (or is under LEAD_MIN ahead) and is not in log.md is made now
 * and published at once (publish_at '', catchup: true); the upload-guard claim and the cap of 1 per series still
 * apply, so it can never double-post. A past day is never made. publishNow = every missing one at once; dry = every
 * series of the day at its planned time (a test render: nothing is uploaded or logged).
 */
export function dueSeries({ now = Date.now(), day = '', log = '', series = '', publishNow = false, dry = false, specials = SPECIALS, pausedFrom = DAILY_DARSHAN_PAUSED_FROM, fresh = null } = {}) {
  const ist = new Date(now + IST).toISOString();
  const today = ist.slice(0, 10);
  const days = day ? [day] : Number(ist.slice(11, 13)) >= EVENING_FROM_H ? [today, addDays(today, 1)] : [today];
  const res = { day: days[days.length - 1], days, now_ist: ist.slice(0, 16), items: [], skipped: [], nofresh: [] };
  for (const date of days) {
    if (date < DAILY_DARSHAN_FROM) { res.skipped.push(`${date}: the daily darshan series start on ${DAILY_DARSHAN_FROM}`); continue; }
    if (date < today && !dry) { res.skipped.push(`${date}: a past day is never made`); continue; }
    if (pausedFrom && date >= pausedFrom) { res.skipped.push(`${date}: daily darshan series paused from ${pausedFrom} (owner: repeated format and pictures)`); continue; }
    for (const slot of DARSHAN_SLOTS) {
      if (series && ![slot, SERIES[slot]].includes(series)) continue;
      if (slot === REMIX_SLOT && date < REMIX_FROM) continue; // the remix starts on REMIX_FROM
      if (SERIES_FROM[slot] && date < SERIES_FROM[slot]) { res.skipped.push(`${date} ${slot}: this series starts on ${SERIES_FROM[slot]}`); continue; }
      if (date >= PLAN_A_FROM && !onPlanA(slot, date)) { res.skipped.push(`${date} ${slot}: not one of its Plan A days`); continue; }
      const at = DAILY_DARSHAN_AT[slot];
      const item = { slot, theme: SERIES[slot], day: date, at, publish_at: `${date}T${at}` };
      if (dry) { res.items.push(item); continue; }
      if (new RegExp(`^${date} \\| ${slot} \\|`, 'm').test(log)) { res.skipped.push(`${date} ${slot}: already in log.md`); continue; }
      if (date >= PLAN_A_FROM && fresh && !fresh(slot, date)) {
        res.skipped.push(`${date} ${slot}: too few pictures unused in the last ${PIC_GAP_DAYS} days (new photos needed; no repeat)`);
        res.nofresh.push(`${date} ${slot}`);
        continue;
      }
      if (publishNow) item.publish_at = '';
      else if (Date.parse(`${date}T${at}:00+05:30`) - now < LEAD_MIN * 60e3) Object.assign(item, { publish_at: '', catchup: true });
      res.items.push(item);
    }
    for (const sp of specials) {
      if (series && ![sp.series, SERIES[sp.series], sp.theme, 'special'].includes(series)) continue;
      for (const it of sp.items.filter((x) => x.day === date)) {
        const item = { slot: it.slot, theme: sp.theme, day: date, at: it.at, publish_at: `${date}T${it.at}` };
        if (dry) { res.items.push(item); continue; }
        if (new RegExp(`^${date} \\| ${it.slot} \\|`, 'm').test(log)) { res.skipped.push(`${date} ${it.slot} (${sp.theme}): already in log.md`); continue; }
        if (publishNow) item.publish_at = '';
        else if (Date.parse(`${date}T${it.at}:00+05:30`) - now < LEAD_MIN * 60e3) Object.assign(item, { publish_at: '', catchup: true });
        res.items.push(item);
      }
    }
  }
  return res;
}

/** growth.md with one owner notice line under "## Daily darshan series" (made at the end of the file when missing;
 *  newest first, at most 40 lines). key: a line already holding it is not repeated (one failure notice per day+slot). */
export const NOTICE_HEADING = '## Daily darshan series';
export function addNotice(md, line, key = '') {
  const text = String(md || '').replace(/\r\n/g, '\n');
  const at = text.indexOf(`\n${NOTICE_HEADING}\n`);
  if (at < 0) return `${text.trimEnd()}\n\n${NOTICE_HEADING}\n\nMissed or failed daily darshan Shorts (scripts/daily-darshan.mjs; newest first).\n\n- ${line}\n`;
  const start = at + NOTICE_HEADING.length + 2; // just after the heading line
  const next = text.indexOf('\n## ', start);
  const end = next < 0 ? text.length : next + 1;
  const lines = text.slice(start, end).split('\n');
  const items = lines.filter((l) => l.startsWith('- '));
  if (key && items.some((l) => l.includes(key))) return text;
  const intro = lines.filter((l) => l.trim() && !l.startsWith('- '));
  const section = `\n${intro.length ? `${intro.join('\n')}\n\n` : ''}${[`- ${line}`, ...items.slice(0, 39)].join('\n')}\n${next < 0 ? '' : '\n'}`;
  return `${text.slice(0, start)}${section}${text.slice(end)}`;
}

/** The 3 pictures of day n: { kind: 'still' | 'bank', ... } x 3 (frame 0 = a darshan picture). Consecutive days share none. */
/**
 * REAL photos of a Dadi series' temple (owner, 1 Dec 2026: "real photo ... ranisati series"): footage/<temple>/*.jpg
 * whose licence.json says ai: false, licence "own" (the inbox's camera originals, scripts/inbox.mjs) or "owner-sent"
 * (the photos the owner mailed on 1 Dec 2026), and not "withdrawn". [{ file, name, lic }], sorted by name.
 */
export function realPhotosFor(temple, root = ROOT) {
  const dir = path.join(root, 'footage', String(temple || ''));
  if (!temple || !fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f)).sort().flatMap((f) => {
    const side = path.join(dir, f.replace(/\.jpe?g$/i, '.licence.json'));
    let lic;
    try { lic = JSON.parse(fs.readFileSync(side, 'utf8')); } catch { return []; }
    if (lic.ai !== false || lic.withdrawn || !/^(own|owner-sent)$/i.test(String(lic.licence || ''))) return [];
    return [{ file: path.join(dir, f), name: f.replace(/\.jpe?g$/i, ''), lic }];
  });
}

/**
 * The pictures the owner mailed for a Dadi series without camera EXIF (scripts/inbox.mjs trust mode, owner 3 Dec 2026:
 * "me jo photo bhejunga usme kuch janch nahi karna"): brand/photo-bank/<bank>/owner-*.jpg with source "owner-sent".
 * They join the darshan (lead) rotation and keep the AI label (sanketik). [{ file, owner: true }], sorted by name.
 */
export function ownerBankFor(bank, root = ROOT) {
  const dir = path.join(root, 'brand', 'photo-bank', String(bank || ''));
  if (!bank || !fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^owner-.*\.jpe?g$/i.test(f)).sort().flatMap((f) => {
    try {
      const m = JSON.parse(fs.readFileSync(path.join(dir, f.replace(/\.jpe?g$/i, '.json')), 'utf8'));
      return m.source === 'owner-sent' && !m.withdrawn ? [{ file: f.replace(/\.jpe?g$/i, ''), owner: true }] : [];
    } catch { return []; }
  });
}

export function picturesFor(t, n, { stills, real = [], own = [], recent = [] } = {}) {
  if (t.real === 'shyam') {
    const list = stills || shyamStills({ face: false });
    // face stills interleaved by shringar (safed / gulab / ...), so a day mostly gets one of each; the rest = darbar / jyot
    const byKind = {};
    for (const s of list.filter((x) => x.deity_face).sort((a, b) => a.file.localeCompare(b.file))) (byKind[s.kind] ||= []).push(s);
    const face = [];
    for (let i = 0; Object.values(byKind).some((k) => k.length > i); i++) for (const k of Object.keys(byKind).sort().reverse()) if (byKind[k][i]) face.push(byKind[k][i]);
    const other = list.filter((x) => !x.deity_face).sort((a, b) => a.file.localeCompare(b.file));
    if (face.length < 4 || other.length < 2) throw new Error(`Khatu stills: need 4 face and 2 other real stills (have ${face.length} + ${other.length})`);
    // a theme's `offset` (the more Khatu series of 10 Dec 2026) starts its rotation elsewhere, so no still repeats on one day
    const fo = t.offset?.face || 0;
    const oo = t.offset?.other || 0;
    return [face[(2 * n + fo) % face.length], other[(n + oo) % other.length], face[(2 * n + 1 + fo) % face.length]].map((s) => ({ kind: 'still', still: s }));
  }
  const { rest } = t.pictures;
  const lead = [...t.pictures.lead, ...own];
  // frame 0 = a real photo when the temple has them (two or more: every day, rotating; one: every other day, so two
  // consecutive days never open on the same picture); the other two stay the AI bank's (labelled by number)
  const realLead = real.length >= 2 || (real.length === 1 && n % 2 === 0);
  const firsts = realLead ? real.map((p) => ({ kind: 'real', ...p })) : lead.map((p) => ({ kind: 'bank', ...p }));
  const f0 = n % firsts.length;
  const out = [firsts[f0], ...[rest[(2 * n) % rest.length], rest[(2 * n + 1) % rest.length]].map((p) => ({ kind: 'bank', ...p }))];
  if (!recent?.length) return out;
  return freshTrio(out, firsts, f0, rest, recent);
}

/**
 * Instagram stops showing a Reel whose three pictures are exactly an earlier Reel's (owner, 11 Dec 2026: the Dadi
 * Reels got 2-9 views; Dhandhan fell from ~70 to ~8 on 4 Dec, the day its 3-day rotation first repeated 1 Dec's trio,
 * Rani Sati from ~125 to ~8 on 9 Dec, the first exact repeat of 3 Dec; days sharing two of three pictures kept their
 * reach). recent = the series' earlier days, newest first ({ pics: [picture names] }, recentPictureSets). Among every
 * frame-0 picture x pair of the others, the trio chosen: does not open on the day before's frame 0, then is not a set
 * used within the window (else the one used longest ago), then shares the fewest pictures with the day before, then
 * overlaps least with the last 14 days, then is closest to the day's own rotation (no history = the rotation as it was).
 * With today's banks that is ~30 days (Rani Sati: 2 real photos x 15 pairs) and ~45 days (Dhandhan) between repeats.
 */
export const picName = (p) => (p ? path.posix.basename(String(p).replace(/\\/g, '/')).replace(/\.(jpe?g|png|webp)$/i, '') : '');
const nameOf = (p) => (p.kind === 'real' ? p.name : picName(p.file));
const less = (a, b) => {
  for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) return a[k] < b[k];
  return false;
};
function freshTrio(fallback, firsts, f0, rest, recent) {
  const R = rest.length;
  const prev = new Set(recent[0]?.pics || []);
  const sets = recent.map((r) => [...new Set(r.pics)].sort().join('|'));
  const near = recent.slice(0, 14).map((r) => new Set(r.pics));
  const a0 = fallback[1] ? rest.indexOf(rest.find((p) => p.file === fallback[1].file)) : 0;
  const b0 = fallback[2] ? rest.indexOf(rest.find((p) => p.file === fallback[2].file)) : 1;
  const p0 = a0 * (R - 1) + (b0 > a0 ? b0 - 1 : b0);
  let best = null;
  let rank = 0;
  for (let df = 0; df < firsts.length; df++) {
    const first = firsts[(f0 + df) % firsts.length];
    for (let dp = 0; dp < R * (R - 1); dp++, rank++) {
      const p = (p0 + dp) % (R * (R - 1));
      const i = Math.floor(p / (R - 1));
      const j = p % (R - 1) >= i ? (p % (R - 1)) + 1 : p % (R - 1);
      const trio = [first, { kind: 'bank', ...rest[i] }, { kind: 'bank', ...rest[j] }];
      const names = trio.map(nameOf);
      const key = [...names].sort().join('|');
      const used = sets.indexOf(key);
      const score = [firsts.length > 1 && names[0] === recent[0]?.pics[0] ? 1 : 0, used < 0 ? 0 : sets.length - used,
        names.filter((x) => prev.has(x)).length, Math.max(0, ...near.map((s) => names.filter((x) => s.has(x)).length)), rank];
      if (!best || less(score, best.score)) best = { trio, score };
    }
  }
  return best ? best.trio : fallback;
}

/** The picture names each earlier day of a series used (story/published/<date>-<slot>-*.json), newest first, `days` back. */
export function recentPictureSets(slot, date, { root = ROOT, days = 120 } = {}) {
  const dir = path.join(root, 'story', 'published');
  if (!fs.existsSync(dir)) return [];
  const from = new Date(Date.parse(`${date}T00:00:00Z`) - days * 864e5).toISOString().slice(0, 10);
  const re = new RegExp(`^(\\d{4}-\\d{2}-\\d{2})-${slot}-.+\\.json$`);
  return fs.readdirSync(dir).map((f) => [f, re.exec(f)?.[1]]).filter(([, d]) => d && d < date && d >= from)
    .sort((a, b) => b[1].localeCompare(a[1]) || a[0].localeCompare(b[0]))
    .flatMap(([f, d]) => {
      try {
        const s = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        const pics = (s.scenes || []).map((x) => picName(x.image || x.real_still)).filter(Boolean);
        return pics.length ? [{ date: d, pics }] : [];
      } catch { return []; }
    });
}

/** The picture names the group of slot (the Khatu series together, a Dadi series alone) used in the PIC_GAP_DAYS days
 *  before date (story/published). */
export function usedPictures(slot, date, { root = ROOT, days = PIC_GAP_DAYS } = {}) {
  // the daily remix (REMIX_SLOT) holds a picture of every group, so it counts for all of them
  const slots = [...(KHATU_SLOTS.includes(slot) ? KHATU_SLOTS : [slot]), ...(slot === REMIX_SLOT ? [...KHATU_SLOTS, 'ranisati', 'dhandhan'] : [REMIX_SLOT])];
  return new Set([...new Set(slots)].flatMap((s) => recentPictureSets(s, date, { root, days })).flatMap((r) => r.pics));
}

/** Plan A pictures: three pictures none of which is in used, in the day's rotation order; null when too few are left. */
export class NoFreshPictures extends Error {}
export function freshPictures(t, n, { stills, real = [], own = [], used = new Set(), extra = [] } = {}) {
  const from = (list, k, start, name, taken = new Set()) => {
    const out = [];
    for (let i = 0; i < list.length && out.length < k; i++) {
      const p = list[(start + i) % list.length];
      if (!used.has(name(p)) && !taken.has(name(p))) { out.push(p); taken.add(name(p)); }
    }
    return out.length === k ? out : null;
  };
  if (t.real === 'shyam') {
    const list = stills || shyamStills({ face: false });
    const sName = (p) => (p.kind === 'still' ? picName(relStill(p.still)) : picName(p.file));
    const wrap = (xs) => xs.sort((a, b) => a.file.localeCompare(b.file)).map((s) => ({ kind: 'still', still: s }));
    // the owner's real stills first in the rotation, the AI top-ups (role face / other) after them
    const face = [...wrap(list.filter((x) => x.deity_face)), ...extra.filter((p) => p.role === 'face')];
    const other = [...wrap(list.filter((x) => !x.deity_face)), ...extra.filter((p) => p.role === 'other')];
    // Plan A: 1 real darshan face (frame 0) + 2 darbar / jyot pictures (real stills, then AI top-ups without any figure)
    const f = face.length ? from(face.filter((p) => p.kind === 'still'), 1, n % Math.max(1, face.filter((p) => p.kind === 'still').length), sName) : null;
    const o = other.length ? from(other, 2, (2 * n) % other.length, sName) : null;
    return f && o ? [f[0], o[0], o[1]] : null;
  }
  const firsts = [...real.map((p) => ({ kind: 'real', ...p })), ...[...t.pictures.lead, ...own].map((p) => ({ kind: 'bank', ...p })), ...extra.filter((p) => p.role === 'lead')];
  const rest = [...t.pictures.rest.map((p) => ({ kind: 'bank', ...p })), ...extra.filter((p) => p.role === 'rest')];
  const taken = new Set();
  const f0 = firsts.length ? from(firsts, 1, n % firsts.length, nameOf, taken) : null;
  const r = f0 && rest.length ? from(rest, 2, (2 * n) % rest.length, nameOf, taken) : null;
  return f0 && r ? [f0[0], ...r] : null;
}

/** The Khatu Short of Plan A takes its names, hooks and lines from all four Khatu themes. */
export function planATheme(slot) {
  const t = DAILY_THEMES[SERIES[slot]];
  if (slot !== 'shyamdaily') return t;
  const all = KHATU_SLOTS.map((s) => DAILY_THEMES[SERIES[s]]).filter(Boolean);
  const uniq = (k, key) => { const seen = new Set(); return all.flatMap((x) => x[k] || []).filter((x) => { const v = key(x); if (seen.has(v)) return false; seen.add(v); return true; }); };
  return { ...t, names: uniq('names', (x) => x.en), hooks: uniq('hooks', (x) => x.hi), lead: uniq('lead', (x) => x.big + x.line), lines: uniq('lines', (x) => x.big + x.line) };
}

/**
 * The status-loop spec of one series on one day. outDir = the folder the spec is written to (bank picture paths are
 * relative to it, as story/render-story.mjs resolves scene.image). stills = the real Khatu stills (tests).
 */
export function buildSpec(slot, date, { outDir = path.join(ROOT, 'story', 'daily-darshan', 'work'), stills, real, own, recent, used, root = ROOT } = {}) {
  const sp = specialFor(slot, date);
  if (sp) return buildSpecial(sp, { outDir, root });
  if (slot === REMIX_SLOT) return buildRemixSpec(date, { outDir, stills, real, own, used, root });
  const planA = date >= PLAN_A_FROM;
  const t = planA ? planATheme(slot) : DAILY_THEMES[SERIES[slot]];
  if (!t) throw new Error(`unknown daily darshan slot "${slot}" (${DARSHAN_SLOTS.join(', ')})`);
  const n = dayNo(date);
  const name = t.names[n % t.names.length];
  const h = t.hooks[n % t.hooks.length];
  const hook = { hi: h.hi, say: noEmoji(h.hi).replace(/:/g, ',').replace(/!?$/, '!'), roman: h.roman };
  const texts = [t.lead[n % t.lead.length], t.lines[(2 * n) % t.lines.length], t.lines[(2 * n + 1) % t.lines.length]];
  // the Dadi series: never the exact picture trio of an earlier day (freshTrio; `spec` passes the series' history,
  // recentPictureSets; Khatu's real stills keep their rotation)
  const opts = { stills, real: t.real ? [] : real ?? realPhotosFor(t.temple, root), own: t.real ? [] : own ?? ownerBankFor(t.bank, root) };
  const fresh = planA ? freshPictures(t, n, { ...opts, used: used || usedPictures(slot, date, { root }), extra: topupPicturesFor(slot, root) }) : null;
  if (planA && !fresh) throw new NoFreshPictures(`${date} ${slot}: too few pictures unused in the last ${PIC_GAP_DAYS} days`);
  const pics = fresh || picturesFor(t, n, { stills, real: t.real ? [] : real ?? realPhotosFor(t.temple, root), own: t.real ? [] : own ?? ownerBankFor(t.bank, root),
    recent: t.real ? [] : recent || [] });
  const motions = planA ? MOTION_SETS[n % MOTION_SETS.length] : ['in', 'pan', 'out'];
  const scenes = pics.map((p, i) => {
    const sc = { ...texts[i], motion: motions[i], hold: STATUS_HOLD };
    if (i === 0) { sc.deity = true; if (t.face === false) sc.face = false; }
    if (p.kind === 'still') {
      sc.prompt = t.prompts[p.still.kind] || t.prompts.safed;
      sc.real_still = relStill(p.still);
    } else if (p.kind === 'real') {
      // a real temple photo (the prompt is only the renderer's fallback)
      sc.prompt = t.pictures.lead[0].prompt;
      sc.image = posix(path.relative(outDir, p.file));
      sc.real_photo = p.name;
    } else {
      sc.prompt = p.prompt || (t.pictures ? t.pictures.lead[0].prompt : KHATU_DARSHAN_PROMPT); // (the owner's mailed pictures have no prompt)
      sc.image = posix(path.relative(outDir, path.join(root, 'brand', 'photo-bank', p.dir || t.bank, `${p.file}.jpg`)));
    }
    return sc;
  });
  const realOnly = pics.every((p) => p.kind === 'still');
  const base = { slug: `daily-${t.key}`, festival: t.canonical.en, playlist: t.playlist, voice: t.voice, signoff: 'Jai Shree Shyam' };
  const spec = compose({
    base, scenes, hook, slug: `${date}-${slot}-${t.slug}`, date, title: dayTitle(name), name: t.canonical, desc: t.desc,
    hashtags: t.hashtags, tags: t.tags, wish: t.wish, subPill: subPillFor(slot), commentPill: commentPillFor(slot),
    extra: { deity: t.deity, ...(t.temple ? { temple: t.temple } : {}), day_status: t.key, daily_darshan: slot, slot, publish_at: DAILY_DARSHAN_AT[slot], no_bhajan: true, title_name: name.en },
  });
  if (planA) spec.look = LOOKS[n % LOOKS.length];
  // The picture line: all real (Khatu: the owner's pandal stills, credited, never "Khatu mandir") or AI (sanketik).
  const aiLine = /Chitra AI dwara banaye gaye hain \(sanketik\)\.?/;
  if (realOnly) {
    const credit = [...new Set(pics.map((p) => creditLine(p.still)))].join('\n');
    spec.youtube_description = `${spec.youtube_description.replace(aiLine, REAL_PICS_LINE)}\n\n${credit}`;
  } else {
    // Instagram: the picture label as its own Roman line before the hashtags: AI (sanketik), or, with a real photo
    // among them, which picture is real and which are AI (YouTube description too; fb.mjs reads pics_line)
    // (Plan A top-ups: a Khatu Short may mix the owner's real stills (credited) with AI pictures)
    const realNos = pics.flatMap((p, i) => (p.kind === 'real' || p.kind === 'still' ? [i + 1] : []));
    const stillCredit = [...new Set(pics.filter((p) => p.kind === 'still').map((p) => creditLine(p.still)))].join('\n');
    const line = realNos.length ? mixedPicsLine(realNos, pics.length) : AI_PICS_LINE;
    if (realNos.length) {
      spec.youtube_description = spec.youtube_description.replace(aiLine, line) + (stillCredit ? `\n\n${stillCredit}` : '');
      spec.pics_line = line;
    }
    const ig = spec.instagram_caption.split('\n');
    ig.splice(ig.length - 1, 0, line);
    spec.instagram_caption = ig.join('\n');
  }
  return spec;
}

// Remix texts (darshan and bhakti only: no channel ask, no mela / yatra / amavasya, never the practice; sati-temple rules).
export const REMIX_NAMES = [
  { en: 'Khatu Shyam aur Dadi ji Darshan', hi: 'खाटू श्याम, दादी जी दर्शन' },
  { en: 'Shyam Baba aur Rani Sati Dadi', hi: 'श्याम बाबा, रानी सती दादी' },
  { en: 'Khatu Shyam Dhandhan Dadi Darshan', hi: 'खाटू श्याम, धांधन दादी' },
  { en: 'Rani Sati Dadi Khatu Shyam', hi: 'रानी सती दादी, खाटू श्याम' },
];
export const REMIX_HOOKS = [
  { hi: 'आज के तीन पावन दर्शन 🙏', roman: 'Aaj ke teen paavan darshan' },
  { hi: 'बाबा और दादी जी के दर्शन 🙏', roman: 'Baba aur Dadi ji ke darshan' },
  { hi: 'सुबह की शुरुआत पावन दर्शन से 🙏', roman: 'Subah ki shuruaat paavan darshan se' },
  { hi: 'जय श्री श्याम, जय दादी माँ 🙏', roman: 'Jai Shree Shyam, jai Dadi Maa' },
  { hi: 'एक साथ तीन दर्शन, मन को शांति 🙏', roman: 'Ek saath teen darshan, man ko shanti' },
];

/** The fresh lead picture of one group for the remix (Khatu: a real darshan face still; Dadi: its lead picture). */
function remixLead(slot, n, { stills, real, own, used, root }) {
  const t = planATheme(slot);
  if (t.real === 'shyam') {
    const all = (stills || shyamStills({ face: false })).sort((a, b) => a.file.localeCompare(b.file));
    // a real darshan face first; when all were used in the window, a real darbar / jyot still, then an AI top-up
    // (never a figure: AI_ROLES)
    const tiers = [all.filter((x) => x.deity_face).map((s) => ({ kind: 'still', still: s })), [...all.filter((x) => !x.deity_face).map((s) => ({ kind: 'still', still: s })),
      ...topupPicturesFor(slot, root).filter((p) => p.role === 'other')]];
    const nm = (p) => (p.kind === 'still' ? picName(relStill(p.still)) : picName(p.file));
    for (const list of tiers) for (let i = 0; i < list.length; i++) { const p = list[(n + i) % list.length]; if (!used.has(nm(p))) return { t, pic: p }; }
    return null;
  }
  const firsts = [...(real ?? realPhotosFor(t.temple, root)).map((p) => ({ kind: 'real', ...p })),
    ...[...t.pictures.lead, ...(own ?? ownerBankFor(t.bank, root))].map((p) => ({ kind: 'bank', ...p })),
    ...topupPicturesFor(slot, root).filter((p) => p.role === 'lead')];
  // the series' lead picture first; when all were used in the window, a temple picture (rest), bank or AI top-up
  const rest = [...t.pictures.rest.map((p) => ({ kind: 'bank', ...p })), ...topupPicturesFor(slot, root).filter((p) => p.role === 'rest')];
  for (const list of [firsts, rest]) for (let i = 0; i < list.length; i++) { const p = list[(n + i) % list.length]; if (!used.has(nameOf(p))) return { t, pic: p }; }
  return null;
}

/** A figureless top-up prompt without its "no ..." clauses: the objects only. */
export const objectsOnly = (prompt) => `${prompt.replace(/[,;]\s*no\s[^,;]+/gi, '').trim()}; a still life of these objects only, nobody in the picture`;

/** The daily remix spec: one status loop with Khatu Shyam ji, Rani Sati Dadi and Dhandhan Dadi (REMIX_PARTS order). */
export function buildRemixSpec(date, { outDir = path.join(ROOT, 'story', 'daily-darshan', 'work'), stills, real, own, used, root = ROOT } = {}) {
  const n = dayNo(date);
  const usedSet = used || usedPictures(REMIX_SLOT, date, { root });
  const parts = REMIX_PARTS.map((slot) => remixLead(slot, n, { stills, real: slot === 'shyamdaily' ? [] : real?.[slot], own: slot === 'shyamdaily' ? [] : own?.[slot], used: usedSet, root }));
  if (parts.some((x) => !x)) throw new NoFreshPictures(`${date} ${REMIX_SLOT}: too few pictures unused in the last ${PIC_GAP_DAYS} days (${REMIX_PARTS.filter((_, i) => !parts[i]).join(', ')})`);
  const motions = MOTION_SETS[n % MOTION_SETS.length];
  const scenes = parts.map(({ t, pic: p }, i) => {
    const sc = { ...t.lead[n % t.lead.length], motion: motions[i], hold: STATUS_HOLD, deity: true };
    if (t.face === false) sc.face = false;
    if (p.kind === 'still') {
      sc.prompt = t.prompts[p.still.kind] || t.prompts.safed;
      sc.real_still = relStill(p.still);
    } else if (p.kind === 'real') {
      sc.prompt = t.pictures.lead[0].prompt;
      sc.image = posix(path.relative(outDir, p.file));
      sc.real_photo = p.name;
    } else {
      sc.prompt = p.prompt || t.pictures.lead[0].prompt;
      // A top-up picture is a lamp, garland or temple without any figure (AI_ROLES, NO_FIGURE), so it is not a deity scene:
      // no "the deity's face large" is added and a picture with the deity opens the video. Its list of "no ..." words is
      // said the other way round, because the validator reads the bare words "text" and "face" as a request for them
      // (22-23 Dec 2026: every remix failed on this); the picture itself is already made and checked.
      if (/^topup-/.test(p.file)) {
        delete sc.deity;
        sc.prompt = objectsOnly(sc.prompt);
      }
      sc.image = posix(path.relative(outDir, path.join(root, 'brand', 'photo-bank', p.dir || t.bank, `${p.file}.jpg`)));
      // Motion (owner, 21 Dec 2026: "slideshow band", the second Kaggle account's GPU): an AI temple picture of the bank
      // (never a still or photo of the owner's, never Khatu Shyam ji's face) becomes a 5 s Wan 2.2 clip
      // (animate/kaggle.mjs, SPS_SLOT=darshan); without the clip the renderer keeps the still with its camera move.
      if (remixAnimatable(path.join(root, 'brand', 'photo-bank', p.dir || t.bank, `${p.file}.json`))) {
        sc.animate = REMIX_MOTION;
        sc.motion_prompt = remixMotionPrompt(sc.prompt);
        sc.video = 'clip'; // the file is named after the scene's final place (below)
      }
    }
    return sc;
  });
  const [k, r, d] = parts.map((x) => x.t);
  const name = REMIX_NAMES[n % REMIX_NAMES.length];
  const h = REMIX_HOOKS[n % REMIX_HOOKS.length];
  const hook = { hi: h.hi, say: noEmoji(h.hi).replace(/:/g, ',').replace(/!?$/, '!'), roman: h.roman };
  const uniq = (xs) => [...new Set(xs)];
  const base = { slug: 'daily-darshan-remix', festival: name.en, playlist: k.playlist, voice: k.voice, signoff: 'Jai Shree Shyam' };
  const spec = compose({
    base, scenes, hook, slug: `${date}-${REMIX_SLOT}-shyam-dadi-darshan`, date, title: dayTitle(name), name, desc: `${k.desc}. ${r.desc}. ${d.desc}`,
    hashtags: uniq([k.hashtags[0], k.hashtags[1], r.hashtags[0], r.hashtags[1], d.hashtags[0], d.hashtags[1]]),
    tags: uniq([(k.tags || [])[0], (r.tags || [])[0], (d.tags || [])[0]].filter(Boolean)), // compose adds the name tags (10-15 in all)
    wish: k.wish, subPill: null, commentPill: null,
    extra: { deity: `${k.deity}; ${r.deity}; ${d.deity}`, daily_darshan: REMIX_SLOT, slot: REMIX_SLOT, publish_at: DAILY_DARSHAN_AT[REMIX_SLOT], no_bhajan: true, title_name: name.en },
  });
  // animate/kaggle.mjs names a clip after the scene's index in the spec (compose may reorder the scenes)
  spec.scenes.forEach((sc, j) => { if (sc.video) sc.video = `clips/${date}-${REMIX_SLOT}/${j}.mp4`; });
  spec.look = LOOKS[n % LOOKS.length];
  const pics = parts.map((x) => x.pic);
  const aiLine = /Chitra AI dwara banaye gaye hain \(sanketik\)\.?/;
  const realNos = pics.flatMap((p, i) => (p.kind === 'real' || p.kind === 'still' ? [i + 1] : []));
  const line = realNos.length ? mixedPicsLine(realNos, pics.length) : AI_PICS_LINE;
  const stillCredit = [...new Set(pics.filter((p) => p.kind === 'still').map((p) => creditLine(p.still)))].join('\n');
  if (realNos.length === pics.length) {
    spec.youtube_description = `${spec.youtube_description.replace(aiLine, REAL_PICS_LINE)}${stillCredit ? `\n\n${stillCredit}` : ''}`;
  } else {
    if (realNos.length) {
      spec.youtube_description = spec.youtube_description.replace(aiLine, line) + (stillCredit ? `\n\n${stillCredit}` : '');
      spec.pics_line = line;
    }
    const ig = spec.instagram_caption.split('\n');
    ig.splice(ig.length - 1, 0, line);
    spec.instagram_caption = ig.join('\n');
  }
  return spec;
}

/** Temple-detail motion of a remix clip: light, flame, cloth and petals only; the sacred objects never change. */
/** The full Wan 2.2 prompt of a remix clip: the picture without any face wording, a slow push-in, and a hard guard
 *  that no face, person or figure ever appears (sati-temple rule: darshan of the shrine only). */
export function remixMotionPrompt(prompt) {
  const scene = String(prompt || '').replace(/,?\s*the deity's face[^.]*$/i, '').replace(/,?\s*(a red bindi and a gold nath|a red bindi|a gold nath)/gi, '').trim();
  return `${scene}. The camera slowly and smoothly dollies in, steady and continuous, no cut, no shake. Motion: ${REMIX_MOTION}. ` +
    'Only the light, the flames, the cloth and the petals move; the trishul, the altar and the shrine stay perfectly still and keep their shape. ' +
    'No face, no person, no figure and no hands appear at any time. Photorealistic temple detail, warm diya light, smooth natural motion';
}
export const REMIX_MOTION = 'diya flames flicker softly, the red chunari ripples gently in a light breeze, a few marigold petals drift down, warm light shimmers on the silver and gold';
/** A bank picture made by AI for the bank (its .json: ai true, not sent by the owner): may become a motion clip. */
export function remixAnimatable(metaFile) {
  try {
    const m = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
    return m.ai === true && m.source !== 'owner-sent' && !m.from;
  } catch { return false; }
}

/** The picture line of a Short with some real photos (numbers 1-based) among AI pictures. */
export const mixedPicsLine = (realNos, total) => {
  const ai = Array.from({ length: total }, (_, i) => i + 1).filter((n) => !realNos.includes(n));
  const real = `Chitra ${realNos.join(', ')}: asli darshan (koi AI nahi).`;
  return ai.length ? `${real} Chitra ${ai.join(', ')} AI dwara banaye gaye hain (sanketik).` : real;
};

/** A festival special's spec (SPECIALS item + SPECIAL_THEMES variant k): the series' bank pictures (AI-labelled) and
 *  any "real:<name>" photos of footage/<temple>/ (labelled real). */
export function buildSpecial(sp, { outDir = path.join(ROOT, 'story', 'daily-darshan', 'work'), root = ROOT } = {}) {
  const st = SPECIAL_THEMES[sp.theme];
  const t = st && DAILY_THEMES[st.base];
  const v = st?.variants?.[sp.k];
  if (!v || !t) throw new Error(`unknown special ${sp.theme} variant ${sp.k}`);
  const all = [...t.pictures.lead, ...t.pictures.rest];
  const motions = ['in', 'pan', 'out'];
  const real = [];
  const scenes = v.pictures.map((file, i) => {
    let sc;
    const own = /^real:(.+)$/.exec(file);
    if (own) {
      // a REAL photo of the temple's own folder (licence.json beside it); the prompt is only the renderer's fallback
      const jpg = path.join(root, 'footage', t.temple, `${own[1]}.jpg`);
      const lic = JSON.parse(fs.readFileSync(jpg.replace(/\.jpg$/, '.licence.json'), 'utf8'));
      if (lic.ai !== false) throw new Error(`${sp.theme}: ${own[1]} is not marked as a real (non-AI) photo`);
      real.push({ n: i + 1, lic });
      sc = { ...v.texts[i], motion: motions[i], hold: STATUS_HOLD, prompt: t.pictures.lead[0].prompt, image: posix(path.relative(outDir, jpg)), real_photo: own[1] };
    } else {
      const p = all.find((x) => x.file === file);
      if (!p) throw new Error(`${sp.theme}: picture ${file} is not in brand/photo-bank/${t.bank}`);
      sc = { ...v.texts[i], motion: motions[i], hold: STATUS_HOLD, prompt: p.prompt, image: posix(path.relative(outDir, path.join(root, 'brand', 'photo-bank', t.bank, `${file}.jpg`))) };
    }
    if (i === 0) { sc.deity = true; if (t.face === false) sc.face = false; }
    return sc;
  });
  const hook = { hi: v.hook.hi, say: noEmoji(v.hook.hi).replace(/:/g, ',').replace(/!?$/, '!'), roman: v.hook.roman };
  const base = { slug: `daily-${t.key}`, festival: st.canonical.en, playlist: t.playlist, voice: t.voice, signoff: 'Jai Shree Shyam' };
  const spec = compose({
    base, scenes, hook, slug: `${sp.day}-${sp.slot}-${st.slug}`, date: sp.day, title: v.title, name: st.canonical, desc: st.desc,
    hashtags: st.hashtags, tags: st.tags, wish: st.wish, subPill: subPillFor(sp.series), commentPill: commentPillFor(sp.series),
    extra: { deity: t.deity, ...(t.temple ? { temple: t.temple } : {}), daily_darshan: sp.series, special: sp.theme, utsav_date: sp.festival, slot: sp.slot, publish_at: sp.at, no_bhajan: true, title_name: st.canonical.en },
  });
  // Search first: the searched phrase (the title's Roman part) opens the Instagram and Facebook captions; the AI
  // picture label as its own Roman line before the hashtags.
  const searched = v.title.split(' | ')[0];
  // Picture labels: real photos named by their number, the AI label for the rest (never "AI" on a real photo).
  const picsLine = real.length ? mixedPicsLine(real.map((r) => r.n), scenes.length) : AI_PICS_LINE;
  if (real.length) spec.youtube_description = spec.youtube_description.replace(/Chitra AI dwara banaye gaye hain \(sanketik\)\./, picsLine);
  const ig = spec.instagram_caption.split('\n');
  ig.splice(ig.length - 1, 0, picsLine);
  spec.instagram_caption = ig.join('\n'); // (status-engine compose already opens it with the searched phrase)
  // Facebook: the spec keeps a Roman caption (validate.mjs); scripts/fb.mjs composes the posted text (a Devanagari bhaav
  // line with a question, the Dadi's own 3 hashtags) and adds the picture line (pics_line).
  spec.facebook_caption = `${searched}\n${spec.facebook_caption}`;
  if (real.length) spec.pics_line = picsLine;
  return spec;
}

// ---------------------------------------------------------------- CLI

/**
 * The items file the workflow reads with `IFS=$'\t' read -r slot day at pat catchup`. Tab counts as whitespace in
 * bash, so an EMPTY field collapses and the next one shifts left: on 1 Dec 2026 the catch-up items (no publish_at)
 * read as pat="1", meta.mjs got "--publish-at 1" and no Instagram Reel went out. Empty fields are written as "-";
 * the workflow turns "-" back into "".
 */
export function itemsTsv(items) {
  const f = (v) => (v === undefined || v === null || v === '' ? '-' : String(v));
  return items.map((x) => [x.slot, x.day, x.at, x.publish_at, x.catchup ? 1 : ''].map(f).join('\t')).join('\n') + (items.length ? '\n' : '');
}

function main() {
  const args = process.argv.slice(2);
  const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : '');
  const [cmd] = args;
  if (cmd === 'due') {
    const fresh = (slot, day) => {
      try { buildSpec(slot, day); return true; } catch (e) { if (e instanceof NoFreshPictures) return false; throw e; }
    };
    const r = dueSeries({ day: opt('--day'), log: read(path.join(ROOT, 'automation', 'log.md')), series: opt('--series'), publishNow: args.includes('--now'), dry: args.includes('--dry'), fresh });
    for (const x of r.nofresh) {
      console.error(`::warning::Daily darshan ${x}: no Short today, too few pictures unused in the last ${PIC_GAP_DAYS} days. Send new photos.`);
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- Daily darshan ${x}: skipped, new photos needed (no picture repeat within ${PIC_GAP_DAYS} days)\n`);
    }
    if (opt('--out')) fs.writeFileSync(opt('--out'), itemsTsv(r.items));
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `count=${r.items.length}\nday=${r.day}\n`);
    console.log(JSON.stringify(r));
    return;
  }
  if (cmd === 'topup') {
    topup().then((r) => console.log(JSON.stringify(r)), (e) => { console.error(`daily-darshan: ${e.message}`); process.exit(1); });
    return;
  }
  if (cmd === 'notice') {
    const file = path.join(ROOT, 'automation', 'growth.md');
    const before = read(file).replace(/\r\n/g, '\n');
    const after = addNotice(before, opt('--line'), opt('--key'));
    if (after !== before) fs.writeFileSync(file, after);
    console.log(JSON.stringify({ file, added: after !== before }));
    return;
  }
  if (cmd === 'spec') {
    const out = path.resolve(opt('--out'));
    const spec = buildSpec(opt('--slot'), opt('--day'), { outDir: path.dirname(out), recent: recentPictureSets(opt('--slot'), opt('--day')) });
    // (Plan A days pick by usedPictures inside buildSpec)
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, `${JSON.stringify(spec, null, 2)}\n`);
    console.log(JSON.stringify({ file: out, slug: spec.slug, title: spec.youtube_title, pictures: spec.scenes.map((s) => s.real_still || s.image) }));
    return;
  }
  if (cmd === 'plan') {
    const from = opt('--from') || new Date(Date.now() + IST).toISOString().slice(0, 10);
    // the dry plan counts its own earlier days as published (so it shows when pictures run out)
    const sim = [];
    const simUsed = (slot, d) => { const g = KHATU_SLOTS.includes(slot) ? KHATU_SLOTS : [slot]; const lo = addDays(d, -PIC_GAP_DAYS);
      return new Set([...usedPictures(slot, d), ...sim.filter((x) => g.includes(x.slot) && x.date < d && x.date >= lo).flatMap((x) => x.pics)]); };
    for (let i = 0; i < (Number(opt('--days')) || 7); i++) {
      const d = addDays(from, i);
      for (const slot of DARSHAN_SLOTS) {
        if (d >= PLAN_A_FROM && !onPlanA(slot, d)) continue;
        let s;
        try { s = buildSpec(slot, d, { used: simUsed(slot, d) }); } catch (e) { if (!(e instanceof NoFreshPictures)) throw e; console.log(`${d} ${slot.padEnd(10)} SKIPPED: no fresh pictures`); continue; }
        sim.push({ slot, date: d, pics: s.scenes.map((x) => picName(x.real_still || x.image)) });
        console.log(`${d} ${DAILY_DARSHAN_AT[slot]} ${slot.padEnd(10)} ${s.look || ''} ${s.youtube_title}  [${s.scenes.map((x) => path.basename(x.real_still || x.image, '.jpg')).join(', ')}]`);
      }
    }
    return;
  }
  throw new Error('usage: daily-darshan.mjs due | spec | plan | topup (see the header)');
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try { main(); } catch (e) { console.error(`daily-darshan: ${e.message}`); process.exit(1); }
}
