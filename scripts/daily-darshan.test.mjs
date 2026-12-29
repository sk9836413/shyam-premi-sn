// scripts/daily-darshan.mjs: the three daily darshan series (owner, 30 Nov 2026). Run: node --test scripts/daily-darshan.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KHATU_SLOTS, SERIES_FROM, picName, recentPictureSets, PLAN_A_FROM, onPlanA, freshPictures, planATheme, LOOKS, topupWants, topupPrompt, gateVerdict, figureGate } from './daily-darshan.mjs';
import { overlayHtml, LOOK_CSS } from '../story/status-overlays.mjs';
import { DAILY_THEMES as PLAN_THEMES } from './status-themes.mjs';
import { AI_PICS_LINE, DARSHAN_SUB_PILL, commentPillFor, subPillFor, DAILY_DARSHAN_AT, DAILY_DARSHAN_FROM, LEAD_MIN, NOTICE_HEADING, REAL_PICS_LINE, SERIES, SPECIALS, addNotice, buildSpec, dueSeries, itemsTsv, mixedPicsLine, realPhotosFor, specialFor } from './daily-darshan.mjs';
import { fbSubject, fbVideoCaption } from './fb.mjs';
import { kindOf } from './upload-guard.mjs';
import { DARSHAN_SLOTS } from './upload-guard.mjs';
import { amazonExcluded } from './amazon.mjs';
import { clashes } from './topics.mjs';
import { deityOf } from './comments.mjs';
import { bhajanFor } from '../music/bhajan.mjs';
import { realScenesFor } from './shyam-darshan.mjs';
// the series slots before the daily remix (REMIX_SLOT, owner 21 Dec 2026: one Short of all three from 22 Dec 2026)
const SLOTS6 = DARSHAN_SLOTS.filter((x) => x !== 'darshanremix');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DAYS = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07', '2026-12-08'];
const at = (date, hm) => Date.parse(`${date}T${hm}:00+05:30`);
const pics = (s) => s.scenes.map((x) => x.real_still || x.image);
const text = (s) => JSON.stringify(s);

describe('specs', () => {
  test('three more Khatu Shyam ji series (owner, 10 Dec 2026): from 11 Dec, real stills, no still or title twice a day', () => {
    const khatu = ['shyamdaily', 'shyamkripa', 'shyamvachan', 'shyamsandhya'];
    assert.deepEqual(KHATU_SLOTS, khatu);
    assert.deepEqual(SERIES_FROM, { shyamkripa: '2026-12-11', shyamvachan: '2026-12-11', shyamsandhya: '2026-12-11' });
    for (const d of ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18']) {
      const specs = khatu.map((slot) => buildSpec(slot, d));
      const all = specs.flatMap(pics);
      assert.equal(new Set(all).size, 12, `${d}: 12 different stills ${all}`);
      assert.ok(all.every((p) => /^footage\/shyam-baba-pandal-darshan\/.+\.jpg$/.test(p)), d);
      const titles = SLOTS6.map((slot) => buildSpec(slot, d).youtube_title);
      assert.equal(new Set(titles).size, SLOTS6.length, `${d}: titles ${titles}`);
      for (const s of specs) {
        assert.ok(!/sanketik/i.test(s.youtube_description) && /asli darshan/i.test(s.youtube_description), s.slug);
        assert.ok(!/good\s*morning|सुप्रभात/i.test(s.youtube_title), s.slug);
        assert.deepEqual(s.scenes.map((x) => x.cta), [undefined, DARSHAN_SUB_PILL, commentPillFor(s.daily_darshan)], s.slug);
      }
    }
    // the evening of 10 Dec makes 11 Dec's six; 10 Dec itself never gets the new three (no catch-up before SERIES_FROM)
    const eve = dueSeries({ pausedFrom: '',  now: at('2026-12-10', '18:46'), log: ['shyamdaily', 'ranisati', 'dhandhan'].map((s) => `2026-12-10 | ${s} | x | y | z\n`).join('') });
    assert.deepEqual(eve.items.map((x) => `${x.day} ${x.slot} ${x.publish_at}`), SLOTS6.map((s) => `2026-12-11 ${s} 2026-12-11T${DAILY_DARSHAN_AT[s]}`));
    assert.ok(eve.skipped.some((x) => /2026-12-10 shyamkripa: this series starts on 2026-12-11/.test(x)));
  });
  test('subscribe pill (owner 5 Dec 2026): Khatu Shyam ji middle scene only, none on the Sati Dadi series', () => {
    const k = buildSpec('shyamdaily', '2026-12-06');
    assert.deepEqual(k.scenes.map((x) => x.cta), [undefined, DARSHAN_SUB_PILL, commentPillFor('shyamdaily')]);
    assert.match(k.youtube_description, /Comment mein "Jai Shree Shyam" likhein/);
    assert.match(k.youtube_description, /roz naye darshan ke liye channel Subscribe karein/);
    for (const slot of ['ranisati', 'dhandhan']) {
      const s = buildSpec(slot, '2026-12-06');
      assert.ok(s.scenes.every((x) => x.cta === undefined), slot);
      assert.doesNotMatch(s.youtube_description, /🔔|subscribe|comment mein/i, slot);
    }
    assert.equal(subPillFor('shyamdaily'), DARSHAN_SUB_PILL);
    assert.equal(subPillFor('ranisati'), null);
    assert.match(commentPillFor('shyamdaily'), /^कमेंट में लिखें/);
    assert.equal(commentPillFor('dhandhan'), null);
  });
  test('six series (three more Khatu ones from 11 Dec 2026), one slot each, own times', () => {
    assert.deepEqual(Object.keys(SERIES), DARSHAN_SLOTS);
    assert.deepEqual(DAILY_DARSHAN_AT, { shyamdaily: '06:30', shyamkripa: '07:00', ranisati: '08:30', dhandhan: '10:30', shyamvachan: '13:00', shyamsandhya: '21:00', darshanremix: '06:30' });
    for (const slot of SLOTS6) {
      const s = buildSpec(slot, '2026-12-01');
      assert.equal(s.slug.startsWith(`2026-12-01-${slot}-`), true);
      assert.equal(s.format, 'status');
      assert.equal(s.loop, true);
      assert.equal(s.scenes.length, 3);
      assert.equal(s.scenes[0].deity, true);
      assert.equal(s.publish_at, DAILY_DARSHAN_AT[slot]);
      assert.equal(s.daily_darshan, slot);
      assert.equal(s.no_bhajan, true);
      assert.match(s.youtube_title, /^[A-Za-z].* Status \| .+ स्टेटस वीडियो #Shorts$/u);
    }
  });
  test('consecutive days: different pictures, hooks and titles (rotation by day, not week)', () => {
    for (const slot of SLOTS6) {
      for (let i = 0; i + 1 < DAYS.length; i++) {
        const a = buildSpec(slot, DAYS[i]);
        const b = buildSpec(slot, DAYS[i + 1]);
        assert.notEqual(a.youtube_title, b.youtube_title, `${slot} ${DAYS[i]} title`);
        assert.notEqual(a.scenes[0].big, b.scenes[0].big, `${slot} ${DAYS[i]} hook`);
        assert.equal(pics(a).filter((p) => pics(b).includes(p)).length, 0, `${slot} ${DAYS[i]} pictures ${pics(a)} / ${pics(b)}`);
        assert.equal(new Set(pics(a)).size, 3, `${slot} ${DAYS[i]}: three different pictures`);
      }
      // a week of titles: 7 different ones
      assert.equal(new Set(DAYS.slice(0, 7).map((d) => buildSpec(slot, d).youtube_title)).size, 7, slot);
    }
  });
  test('Khatu: the owner\'s real pandal stills only, no AI picture label, never "Khatu mandir"', () => {
    for (const d of DAYS.slice(0, 3)) {
      const s = buildSpec('shyamdaily', d);
      assert.ok(s.scenes.every((x) => /^footage\/shyam-baba-pandal-darshan\/.+\.jpg$/.test(x.real_still) && !x.image));
      assert.ok(!/sanketik/i.test(s.youtube_description + s.instagram_caption));
      assert.ok(s.youtube_description.includes(REAL_PICS_LINE));
      assert.match(s.youtube_description, /Khatu mandir nahi/);
      assert.ok(!s.temple);
      assert.ok(s.scenes.every((x) => /sheesh/i.test(x.prompt) && /mukut/i.test(x.prompt) && !/flute/i.test(x.prompt.replace(/no flute/gi, ''))));
      // render-story shows exactly the named stills
      const real = realScenesFor(s);
      assert.deepEqual([...real.keys()], [0, 1, 2]);
      assert.deepEqual([...real.values()].map((p) => path.basename(p.file)), s.scenes.map((x) => path.basename(x.real_still)));
    }
  });
  test('Dadi series: bank pictures with the AI label (description + Instagram), sati rules, no disclaimer, no Amazon', () => {
    for (const slot of ['ranisati', 'dhandhan']) {
      for (const d of DAYS.slice(0, 3)) {
        const s = buildSpec(slot, d, { real: [] }); // the AI bank alone (the real photos: their own test)
        const all = text(s);
        for (const sc of s.scenes) {
          assert.match(sc.image, /brand\/photo-bank\/(rani-sati-dadi|dhandhan-sati-dadi)\/[a-z0-9-]+\.jpg$/);
          assert.ok(fs.existsSync(path.resolve(ROOT, 'story', 'daily-darshan', 'work', sc.image)), sc.image);
          assert.ok(!/\b(fire|flames?|pyre|burn\w*|blaze|smoke|widow)\b/i.test(sc.prompt), sc.prompt);
        }
        assert.match(s.youtube_description, /Chitra AI dwara banaye gaye hain \(sanketik\)/);
        assert.ok(s.instagram_caption.includes(AI_PICS_LINE));
        // owner, 30 Nov 2026: no Sati Nivaran Adhiniyam disclaimer, so the practice is never mentioned at all
        assert.ok(!/Adhiniyam|pratibandhit|sati\s*pratha|सती\s*प्रथा|jauhar|जौहर/i.test(all));
        assert.ok(!/\b(mela|yatra|juloos|procession|bhado|bhadi|amavasya)\b|मेला|यात्रा|भादो|अमावस्या/i.test(all));
        assert.ok(!/balidaan|amar tyag|mahima|chita|\bagni\b|\baag\b|बलिदान|महिमा|चिता|अग्नि/i.test(all));
        assert.ok(!/amazon\.|amzn|shyam0414/i.test(all));
        assert.ok(amazonExcluded(s)); // status video and sati theme: never a commerce link
        assert.equal(deityOf(s.youtube_title), 'sati'); // comment replies keep the fixed neutral sati rule
        assert.equal(bhajanFor(s, { env: { BHAJAN_VOCALS: 'on' } }), null); // no Rani Sati bhajans
      }
    }
    // the Rani Sati sanctum is a trishul (no idol): frame 0 never asks for a face
    assert.ok(!/face large/.test(buildSpec('ranisati', '2026-12-01').scenes[0].prompt));
  });
  test('validate.mjs passes on all three series for 1 and 2 Dec 2026', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dd-'));
    try {
      for (const d of ['2026-12-01', '2026-12-02']) {
        for (const slot of SLOTS6) {
          const f = path.join(dir, `${d}-${slot}.json`);
          fs.writeFileSync(f, JSON.stringify(buildSpec(slot, d, { outDir: dir })));
          const r = spawnSync(process.execPath, ['scripts/validate.mjs', f], { cwd: ROOT, encoding: 'utf8' });
          assert.equal(r.status, 0, `${d} ${slot}: ${r.stdout}${r.stderr}`);
        }
      }
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('dueSeries (which Shorts a run makes)', () => {
  const day = '2026-12-02';
  const logged = (d, ...slots) => slots.map((s) => `${d} | ${s} | ${d}-${s}-x | x | y\n`).join('');
  const due = (o) => dueSeries({ pausedFrom: '',  specials: [], ...o }); // the three series alone (festival specials: their own tests)
  test('from 17:00 IST: tomorrow\'s three with publishAt (today\'s all logged)', () => {
    const r = due({ now: at('2026-12-01', '18:46'), log: logged('2026-12-01', ...SLOTS6) });
    assert.equal(r.day, day);
    assert.deepEqual(r.items.map((x) => [x.slot, x.publish_at, Boolean(x.catchup)]), [['shyamdaily', `${day}T06:30`, false], ['ranisati', `${day}T08:30`, false], ['dhandhan', `${day}T10:30`, false]]);
  });
  test('CATCH-UP (owner, 1 Dec 2026): today\'s missed Short goes out at once, the others keep their time', () => {
    const r = due({ now: at(day, '08:15'), log: logged(day, 'shyamdaily') });
    assert.equal(r.day, day);
    // 06:30 is logged; 08:30 is under LEAD_MIN ahead: made now; 10:30 still scheduled
    assert.deepEqual(r.items.map((x) => [x.slot, x.publish_at, Boolean(x.catchup)]), [['ranisati', '', true], ['dhandhan', `${day}T10:30`, false]]);
    assert.equal(LEAD_MIN, 20);
    // a 10:43 IST run with nothing logged: all three caught up (the Khatu series of SERIES_FROM start on 11 Dec 2026)
    assert.deepEqual(due({ now: at(day, '10:43') }).items.map((x) => [x.slot, x.publish_at, x.catchup]), ['shyamdaily', 'ranisati', 'dhandhan'].map((s) => [s, '', true]));
    // dawn: all three still ahead
    assert.deepEqual(due({ now: at(day, '05:47') }).items.map((x) => x.publish_at), [`${day}T06:30`, `${day}T08:30`, `${day}T10:30`]);
    // the evening run first catches up today's missing one, then makes tomorrow's three
    const eve = due({ now: at(day, '18:46'), log: logged(day, 'shyamdaily', 'dhandhan') });
    assert.deepEqual(eve.days, [day, '2026-12-03']);
    assert.deepEqual(eve.items.map((x) => `${x.day} ${x.slot} ${x.publish_at || 'now'}`), [`${day} ranisati now`, '2026-12-03 shyamdaily 2026-12-03T06:30', '2026-12-03 ranisati 2026-12-03T08:30', '2026-12-03 dhandhan 2026-12-03T10:30']);
    // a past day is never made (its log line would land on the wrong date)
    assert.deepEqual(due({ now: at(day, '09:00'), day: '2026-12-01' }).items, []);
  });
  test('already in log.md: skipped; series filter; now=true publishes at once', () => {
    const log = logged(day, 'ranisati') + logged('2026-12-01', ...SLOTS6);
    assert.deepEqual(due({ now: at('2026-12-01', '19:46'), log }).items.map((x) => x.slot), ['shyamdaily', 'dhandhan']);
    assert.deepEqual(due({ now: at('2026-12-01', '19:46'), log, series: 'dhandhan' }).items.map((x) => x.slot), ['dhandhan']);
    const now = due({ now: at(day, '12:00'), day, publishNow: true });
    assert.deepEqual(now.items.map((x) => [x.slot, x.publish_at]), [['shyamdaily', ''], ['ranisati', ''], ['dhandhan', '']]);
  });
  test('dry run: every series of the day at its planned time; nothing before the start date', () => {
    const r = due({ now: at(day, '15:00'), day: '2026-12-01', dry: true, log: '2026-12-01 | shyamdaily | a | b | c\n' });
    assert.deepEqual(r.items.map((x) => x.publish_at), ['2026-12-01T06:30', '2026-12-01T08:30', '2026-12-01T10:30']);
    assert.equal(DAILY_DARSHAN_FROM, '2026-12-01');
    assert.deepEqual(due({ now: at('2026-11-30', '12:00') }).items, []);
  });
});

test('owner notice: one line under "## Daily darshan series" in growth.md, newest first, a failure key not repeated', () => {
  const md = '# Growth\n\n## Week of 2026-11-30\n\nx\n';
  const a = addNotice(md, '2026-12-01 dhandhan: catch-up, published at 10:52 IST');
  assert.match(a, /## Week of 2026-11-30\n\nx\n\n## Daily darshan series\n\n.+\n\n- 2026-12-01 dhandhan: catch-up/);
  const b = addNotice(a, '2026-12-01 ranisati: FAILED (render)', '2026-12-01 ranisati: FAILED');
  assert.ok(b.indexOf('ranisati: FAILED') < b.indexOf('dhandhan: catch-up'));
  assert.equal(addNotice(b, '2026-12-01 ranisati: FAILED (render, again)', '2026-12-01 ranisati: FAILED'), b);
  // a section after it is kept
  const c = addNotice(`${b}\n## Later\n\ny\n`, 'z');
  assert.match(c, /- z\n- 2026-12-01 ranisati: FAILED \(render\)\n- 2026-12-01 dhandhan: catch-up, published at 10:52 IST\n\n## Later\n\ny\n$/);
  assert.equal(NOTICE_HEADING, '## Daily darshan series');
});

test('the daily series never block another upload\'s subject (topics.mjs)', () => {
  const evening = { slug: '2026-12-02-evening-khatu-shyam-darshan', title: 'Khatu Shyam Status | x #Shorts' };
  const daily = { slug: '2026-12-02-shyamdaily-khatu-shyam-darshan', title: 'Khatu Shyam Status | खाटू श्याम स्टेटस वीडियो #Shorts', day: '2026-12-02', slot: 'shyamdaily' };
  assert.deepEqual(clashes(evening, [daily]), []);
});

describe('items file for the workflow loop', () => {
  test('a catch-up item (no publish_at) keeps its empty field through bash read (1 Dec 2026: "--publish-at 1")', () => {
    const tsv = itemsTsv([
      { slot: 'dhandhan', day: '2026-12-01', at: '10:30', publish_at: '', catchup: true },
      { slot: 'ranisati', day: '2026-12-02', at: '08:30', publish_at: '2026-12-02T08:30', catchup: false },
    ]);
    assert.equal(tsv, 'dhandhan\t2026-12-01\t10:30\t-\t1\nranisati\t2026-12-02\t08:30\t2026-12-02T08:30\t-\n');
    // The workflow's own read loop (daily-darshan.yml), run on the file.
    const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'dd-')), 'items.tsv');
    fs.writeFileSync(f, tsv);
    const sh = `while IFS=$'\t' read -r slot day at pat catchup; do [ "$at" = - ] && at=""; [ "$pat" = - ] && pat=""; [ "$catchup" = - ] && catchup=""; echo "$slot|$at|$pat|$catchup"; done < "$1"`;
    const r = spawnSync('bash', ['-c', sh, 'x', f], { encoding: 'utf8' });
    assert.equal(r.stdout, 'dhandhan|10:30||1\nranisati|08:30|2026-12-02T08:30|\n');
  });

  test('an empty list writes an empty file', () => {
    assert.equal(itemsTsv([]), '');
  });
});

describe('festival specials (Rani Sati Dadi Vivah Utsav, owner 1 Dec 2026)', () => {
  const log = '';
  test('two public on the evening before (publish now when late), one in the morning; ordinary Short slots under the daily cap', () => {
    const sp = SPECIALS.find((x) => x.theme === 'rani-sati-vivah-utsav');
    assert.deepEqual(sp.items.map((x) => [x.slot, x.day, x.at]), [['eve', '2026-12-01', '22:30'], ['statusday', '2026-12-01', '23:00'], ['status', '2026-12-02', '05:30']]);
    for (const it of sp.items) assert.equal(kindOf(it.slot), 'short'); // never the series' own cap of 1
    const late = dueSeries({ pausedFrom: '',  now: at('2026-12-01', '22:35'), log, series: 'special' });
    assert.deepEqual(late.items.map((x) => [x.slot, x.day, x.publish_at, Boolean(x.catchup)]), [
      ['eve', '2026-12-01', '', true], ['statusday', '2026-12-01', '2026-12-01T23:00', false], ['status', '2026-12-02', '2026-12-02T05:30', false]]);
    const now = dueSeries({ pausedFrom: '',  now: at('2026-12-01', '22:15'), day: '2026-12-01', publishNow: true, series: 'ranisati' });
    assert.deepEqual(now.items.map((x) => [x.slot, x.publish_at]), [['ranisati', ''], ['eve', ''], ['statusday', '']]);
    const done = dueSeries({ pausedFrom: '',  now: at('2026-12-02', '01:00'), log: '2026-12-02 | status | 2026-12-02-status-rani-sati-dadi-vivah-utsav | x | y\n' });
    assert.equal(done.items.some((x) => x.theme === 'rani-sati-vivah-utsav'), false);
    // the other series never pick the specials up
    assert.equal(dueSeries({ pausedFrom: '',  now: at('2026-12-01', '22:35'), series: 'dhandhan' }).items.some((x) => x.theme === 'rani-sati-vivah-utsav'), false);
  });

  test('specs: sati-temple rules pass validate.mjs, distinct titles and pictures, real photos labelled, AI label kept, no bhajan', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dd-sp-'));
    try {
      const specs = [['eve', '2026-12-01'], ['statusday', '2026-12-01'], ['status', '2026-12-02']].map(([slot, d]) => {
        assert.ok(specialFor(slot, d));
        const s = buildSpec(slot, d, { outDir: dir });
        const f = path.join(dir, `${s.slug}.json`);
        fs.writeFileSync(f, JSON.stringify(s));
        const r = spawnSync(process.execPath, ['scripts/validate.mjs', f], { cwd: ROOT, encoding: 'utf8' });
        assert.equal(r.status, 0, `${s.slug}: ${r.stdout}${r.stderr}`);
        return s;
      });
      assert.equal(new Set(specs.map((s) => s.youtube_title)).size, 3);
      assert.equal(new Set(specs.map((s) => s.scenes[0].image)).size, 3);
      for (const s of specs) {
        assert.match(s.slug, /^2026-12-0[12]-(eve|statusday|status)-rani-sati-dadi-vivah-utsav$/);
        assert.match(s.youtube_title, /^(Rani Sati Dadi|Dadi ji) Vivah Utsav .*Status/);
        assert.match(s.instagram_caption.split('\n')[0], /Vivah Utsav/); // the searched phrase first
        assert.match(s.youtube_description.split('\n')[0], /रानी सती दादी विवाह उत्सव की बधाई/);
        assert.equal(s.no_bhajan, true);
        assert.equal(bhajanFor(s, { env: { BHAJAN_VOCALS: 'on' } }), null);
        assert.ok(amazonExcluded(s));
        assert.doesNotMatch(text(s), /मेला|यात्रा|अमावस्या|\bmela\b|\byatra\b|अग्नि|चिता/);
        assert.match(s.youtube_description, /sanketik/); // AI pictures appear in every one of them
        assert.deepEqual(fbSubject(s).tags, ['#RaniSatiDadi', '#DadiVivahUtsav', '#JaiDadiMaa']);
      }
      // the owner's real photos (1 Dec 2026): named real, the AI label only for the others, on YouTube, Instagram, Facebook
      assert.match(specs[0].youtube_description, /Chitra 1: asli darshan \(koi AI nahi\)\. Chitra 2, 3 AI dwara banaye gaye hain \(sanketik\)\./);
      assert.match(specs[0].instagram_caption, /Chitra 1: asli darshan/);
      assert.match(fbVideoCaption(specs[0]).text, /Chitra 1: asli darshan \(koi AI nahi\)/);
      assert.match(specs[1].scenes[1].image, /footage\/rani-sati-dadi\/owner-shringar-02\.jpg$/);
      assert.equal(specs[2].pics_line, undefined);
      assert.ok(specs[2].instagram_caption.includes(AI_PICS_LINE));
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });

  test('the daily Rani Sati Short opens on a REAL photo when footage/rani-sati-dadi has them, labelled by number', () => {
    const real = realPhotosFor('rani-sati-dadi');
    assert.deepEqual(real.map((r) => r.name), ['owner-shringar-01', 'owner-shringar-02']);
    assert.deepEqual(realPhotosFor('dhandhan-sati-dadi'), []);
    const a = buildSpec('ranisati', '2026-12-03');
    const b = buildSpec('ranisati', '2026-12-04');
    assert.notEqual(a.scenes[0].image, b.scenes[0].image); // consecutive days never open on the same picture
    for (const s of [a, b]) {
      assert.match(s.scenes[0].image, /footage\/rani-sati-dadi\/owner-shringar-0[12]\.jpg$/);
      assert.match(s.scenes[1].image, /brand\/photo-bank\/rani-sati-dadi\//);
      assert.match(s.youtube_description, /Chitra 1: asli darshan \(koi AI nahi\)\. Chitra 2, 3 AI dwara banaye gaye hain \(sanketik\)\./);
      assert.ok(s.instagram_caption.includes(s.pics_line));
      assert.match(fbVideoCaption(s).text, /Chitra 1: asli darshan/);
    }
    // one real photo: every other day only
    const one = real.slice(0, 1);
    const days = DAYS.map((d) => buildSpec('ranisati', d, { real: one }).scenes[0].real_photo || null);
    assert.ok(days.some((x) => x) && days.some((x) => !x));
    for (let i = 1; i < days.length; i++) assert.ok(!(days[i] && days[i - 1]), 'never two days in a row');
    // a withdrawn or AI-marked photo is never used
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dd-real-'));
    try {
      fs.mkdirSync(path.join(dir, 'footage', 'x'), { recursive: true });
      for (const [n, lic] of [['a', { ai: false, licence: 'own' }], ['b', { ai: false, licence: 'owner-sent', withdrawn: true }], ['c', { ai: true, licence: 'own' }], ['d', { ai: false, licence: 'CC BY-SA 4.0' }]]) {
        fs.writeFileSync(path.join(dir, 'footage', 'x', `${n}.jpg`), 'x');
        fs.writeFileSync(path.join(dir, 'footage', 'x', `${n}.licence.json`), JSON.stringify(lic));
      }
      assert.deepEqual(realPhotosFor('x', dir).map((r) => r.name), ['a']);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });

  test('mixedPicsLine', () => {
    assert.equal(mixedPicsLine([1], 3), 'Chitra 1: asli darshan (koi AI nahi). Chitra 2, 3 AI dwara banaye gaye hain (sanketik).');
    assert.equal(mixedPicsLine([1, 2, 3], 3), 'Chitra 1, 2, 3: asli darshan (koi AI nahi).');
  });

  test('the daily Dadi Reels get the Dadi\'s own Facebook hashtags (were #VishnuJi #JaiShreeHari)', () => {
    assert.deepEqual(fbSubject(buildSpec('ranisati', '2026-12-03')).tags, ['#RaniSatiDadi', '#JaiDadiMaa', '#Jhunjhunu']);
    assert.deepEqual(fbSubject(buildSpec('dhandhan', '2026-12-03')).tags, ['#TidaGelaDadi', '#DhandhanDham', '#DhandhanwaliDadi']);
    assert.equal(fbSubject(buildSpec('shyamdaily', '2026-12-03')).kind, 'khatu');
  });
});

describe('Dadi series: no exact picture trio twice (Instagram hid the repeats, owner 11 Dec 2026)', () => {
  const names = (s) => s.scenes.map((x) => picName(x.image || x.real_still));
  const key = (s) => [...names(s)].sort().join('|');
  test('the 1-11 Dec history: tomorrow is a new trio and shares no picture with today (spec passes the history)', () => {
    for (const slot of ['ranisati', 'dhandhan']) {
      const recent = recentPictureSets(slot, '2026-12-12');
      assert.equal(recent[0].date, '2026-12-11');
      assert.ok(recent.length >= 10, `${slot}: ${recent.length} days of history`);
      const s = buildSpec(slot, '2026-12-12', { recent });
      assert.ok(!recent.some((r) => [...new Set(r.pics)].sort().join('|') === key(s)), `${slot}: ${names(s)} was used before`);
      assert.equal(names(s).filter((x) => recent[0].pics.includes(x)).length, 0, `${slot}: shares a picture with 11 Dec`);
      assert.equal(new Set(names(s)).size, 3);
    }
  });
  test('60 days in a row: no trio within 30 days of itself, a new frame 0 every day, at most one picture of the day before', () => {
    for (const slot of ['ranisati', 'dhandhan']) {
      const recent = [];
      // the pre-Plan-A picker (days before PLAN_A_FROM); Plan A days never repeat a picture within 30 days (tests below)
      let d = '2026-09-20';
      for (let i = 0; i < 60; i++) {
        const s = buildSpec(slot, d, { recent: [...recent] });
        const n = names(s);
        assert.equal(new Set(n).size, 3, `${slot} ${d}`);
        if (recent[0]) {
          assert.notEqual(n[0], recent[0].pics[0], `${slot} ${d}: same frame 0 as the day before`);
          assert.ok(n.filter((x) => recent[0].pics.includes(x)).length <= 1, `${slot} ${d}: ${n} / ${recent[0].pics}`);
        }
        const k = key(s);
        const last = recent.findIndex((r) => [...new Set(r.pics)].sort().join('|') === k);
        assert.ok(last < 0 || last >= 29, `${slot} ${d}: ${n} repeats the trio of ${last + 1} days before`);
        if (slot === 'ranisati') assert.match(s.scenes[0].image, /footage\/rani-sati-dadi\/owner-shringar-0[12]\.jpg$/);
        else assert.match(s.scenes[0].image, /brand\/photo-bank\/dhandhan-sati-dadi\/(shrine-niche-close|dark-two-shrines-kalash|two-red-trishuls)\.jpg$/);
        assert.ok(s.scenes.slice(1).every((x) => /brand\/photo-bank\//.test(x.image)));
        recent.unshift({ date: d, pics: n });
        d = new Date(Date.parse(`${d}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
      }
    }
  });
  test('no history = the plain day rotation (unchanged)', () => {
    for (const slot of ['ranisati', 'dhandhan']) {
      for (const d of DAYS) assert.deepEqual(names(buildSpec(slot, d, { recent: [] })), names(buildSpec(slot, d, { recent: [] })));
    }
    const s = buildSpec('dhandhan', '2026-12-04', { recent: [] });
    assert.deepEqual(names(s), ['dark-two-shrines-kalash', 'chunari-gota-thali', 'dark-sanctum-kalash']); // what 4 Dec got
  });
});

test('daily darshan pause: from the pause day nothing is due, catch-ups included', () => {
  const now = Date.parse('2026-12-18T18:00:00+05:30');
  const r = dueSeries({ now, log: '', pausedFrom: '2026-12-18' });
  assert.equal(r.items.length, 0);
  assert.ok(r.skipped.some((x) => x.includes('paused')));
  assert.ok(dueSeries({ now, log: '', pausedFrom: '' }).items.length > 0);
});

describe('Plan A (owner, 18 Dec 2026: fewer and different)', () => {
  test('Khatu once a day, Rani Sati Tue/Fri, Dhandhan Wed/Sat, the other Khatu series stop', () => {
    const now = Date.parse('2026-12-21T09:00:00+05:30'); // Monday
    const slots = (day) => dueSeries({ now: Date.parse(`${day}T03:00:00+05:30`), day, log: '', pausedFrom: '' }).items.map((x) => x.slot).sort();
    assert.ok(now);
    assert.deepEqual(slots('2026-12-19'), ['dhandhan', 'shyamdaily']); // a Saturday
    assert.deepEqual(slots('2026-12-20'), ['shyamdaily']);
    assert.deepEqual(slots('2026-12-21'), ['shyamdaily']);
    // from REMIX_FROM (22 Dec 2026): one daily remix instead of the three series
    assert.deepEqual(slots('2026-12-22'), ['darshanremix']);
    assert.deepEqual(slots('2026-12-23'), ['darshanremix']);
    assert.ok(onPlanA('shyamdaily', PLAN_A_FROM) && !onPlanA('shyamkripa', PLAN_A_FROM));
  });
  test('no fresh pictures = the day is skipped, never a repeat', () => {
    const r = dueSeries({ now: Date.parse('2026-12-19T03:00:00+05:30'), day: '2026-12-19', log: '', pausedFrom: '', fresh: (slot) => slot !== 'dhandhan' });
    assert.deepEqual(r.items.map((x) => x.slot), ['shyamdaily']);
    assert.deepEqual(r.nofresh, ['2026-12-19 dhandhan']);
    const x = dueSeries({ now: Date.parse('2026-12-22T03:00:00+05:30'), day: '2026-12-22', log: '', pausedFrom: '', fresh: () => false });
    assert.deepEqual([x.items, x.nofresh], [[], ['2026-12-22 darshanremix']]);
  });
  test('freshPictures never returns a used picture and gives null when too few are left', () => {
    const t = planATheme('ranisati');
    const all = [...t.pictures.lead, ...t.pictures.rest].map((p) => picName(p.file));
    const usedRest = t.pictures.rest.slice(0, 2).map((p) => picName(p.file));
    const pics = freshPictures(t, 3, { used: new Set(usedRest) });
    assert.equal(pics.length, 3);
    for (const p of pics) assert.ok(!usedRest.includes(picName(p.file)));
    assert.equal(new Set(pics.map((p) => picName(p.file))).size, 3);
    assert.equal(freshPictures(t, 3, { used: new Set(all) }), null);
  });
  test('the Khatu Short pools the four Khatu themes (many more hooks)', () => {
    assert.ok(planATheme('shyamdaily').hooks.length > PLAN_THEMES['daily-khatu-shyam'].hooks.length);
  });
  test('every look has overlay CSS and the CSS reaches the page', () => {
    for (const l of LOOKS) assert.ok(l in LOOK_CSS);
    assert.match(overlayHtml({ big: 'जय श्री श्याम' }, { look: 'neel' }), /6,12,44/);
    assert.doesNotMatch(overlayHtml({ big: 'जय श्री श्याम' }, {}), /6,12,44/);
  });
});

describe('Plan A AI top-up (owner, 18 Dec 2026)', () => {
  test('wants exactly the missing pictures of the next 3 days, per role', () => {
    // Fri 18 Dec -> Sat 19 (Khatu, Dhandhan), Sun 20 (Khatu), Mon 21 (Khatu)
    const pools = (slot) => (slot === 'shyamdaily' ? { face: ['a', 'b', 'c', 'd'], other: ['x', 'y', 'z'] } : { lead: ['l1'], rest: ['r1', 'r2', 'r3'] });
    const used = (slot) => new Set(slot === 'shyamdaily' ? ['a'] : ['l1']);
    const w = topupWants('2026-12-18', { pools, used });
    const count = (slot, role) => w.filter((x) => x.slot === slot && x.role === role).length;
    assert.equal(count('shyamdaily', 'face'), 0); // never AI: the owner's real stills only
    assert.equal(count('shyamdaily', 'other'), 6 - 3); // 3 days x 2, three fresh
    assert.equal(count('dhandhan', 'lead'), 0); // Dhandhan's mukh is never AI
    assert.equal(count('dhandhan', 'rest'), 0); // ... and with no fresh mukh no Dhandhan Short, so no AI pictures for it
    assert.equal(count('ranisati', 'lead'), 0); // no Tue/Fri in the window
    assert.equal(w[0].day, '2026-12-19');
    // no fresh face at all: no Khatu AI pictures either
    assert.equal(topupWants('2026-12-18', { pools, used: (slot) => new Set(slot === 'shyamdaily' ? ['a', 'b', 'c', 'd'] : ['l1']) }).filter((x) => x.slot === 'shyamdaily').length, 0);
  });
  test('prompts: Khatu darshan only as the sheesh; Dadi never an idol or a figure; seeds vary them', () => {
    assert.throws(() => topupPrompt('shyamdaily', 'face', 's1'));
    for (let i = 0; i < 20; i++) assert.doesNotMatch(topupPrompt('dhandhan', 'rest', `s${i}`), /tulsi|lotus|krishna(?!,)/i);
    assert.match(topupPrompt('shyamdaily', 'other', 's1'), /no deity figure/);
    for (const slot of ['ranisati', 'dhandhan']) for (const role of ['lead', 'rest']) assert.match(topupPrompt(slot, role, 's1'), /no idol, no statue, no human figure/);
    const seen = new Set(Array.from({ length: 12 }, (_, i) => topupPrompt('ranisati', 'rest', `s${i}`)));
    assert.ok(seen.size >= 8);
  });
});

describe('figure gate of the AI top-up (owner check, 18 Dec 2026)', () => {
  test('a person, deity, idol, face or text is never kept; hands alone are fine', () => {
    assert.equal(gateVerdict({ person: false, deity_or_idol: true, face: true, text: false, what: 'Krishna with flute' }).ok, false);
    assert.equal(gateVerdict({ person: false, deity_or_idol: false, face: false, text: false, what: 'folded hands, diyas' }).ok, true);
    assert.equal(gateVerdict(null).ok, false);
  });
  test('no key or no answer = not kept (fail closed)', async () => {
    const f = path.join(os.tmpdir(), 'gate-test.jpg');
    fs.writeFileSync(f, Buffer.from([0xff, 0xd8, 0xff, 0xd9]));
    assert.equal((await figureGate(f, { env: {} })).ok, false);
    assert.equal((await figureGate(f, { env: { GEMINI_API_KEY: 'x' }, fetchImpl: async () => ({ ok: false, status: 500, json: async () => ({}) }) })).ok, false);
  });
});

describe('daily remix (owner, 21 Dec 2026: one Short of Khatu Shyam ji, Rani Sati Dadi and Dhandhan Dadi a day)', () => {
  test('one remix at 06:30 from 22 Dec 2026; three scenes, one per group, a valid status spec without channel ask', async () => {
    const { buildRemixSpec, REMIX_FROM, REMIX_SLOT } = await import('./daily-darshan.mjs');
    assert.equal(REMIX_FROM, '2026-12-22');
    assert.equal(DAILY_DARSHAN_AT[REMIX_SLOT], '06:30');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'remix-'));
    try {
      for (const d of ['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25']) {
        const s = buildRemixSpec(d, { outDir: dir, used: new Set() });
        assert.ok(s.slug.startsWith(`${d}-darshanremix-`));
        assert.equal(s.scenes.length, 3);
        assert.ok(s.scenes.every((sc) => sc.deity === true && sc.cta === undefined));
        assert.equal(s.daily_darshan, REMIX_SLOT);
        assert.match(s.instagram_caption, /sanketik/);
        const f = path.join(dir, `${s.slug}.json`);
        fs.writeFileSync(f, JSON.stringify(s));
        const r = spawnSync(process.execPath, ['scripts/validate.mjs', f], { cwd: ROOT, encoding: 'utf8' });
        assert.equal(r.status, 0, `${d}: ${r.stdout}${r.stderr}`);
      }
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('daily remix with figureless top-up pictures (every remix of 22-23 Dec 2026 failed validation on them)', () => {
  test('their prompts name the objects only, they are not deity scenes, and the spec is valid', async () => {
    const { buildRemixSpec, objectsOnly } = await import('./daily-darshan.mjs');
    const p = objectsOnly('A brass lamp in a Shyam Baba darbar, no deity figure, no people, at dawn; no people, no face, no text');
    assert.equal(p, 'A brass lamp in a Shyam Baba darbar, at dawn; a still life of these objects only, nobody in the picture');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'remix-topup-'));
    try {
      const s = buildRemixSpec('2026-12-24', { outDir: dir, stills: [], used: new Set() }); // no fresh owner still: a top-up
      const top = s.scenes.filter((sc) => /topup-/.test(sc.image || ''));
      assert.ok(top.length >= 1);
      assert.ok(top.every((sc) => !sc.deity && !/\bno (face|text|deity)\b/.test(sc.prompt)));
      assert.equal(s.scenes[0].deity, true);
      const f = path.join(dir, `${s.slug}.json`);
      fs.writeFileSync(f, JSON.stringify(s));
      const r = spawnSync(process.execPath, ['scripts/validate.mjs', f], { cwd: ROOT, encoding: 'utf8' });
      assert.equal(r.status, 0, `${r.stdout}${r.stderr}`);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('remix motion (owner, 21 Dec 2026: "slideshow band", the second Kaggle account)', () => {
  test('only AI temple pictures of the bank get a clip, named after the scene\'s final place; never the Khatu still or an owner picture; no face in the prompt', async () => {
    const { buildRemixSpec, remixAnimatable } = await import('./daily-darshan.mjs');
    const { motionPrompt } = await import('../animate/kaggle.mjs');
    let animated = 0;
    for (let i = 0; i < 10; i++) {
      const d = new Date(Date.parse('2026-12-22') + i * 864e5).toISOString().slice(0, 10);
      const s = buildRemixSpec(d, { used: new Set() });
      s.scenes.forEach((sc, j) => {
        if (!sc.video) return;
        animated++;
        assert.equal(sc.video, `clips/${d}-darshanremix/${j}.mp4`);
        assert.ok(!sc.real_still && !sc.real_photo && !/owner-/.test(sc.image), sc.image);
        assert.ok(remixAnimatable(path.join(ROOT, 'story', 'daily-darshan', 'work', sc.image.replace(/\.jpg$/, '.json'))));
        const p = motionPrompt(sc);
        assert.doesNotMatch(p, /deity's face|bindi|nath\b/i);
        assert.match(p, /No face, no person, no figure/);
      });
      assert.ok(s.scenes.every((sc) => !sc.real_still || !sc.video));
    }
    assert.ok(animated > 0);
  });
});
