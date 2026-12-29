// scripts/status-engine.mjs: festival status variants, titles, de-dup, what the status job makes now, and that every
// generated spec passes scripts/validate.mjs. Run: node --test scripts/status-engine.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { addDays, loadInputs, planDay } from './day-plan.mjs';
import { COMMENT_PILL, COUNTDOWN_DAYS, FACE_FIRST, IG_TAGS_MAX, LEAD_DAYS, LEAD_FROM, SEND_PILL, SHARE_LINE, STATUSDAY_AT, STATUS_HOLD, SUB_PILL, TRIAL_AT, buildFamily, buildVariant, dayStatus, dayStatusDue, due, happyOf, hookFor, leadVariants, loadFestivals, placements, slugOf, statusTitle, titleOf, trialVariant, wishFor } from './status-engine.mjs';
import { withShareLine } from './youtube.mjs';
import { overlayHtml, overlayTexts } from '../story/status-overlays.mjs';
import { capHashtags, checkFbCaption, fbVideoCaption } from './fb.mjs';
import { igReelParams } from './meta.mjs';

const festivals = loadFestivals('.');
const inputs = loadInputs('.');
const planned = placements(festivals).filter((p) => planDay(p.date, inputs).uploads.some((u) => u.slot === p.slot && u.festival === p.festival.key && u.k === p.k));
// English first (competitor decode 20 Nov 2026): "[Happy ]<Festival> Status <year> ✨|🙏 | <Hindi> स्टेटस वीडियो #Shorts"
const PATTERN = /^(Happy )?[A-Z].* Status 20(26|27) (✨|🙏) \| .+ स्टेटस वीडियो #Shorts$/u;

describe('calendar', () => {
  test('every festival has a date, a tier, two sources and enough names for its variants', () => {
    for (const f of festivals) {
      assert.match(f.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(['big', 'status', 'info'].includes(f.tier), f.key);
      assert.ok(f.sources.length >= 2, `${f.key}: two sources`);
      if (f.tier !== 'info') {
        // a variant with its own `name` (season countdowns) needs no festival name
        const n = (f.variants || []).filter((v) => !v.name).length || (f.tier === 'big' ? 3 : 2);
        assert.ok(f.names.length >= n, `${f.key}: ${n} names`);
        assert.ok(f.spec || f.theme, `${f.key}: spec or theme`);
      }
    }
  });
  test('the window runs to 31 Mar 2027 with every big Feb-Mar festival planned (20 Nov 2026)', () => {
    assert.ok(festivals.every((f) => f.date <= '2027-03-31'));
    const at = (key) => festivals.find((f) => f.key === key)?.date;
    assert.deepEqual(['mauni-amavasya', 'basant-panchami', 'mahashivratri', 'khatu-phalgun-ekadashi', 'holika-dahan', 'holi', 'sheetala-ashtami'].map(at),
      ['2027-02-06', '2027-02-11', '2027-03-06', '2027-03-18', '2027-03-21', '2027-03-22', '2027-03-30']);
    // every Ekadashi of the window has a status Short (Ekadashi = Gyaras, the Khatu day)
    for (const d of ['2026-12-04', '2026-12-20', '2027-01-03', '2027-01-18', '2027-02-02', '2027-02-17', '2027-03-04', '2027-03-18']) {
      assert.ok(festivals.some((f) => f.date === d && f.tier !== 'info'), d);
    }
  });
  test('Khatu Shyam Phalgun mela: a series from 3 weeks before to Dwadashi, every Short planned within the cap', () => {
    const mela = placements(festivals.filter((f) => f.theme === 'phalgunmela'));
    // 25 Feb and 9 Mar: countdowns added 20 Nov 2026 (competitor decode: the biggest Phalgun status, 22 L, came ~3 weeks early)
    assert.deepEqual(mela.map((p) => `${p.date} ${p.slot}`), ['2027-02-25 status', '2027-03-01 status', '2027-03-09 status', '2027-03-12 status', '2027-03-14 status',
      '2027-03-15 statusday', '2027-03-16 eve', '2027-03-17 eve', '2027-03-18 status', '2027-03-18 statusday', '2027-03-19 status']);
    assert.equal(mela.find((p) => p.slot === 'statusday' && !p.lead).at, '07:30');
    assert.ok(mela.find((p) => p.date === '2027-03-15').lead); // 3 days before the Ekadashi (owner, 1 Dec 2026: status 2-3 days early)
    for (const p of mela) assert.ok(planDay(p.date, inputs).uploads.some((u) => u.slot === p.slot && u.festival === p.festival.key && u.k === p.k), `${p.date} ${p.slot}`);
    for (const f of festivals.filter((x) => x.theme === 'phalgunmela')) assert.ok(f.sources.some((x) => /khatu\.org/.test(x)), f.key);
  });
  // competitor decode 20 Nov 2026, section 5: 8-14 days ahead 1.28x; Khatu Janmotsav 2026 competitors 12, 7, 6, 4 days ahead
  test('seasons (Phalgun mela, Mahashivratri, Holi) start their countdown 8-14 days ahead; each countdown is planned', () => {
    const seasons = festivals.filter((f) => f.season);
    assert.deepEqual(seasons.map((f) => f.key).sort(), ['holi', 'khatu-phalgun-ekadashi', 'mahashivratri']);
    for (const f of seasons) {
      const cd = placements([f]).filter((p) => p.countdown);
      assert.ok(cd.some((p) => -p.offset >= COUNTDOWN_DAYS[0] && -p.offset <= COUNTDOWN_DAYS[1]), `${f.key}: a countdown 8-14 days before`);
      for (const p of cd) {
        assert.ok(p.hook?.hi && p.name, `${f.key} ${p.date}: own name and hook`);
        assert.ok(!festivals.some((g) => g.date === p.date && g.tier !== 'info'), `${p.date}: a countdown never lands on another festival's day`);
        const day = planDay(p.date, inputs);
        assert.ok(day.uploads.some((u) => u.slot === 'status' && u.festival === f.key && u.k === p.k), `${p.date}: planned`);
        assert.ok(!day.uploads.some((u) => u.kind === 'daystatus'), `${p.date}: the countdown replaces the day status`);
      }
    }
    const dates = placements(seasons).filter((p) => p.countdown).map((p) => `${p.date} ${p.festival.key}`).sort();
    assert.deepEqual(dates, ['2027-02-23 mahashivratri', '2027-02-25 khatu-phalgun-ekadashi', '2027-02-27 mahashivratri', '2027-03-09 khatu-phalgun-ekadashi',
      '2027-03-10 holi', '2027-03-15 holi']);
    assert.equal(hookFor(placements([festivals.find((f) => f.key === 'holi')]).find((p) => p.date === '2027-03-10')).hi, 'होली आ रही है 🎨');
  });
  test('a countdown without its own hook never says "आज है"', () => {
    const f = { date: '2027-03-22', key: 'x', tier: 'big', theme: 'holi', names: [{ en: 'Holi', hi: 'होली' }], variants: [{ slot: 'status', offset: -10, at: '00:30' }] };
    assert.equal(hookFor(placements([f])[0]).hi, 'होली की तैयारी 🙏');
  });
  test('small tithis (Pradosh, Masik Shivratri, Sankashti, plain Amavasya / Purnima vrat) get only the 00:30 variant', () => {
    const small = festivals.filter((f) => f.small);
    assert.ok(small.length >= 15);
    for (const f of small) {
      assert.match(f.key, /pradosh|shivratri|sankashti|amavasya|purnima/, f.key);
      assert.deepEqual(placements([f]).map((p) => `${p.slot} ${p.offset} ${p.at}`), ['status 0 00:30'], f.key);
    }
    assert.ok(!festivals.find((f) => f.key === 'sakat-chauth').small && !festivals.find((f) => f.key === 'mauni-amavasya').small, 'the big named tithis keep two variants');
  });
});

describe('titles', () => {
  test('every status title follows the winning pattern', () => {
    for (const p of placements(festivals)) assert.match(titleOf(p), PATTERN, titleOf(p));
  });
  test('English first, "Happy" only for celebrations (competitor decode 20 Nov 2026)', () => {
    const t = (key, date) => titleOf(placements(festivals).find((p) => p.festival.key === key && p.date === date));
    assert.equal(t('dev-deepawali', '2026-11-24'), 'Happy Kartik Purnima Status 2026 ✨ | कार्तिक पूर्णिमा स्टेटस वीडियो #Shorts');
    assert.equal(t('vaikuntha-chaturdashi', '2026-11-22'), 'Happy Vaikuntha Chaturdashi Status 2026 ✨ | वैकुंठ चतुर्दशी स्टेटस वीडियो #Shorts');
    assert.equal(t('margashirsha-amavasya', '2026-12-08'), 'Margashirsha Amavasya Status 2026 🙏 | मार्गशीर्ष अमावस्या स्टेटस वीडियो #Shorts');
    assert.equal(t('utpanna-ekadashi', '2026-12-04'), 'Utpanna Ekadashi Vrat Status 2026 🙏 | उत्पन्ना एकादशी व्रत स्टेटस वीडियो #Shorts');
    // the Gita Jayanti family is festive, its Mokshada Ekadashi name is a vrat
    assert.match(t('gita-jayanti', '2026-12-19'), /^Happy Gita Jayanti Status 2026 ✨/);
    assert.match(t('gita-jayanti', '2026-12-20'), /^Mokshada Ekadashi Status 2026 🙏/);
    for (const p of placements(festivals)) {
      const title = titleOf(p);
      if (/amavas|pitru|shraddh|ekadashi|pradosh|\bvrat\b|sankashti|chauth|bhairav|sheetala|basoda/i.test(p.name.en)) assert.ok(!happyOf(p) && !/^Happy/.test(title), title);
      assert.doesNotMatch(title, /^Happy Happy|सुप्रभात|good morning/i);
      assert.ok(title.length <= 90 && title.split(' | ')[0].length <= 48, title);
    }
    // a festivals.json `happy` overrides the theme (Pitru Paksha is never "Happy", even with a festive theme)
    const fake = (o) => ({ name: { en: 'Pitru Paksha', hi: 'पितृ पक्ष' }, festival: { date: '2027-09-20', theme: 'holi', ...o } });
    assert.equal(happyOf(fake({})), false);
    assert.equal(happyOf({ ...fake({ happy: false }), name: { en: 'Holi', hi: 'होली' } }), false);
    assert.equal(statusTitle({ en: 'Holi', hi: 'होली' }, 2027, { happy: true }), 'Happy Holi Status 2027 ✨ | होली स्टेटस वीडियो #Shorts');
  });
  test('day status titles name the weekday deity, never "सुप्रभात"', () => {
    for (let i = 0; i < 7; i++) assert.doesNotMatch(dayStatus(addDays('2026-11-23', i)).youtube_title, /सुप्रभात|good morning/i);
    assert.equal(dayStatus('2026-11-23').youtube_title.split(' | ')[0].endsWith(' Status'), true);
  });
  test('statusday (big festivals) is 07:30 from 21 Nov 2026 (A/B against 08:30, automation/growth.md)', () => {
    assert.equal(STATUSDAY_AT, '07:30');
    for (const p of placements(festivals).filter((x) => x.slot === 'statusday' && x.date >= '2026-11-21')) assert.equal(p.at, '07:30', p.festival.key);
    assert.notEqual(TRIAL_AT, STATUSDAY_AT, 'the Instagram trial Reel keeps its own time');
  });
  test('the variants of one festival never share a title', () => {
    for (const f of festivals) {
      const t = placements([f]).map(titleOf);
      assert.equal(new Set(t).size, t.length, `${f.key}: ${t.join(' / ')}`);
    }
  });
  test('no title repeats within 7 days, and no slug repeats at all', () => {
    const seen = new Map();
    for (const p of planned) {
      const t = titleOf(p);
      if (seen.has(t)) assert.ok((Date.parse(p.date) - Date.parse(seen.get(t))) / 864e5 > 7, `"${t}" on ${seen.get(t)} and ${p.date}`);
      seen.set(t, p.date);
    }
    const slugs = planned.map(slugOf);
    assert.equal(new Set(slugs).size, slugs.length);
  });
  test('day status titles rotate weekly: no repeat within 7 days', () => {
    const seen = new Map();
    for (let d = '2026-11-11'; d <= '2027-01-31'; d = addDays(d, 1)) {
      const t = dayStatus(d).youtube_title;
      if (seen.has(t)) assert.ok((Date.parse(d) - Date.parse(seen.get(t))) / 864e5 >= 7, t);
      seen.set(t, d);
    }
  });
  test('hooks: kal / parson / aaj / badhai', () => {
    const j = placements(festivals.filter((f) => f.key === 'khatu-shyam-janmotsav'));
    assert.deepEqual(j.map((p) => hookFor(p).hi), ['परसों है श्याम बाबा जन्मोत्सव 🙏', 'कल है खाटू श्याम जन्मोत्सव 🙏', 'आज है देवउठनी एकादशी 🙏', 'खाटू श्याम जन्मदिन की बधाई 🙏']);
  });
  test('a variant `hook` replaces the default one (Gopashtami 2026: only the 00:30 Short, its own greeting)', () => {
    const g = placements(festivals.filter((f) => f.key === 'gopashtami'));
    assert.deepEqual(g.map((p) => `${p.date} ${p.slot} ${p.at}`), ['2026-11-17 status 00:30']);
    assert.deepEqual(hookFor(g[0]), { hi: 'गोपाष्टमी की शुभकामनाएं 🐄', say: 'गोपाष्टमी की शुभकामनाएं!', roman: 'Gopashtami ki shubhkamnayein 🐄' });
    assert.equal(titleOf(g[0]), 'Gopashtami Status 2026 🙏 | गोपाष्टमी स्टेटस वीडियो #Shorts');
    const v = buildVariant(buildFamily(g[0].festival, '.'), g[0]);
    assert.equal(v.scenes[0].big, 'गोपाष्टमी की शुभकामनाएं 🐄');
    assert.equal(v.playlist, 'Vishnu ji aur Krishna ki Kathayein');
    assert.ok(planDay('2026-11-17', inputs).uploads.some((u) => u.slot === 'status' && u.festival === 'gopashtami'));
    assert.ok(planDay('2026-11-17', inputs).uploads.some((u) => u.slot === 'movie'));
  });
});

describe('what the status job makes now (due)', () => {
  const log = '';
  const planFor = (d) => planDay(d, inputs);
  const at = (iso) => Date.parse(iso);
  test('19 Nov 10:43 IST: the Janmotsav eve (today 20:00) + 00:30 + 08:30 variants of 20 Nov, one family', () => {
    const r = due({ today: '2026-11-19', now: at('2026-11-19T10:43:00+05:30'), log, festivals, planFor });
    assert.equal(r.family, '2026-11-20');
    assert.deepEqual(r.variants.map((p) => `${p.date} ${p.slot}`), ['2026-11-19 eve', '2026-11-20 status', '2026-11-20 statusday']);
  });
  test('18 Nov: only the 2-days-before Janmotsav variant', () => {
    const r = due({ today: '2026-11-18', now: at('2026-11-18T18:46:00+05:30'), log, festivals, planFor });
    assert.deepEqual(r.variants.map((p) => `${p.date} ${p.slot} ${p.k}`), ['2026-11-18 eve 0']);
  });
  test('logged variants and the cap-dropped Tulsi Vivah eve are skipped', () => {
    const r = due({ today: '2026-11-20', now: at('2026-11-20T18:46:00+05:30'), log: '2026-11-21 | status | x | y | z\n', festivals, planFor });
    assert.equal(r.variants.length, 0);
    assert.ok(r.skipped.some((s) => /cap/.test(s)));
    assert.ok(r.skipped.some((s) => /log\.md/.test(s)));
  });
  test('an eve variant is not made after 22:30 IST', () => {
    const r = due({ today: '2026-12-03', now: at('2026-12-03T22:40:00+05:30'), log, festivals, planFor });
    assert.deepEqual(r.variants.map((p) => p.slot), ['status']);
  });
  test('family mode (slot=status + status_date) with dry: every variant of that festival', () => {
    const r = due({ today: '2026-11-11', log, festivals, planFor, family: '2026-11-20', dry: true });
    assert.equal(r.variants.length, 4);
  });
  // owner, 16 Nov 2026: a status Short every day, public 06:00 IST, made the evening before
  test('no festival variant due: the family is TOMORROW\'s day status Short (06:00, morning slot)', () => {
    // (18 Nov 2026 has its Akshaya Navami status Short since 17 Nov 2026, so a plain Wednesday: 25 Nov)
    const r = due({ today: '2026-11-24', now: at('2026-11-24T18:46:00+05:30'), log, festivals, planFor });
    assert.equal(r.family, '2026-11-25');
    assert.deepEqual(r.daystatus, { date: '2026-11-25', theme: 3, at: '06:00' });
    assert.deepEqual(r.variants, []);
  });
  test('festival variants go first; a logged morning slot, a festival morning or family mode give no day status', () => {
    assert.equal(due({ today: '2026-11-19', now: at('2026-11-19T10:43:00+05:30'), log, festivals, planFor }).daystatus, undefined);
    const logged = due({ today: '2026-11-24', now: at('2026-11-24T18:46:00+05:30'), log: '2026-11-25 | morning | 2026-11-25-morning-budhvar-ganesh | g | s\n', festivals, planFor });
    assert.equal(logged.family, null);
    assert.ok(logged.skipped.some((x) => /already in log\.md/.test(x)));
    assert.match(dayStatusDue({ today: '2026-11-20', planFor }).skip, /no day status/); // 21 Nov Tulsi Vivah: festival darshan morning
    assert.equal(due({ today: '2026-11-17', log, festivals, planFor, family: '2026-11-20', dry: true }).daystatus, undefined);
  });
});

describe('share push (owner, 16 Nov 2026)', () => {
  test('every status Short (festival variants and the day status) carries the share line; YouTube puts it LAST', () => {
    const v = buildVariant(buildFamily(festivals.find((x) => x.key === 'khatu-shyam-janmotsav'), '.'), placements(festivals).find((p) => p.festival.key === 'khatu-shyam-janmotsav'));
    for (const spec of [v, dayStatus('2026-11-18')]) {
      assert.equal(spec.share_line, SHARE_LINE);
      const d = withShareLine(`${spec.youtube_description}\n\nStatus video download karein: https://x\n\nभजन: मौलिक रचना`, spec);
      assert.equal(d.split('\n').at(-1), SHARE_LINE);
      assert.equal(d.split(SHARE_LINE).length, 2, 'once');
      assert.equal(withShareLine(d, spec), d, 'idempotent');
    }
    assert.match(SHARE_LINE, /WhatsApp स्टेटस/);
    assert.equal(withShareLine('x', {}), 'x', 'other videos unchanged');
  });
  test('Facebook never gets it: the bait rule forbids "शेयर", and the status FB caption does not contain it', () => {
    assert.ok(checkFbCaption(`जय श्री श्याम 🙏 आज किसके दर्शन किए?\nखाटू वाले श्याम\n${SHARE_LINE}\n#KhatuShyam #JaiShreeShyam #Bhakti`).some((e) => /bait/.test(e)));
    assert.doesNotMatch(dayStatus('2026-11-18').facebook_caption, /शेयर/);
  });
});

describe('specs pass scripts/validate.mjs', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'status-engine-'));
  const check = (spec) => {
    const f = path.join(dir, `${spec.slug}.json`);
    fs.writeFileSync(f, JSON.stringify(spec));
    const r = spawnSync(process.execPath, ['scripts/validate.mjs', f], { encoding: 'utf8' });
    assert.equal(r.status, 0, `${spec.slug}\n${r.stdout}${r.stderr}`);
  };
  test('every festival variant: loop, hook first, status ask, no end card', () => {
    for (const p of placements(festivals).filter((x) => x.festival.key !== 'bhai-dooj')) {
      const spec = buildVariant(buildFamily(p.festival, '.'), p);
      assert.equal(spec.loop, true);
      assert.equal(spec.scenes[0].big, hookFor(p).hi);
      assert.ok(!spec.scenes.some((s) => s.endcard));
      assert.match(JSON.stringify(spec), /स्टेटस पर लगाएं/);
      check(spec);
    }
  });
  // (Janmotsav 2026 is past; its hand-written spec predates the deity-first rule of 20 Nov 2026)
  test('big festivals: each variant opens on a different picture', () => {
    for (const key of ['dev-deepawali', 'makar-sankranti', 'basant-panchami', 'mahashivratri', 'holi']) {
      const f = festivals.find((x) => x.key === key);
      // the variants of the festival's own days (eve / day) all differ; the lead-time ones (2-3 days earlier) among themselves
      for (const lead of [false, true]) {
        const firsts = placements([f]).filter((p) => Boolean(p.lead) === lead).map((p) => buildVariant(buildFamily(f, '.'), p).scenes[0].prompt);
        assert.equal(new Set(firsts).size, firsts.length, `${key}${lead ? ' (lead)' : ''}`);
      }
    }
  });
  test('Khatu Shyam ji is the sheesh only in every variant prompt', () => {
    for (const p of placements(festivals)) {
      if (p.festival.key === 'bhai-dooj') continue;
      for (const s of buildVariant(buildFamily(p.festival, '.'), p).scenes) {
        if (/khatu shyam ji|shyam baba|baba shyam/i.test(s.prompt) && !/temple|devotees/i.test(s.prompt)) assert.match(s.prompt, /sheesh|head only/i, s.prompt);
      }
    }
  });
  test('trial reel specs pass too (Instagram only, greeting-first hook)', () => {
    for (const p of placements(festivals).filter((x) => x.slot === 'status' && x.date >= '2026-11-21')) {
      const t = trialVariant(buildFamily(p.festival, '.'), p);
      assert.equal(t.slug, `${slugOf(p)}-trial`);
      check(t);
    }
  });
  test('day status Shorts for every weekday and Gyaras', () => {
    for (let i = 0; i < 7; i++) check(dayStatus(addDays('2026-11-16', i)));
    check(dayStatus('2026-12-04', { theme: 'gyaras' }));
  });
});

describe('first frame, send card, length, captions (research 20 Nov 2026)', () => {
  const upcoming = placements(festivals).filter((p) => p.date >= '2026-11-21');
  const specs = [...upcoming.map((p) => buildVariant(buildFamily(p.festival, '.'), p)), ...[0, 1, 2, 3, 4, 5, 6].map((i) => dayStatus(addDays('2026-11-23', i)))];
  test('frame 0 is a deity picture whenever the Short has one, its prompt asking for the face large and clear', () => {
    for (const s of specs) {
      if (!s.scenes.some((x) => x.deity)) continue;
      assert.equal(s.scenes[0].deity, true, s.slug);
      if (!/shivling/i.test(s.scenes[0].prompt)) assert.ok(s.scenes[0].prompt.endsWith(FACE_FIRST), s.slug);
    }
  });
  test('subscribe pill (owner 5 Dec 2026): middle scene only, drawn not spoken, the loop ends keep the status ask', () => {
    for (const s of specs) {
      assert.deepEqual(s.scenes.map((x) => x.cta), [undefined, SUB_PILL, COMMENT_PILL], s.slug);
      assert.doesNotMatch(s.scenes.map((x) => x.tts).join(' '), /कमेंट/, s.slug);
      assert.equal(s.cta, 'स्टेटस पर लगाएं 📲', s.slug);
      assert.doesNotMatch(s.scenes.map((x) => x.tts).join(' '), /सब्सक्राइब/, s.slug);
      assert.match(s.youtube_description, /roz subah naye status ke liye channel Subscribe karein/, s.slug);
    }
    assert.ok([...SUB_PILL].length <= 40);
    // drawn above the text (clear of the Shorts player's bottom fifth), checked by the text gate
    const s = specs[0];
    const mid = overlayHtml(s.scenes[1], s);
    assert.ok(mid.includes(SUB_PILL) && !mid.includes(s.cta) && /class="cta" style="bottom:(460|560)px"/.test(mid));
    assert.ok(overlayHtml(s.scenes[0], s).includes(s.cta));
    assert.ok(overlayTexts(s).some((t) => t.where === 'scene 2 cta' && t.text === SUB_PILL));
  });
  test('every status Short ends on its greeting card without the "send to family" pill (owner, 21 Dec 2026), the same line on Instagram and Facebook', () => {
    assert.ok(SEND_PILL);
    for (const s of specs) {
      assert.ok(s.send.big && s.send.pill === null && s.greeting === wishFor([s.send.pre, s.send.big], '').line, s.slug);
      assert.doesNotMatch(`${s.send.pre} ${s.send.big}`, /शेयर|\d/);
      assert.ok(s.instagram_caption.split('\n').includes(s.greeting) && !s.instagram_caption.includes('भेजें'), s.slug);
      const fb = fbVideoCaption(s).text;
      assert.ok(fb.includes(s.greeting), `${s.slug}: ${fb}`);
      assert.doesNotMatch(fb, /भेजें|शेयर/);
    }
    const dd = specs.find((s) => /dev-deepawali/.test(s.slug));
    assert.equal(dd.greeting, 'आपको और आपके परिवार को देव दीपावली की शुभकामनाएं 🙏');
    assert.equal(dayStatus('2026-11-23').greeting, 'आपका दिन मंगलमय हो, शुभ सोमवार, हर हर महादेव 🙏');
  });
  test('15-30 s: 3 scenes of 6 s', () => {
    assert.equal(STATUS_HOLD, 6);
    for (const s of specs) assert.ok(s.scenes.every((x) => x.hold === 6) && s.scenes.length === 3, s.slug);
  });
  test('Instagram captions: at most 5 hashtags, short', () => {
    for (const s of specs) {
      assert.ok((s.instagram_caption.match(/#\w+/g) || []).length <= IG_TAGS_MAX, s.slug);
      assert.ok(s.instagram_caption.split('\n').length <= 4 && s.instagram_caption.length < 400, s.slug);
    }
    assert.equal(capHashtags('Somnath darshan 🙏\n\n#A #B #C #D #E #F #G\nPhoto: x'), 'Somnath darshan 🙏\n\n#A #B #C #D #E\nPhoto: x');
    assert.equal(capHashtags('a #A b #a\n#B #C\n#D #E #F'), 'a #A b\n#B #C\n#D #E');
  });
  test('the trial reel: another hook, Instagram trial_params, queued at TRIAL_AT', () => {
    const f = festivals.find((x) => x.key === 'dev-deepawali');
    const p = placements([f]).find((x) => x.slot === 'status');
    const main = buildVariant(buildFamily(f, '.'), p);
    const t = trialVariant(buildFamily(f, '.'), p);
    assert.notEqual(t.scenes[0].big, main.scenes[0].big);
    assert.match(t.scenes[0].big, /शुभकामनाएं/);
    assert.notEqual(t.instagram_caption, main.instagram_caption);
    assert.equal(t.ig_trial, 'SS_PERFORMANCE');
    assert.equal(t.publish_at, TRIAL_AT);
    const params = igReelParams('x', { trial: t.ig_trial });
    assert.deepEqual(JSON.parse(params.trial_params), { graduation_strategy: 'SS_PERFORMANCE' });
    assert.equal(params.media_type, 'REELS');
    assert.equal(igReelParams('x').trial_params, undefined);
    assert.throws(() => igReelParams('x', { trial: 'ALWAYS' }));
  });
  test('Reel cover (owner 5 Dec 2026): cover_url only when a hosted thumbnail exists; short thumbnail words', async () => {
    assert.equal(igReelParams('x', { coverUrl: 'https://m.example/m/a-cover.jpg' }).cover_url, 'https://m.example/m/a-cover.jpg');
    assert.equal(igReelParams('x').cover_url, undefined);
    const { thumbWords } = await import('../story/short-thumb.mjs');
    assert.equal(thumbWords({ format: 'status', scenes: [{ big: 'शीश के दानी की जय 🙏' }] }), 'शीश के दानी की जय');
    assert.equal(thumbWords({ format: 'status', scenes: [{ big: 'कल है खाटू श्याम जन्मोत्सव और महा आरती 🙏' }] }), 'खाटू श्याम जन्मोत्सव');
    assert.ok([...thumbWords({ format: 'status', scenes: [{ big: 'आज है देवउठनी एकादशी तुलसी विवाह शुभ मुहूर्त 🙏' }] })].length <= 26);
  });
});

describe('lead time (owner, 1 Dec 2026: festival and Ekadashi status 2-3 days early, for the early searches)', () => {
  const festivals = loadFestivals('.');
  const inputs = loadInputs();
  const ahead = festivals.filter((f) => f.date >= '2026-12-06' && f.tier !== 'info');
  test('every festival / Ekadashi with the default variants gets a statusday lead 2 days before; big ones also 3; small tithis none', () => {
    assert.deepEqual(LEAD_DAYS, { status: [2], big: [3, 2] });
    for (const f of ahead) {
      const leads = placements([f]).filter((p) => p.lead);
      const own = f.variants || [];
      if (f.lead === false || (f.variants && f.tier !== 'big')) { assert.equal(leads.length, 0, f.key); continue; }
      const want = (Array.isArray(f.lead) ? f.lead : LEAD_DAYS[f.tier]).filter((d) => !own.some((v) => v.offset === -d)); // festivals.json `lead: [..]` overrides (Naya Saal 2027: [2])
      assert.deepEqual(leads.map((p) => -p.offset), want, f.key);
      for (const p of leads) { assert.equal(p.slot, 'statusday'); assert.equal(p.at, STATUSDAY_AT); assert.ok(!p.countdown); }
    }
    // Ekadashis: all of them (Utpanna 4 Dec 2026 had its lead on 2 Dec)
    for (const f of festivals.filter((x) => x.theme === 'ekadashi' && x.date >= '2026-12-04')) assert.ok(placements([f]).some((p) => p.lead && p.offset === -2), f.key);
    // a small tithi with its own single variant: none
    assert.equal(leadVariants(festivals.find((f) => f.key === 'masik-shivratri-dec')).length, 0);
    // never before LEAD_FROM (past plans keep their uploads)
    assert.ok(!placements(festivals).some((p) => p.lead && p.date < LEAD_FROM));
  });
  test('titles for the early searches, the festival name first; hooks "परसों है" / "की तैयारी"; no title twice', () => {
    const leads = placements(festivals).filter((p) => p.lead);
    assert.ok(leads.length > 20);
    const ek = leads.find((p) => p.festival.key === 'saphala-ekadashi');
    assert.equal(titleOf(ek), 'Saphala Ekadashi Kab Hai Status 2027 🙏 | सफला एकादशी कब है स्टेटस वीडियो #Shorts');
    assert.deepEqual(hookFor(ek), { hi: 'परसों है सफला एकादशी 🙏', say: 'परसों है सफला एकादशी!', roman: 'Parson hai Saphala Ekadashi 🙏' });
    const gita = leads.find((p) => p.festival.key === 'gita-jayanti');
    assert.match(titleOf(gita), /^Happy Gita Jayanti Advance Status 2026 ✨ \| गीता जयंती स्टेटस वीडियो #Shorts$/);
    const ms = leads.filter((p) => p.festival.key === 'makar-sankranti');
    assert.deepEqual(ms.map((p) => p.offset), [-3, -2]);
    assert.match(hookFor(ms[0]).hi, /की तैयारी/);
    const all = placements(festivals).map((p) => titleOf(p));
    for (const p of leads) assert.equal(all.filter((t) => t === titleOf(p)).length, 1, titleOf(p));
  });
  test('lead specs pass scripts/validate.mjs', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lead-'));
    try {
      for (const p of placements(festivals).filter((x) => x.lead)) {
        const spec = buildVariant(buildFamily(p.festival, '.'), p);
        const f = path.join(dir, `${spec.slug}.json`);
        fs.writeFileSync(f, JSON.stringify(spec));
        const r = spawnSync(process.execPath, ['scripts/validate.mjs', '--soft-topics', f], { encoding: 'utf8' });
        assert.equal(r.status, 0, `${spec.slug}: ${r.stdout}${r.stderr}`);
        assert.match(spec.slug, /^\d{4}-\d{2}-\d{2}-statusday-/);
      }
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
  test('the day plan: a lead is an extra early Short within the cap; the day keeps its own day status; never takes a festival\'s own slot', () => {
    for (const p of placements(festivals).filter((x) => x.lead && x.date >= '2026-12-06')) {
      const day = planDay(p.date, inputs);
      const own = festivals.find((f) => f.date === p.date && f.tier !== 'info');
      const planned = day.uploads.some((u) => u.slot === 'statusday' && u.festival === p.festival.key && u.k === p.k);
      // a big festival of that day keeps its own statusday; else the lead is planned
      const ownStatusday = placements(festivals).some((x) => x.date === p.date && x.slot === 'statusday' && !x.lead);
      if (ownStatusday) assert.ok(!planned, `${p.date}: the festival's own statusday wins`);
      else if (!planned) assert.ok(day.dropped?.length || placements(festivals).some((x) => x.lead && x.date === p.date && x !== p), `${p.date} ${p.festival.key}: planned`);
      if (!own && !placements(festivals).some((x) => x.date === p.date && x.countdown)) assert.ok(day.uploads.some((u) => u.kind === 'daystatus'), `${p.date}: still the day status`);
      assert.ok(day.uploads.filter((u) => u.slot !== 'long' && !u.ownCap).length <= 8, `${p.date}: within the cap`);
    }
  });
});

test('SEO / GEO (1 Dec 2026): answer-first description (the date), searched phrase first on Instagram, lead greeting uses the plain name', () => {
  const festivals = loadFestivals('.');
  for (const p of placements(festivals).filter((x) => x.date >= '2026-12-02')) {
    const s = buildVariant(buildFamily(p.festival, '.'), p);
    const first = s.youtube_description.split('\n')[0];
    assert.ok(first.includes(` ${p.festival.date.slice(0, 4)} kab hai? `) && first.includes('(Drik Panchang aur Prokerala, New Delhi).') && /day, \d{1,2} [A-Z][a-z]+ \d{4}/.test(first), `${s.slug}: ${first}`);
    const ig = s.instagram_caption.split('\n');
    assert.equal(ig[0].split(' | ')[0], s.youtube_title.split(' | ')[0], s.slug);
    assert.ok(ig.length <= 4, s.slug);
    assert.doesNotMatch(s.send.big + (s.send.pre || ''), /कब है/, s.slug);
  }
});
