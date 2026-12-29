// Facebook reach plan (owner, 11 Nov 2026: monetization challenge): scripts/fb.mjs (plan, times, caption template),
// the Facebook side of meta.mjs and photos.mjs, and scripts/fb-daily.mjs (insights progress, share kit rotation).
// Run: node --test scripts/fb.test.mjs
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FB_MAX_REELS, FB_RANK, GAP_MIN, assemble, checkFbCaption, fbDay, fbDecision, fbHashtags, fbLongText, fbPhotoCaption, fbPosted, fbSubject, fbVideoCaption, hindiName, igHashtags, igTagList, istAt, splitCaption } from './fb.mjs';
import { addDays, loadInputs, planDay } from './day-plan.mjs';
import { placements } from './status-engine.mjs';
import { fbAtOption, planShort } from './meta.mjs';
import { SLOTS, checkFbPost, plan as photoPlan, slotsToBuild } from './photos.mjs';
import { cardHtml } from './photo-cards.mjs';
import { bestVideos, groupsFor, metaDay, progress, todaysVideos, fbSlugs, shareLine } from './fb-daily.mjs';

const fest = (date, key, tier = 'status', theme = 'ekadashi') => ({
  date, key, tier, theme, label: key, names: [{ en: `${key} a`, hi: 'क' }, { en: `${key} b`, hi: 'ख' }], sources: [],
});
const synth = (list, o = {}) => ({
  festivals: new Map(list.map((f) => [f.date, { name: f.label, tier: f.tier, key: f.key, theme: f.theme }])),
  placements: placements(list), movies: new Map(), kalyug: true, kalyugLogged: new Set(), ...o,
});
const vids = (d) => d.videos.map((v) => `${v.slot} ${v.at}`);
const at = (date, hm) => istAt(date, hm);
// These tests pin the placement mechanism at the 90-minute gap they were written for (owner, 13 Nov 2026); the
// production gap is GAP_MIN (30 min from 11 Dec 2026, every Short on Facebook again) and is tested on its own below.
process.env.SPS_FB_GAP_MIN = '90';
// the spacing and feed tests were written for every Short + the long video on Facebook (before 23 Dec 2026)
process.env.SPS_FB_MAX_REELS = '0';
process.env.SPS_FB_LONG = 'on';
const NO_CAP = { SPS_FB_MAX_REELS: '0', SPS_FB_GAP_MIN: '90' }; // spacing tests written before the 3-a-day cap (9 Dec 2026)
const CAP3 = { SPS_FB_MAX_REELS: '3', SPS_FB_GAP_MIN: '90' }; // the 3-a-day cap (9-11 Dec 2026), still available by env

describe('the Facebook day plan: every Short is a Facebook Reel, 90 min apart (owner, 13 Nov 2026)', () => {
  test('normal day: day-status Reel 06:00 (dawn, made the evening before; owner 16 Nov 2026), evening darshan 20:30, photo 06:30', () => {
    const d = fbDay('2026-12-11', synth([]));
    assert.deepEqual(vids(d), ['morning 06:00', 'evening 20:30']);
    assert.equal(d.videos[0].dawn, true);
    assert.equal(d.photo.at, '06:30');
  });
  test('festival eve: the status Reel keeps 20:00, the evening darshan moves to 18:30; the day-status Short and the 14:30 Kalyug are Reels too', () => {
    const d = fbDay('2026-12-03', synth([fest('2026-12-04', 'x')]));
    assert.deepEqual(vids(d), ['morning 06:00', 'kalyug 14:30', 'evening 18:30', 'eve 20:00']);
  });
  test('big festival day: 00:30 status + 07:30 statusday (08:30 until 20 Nov 2026) + evening darshan, all three', () => {
    const d = fbDay('2026-12-04', synth([fest('2026-12-04', 'x', 'big')]));
    assert.deepEqual(vids(d), ['status 00:30', 'statusday 07:30', 'evening 20:30']);
  });
  test('Kalyug and the Dadi-Chhotu noon Short (a Page video, over 90 s) are on Facebook now', () => {
    const tue = fbDay('2026-12-08', synth([]));
    assert.deepEqual(vids(tue), ['morning 06:00', 'kalyug 14:30', 'evening 20:30']); // 14:30 from 25 Nov 2026 (08:00 = Kailash / POV)
    const wed = fbDay('2026-12-09', synth([], { kalyug: false }));
    assert.deepEqual(wed.videos.map((v) => `${v.slot} ${v.at} ${v.type}`), ['morning 06:00 reel', 'noon 15:00 video', 'evening 20:30 reel']);
  });
  test('movie day: the 06:00 day status + the movie part (Page video) 07:30 (90 min) + evening darshan', () => {
    const d = fbDay('2026-12-15', synth([], { movies: new Map([['2026-12-15', 's part 1']]) }));
    assert.deepEqual(vids(d), ['morning 06:00', 'movie 07:30', 'evening 20:30']);
    assert.equal(d.videos.find((v) => v.slot === 'movie').type, 'video');
  });
  test('a crowded morning: statusday 07:30 keeps its time, the movie part moves 90 min away (09:00); with the cap of 8 the evening darshan stays', () => {
    const d = fbDay('2026-12-04', synth([fest('2026-12-04', 'x', 'big')], { movies: new Map([['2026-12-04', 's part 1']]) }));
    assert.deepEqual(vids(d), ['status 00:30', 'statusday 07:30', 'movie 09:00', 'evening 20:30']);
  });
  test('cap 8 (from 25 Nov 2026): the fullest real days still fit, 90 min apart, before the next 00:30 status', () => {
    const prev = process.env.KALYUG;
    process.env.KALYUG = 'on';
    const inputs = { ...loadInputs('.'), cap4From: '9999-12-31' }; // the 8-cap rules (4 Shorts a day from 22 Dec 2026)
    if (prev === undefined) delete process.env.KALYUG; else process.env.KALYUG = prev;
    assert.deepEqual(vids(fbDay('2026-11-26', inputs)), ['morning 06:00', 'kailash 08:00', 'kalyug 14:30', 'facts 17:00', 'evening 20:30']);
    assert.deepEqual(vids(fbDay('2026-11-27', inputs)), ['status 00:30', 'pov 08:00', 'morning 10:30', 'facts 17:00', 'evening 20:30']);
    assert.deepEqual(vids(fbDay('2026-11-30', inputs)), ['morning 06:00', 'kailash 08:00', 'facts 17:00', 'evening 18:30', 'eve 20:00']);
    // Lohri (a Thursday) with the Makar Sankranti eve status: 6 Reels, and Makar Sankranti day itself
    // (the jab 08:00 and kahani 13:00 Shorts stopped after 10 Dec 2026, owner 10 Dec 2026; from 12 Dec 2026 one daily
    // katha Short, kahani or jab, owner 11 Dec 2026: jab on Lohri, kahani on Makar Sankranti; + Gopal Kaka 12:00 and Chintu
    // 20:30 every day, char-series.mjs). At this test's 90 min gap Lohri's darshan goes to 22:00; at GAP_MIN (30) it keeps its time.
    assert.deepEqual(vids(fbDay('2027-01-14', inputs)), ['status 00:30', 'morning 10:30', 'kaka 12:00', 'jab 15:30', 'facts 17:00', 'eve 19:00', 'chintu 20:30', 'evening 22:00']);
    assert.deepEqual(vids(fbDay('2027-01-15', inputs)), ['status 00:30', 'statusday 07:30', 'kaka 12:00', 'kahani 15:30', 'facts 17:00', 'evening 18:30', 'chintu 20:30']);
    // a crowded synthetic override day (7 Reels: status 00:30, dawn bhajan 06:00, Kalyug, facts, darshan, eve, extra bhajan)
    // still keeps 90 min and ends before 23:00
    const many = fbDay('2026-12-15', synth([fest('2026-12-15', 'x', 'status', 'pradosh'), fest('2026-12-16', 'y')], {
      override: { days: { '2026-12-15': { slots: { morning: { kind: 'bhajan', day: 'x', title: 't' }, bhajan: { kind: 'bhajan', day: 'x', title: 'u', at: '19:45' } } } } },
      extraDay: '2026-12-15', series: { kailash: { on: true, logged: new Set(), tieIns: new Map() }, pov: { on: true, logged: new Set(), tieIns: new Map() } },
      kalyugLogged: new Set(['2026-12-15']), factsLogged: new Set(['2026-12-15']) }));
    const times = many.videos.map((v) => at('2026-12-15', v.at)).sort((a, b) => a - b);
    for (let k = 1; k < times.length; k++) assert.ok(times[k] - times[k - 1] >= GAP_MIN * 60e3, vids(many).join(', '));
    assert.ok(many.videos.length >= 6 && many.videos.every((v) => v.at <= '23:00'), vids(many).join(', '));
  });
  test('the real calendar (11 Nov 2026 - 31 Jan 2027): every YouTube Short is on Facebook, 90 min apart, the long one as a feed video (12:30; bhajan / mantra long 05:30)', () => {
    const inputs = loadInputs('.');
    for (let d = '2026-11-11'; d <= '2027-01-31'; d = addDays(d, 1)) {
      const p = fbDay(d, inputs);
      const shorts = planDay(d, inputs).uploads.filter((u) => u.slot !== 'long').map((u) => u.slot).sort();
      assert.deepEqual(p.videos.map((v) => v.slot).sort(), shorts, d);
      const times = p.videos.map((v) => at(d, v.at)).sort((a, b) => a - b);
      for (let i = 1; i < times.length; i++) assert.ok(times[i] - times[i - 1] >= GAP_MIN * 60e3, `${d}: ${vids(p)}`);
      const next = fbDay(addDays(d, 1), inputs).videos.filter((v) => v.slot === 'status');
      if (next.length && times.length) assert.ok(at(addDays(d, 1), '00:30') - times.at(-1) >= GAP_MIN * 60e3, `${d}: ${vids(p)} / next day 00:30`);
      const long = planDay(d, inputs).uploads.find((u) => u.slot === 'long');
      assert.deepEqual(p.feed.map((v) => `${v.slot} ${v.at} ${v.type} ${v.role}`), long ? [`long ${long.dawn ? '05:30' : '12:30'} video feed`] : [], d);
      // nothing but a dawn bhajan / day status Reel (06:00) or a 00:30 status Reel is planned between 01:00 and 07:00
      for (const v of p.videos) if (v.at >= '01:00' && v.at < '07:00') assert.ok(v.at === '06:00' && planDay(d, inputs).uploads.find((u) => u.slot === v.slot)?.dawn, `${d}: ${vids(p)}`);
    }
  });
});

describe('fbDecision: the flag each workflow step passes', () => {
  const i = synth([fest('2026-12-04', 'x')]);
  test('evening darshan made at noon -> scheduled 20:30; on an eve day 18:30', () => {
    assert.deepEqual(fbDecision({ date: '2026-12-10', slot: 'evening', now: at('2026-12-10', '12:00'), inputs: i }).at, '2026-12-10T20:30');
    assert.equal(fbDecision({ date: '2026-12-03', slot: 'evening', now: at('2026-12-03', '12:00'), inputs: i }).at, '2026-12-03T18:30');
  });
  test('eve day, evening Short ready only at 18:46 -> 21:30 (90 min after the 20:00 status)', () => {
    assert.equal(fbDecision({ date: '2026-12-03', slot: 'evening', now: at('2026-12-03', '18:46'), inputs: i }).at, '2026-12-03T21:30');
  });
  test('day-status Short made the evening before -> scheduled 06:00; made by the morning fallback -> now; ready at 17:00 -> still posted (no grace cut-off), 90 min before the 20:30 Reel', () => {
    const ev = fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-09', '18:50'), inputs: i });
    assert.equal(ev.at, '2026-12-10T06:00', ev.why);
    assert.match(ev.why, /dawn day status/);
    assert.equal(fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-10', '10:00'), inputs: i }).at, 'now');
    assert.equal(fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-10', '11:00'), inputs: i }).at, 'now');
    const late = fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-10', '17:00'), inputs: i });
    assert.equal(late.post, true);
    assert.equal(late.at, 'now');
    const later = fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-10', '19:30'), inputs: i });
    assert.equal(later.at, '2026-12-10T22:00', later.why); // 20:30 + 90 min
  });
  test('two Shorts ready close together: the second is SCHEDULED 90 min after the first (published.md)', () => {
    const md = [
      '- 2026-12-10-morning-x | claim: 2026-12-10 morning by run 1 at 2026-12-10T05:00:00.000Z',
      '- 2026-12-10-morning-x | youtube: https://youtube.com/shorts/a | social: fb: https://www.facebook.com/reel/111 | ig: https://ig',
    ].join('\n');
    const posted = fbPosted(md);
    assert.deepEqual(posted, [{ slug: '2026-12-10-morning-x', date: '2026-12-10', slot: 'morning', at: Date.parse('2026-12-10T05:00:00.000Z') }]);
    // the morning Reel went out at 10:30 IST; a replacement Short of another slot ready at 10:40 -> 12:00
    const d = fbDecision({ date: '2026-12-10', slot: 'pov', now: at('2026-12-10', '10:40'), inputs: i, posted, env: NO_CAP });
    assert.equal(d.at, '2026-12-10T12:00', d.why);
  });
  test('a Reel scheduled for 20:30 already (published.md) pushes a late Short to 22:00', () => {
    const md = '- 2026-12-10-evening-x | youtube: y | social: fb: https://www.facebook.com/reel/222 (scheduled 2026-12-10T15:00:00.000Z) | ig: pending z';
    const d = fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-10', '20:00'), inputs: i, posted: fbPosted(md) });
    assert.equal(d.at, '2026-12-10T22:00', d.why);
  });
  test('status variants at their own time; statusday, noon and kalyug go to Facebook too', () => {
    assert.equal(fbDecision({ date: '2026-12-04', slot: 'status', festivalDate: '2026-12-04', now: at('2026-12-03', '19:00'), inputs: i }).at, '2026-12-04T00:30');
    assert.equal(fbDecision({ date: '2026-12-03', slot: 'eve', festivalDate: '2026-12-04', now: at('2026-12-03', '12:30'), inputs: i }).at, '2026-12-03T20:00');
    const big = synth([fest('2026-12-04', 'x', 'big')]);
    assert.equal(fbDecision({ date: '2026-12-04', slot: 'statusday', now: at('2026-12-03', '19:00'), inputs: big }).at, '2026-12-04T07:30');
    assert.equal(fbDecision({ date: '2026-12-09', slot: 'noon', now: at('2026-12-09', '13:00'), inputs: synth([]) }).at, '2026-12-09T15:00');
    assert.equal(fbDecision({ date: '2026-12-08', slot: 'kalyug', now: at('2026-12-07', '21:00'), inputs: synth([]) }).at, '2026-12-08T14:30');
  });
  test('the owner-footage Reel wants 07:15 (owner-footage.json, 20 Nov 2026) and stays 90 min from the planned Reels', () => {
    const now = at('2026-12-03', '19:00');
    // a normal day: the 06:00 dawn day status -> 07:30 (07:15 is only 75 min after it)
    assert.equal(fbDecision({ date: '2026-12-11', slot: 'owner', at: '07:15', now, inputs: synth([]) }).at, '2026-12-11T07:30');
    // a big festival day: the 07:30 statusday Reel -> 09:00
    assert.equal(fbDecision({ date: '2026-12-04', slot: 'owner', at: '07:15', now, inputs: synth([fest('2026-12-04', 'x', 'big')]) }).at, '2026-12-04T09:00');
    // a 00:30 festival day without a dawn Reel: 07:15 itself
    assert.equal(fbDecision({ date: '2026-12-04', slot: 'owner', at: '07:15', now, inputs: synth([fest('2026-12-04', 'x', 'status', 'pradosh')]) }).at, '2026-12-04T07:15');
  });
  test('a Short not in the plan (a replacement) still goes to Facebook, at a free time', () => {
    const d = fbDecision({ date: '2026-12-10', slot: 'bhajan', now: at('2026-12-10', '12:00'), inputs: i });
    assert.equal(d.post, true);
    assert.equal(d.at, '2026-12-10T19:00', d.why); // wanted 19:45, but the 20:30 evening Reel is 45 min away
  });
  test('no plain long katha any more (owner, 16 Nov 2026): a day without a mantra jaap / jukebox has no feed video', () => {
    const m = synth([fest('2026-12-04', 'x', 'big')], { movies: new Map([['2026-12-15', 's part 1']]) });
    for (const d of ['2026-12-02', '2026-12-04', '2026-12-15']) {
      const day = fbDay(d, m);
      assert.ok(day.videos.length >= 2, d);
      assert.deepEqual(day.feed, [], d);
      assert.equal(fbDecision({ date: d, slot: 'long', now: at(d, '10:00'), inputs: m }).post, false, d);
    }
  });
  test('a date-scoped override katha (12:30 feed): straight away up to 6 h late, then not at all', () => {
    const o = synth([], { override: { days: { '2026-12-02': { long: { what: 'override katha' } } } } });
    assert.deepEqual(fbDay('2026-12-02', o).feed, [{ slot: 'long', at: '12:30', kind: 'long', role: 'feed', type: 'video' }]);
    assert.deepEqual(fbDecision({ date: '2026-12-02', slot: 'long', now: at('2026-12-02', '10:00'), inputs: o }), { post: true, at: '2026-12-02T12:30', why: 'feed 12:30 IST' });
    assert.equal(fbDecision({ date: '2026-12-02', slot: 'long', now: at('2026-12-02', '12:20'), inputs: o }).at, 'now');
    assert.equal(fbDecision({ date: '2026-12-02', slot: 'long', now: at('2026-12-02', '18:00'), inputs: o }).at, 'now');
    assert.equal(fbDecision({ date: '2026-12-02', slot: 'long', now: at('2026-12-02', '18:45'), inputs: o }).post, false);
  });
  test('the long katha Facebook text: no like/share/subscribe line, the subject\'s 3 hashtags', () => {
    const yt = 'Chhath Puja ke chaar din.\nYe katha lok manyata ke anusar hai.\nJai Shree Shyam 🙏\nVideo achha laga ho to Like, Share aur Shyam Premi SN ko Subscribe karein.\n#ChhathPuja #NahayKhay #ChhathiMaiya';
    const t = fbLongText(yt);
    assert.doesNotMatch(t, /Like|Share|Subscribe/);
    assert.equal(t.split('\n').at(-1), '#ChhathPuja #ChhathiMaiya #Bhakti'); // Chhath: no Khatu Shyam tags
    assert.match(t, /^Chhath Puja ke chaar din\.\nYe katha/);
    assert.equal(fbLongText('Khatu Shyam ji ki katha.\n#KhatuShyam #Barbarik').split('\n').at(-1), '#KhatuShyam #JaiShreeShyam #Barbarik');
    assert.equal(fbLongText('Somnath ki katha.\nJai Shree Shyam 🙏\n#Somnath #Jyotirlinga', { deity: 'Mahadev (Somnath)', temple: 'somnath' }).split('\n').at(-1), '#Mahadev #HarHarMahadev #Somnath');
  });
});

describe('hashtags match the subject (owner, 13 Nov 2026)', () => {
  test('Khatu Shyam content: #KhatuShyam #JaiShreeShyam + 1 topical', () => {
    assert.deepEqual(fbHashtags({ youtube_title: 'Khatu Shyam Mandir Darshan | खाटू श्याम मंदिर #Shorts', temple: 'khatu-shyam-mandir' }), ['#KhatuShyam', '#JaiShreeShyam', '#KhatuShyamMandir']);
    assert.deepEqual(fbHashtags({ format: 'status', festival: 'Khatu Shyam Janmotsav', youtube_title: 'Khatu Shyam Janmotsav Status 2026 | श्याम जन्मोत्सव स्टेटस #Shorts' }), ['#KhatuShyam', '#JaiShreeShyam', '#KhatuShyamJanmotsav']);
    assert.deepEqual(fbHashtags({ format: 'status', festival: 'Gyaras (Dev Uthani Ekadashi)', deity: 'Khatu Shyam ji' }), ['#KhatuShyam', '#JaiShreeShyam', '#Gyaras']);
  });
  test('a festival not about Khatu Shyam ji: the festival tag + 2 generic ones (Chhath bhajan, Chhath status)', () => {
    const bhajan = JSON.parse(fs.readFileSync('story/published/2026-11-13-bhajan-chhath-nahay-khay-geet.json', 'utf8'));
    assert.deepEqual(fbHashtags(bhajan), ['#ChhathPuja', '#ChhathGeet', '#Bhakti']);
    assert.deepEqual(fbHashtags({ format: 'status', festival: 'Chhath Puja (Nahay Khay)' }), ['#ChhathPuja', '#ChhathiMaiya', '#Bhakti']);
    assert.deepEqual(fbHashtags({ format: 'status', festival: 'Masik Shivratri' }), ['#Shivratri', '#HarHarMahadev', '#Bhakti']);
    assert.deepEqual(fbHashtags({ format: 'status', festival: 'Gopashtami' }), ['#Gopashtami', '#JaiShreeKrishna', '#Bhakti']);
    // the 13 Nov Reel: its caption kept the Khatu tags; the Facebook text now gets the Chhath ones
    const fb = fbVideoCaption({ ...bhajan, bhajan: { id: bhajan.bhajan_id } }).text;
    assert.equal(fb.split('\n').at(-1), '#ChhathPuja #ChhathGeet #Bhakti');
    assert.doesNotMatch(fb, /#KhatuShyam|#JaiShreeShyam/);
  });
  test('deity / temple content: the deity tag + its greeting + the temple or #Bhakti', () => {
    assert.deepEqual(fbHashtags({ deity: 'Mahadev', youtube_title: 'Mahadev Status | महादेव #Shorts' }), ['#Mahadev', '#HarHarMahadev', '#Bhakti']);
    assert.deepEqual(fbHashtags({ temple: 'somnath-jyotirlinga', youtube_title: 'Somnath Jyotirlinga Darshan | सोमनाथ #Shorts' }), ['#Mahadev', '#HarHarMahadev', '#SomnathJyotirlinga']);
    assert.deepEqual(fbHashtags({ format: 'status', day_status: 'guruvar-vishnu', festival: 'Guruvar Vishnu ji', deity: 'Vishnu ji / Sai Baba (Guruvar)' }), ['#VishnuJi', '#JaiShreeHari', '#Bhakti']);
    assert.deepEqual(fbHashtags({ temple: 'vaishno-devi', youtube_title: 'Vaishno Devi Darshan | वैष्णो देवी #Shorts' }), ['#MataRani', '#JaiMataDi', '#VaishnoDevi']);
  });
  test('the check: Khatu tags on a non-Khatu post fail; the subject\'s own tags pass', () => {
    const chhath = { format: 'status', festival: 'Chhath Puja (Kharna)', bhajan_short: true };
    const body = 'जय छठी मइया 🙏 खरना की खीर आपके घर किस चूल्हे पर बनती है?\nछठ का दूसरा दिन खरना, गुड़ की खीर और रोटी का प्रसाद।';
    assert.ok(checkFbCaption(`${body}\n\n#KhatuShyam #JaiShreeShyam #ChhathPuja`, { draft: true, subject: chhath }).some((e) => /not about Khatu/.test(e)));
    assert.deepEqual(checkFbCaption(`${body}\n\n#ChhathPuja #ChhathGeet #Bhakti`, { draft: true, subject: chhath }), []);
    assert.deepEqual(checkFbCaption(`${body}\n\n#Chhath2026 #ChhathiMaiya #Bhakti`, { draft: true, subject: chhath }), []);
    assert.ok(checkFbCaption(`${body}\n\n#Bhakti #Devotion #Hindu`, { draft: true, subject: chhath }).some((e) => /name the subject/.test(e)));
    const khatu = { temple: 'khatu-shyam-mandir' };
    const kb = 'हारे का सहारा, बाबा श्याम हमारा 🙏 क्या आप कभी खाटू धाम गए हैं?\nसीकर, राजस्थान में बाबा श्याम का धाम।';
    assert.deepEqual(checkFbCaption(`${kb}\n\n#KhatuShyam #JaiShreeShyam #KhatuDham`, { draft: true, subject: khatu }), []);
    assert.ok(checkFbCaption(`${kb}\n\n#ShyamBaba #KhatuDham #Bhakti`, { draft: true, subject: khatu }).some((e) => /#KhatuShyam #JaiShreeShyam/.test(e)));
    // without a subject the caption's own text decides (the sign-off "जय श्री श्याम" alone does not make it Khatu content)
    assert.ok(checkFbCaption(`${body} जय श्री श्याम\n\n#KhatuShyam #JaiShreeShyam #ChhathPuja`).some((e) => /not about Khatu/.test(e)));
  });
  test('Instagram: same subject-matching (Khatu-only tags swapped on non-Khatu posts; Khatu posts unchanged)', () => {
    const chhath = { festival: 'Chhath Puja' };
    assert.deepEqual(igTagList(['#JaiShreeShyam', '#KhatuShyam', '#ShyamBaba', '#ChhathiMaiya', '#SuryaDev'], chhath), ['#ChhathPuja', '#ChhathiMaiya', '#SuryaDev']);
    assert.deepEqual(igTagList(['#KhatuShyam', '#JaiShreeShyam', '#KhatuDham'], { temple: 'khatu-shyam-mandir' }), ['#KhatuShyam', '#JaiShreeShyam', '#KhatuDham']);
    const cap = 'Somnath ke darshan 🙏\nJai Shree Shyam\n\n#KhatuShyam #Somnath #JaiShreeShyam #HarHarMahadev #Jyotirlinga';
    assert.equal(igHashtags(cap, { temple: 'somnath', youtube_title: 'Somnath Darshan' }), 'Somnath ke darshan 🙏\nJai Shree Shyam\n\n#Mahadev #Somnath #HarHarMahadev #Jyotirlinga');
    assert.equal(igHashtags(cap.replace('Somnath', 'Khatu'), { temple: 'khatu-shyam-mandir' }), cap.replace('Somnath', 'Khatu'));
  });
  test('fbSubject reads a spec with no known deity from its own texts', () => {
    const s = JSON.parse(fs.readFileSync('story/published/2026-11-11-morning-yamunotri-bhai-dooj-darshan.json', 'utf8'));
    assert.notEqual(fbSubject(s).kind, 'khatu');
    assert.doesNotMatch(fbVideoCaption(s).text.split('\n').at(-1), /#KhatuShyam/);
  });
});

describe('caption template', () => {
  const good = 'हर हर महादेव 🙏 क्या आपने कभी सोमनाथ ज्योतिर्लिंग के दर्शन किए हैं?\nप्रभास पाटन में समुद्र किनारे बारह ज्योतिर्लिंगों में पहला (मान्यता)।\nSomnath Jyotirlinga, Gujarat ke darshan.\n\n#Mahadev #HarHarMahadev #Somnath';
  const somnath = { temple: 'somnath', youtube_title: 'Somnath Jyotirlinga Darshan | सोमनाथ ज्योतिर्लिंग #Shorts' };
  test('the STORY.md example passes', () => assert.deepEqual(checkFbCaption(good, { draft: true, subject: somnath }), []));
  test('bait in Hinglish or Hindi fails', () => {
    for (const bad of ['Like, Share aur Follow karein.', 'कमेंट में जय श्री श्याम लिखें', 'Apno ko bhejein 🙏', 'Share karo warna']) {
      const t = good.replace('Somnath Jyotirlinga, Gujarat ke darshan.', bad);
      assert.ok(checkFbCaption(t).some((e) => /bait/.test(e)), bad);
    }
  });
  test('hashtags: exactly 3, relevant to the subject, only on the last line', () => {
    assert.ok(checkFbCaption(good.replace('#Somnath', '#Somnath #Jyotirlinga')).length);
    assert.ok(checkFbCaption(good.replace('#Mahadev #HarHarMahadev', '#KhatuShyam #JaiShreeShyam'), { subject: somnath }).some((e) => /not about Khatu/.test(e)));
    assert.ok(checkFbCaption(good.replace('#Mahadev', '#HarHarMahadev')).some((e) => /3 different/.test(e)));
    assert.ok(checkFbCaption(good.replace('(मान्यता)।', '#Somnath')).length);
  });
  test('line 1 needs Devanagari and a question; 1-2 context lines; mostly Devanagari; no URL in a draft', () => {
    assert.ok(checkFbCaption(good.replace('क्या आपने कभी सोमनाथ ज्योतिर्लिंग के दर्शन किए हैं?', 'सोमनाथ दर्शन।')).some((e) => /question/.test(e)));
    assert.ok(checkFbCaption('Har Har Mahadev 🙏 Kya aap Somnath gaye hain?\nSomnath ke darshan.\n\n#Mahadev #HarHarMahadev #Somnath').length);
    assert.ok(checkFbCaption(good.replace('\n\n#', '\nएक\nदो\n\n#')).some((e) => /context/.test(e)));
    assert.ok(checkFbCaption(good.replace('\n\n#', '\nhttps://x.com\n\n#'), { draft: true }).some((e) => /URL/.test(e)));
  });
  test('link, AI line and credits go between the body and the hashtags', () => {
    const t = assemble({ lines: good.split('\n').slice(0, 3), tags: ['#Mahadev', '#HarHarMahadev', '#Somnath'], links: ['🙏 card: https://sk9836413.github.io/shyam-premi-sn/janmotsav/?utm_source=facebook'], credits: ['📷 Photo: A, CC BY 4.0, via Wikimedia Commons'], ai: true });
    assert.deepEqual(checkFbCaption(t, { subject: somnath }), []);
    assert.equal(splitCaption(t).links.length, 1);
  });
  test('composed captions of real published specs pass with their subject (status, darshan, morning, bhajan, long)', () => {
    for (const f of fs.readdirSync('story/published').filter((x) => /^2026-11-1[0-3]-.*\.json$/.test(x) && !x.endsWith('.meta.json'))) {
      const spec = JSON.parse(fs.readFileSync(`story/published/${f}`, 'utf8'));
      const r = fbVideoCaption(spec);
      assert.deepEqual(checkFbCaption(r.text, { subject: spec }), [], `${f}:\n${r.text}`);
      assert.ok(!/download karein/i.test(r.text), `${f}: the status download link stays off Facebook`);
    }
  });
  test('hindiName strips the format words', () => {
    assert.equal(hindiName({ youtube_title: 'Bhai Dooj Status 2026 | भाई दूज स्टेटस वीडियो #Shorts' }), 'भाई दूज');
    assert.equal(hindiName({ youtube_title: 'Somnath Darshan | सोमनाथ ज्योतिर्लिंग के दर्शन #Shorts' }), 'सोमनाथ ज्योतिर्लिंग');
  });
  test('photo post 1: composed darshan and festival texts pass with the subject\'s tags; a good fb_caption is used as written', () => {
    const p = { kind: 'darshan', date: '2026-11-13', temple: 'somnath', templeName: 'Somnath Temple, Gujarat', place: 'सोमनाथ ज्योतिर्लिंग, गुजरात', blessing: 'आपका दिन मंगलमय हो', hashtags: ['#JaiShreeShyam', '#HarHarMahadev'] };
    const d = fbPhotoCaption(p, { credits: ['📷 Photo: A, CC0, via Wikimedia Commons: https://commons.wikimedia.org/x'] });
    assert.deepEqual(checkFbCaption(d.text, { subject: p }), [], d.text);
    assert.match(d.text, /#Mahadev #HarHarMahadev #Somnath$/);
    const f = fbPhotoCaption({ kind: 'festival', date: '2026-11-20', festival: { key: 'janmotsav', big: 'श्याम जन्मोत्सव', line: 'जय श्री श्याम 🙏', blessing: 'बाबा श्याम के जन्मोत्सव की हार्दिक शुभकामनाएं' }, hashtags: ['#KhatuShyamJanmotsav'] }, { ai: true });
    assert.deepEqual(checkFbCaption(f.text), [], f.text);
    assert.match(f.text, /#KhatuShyam #JaiShreeShyam #KhatuShyamJanmotsav$/);
    const c = fbPhotoCaption({ kind: 'festival', date: '2026-11-15', festival: { key: 'chhath', big: 'छठ पूजा', line: 'जय छठी मइया 🙏', blessing: 'छठी मइया सबकी मनोकामना पूरी करें' }, hashtags: ['#JaiShreeShyam', '#ChhathPuja'] }, { ai: true });
    assert.match(c.text, /#ChhathPuja #ChhathiMaiya #Bhakti$/, c.text);
    const own = fbPhotoCaption({ kind: 'darshan', date: '2026-11-13', temple: 'somnath', fbCaption: good }, {});
    assert.equal(own.source, 'claude');
    assert.equal(fbPhotoCaption({ kind: 'darshan', date: '2026-11-13', temple: 'somnath', fbCaption: good.replace('#Mahadev #HarHarMahadev', '#KhatuShyam #JaiShreeShyam') }, {}).source, 'composed');
  });
});

describe('meta.mjs: Facebook time separate from YouTube/Instagram', () => {
  const now = Date.parse('2026-12-10T06:30:00Z'); // 12:00 IST
  const v = { seconds: 25, width: 1080, height: 1920, now };
  test('--fb-at 20:30 schedules Facebook at 20:30 while Instagram stays queued for 19:00', () => {
    const p = planShort({ ...v, publishAt: Date.parse('2026-12-10T13:30:00Z'), fbAt: Date.parse('2026-12-10T15:00:00Z') });
    assert.equal(p.fbSchedule.scheduled_publish_time, String(Date.parse('2026-12-10T15:00:00Z') / 1000));
    assert.equal(p.igAt, '2026-12-10T13:30:00.000Z');
  });
  test('--no-fb skips Facebook only; --fb-at now posts at once; no flag = as before', () => {
    assert.equal(planShort({ ...v, publishAt: Date.parse('2026-12-10T13:30:00Z'), fbAt: 'skip' }).fb, 'skip');
    assert.deepEqual(planShort({ ...v, fbAt: null }).fbSchedule, {});
    assert.equal(planShort({ ...v, publishAt: Date.parse('2026-12-10T13:30:00Z') }).fbSchedule.video_state, 'SCHEDULED');
    assert.equal(fbAtOption(undefined, true), 'skip');
    assert.equal(fbAtOption('now'), null);
    assert.equal(fbAtOption(undefined), undefined);
    assert.equal(fbAtOption('2026-12-10T20:30', false, now), Date.parse('2026-12-10T15:00:00Z'));
    assert.equal(fbAtOption('2026-12-10T07:30', false, now), null); // past -> now
  });
});

describe('photos.mjs: Facebook photos (post 1, and the vichar from 3 Dec 2026)', () => {
  test('post 1 at 06:30 and the vichar (post 2) at 09:00 go to Facebook; Instagram times unchanged', () => {
    assert.deepEqual(SLOTS.map((s) => [s.n, s.fb, s.ig]), [[1, '06:30', '09:13'], [2, '09:00', '10:43'], [3, null, '18:46'], [4, null, '19:46']]);
  });
  test('the vichar carries a Shyam Baba picture, never the one another post of the day shows', () => {
    const p = photoPlan('2026-12-04', [1, 2, 4]).posts;
    const v = p.find((x) => x.kind === 'vichar');
    assert.ok(v.fbAt);
    assert.ok(v.bank || v.photos?.length, 'a picture');
    if (v.photos?.length) assert.equal(v.pandal, true, 'a real still is marked pandal (honesty checks)');
    const pics = p.flatMap((x) => [...(x.photos || []).map((y) => y.file), ...(x.bank ? [x.bank] : [])]);
    assert.equal(new Set(pics).size, pics.length, pics.join(' '));
  });
  test('vichar card: the picture framed on top, the AI tag on an AI picture, the credit on a real one', () => {
    const q = { quote: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।', source: 'श्रीमद्भगवद्गीता 2.47', meaning: 'Hamara adhikaar sirf karm par hai.' };
    const ai = cardHtml({ kind: 'vichar', big: 'आज का विचार', ...q, image: '/x/a.jpg', ai: true, size: [576, 1024] });
    assert.match(ai, /class="pf"/);
    assert.match(ai, /AI चित्र \(सांकेतिक\)/);
    const real = cardHtml({ kind: 'vichar', big: 'आज का विचार', ...q, image: '/x/b.jpg', ai: false, credit: 'Photo: Shyam Premi SN, own', size: [1080, 1920], focus: '50% 30%' });
    assert.match(real, /class="pcredit">Photo: Shyam Premi SN, own/);
    assert.doesNotMatch(real, /AI चित्र/);
    assert.doesNotMatch(cardHtml({ kind: 'vichar', big: 'आज का विचार', ...q }), /class="pf"/, 'no picture: the quote card alone');
  });
  test('the vichar needs no fb_caption from Claude (composed)', () => {
    assert.deepEqual(checkFbPost({}, { n: 2, kind: 'vichar', fbAt: 'x' }), []);
  });
  test('vichar Facebook text: every quote passes the template, Khatu tags + #AajKaVichar, the quote exact, AI line / credits', () => {
    const quotes = JSON.parse(fs.readFileSync(new URL('../automation/vichar.json', import.meta.url), 'utf8')).quotes;
    quotes.forEach((q, i) => {
      for (const [ai, credits] of [[true, []], [false, ['📷 Photo: Shyam Premi SN, own']]]) {
        const p = { kind: 'vichar', date: `2026-12-${String((i % 28) + 1).padStart(2, '0')}`, templeName: 'Shyam Baba', quote: q };
        const { text, source } = fbPhotoCaption(p, { ai, credits });
        assert.equal(source, 'composed');
        assert.deepEqual(checkFbCaption(text, { subject: { templeName: 'Shyam Baba' } }), [], `${q.source}: ${text}`);
        assert.match(text, /^आज का विचार 🪔 .+\?\n/);
        assert.ok(text.includes(q.dev.split('\n')[0].trim()), 'the quote as given');
        assert.ok(text.includes(q.source));
        assert.match(text, /#KhatuShyam #JaiShreeShyam #AajKaVichar$/);
        assert.equal(/sanketik/.test(text), ai);
        if (!ai) assert.match(text, /📷 Photo: Shyam Premi SN/);
      }
    });
  });
  test('slotsToBuild still builds every Instagram slot ahead', () => {
    assert.deepEqual(slotsToBuild('2026-12-11', Date.parse('2026-12-10T13:16:00Z')), [1, 2, 3, 4]);
  });
  test('post 1 needs a template fb_caption; other posts none', () => {
    assert.ok(checkFbPost({}, { n: 1, fbAt: 'x' }).length);
    assert.deepEqual(checkFbPost({}, { n: 2, fbAt: null }), []);
  });
});

describe('fb-daily.mjs: insights and share kit', () => {
  test('Meta day = the date before end_time', () => assert.equal(metaDay('2026-11-12T08:00:00+0000'), '2026-11-11'));
  test('30-day progress toward 1,000,000', () => {
    const p = progress({ '2026-11-10': { page_media_view: 999 }, '2026-11-11': { page_media_view: 1000 }, '2026-11-12': { page_media_view: 3000 } }, { now: Date.parse('2026-11-12T12:00:00Z') });
    assert.equal(p.total, 4000);
    assert.equal(p.day, 2);
    assert.equal(p.end, '2026-12-10');
    assert.equal(p.daysLeft, 29);
    assert.equal(p.needPerDay, Math.ceil(996000 / 29));
    assert.match(p.line, /4,000 \/ 1,000,000/);
  });
  test('groups rotate: each group every second day, 15 split 8/7', () => {
    const g = Array.from({ length: 15 }, (_, i) => ({ id: i }));
    const a = groupsFor(g, '2026-11-12').map((x) => x.id);
    const b = groupsFor(g, '2026-11-13').map((x) => x.id);
    assert.equal(a.length + b.length, 15);
    assert.equal(new Set([...a, ...b]).size, 15);
    assert.deepEqual(groupsFor(g, '2026-11-14').map((x) => x.id), a);
  });
  test('the groups file has 15 groups with a URL and a checked date', () => {
    const j = JSON.parse(fs.readFileSync('automation/fb-groups.json', 'utf8'));
    assert.equal(j.groups.length, 15);
    for (const x of j.groups) {
      assert.match(x.url, /^https:\/\/www\.facebook\.com\/groups\/[\w.]+\/$/);
      assert.match(x.checked, /^\d{4}-\d{2}-\d{2}$/);
    }
  });
  test("today's Facebook videos come from published.md (scheduled time decides the date)", () => {
    const md = [
      '- 2026-11-12-evening-x | youtube: y | social: fb: https://www.facebook.com/reel/111 (scheduled 2026-11-12T15:00:00.000Z) | ig: pending z',
      '- 2026-11-13-status-x | youtube: y | social: fb: https://www.facebook.com/reel/222 (scheduled 2026-11-12T19:00:00.000Z) | ig: pending z',
      '- 2026-11-12-morning-x | youtube: y | social: fb: skipped (not in the Facebook plan) | ig: https://ig',
    ].join('\n');
    assert.deepEqual(todaysVideos(md, '2026-11-12').map((x) => x.url), ['https://www.facebook.com/reel/111']);
    assert.deepEqual(todaysVideos(md, '2026-11-13').map((x) => x.url), ['https://www.facebook.com/reel/222']);
    assert.deepEqual(fbSlugs(md), { 111: '2026-11-12-evening-x', 222: '2026-11-13-status-x' });
  });
  test('share kit: every Short is a Reel now, so it lists the best 2 (festival status, then bhajan / Khatu darshan, then plays)', () => {
    const v = (slug, id, at) => ({ slug, url: `https://www.facebook.com/reel/${id}`, at });
    const day = [
      v('2026-12-10-morning-somvar-mahadev', 1, '2026-12-10T05:00:00.000Z'),
      v('2026-12-10-evening-somnath-darshan', 2, '2026-12-10T15:00:00.000Z'),
      v('2026-12-10-kalyug-ep-3', 3, '2026-12-10T02:30:00.000Z'),
      v('2026-12-10-evening-khatu-shyam-mandir-darshan', 4, '2026-12-10T13:00:00.000Z'),
      v('2026-12-10-eve-utpanna-ekadashi', 5, '2026-12-10T14:30:00.000Z'),
    ];
    const specOf = (slug) => (/somvar/.test(slug) ? { day_status: 'somvar' } : null);
    assert.deepEqual(bestVideos(day, { specOf }).slice(0, 2).map((x) => x.url.split('/').pop()), ['5', '4']);
    // same format: more plays first
    assert.deepEqual(bestVideos(day.slice(0, 2).concat(v('2026-12-10-morning-salasar', 6, null)), { specOf, reels: { 6: { fb_reels_total_plays: 40 }, 2: { fb_reels_total_plays: 3 } } }).map((x) => x.url.split('/').pop()), ['6', '2', '1']);
  });
  test('share lines are Hindi, personal, no asks', () => {
    const spec = JSON.parse(fs.readFileSync('story/published/2026-11-11-evening-somnath-jyotirlinga-darshan.json', 'utf8'));
    const l = shareLine(spec, spec.slug);
    assert.match(l, /[ऀ-ॿ]/);
    assert.ok(!/share|like|comment|शेयर|लाइक|कमेंट|भेजें/i.test(l), l);
  });
});

// Owner, 14 Nov 2026: "Bhajan subah subah hi bajate h log". Dawn bhajan Short: YouTube 05:45, Facebook Reel 06:00,
// Instagram queued 06:00; bhajan / mantra long video: YouTube + Facebook feed 05:30. Katha long video: 12:30.
describe('dawn uploads on Facebook', () => {
  const real = loadInputs('.');
  test('15 / 16 Nov 2026: 00:30 status Reel, 06:00 dawn bhajan Reel (5.5 h apart), the rest of the day unchanged', () => {
    assert.deepEqual(vids(fbDay('2026-11-15', real)), ['status 00:30', 'morning 06:00', 'eve 20:00']);
    assert.deepEqual(vids(fbDay('2026-11-16', real)), ['status 00:30', 'morning 06:00', 'evening 20:30']);
    assert.ok(at('2026-11-15', '06:00') - at('2026-11-15', '00:30') >= GAP_MIN * 60e3);
  });
  test('rendered the evening before (18:46 IST): Facebook scheduled for 06:00 of the publish day', () => {
    const pub = fs.readFileSync('automation/published.md', 'utf8');
    for (const d of ['2026-11-15', '2026-11-16']) {
      const r = fbDecision({ date: d, slot: 'morning', now: at(addDays(d, -1), '18:46'), inputs: real, posted: fbPosted(pub), env: NO_CAP }); // Nov 2026: no cap yet
      assert.equal(r.at, `${d}T06:00`, r.why);
    }
  });
  test('the evening render failed: made by the morning run (09:20) -> posted now', () => {
    assert.equal(fbDecision({ date: '2026-11-15', slot: 'morning', now: at('2026-11-15', '09:20'), inputs: real }).at, 'now');
  });
  test('a synthetic dawn day: a movie / kalyug / statusday Reel is never pulled into 01:00-07:00 by the 06:00 bhajan', () => {
    const big = synth([fest('2026-12-04', 'x')], { movies: new Map([['2026-12-04', 's part 1']]),
      override: { days: { '2026-12-04': { slots: { morning: { kind: 'bhajan', day: 'x', title: 't' } } } } } });
    const d = fbDay('2026-12-04', big);
    assert.deepEqual(vids(d), ['status 00:30', 'morning 06:00', 'movie 07:30', 'evening 20:30']);
    // an override day has no new Kalyug episode (25 Nov 2026); an already scheduled one keeps its 14:30
    const k = fbDay('2026-12-08', synth([], { kalyugLogged: new Set(['2026-12-08']), override: { days: { '2026-12-08': { slots: { morning: { kind: 'bhajan', day: 'x', title: 't' } } } } } }));
    assert.deepEqual(vids(k), ['morning 06:00', 'kalyug 14:30', 'evening 20:30']);
    for (const v of d.videos) assert.ok(v.at === '00:30' || v.at === '06:00' || v.at >= '07:00', vids(d).join(', '));
    const times = d.videos.map((v) => at('2026-12-04', v.at)).sort((a, b) => a - b);
    for (let k = 1; k < times.length; k++) assert.ok(times[k] - times[k - 1] >= GAP_MIN * 60e3, vids(d).join(', '));
  });
  test('upload-time scheduling never moves a normal Reel into the night (01:00-07:00); the dawn day status keeps 06:00', () => {
    const i = synth([]);
    // a festival-morning darshan Short ready at 23:50 the day before its date (made early): 10:30, not 01:00-07:00
    const f = synth([fest('2026-12-11', 'x', 'status', 'sankashti')]);
    const r = fbDecision({ date: '2026-12-11', slot: 'morning', now: at('2026-12-10', '23:50'), inputs: f });
    assert.equal(r.at, '2026-12-11T10:30', r.why);
    // the day status Short (a dawn Reel) made the evening before: 06:00
    assert.equal(fbDecision({ date: '2026-12-11', slot: 'morning', now: at('2026-12-10', '23:50'), inputs: i }).at, '2026-12-11T06:00');
  });
  test('feed video: the mantra jaap / jukebox at 05:30, made the evening before; the katha keeps 12:30 (--at 12:30)', () => {
    assert.deepEqual(fbDecision({ date: '2026-11-22', slot: 'long', now: at('2026-11-21', '18:50'), inputs: real }), { post: true, at: '2026-11-22T05:30', why: 'feed 05:30 IST' });
    // morning fallback: the mantra made at 09:40 goes out at once (never later than 12:30 + grace)
    assert.equal(fbDecision({ date: '2026-11-22', slot: 'long', now: at('2026-11-22', '09:40'), inputs: real }).at, 'now');
    assert.equal(fbDay('2026-11-22', real).feed[0].at, '05:30');
    assert.deepEqual(fbDay('2026-11-21', real).feed, [], 'no katha long (owner, 16 Nov 2026)');
  });
  test('Instagram: --ig-at gives the queue its own time (YouTube 05:45, Instagram 06:00); past = at once', () => {
    const now = at('2026-11-14', '18:50');
    const p = planShort({ seconds: 88, width: 1080, height: 1920, publishAt: at('2026-11-15', '05:45'), fbAt: at('2026-11-15', '06:00'), igAt: at('2026-11-15', '06:00'), now });
    assert.equal(p.igAt, new Date(at('2026-11-15', '06:00')).toISOString());
    assert.equal(p.fbSchedule.scheduled_publish_time, String(at('2026-11-15', '06:00') / 1000));
    const late = planShort({ seconds: 88, width: 1080, height: 1920, publishAt: null, fbAt: null, igAt: null, now: at('2026-11-15', '09:20') });
    assert.equal(late.igAt, null);
    const plain = planShort({ seconds: 88, width: 1080, height: 1920, publishAt: at('2026-11-15', '19:00'), now });
    assert.equal(plain.igAt, new Date(at('2026-11-15', '19:00')).toISOString(), 'without --ig-at Instagram follows YouTube');
  });
});

// Owner, 9 Dec 2026 ("Haan, 2-3 daalo"): every Reel was public and published (scripts/fb-check.mjs) yet 40 Reels got
// 24 plays, so Facebook gets at most 3 Reels a day, the best formats first.
describe('Facebook cap by env (SPS_FB_MAX_REELS=3, the 9-11 Dec 2026 rule): at most 3 Reels a day, best formats first', () => {
  const i = synth([]);
  const md = (date, slots) => slots.map((s, n) => [
    `- ${date}-${s}-x${n} | claim: ${date} ${s} by run ${n} at ${new Date(at(date, '06:00') + n * 3600e3).toISOString()}`,
    `- ${date}-${s}-x${n} | youtube: https://youtube.com/shorts/${n} | social: fb: https://www.facebook.com/reel/${n}`]).flat().join('\n');
  test('the default and the order (owner, 11 Dec 2026: "same count instagram facebook youtube chalu karo")', () => {
    assert.equal(FB_MAX_REELS, 1, 'one Reel a day (owner, 23 Dec 2026)');
    assert.equal(GAP_MIN, 30);
    assert.deepEqual(FB_RANK.slice(0, 5), ['status', 'eve', 'owner', 'statusday', 'jab']);
  });
  test('three Reels already on Facebook for the date: the fourth Short stays off Facebook (YouTube + Instagram only)', () => {
    const posted = fbPosted(md('2026-12-10', ['morning', 'jab', 'facts']));
    assert.equal(posted.length, 3);
    const d = fbDecision({ date: '2026-12-10', slot: 'evening', now: at('2026-12-10', '12:00'), inputs: i, posted, env: CAP3 });
    assert.equal(d.post, false);
    assert.match(d.why, /already has 3 Reels/);
  });
  test('a weaker Short ready first waits for the better ones planned the same day', () => {
    const day = fbDay('2026-12-10', i).videos.map((v) => v.slot);
    const better = day.filter((s) => FB_RANK.indexOf(s) >= 0 && FB_RANK.indexOf(s) < FB_RANK.indexOf('evening'));
    const d = fbDecision({ date: '2026-12-10', slot: 'evening', now: at('2026-12-09', '19:00'), inputs: i, posted: [], env: CAP3 });
    if (better.length >= 3) {
      assert.equal(d.post, false, d.why);
      assert.match(d.why, /kept for better formats/);
    } else assert.equal(d.post, true, `${day.join(', ')}: ${d.why}`);
    const s = fbDecision({ date: '2026-12-10', slot: 'morning', now: at('2026-12-09', '19:00'), inputs: i, posted: [], env: CAP3 });
    assert.equal(s.post, true, s.why); // the day status is near the top
  });
  test('a better Reel whose time is over 3 h past and not on Facebook has failed: its place goes to the next one', () => {
    const plan = fbDay('2026-12-10', i).videos;
    const late = Math.max(...plan.map((v) => at('2026-12-10', v.at))) + 4 * 3600e3;
    const d = fbDecision({ date: '2026-12-10', slot: 'evening', now: late, inputs: i, posted: [], env: CAP3 });
    assert.equal(d.post, true, d.why);
  });
  test('SPS_FB_MAX_REELS=0 turns the cap off (every Short a Reel, as from 13 Nov to 9 Dec 2026)', () => {
    const posted = fbPosted(md('2026-12-10', ['morning', 'jab', 'facts']));
    assert.equal(fbDecision({ date: '2026-12-10', slot: 'evening', now: at('2026-12-10', '12:00'), inputs: i, posted, env: NO_CAP }).post, true);
  });
});

describe('one Facebook video a day (owner, 23 Dec 2026)', () => {
  const i = synth([]);
  const go = (slot, hm, o = {}) => fbDecision({ date: '2026-12-10', slot, now: at('2026-12-10', hm), inputs: i, posted: [], env: {}, ...o });
  test("the owner's footage gets the place while a clip is due; nothing else does", () => {
    for (const v of fbDay('2026-12-10', i).videos) assert.equal(go(v.slot, '00:10', { ownerDue: true }).post, false, v.slot);
    assert.equal(go('owner', '00:10', { ownerDue: true }).post, true);
  });
  test('no owner clip, or it failed (3 h past): exactly one planned Short goes out', () => {
    const slots = fbDay('2026-12-10', i).videos.map((v) => v.slot);
    assert.equal(slots.filter((s) => go(s, '00:10').post).length, 1);
    assert.ok(slots.some((s) => go(s, '10:30', { ownerDue: true }).post));
  });
  test('a second Reel and the long video stay off Facebook', () => {
    const posted = [{ slug: 'x', date: '2026-12-10', slot: 'owner', at: at('2026-12-10', '07:15') }];
    assert.equal(go('morning', '12:00', { posted }).post, false);
    assert.equal(go('long', '10:00').post, false);
  });
});
