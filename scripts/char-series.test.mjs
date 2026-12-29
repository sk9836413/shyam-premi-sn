// Tests of the two recurring character series (scripts/char-series.mjs, scripts/char-rules.mjs; STORY.md section 16;
// owner, 11 Dec 2026: "Dono bna do 2 video kar do").
import './old-plan.test-env.mjs';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { CHAR_FROM, CHAR_SLOTS, CHARS, charBrief, charCandidate, checkSeries, KICKER, LOOKS, loadSeries, nextItem, seriesState } from './char-series.mjs';
import { BEATS, checkCharSpec, FICTION_LINE } from './char-rules.mjs';
import { kahaniVisualProblems } from './kahani-rules.mjs';
import { decide, kindOf } from './upload-guard.mjs';
import { fbDay, fbDecision, fbRank, FB_MAX_REELS, GAP_MIN, istAt } from './fb.mjs';
import { fileSlot, JOB_SLOTS, slotSkips, withTask } from './facts.mjs';
import { addDays, loadInputs, planDay } from './day-plan.mjs';

const kakaItem = {
  n: 1, id: 'kaka-01-sardi-ki-shawl', title: 'Kaka ki Shawl', deity: 'krishna',
  hook: 'Gopal Kaka ne apni ikloti shawl kisko de di?', hook_hi: 'गोपाल काका ने अपनी इकलौती शॉल किसे दे दी?',
  story: 'On a cold morning Gopal Kaka wraps his Laddu Gopal in his only shawl. A shivering boy comes to the door. Kaka gives the shawl to the boy and tells Laddu Gopal he will understand. Kaki scolds him lovingly. In the evening a warm new blanket is found at the door with no one in sight.',
  sabak: 'Thakur ji ki seva sabki seva mein hai.', sabak_hi: 'ठाकुर जी की सेवा सबकी सेवा में है।',
  question_hi: 'आपने आख़िरी बार किसी की मदद कब की थी?', names: ['गोपाल काका', 'लड्डू गोपाल'], look: 'winter village hut, small altar, morning mist',
};
const chintuItem = {
  n: 1, id: 'chintu-01-jhooth-homework', title: 'Chintu ka Jhooth',
  hook: 'Chintu ne homework par jhooth kyon bola?', hook_hi: 'चिंटू ने होमवर्क पर झूठ क्यों बोला?',
  story: 'Chintu tells his teacher the dog ate his homework. At home Mummy notices he is quiet. She tells him how Shri Ram kept his father\'s word. Chintu goes back and tells the truth.',
  sabak: 'Sach bolne ki himmat hi asli bahaduri hai.', sabak_hi: 'सच बोलने की हिम्मत ही असली बहादुरी है।',
  question_hi: 'क्या आपने कभी सच बोलकर हल्का महसूस किया है?', names: ['चिंटू', 'श्री राम'], look: 'small city flat, school bag, evening lamp',
  katha: { label: 'scripture', deity: 'ram', what: 'Shri Ram accepted the forest exile to keep his father Dasharath\'s word.', source: 'Valmiki Ramayan, Ayodhya Kand', source_hi: 'वाल्मीकि रामायण, अयोध्या कांड', verify: 'Ram vanvas Dasharath vachan Ayodhya Kand', sources: [] },
};

const style = 'soft 3D animated family-film look of our own design, rounded friendly characters with big expressive eyes and gentle smiles, warm cinematic golden light, cozy Indian village, no text, no letters, no writing';
const scene = (beat, speaker, tts, sub, chars, extra = {}) => ({ beat, speaker, tts, sub, chars, prompt: `a warm 3D scene in a cozy village home, ${beat} moment, soft golden light, no text`, motion: 'pan', ...extra });

function kakaSpec(it = kakaItem, release = '2026-12-13') {
  const k = KICKER('kaka', it.n);
  return {
    format: 'facts', series: 'kaka', variant: 'kaka', slot: 'kaka', art: '3d', release, publish_at: '12:00', topic: it.id, slug: `${release}-${it.id}`,
    title: it.title, kicker: k, playlist: 'Gopal Kaka Ki Seva', voice: 'hm_omega', bed: 'devotional', style, hook: 'Gopal Kaka ki shawl', cover: 'काका की शॉल',
    deity: 'Laddu Gopal (Shri Krishna)', summary: 'Gopal Kaka Kahani 1: Kaka ne apni shawl ek thithurte bachche ko de di',
    characters: { ...CHARS.kaka.characters }, cast: { ...CHARS.kaka.cast },
    youtube_title: `Gopal Kaka ki Shawl | गोपाल काका की शॉल | ${k} #Shorts`,
    youtube_description: `Thand mein Gopal Kaka ne apni ikloti shawl kisko di?\nगोपाल काका की शॉल\n${FICTION_LINE}.\nChitra AI dwara banaye gaye hain (sanketik). Awaaz AI se.\nLike, share aur subscribe karein.\n#bhakti #kahani #gopalkaka #laddugopal`,
    youtube_tags: 'gopal kaka, गोपाल काका', instagram_caption: 'Gopal Kaka ki shawl', facebook_caption: 'जय श्री कृष्ण',
    scenes: [
      scene('hook', 'narrator', it.hook_hi, it.hook, ['bhakt'], { prompt: 'a warm close-up portrait of an old village man smiling at dawn in his hut, soft golden light, no text' }),
      scene('ghar', 'bhakt', 'उठो लाला, देखो कितनी ठंड है, पहले गरम दूध पी लो, फिर मैं तुम्हें अपनी शॉल ओढ़ा दूँगा।', 'Utho Lala, dekho kitni thand hai, pehle garam doodh pee lo.', ['bhakt', 'bhagwan'], { animate: 'steam rises gently from a small cup of milk' }),
      scene('ghar', 'saathi', 'बस करो, लाला से ज़्यादा तो तुम बोलते हो, अब नाश्ता भी कर लो।', 'Bas karo, Lala se zyada to tum bolte ho!', ['saathi', 'bhakt']),
      scene('mushkil', 'narrator', 'तभी दरवाज़े पर ठंड से काँपता एक छोटा बच्चा आया, उसके पास ओढ़ने को कुछ भी नहीं था, बस एक पतली सी कमीज़ थी।', 'Tabhi darwaze par thand se kaanpta ek chhota bachcha aaya.', []),
      scene('mushkil', 'bhakt', 'अरे बेटा, इतनी ठंड में अकेले? आओ, अंदर आओ, पहले आग के पास बैठो, फिर बात करेंगे।', 'Arre beta, itni thand mein akele? Aao, andar aao.', ['bhakt']),
      scene('bharosa', 'bhakt', 'मेरे लड्डू गोपाल, तुम तो समझते हो, आज यह शॉल इस बच्चे को चाहिए, तुम्हारे लिए मैं कुछ और करूँगा।', 'Lala, tum to samajhte ho, aaj ye shawl is bachche ko chahiye.', ['bhakt', 'bhagwan']),
      scene('leela', 'narrator', 'शाम को दरवाज़े पर एक नया गरम कंबल रखा मिला, काका ने चारों ओर देखा, पर आसपास कोई भी नहीं था।', 'Shaam ko darwaze par ek naya garam kambal rakha mila.', ['bhakt'], { reveal: true }),
      scene('leela', 'bhagwan', 'काका, जो दूसरों को गरमी देता है, उसे ठंड कैसे लगेगी?', 'Kaka, jo doosron ko garmi deta hai, use thand kaise lagegi?', ['bhagwan', 'bhakt']),
      scene('sabak', 'narrator', it.sabak_hi, it.sabak, ['bhakt'], { moral: true }),
      { endcard: true, speaker: 'narrator', tts: `जय श्री कृष्ण! ${it.question_hi} ऐसी कहानियों के लिए लाइक, शेयर और सब्सक्राइब करें।`, sub: 'Jai Shri Krishna! Like, Share, Subscribe karein.' },
    ],
  };
}

function chintuSpec(it = chintuItem, release = '2026-12-13') {
  const k = KICKER('chintu', it.n);
  const ram = 'Shri Ram, dark blue-complexioned prince with a gentle face, a golden crown, yellow dhoti, a bow on his shoulder';
  return {
    format: 'facts', series: 'chintu', variant: 'chintu', slot: 'chintu', art: '3d', release, publish_at: '20:30', topic: it.id, slug: `${release}-${it.id}`,
    title: it.title, kicker: k, playlist: 'Chintu Ki Seekh', voice: 'hm_omega', bed: 'devotional', style, hook: 'Chintu ka jhooth', cover: 'चिंटू का झूठ',
    deity: 'Shri Ram', summary: 'Chintu Kahani 1: Mummy ne Shri Ram ke vachan ki katha sunayi, Chintu ne sach bola', source: it.katha.source,
    facts: [{ claim: 'Shri Ram went to the forest to keep his father\'s word.', sources: ['https://www.valmikiramayan.net/ayodhya/sarga18/ayodhya_18_frame.htm', 'https://en.wikipedia.org/wiki/Ayodhya_Kanda'] }],
    characters: { ...CHARS.chintu.characters, bhagwan: ram }, cast: { ...CHARS.chintu.cast, bhagwan: 'bhagwan' },
    youtube_title: `Chintu ka Jhooth aur Shri Ram | चिंटू का झूठ | ${k} #Shorts`,
    youtube_description: `Chintu ne homework par jhooth bola, phir Mummy ne kya sunaya?\nचिंटू की सीख\nSource: ${it.katha.source}\nChitra AI dwara banaye gaye hain (sanketik). Awaaz AI se.\nLike, share aur subscribe karein.\n#bhakti #kahani #chintukiseekh #shriram`,
    youtube_tags: 'chintu, चिंटू', instagram_caption: 'Chintu ki seekh', facebook_caption: 'जय श्री राम',
    scenes: [
      scene('hook', 'narrator', it.hook_hi, it.hook, ['bhakt'], { prompt: 'a warm close-up portrait of a worried schoolboy holding his school bag at home, soft evening light, no text' }),
      scene('ghar', 'bhakt', 'मम्मी, आज स्कूल में मैंने मैडम से कहा कि मेरी कॉपी घर पर रह गई, पर सच में मैंने होमवर्क किया ही नहीं था।', 'Mummy, aaj school mein maine kaha ki meri copy ghar par reh gayi.', ['bhakt', 'saathi']),
      scene('mushkil', 'saathi', 'पर चिंटू, तुमने तो होमवर्क किया ही नहीं था, है ना?', 'Par Chintu, tumne to homework kiya hi nahin tha, hai na?', ['saathi', 'bhakt'], { animate: 'the lamp flame flickers softly' }),
      scene('katha', 'saathi', 'सुनो चिंटू, श्री राम ने अपने पिता का वचन निभाने के लिए राजमहल छोड़कर वनवास स्वीकार किया था, बिना कोई बहाना बनाए।', 'Suno, Shri Ram ne pita ka vachan nibhane ke liye vanvas sweekar kiya tha.', ['saathi', 'bhakt']),
      scene('katha', 'narrator', 'राजमहल छोड़कर वे मुस्कुराते हुए वन की ओर चल दिए, क्योंकि उनके लिए दिया हुआ वचन सबसे बड़ा था।', 'Rajmahal chhodkar ve muskurate hue van ki or chal diye.', ['bhagwan'], { prompt: 'dark blue-complexioned Shri Ram walking calmly toward a green forest, soft light, no text' }),
      scene('source', 'narrator', it.katha.source_hi, it.katha.source, [], { source_line: it.katha.source }),
      scene('badlav', 'bhakt', 'मम्मी, कल मैं मैडम को सब सच बता दूँगा, और आज ही बैठकर अपना पूरा होमवर्क भी करूँगा।', 'Mummy, kal main madam ko sach bata doonga.', ['bhakt', 'saathi'], { reveal: true }),
      scene('sabak', 'narrator', it.sabak_hi, it.sabak, ['bhakt'], { moral: true }),
      { endcard: true, speaker: 'narrator', tts: `जय श्री राम! ${it.question_hi} ऐसी कहानियों के लिए लाइक, शेयर और सब्सक्राइब करें।`, sub: 'Jai Shri Ram! Like, Share, Subscribe karein.' },
    ],
  };
}

describe('the character series files and planner (owner, 11 Dec 2026: Gopal Kaka 12:00 and Chintu 20:30, one Short each a day)', () => {
  test('the fixed looks pass the picture rules; Chintu and Mummy are the Kalyug cast word for word', async () => {
    for (const [k, look] of Object.entries(LOOKS)) {
      assert.ok(look.length >= 30 && look.length <= 300, k);
      assert.deepEqual(kahaniVisualProblems(look, k), [], k);
    }
    const fs = await import('node:fs');
    const cast = JSON.parse(fs.readFileSync('characters/kalyug/cast.json', 'utf8'));
    const x = cast.characters || cast;
    assert.equal(LOOKS.chintu, x.chintu.description);
    assert.equal(LOOKS.mummy, x.mummy.description);
  });
  test('the real series files pass their own rules', () => {
    for (const c of CHAR_SLOTS) {
      const items = loadSeries(c);
      assert.ok(items.length >= 20, `${c}: ${items.length} items`);
      assert.deepEqual(checkSeries(c, items), [], c);
    }
  });
  test('checkSeries catches a bad item', () => {
    assert.deepEqual(checkSeries('kaka', [kakaItem]), []);
    assert.deepEqual(checkSeries('chintu', [chintuItem]), []);
    assert.ok(checkSeries('kaka', [{ ...kakaItem, hook_hi: 'काका ने दो शॉल दीं' }]).some((e) => /hook_hi names/.test(e)));
    assert.ok(checkSeries('kaka', [{ ...kakaItem, question_hi: 'कमेंट में बताइए आप क्या करते?' }]).some((e) => /comment bait/.test(e)));
    assert.ok(checkSeries('chintu', [{ ...chintuItem, katha: { ...chintuItem.katha, label: 'lokkatha' } }]).some((e) => /लोककथा/.test(e)));
    assert.ok(checkSeries('kaka', [{ ...kakaItem, story: `${kakaItem.story} Khatu Shyam ji` }]).some((e) => /Khatu/.test(e)));
  });
  test('every day from CHAR_FROM: one kaka Short at 12:00 and one chintu Short at 20:30, outside the Shorts cap', () => {
    const i = { ...loadInputs('.'), cap4From: '9999-12-31' }; // the rules before the 4-Shorts cap of 22 Dec 2026
    assert.equal(CHAR_FROM, '2026-12-12');
    assert.equal(planDay('2026-12-11', i).uploads.filter((u) => CHAR_SLOTS.includes(u.slot)).length, 0);
    for (let k = 0; k < 30; k++) {
      const d = addDays('2026-12-12', k);
      const p = planDay(d, i);
      const q = planDay(d, { ...i, chars: { kaka: { ...i.chars.kaka, on: false }, chintu: { ...i.chars.chintu, on: false } } });
      const ch = p.uploads.filter((u) => CHAR_SLOTS.includes(u.slot));
      if (!p.uploads.some((u) => u.slot === 'movie')) assert.deepEqual(ch.map((u) => u.slot).sort(), ['chintu', 'kaka'], d);
      for (const u of ch) assert.ok(u.ownCap && [CHARS[u.slot].at, CHARS[u.slot].alt].includes(u.at), `${d} ${u.slot} ${u.at}`);
      const rest = (x) => x.uploads.filter((u) => !CHAR_SLOTS.includes(u.slot)).map((u) => `${u.slot} ${u.at}`);
      assert.deepEqual(rest(p), rest(q), `${d}: nothing else moves`);
      assert.deepEqual(p.dropped, q.dropped, d);
      for (const u of ch) assert.ok(!p.uploads.some((o) => o !== u && o.at === u.at), `${d}: ${u.slot} not at the same minute as another upload`);
    }
  });
  test('KAKA=off / CHINTU=off, no items left, a movie day: none', () => {
    const st = { on: true, left: 3, total: 30, next: { n: 1, id: 'kaka-01-x' }, logged: new Set() };
    assert.equal(charCandidate('kaka', '2026-12-13', { chars: { kaka: { ...st, on: false } } }), null);
    assert.equal(charCandidate('kaka', '2026-12-13', { chars: { kaka: { ...st, left: 0 } } }), null);
    assert.equal(charCandidate('kaka', '2026-12-13', { chars: { kaka: st } }, { movie: 'x' }), null);
    assert.equal(charCandidate('kaka', '2026-12-11', { chars: { kaka: st } }), null);
    assert.match(charCandidate('chintu', '2026-12-13', { chars: { chintu: st } }).what, /only 3 items left/);
    assert.equal(charCandidate('kaka', '2026-12-13', { chars: { kaka: { ...st, on: false, logged: new Set(['2026-12-13']) } } }).logged, true, 'a logged one counts');
    assert.equal(seriesState('kaka', '.', { KAKA: 'off' }).on, false);
    assert.equal(nextItem([{ n: 1 }, { n: 2 }, { n: 3 }], new Set([2])).n, 3, 'never skips back');
  });
  test('upload-guard: each its own cap of 1, outside the Shorts cap', () => {
    const day = '2026-12-13';
    assert.equal(kindOf('kaka', day), 'kaka');
    assert.equal(kindOf('chintu', day), 'chintu');
    assert.equal(kindOf('kaka', '2026-12-10'), 'short');
    const yt = (slot, n) => `${day} | ${slot} | ${day}-${slot}-x${n} | Krishna | s\n`;
    const pub = (slot, n) => `- ${day}-${slot}-x${n} | youtube: https://youtube.com/shorts/${n} (public at x)\n`;
    const full = { log: yt('morning', 1) + yt('evening', 2), pub: pub('morning', 1) + pub('evening', 2) };
    assert.equal(decide({ ...full, day, slot: 'kaka', slug: `${day}-kaka-01-x`, cap: 2 }).go, true, 'a full Shorts cap does not stop it');
    const withKaka = { log: yt('morning', 1) + yt('kaka', 3), pub: pub('morning', 1) + pub('kaka', 3) };
    assert.equal(decide({ ...withKaka, day, slot: 'evening', slug: `${day}-evening-x`, cap: 2 }).go, true, 'nor does it count against the Shorts cap');
    assert.equal(decide({ ...withKaka, day, slot: 'chintu', slug: `${day}-chintu-01-x`, cap: 8 }).go, true, 'chintu has its own cap');
  });
  test('the facts job: own slots after the others, the writer task, Facebook rank', () => {
    assert.equal(JOB_SLOTS.kaka.tier, 2);
    assert.equal(JOB_SLOTS.chintu.cutoff, '16:30');
    assert.equal(fileSlot('2026-12-13-kaka-01-x.json', '2026-12-13'), 'kaka');
    assert.equal(fileSlot('2026-12-13-chintu-01-x.json', '2026-12-13'), 'chintu');
    assert.equal(slotSkips('- 2026-12-13-kaka-01-x | skipped: gate\n', '2026-12-13', 'kaka'), 1);
    const t = withTask({ mode: 'write', series: 'chintu', slot: 'chintu', release: '2026-12-13', publish_at: '20:30', topic: 'chintu-01-x', item: 1, total: 30, file: 'story/facts/2026-12-13-chintu-01-x.json', slug: '2026-12-13-chintu-01-x' });
    assert.match(t.task, /section 16/);
    assert.match(t.task, /WebSearch/);
    assert.doesNotMatch(withTask({ mode: 'write', series: 'kaka', slot: 'kaka', release: '2026-12-13', publish_at: '12:00', topic: 'kaka-01-x', item: 1, total: 30, file: 'f', slug: 's' }).task, /WebSearch/);
    assert.match(charBrief('kaka', kakaItem, 30, '2026-12-13'), /"publish_at": "12:00"/);
    assert.ok(fbRank({ slot: 'kaka' }) < fbRank({ slot: 'facts' }) && fbRank({ slot: 'chintu' }) < fbRank({ slot: 'facts' }));
  });
});

describe('the character Short rules (scripts/char-rules.mjs)', () => {
  test('a well-formed Gopal Kaka and Chintu spec pass', () => {
    assert.deepEqual(checkCharSpec(kakaSpec(), [kakaItem]), []);
    assert.deepEqual(checkCharSpec(chintuSpec(), [chintuItem]), []);
    assert.ok(BEATS.kaka.test('hook ghar mushkil bharosa leela sabak'));
    assert.ok(BEATS.chintu.test('hook ghar mushkil katha source badlav sabak'));
  });
  const fails = (spec, items, re) => assert.ok(checkCharSpec(spec, items).some((e) => re.test(e)), `${re}: ${checkCharSpec(spec, items).join(' / ')}`);
  test('the fixed characters and voices', () => {
    fails({ ...kakaSpec(), characters: { ...CHARS.kaka.characters, bhakt: 'Gopal Kaka, a chubby bald man with a choti, white dhoti and a big smile, 3D' } }, [kakaItem], /characters\.bhakt: exactly/);
    fails({ ...kakaSpec(), cast: { ...CHARS.kaka.cast, bhakt: 'male' } }, [kakaItem], /cast\.bhakt/);
    fails({ ...kakaSpec(), characters: { ...CHARS.kaka.characters, extra: 'a village priest with a white beard and saffron clothes, 3D' } }, [kakaItem], /characters\.extra: only/);
    fails({ ...chintuSpec(), cast: { ...CHARS.chintu.cast, bhagwan: 'krishna' } }, [chintuItem], /cast\.bhagwan: bhagwan/);
  });
  test('the word-for-word lines, the beats and the dialogue', () => {
    const s = kakaSpec();
    s.scenes[0] = { ...s.scenes[0], tts: 'गोपाल काका की शॉल की कहानी।' };
    fails(s, [kakaItem], /hook scene: tts/);
    const t = kakaSpec();
    t.scenes = t.scenes.filter((x) => x.beat !== 'bharosa');
    fails(t, [kakaItem], /beats in order/);
    const u = chintuSpec();
    u.scenes = u.scenes.map((x) => (x.speaker === 'saathi' ? { ...x, speaker: 'narrator' } : x));
    fails(u, [chintuItem], /at least 2 saathi lines/);
    const v = chintuSpec();
    v.scenes = v.scenes.map((x) => (x.beat === 'source' ? { ...x, source_line: 'Ramcharitmanas' } : x));
    fails(v, [chintuItem], /source_line/);
  });
  test('fiction stays fiction; the katha is sourced; no invented numbers; no comment bait; the time and kicker', () => {
    fails({ ...kakaSpec(), youtube_description: kakaSpec().youtube_description.replace(`${FICTION_LINE}.\n`, '') }, [kakaItem], /kalpanik/);
    const s = kakaSpec();
    s.scenes[3] = { ...s.scenes[3], tts: 'यह एक सच्ची घटना है, दरवाज़े पर एक बच्चा आया।' };
    fails(s, [kakaItem], /sachchi ghatna/);
    fails({ ...chintuSpec(), facts: [] }, [chintuItem], /facts: at least 1/);
    fails({ ...chintuSpec(), summary: 'Chintu Kahani 1: Chintu ne 5 baar jhooth bola' }, [chintuItem], /numbers not in the item .*: 5/);
    fails({ ...kakaSpec(), facebook_caption: 'आपने किसकी मदद की? कमेंट में लिखें' }, [kakaItem], /comment bait/);
    fails({ ...kakaSpec(), publish_at: '13:00' }, [kakaItem], /publish_at/);
    fails({ ...kakaSpec(), kicker: 'Gopal Kaka 1' }, [kakaItem], /kicker/);
    fails({ ...kakaSpec(), youtube_title: 'Gopal Kaka ki Shawl | गोपाल काका की शॉल #Shorts' }, [kakaItem], /youtube_title/);
  });
});

describe('same count on YouTube, Instagram and Facebook (owner, 11 Dec 2026: "same count instagram facebook youtube chalu karo")', () => {
  test('the Facebook cap off (SPS_FB_MAX_REELS=0): every planned Short of a day is a Facebook Reel, at least GAP_MIN (30) apart', () => {
    assert.equal(FB_MAX_REELS, 1); // one a day from 23 Dec 2026; the plan still lists every Short
    assert.equal(GAP_MIN, 30);
    const i = loadInputs('.');
    for (const d of ['2026-12-13', '2026-12-15', '2026-12-16']) {
      const shorts = planDay(d, i).uploads.filter((u) => u.slot !== 'long');
      const fb = fbDay(d, i).videos;
      assert.deepEqual(fb.map((v) => v.slot).sort(), shorts.map((u) => u.slot).sort(), d);
      const mins = fb.map((v) => Number(v.at.slice(0, 2)) * 60 + Number(v.at.slice(3, 5))).sort((a, b) => a - b);
      mins.slice(1).forEach((m, k) => assert.ok(m - mins[k] >= GAP_MIN, `${d}: ${fb.map((v) => v.slot + ' ' + v.at).join(', ')}`));
      for (const v of fb) {
        const r = fbDecision({ date: d, slot: v.slot, now: istAt(addDays(d, -1), '19:00'), inputs: i, posted: [], env: { SPS_FB_MAX_REELS: '0' } });
        assert.equal(r.post, true, `${d} ${v.slot}: ${r.why}`);
      }
    }
  });
  test('a daily darshan Short (not in the day plan) goes to Facebook too, near its own time', () => {
    const i = loadInputs('.');
    const r = fbDecision({ date: '2026-12-15', slot: 'shyamkripa', now: istAt('2026-12-14', '19:00'), inputs: i, posted: [], at: '07:00', env: { SPS_FB_MAX_REELS: '0' } });
    assert.equal(r.post, true, r.why);
  });
});
