#!/usr/bin/env node
// "भक्त का सवाल, गीता/मानस का जवाब" (Bhakt ka Sawaal; owner, 9 Dec 2026: "Haan, banao"). STORY.md section 15.
// One Short a day, public SAWAAL_AT (15:30 IST), made the evening before by the `facts` job. Only the FORMAT of the
// viral question-and-answer clips: a devotee's everyday question as big Hindi text in the first second, ONE exact verse
// (Bhagavad Gita chapter.verse or Shri Ramcharitmanas kand + doha/chaupai) on screen with its reference, a simple Hindi
// meaning and 2-3 practical steps, a warm close. Never another creator's clips, picture, voice, look-alike or name: our
// own narrator (the facts TTS chain), our own pictures (the facts picture pipeline, deity look check and picture gate
// unchanged, Workers AI only: spec.no_kaggle), never a picture of Shri Khatu Shyam ji / Barbarik.
// The bank (automation/sawaal-bank.json, 60 items) holds every word the Short shows or speaks: the question, the verse
// COPIED from its source page (IIT Kanpur Gita Supersite for the Gita, IIT Kanpur Ramcharitmanas text for the Manas;
// `verify` re-checks every verse against its pages), the meaning, the steps. So the spec is BUILT from the bank
// (buildSpec, no writer, no model memory); scripts/sawaal-rules.mjs checks a spec word for word against it.
// Lane (day plan of 10 Dec 2026, after the owner's slot mix of that day: jab / kahani / YouTube vichar out, 3 more Khatu
// status loops in, which have their own cap): the 8-Shorts cap holds only 3-6 Shorts a day from 11 Dec, so the series
// takes a FREE place, displacing nothing: 15:30 (the 14:00-16:00 window; Kalyug is 14:30 Tue/Thu/Sat, Dadi-Chhotu 15:00
// Wed), rank SAWAAL_RANK just below the facts / Ramayan Short, so a full festival day drops it before any protected
// Short (festival / day status, the darshans, owner footage, the daily darshan series have their own caps anyway).
// Repo variable SAWAAL: unset = off (the default), "on" = run (unlike JAB / KAHANI, which run unless "off").
// This module has no facts.mjs import (day-plan.mjs and facts.mjs read it).
//
//   node scripts/sawaal-series.mjs check                 the bank's own rules (exit 1 on problems)
//   node scripts/sawaal-series.mjs verify [id ...]       every verse against its source pages (network; exit 1 on a miss)
//   node scripts/sawaal-series.mjs next                  the series state (the next item)
//   node scripts/sawaal-series.mjs show <id|n>           one item as JSON
//   node scripts/sawaal-series.mjs build <id|n> --release <YYYY-MM-DD|pilot> [--out <file>]   the Short's spec
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const SERIES_FILE = 'automation/sawaal-bank.json';
export const PLAYLIST = 'Bhakt ka Sawaal';
export const KICKER = 'Bhakt ka Sawaal';
export const SAWAAL_SLOT = 'sawaal';
export const SAWAAL_AT = '15:30'; // IST (owner brief: 14:00-16:00, 15:00-16:00 preferred; competitor decode 14-16 h = 1.09x)
export const SAWAAL_CUTOFF = '12:30'; // the latest IST time a Short of TODAY is still started (facts.mjs JOB_SLOTS)
export const SAWAAL_RANK = 3.9; // scripts/day-plan.mjs: after facts (3.8), before Kalyug (4) and Dadi-Chhotu (5)
export const SAWAAL_ORDER = 6.2; // time order in the day (after noon 6, before facts 6.5)
export const SAWAAL_SKIPS = 2; // pronunciation-gate skips of a day's sawaal Short before the job leaves that day alone
export const SOURCES = ['gita', 'manas'];
export const LOW_WATER = 7;
export const STYLE = 'hyper-real cinematic devotional art, soft golden light, warm colours, gentle depth, traditional Indian setting, peaceful mood, no text, no letters, no writing';

// Content guards (owner rules for this format; also scripts/sawaal-rules.mjs): never a living guru or kathavachak by name,
// no medical / mental-illness / legal / money advice, nothing on suicide or self-harm, no caste, politics or other
// religions, no promised results or miracles, and never Khatu Shyam ji / Barbarik.
export const GURU = /premanand|प्रेमानंद|indresh|इंद्रेश|इन्द्रेश|aniruddh|अनिरुद्धाचार्य|bageshwar|बागेश्वर|dhirendra|धीरेंद्र|devkinandan|देवकीनंदन|jaya\s*kishori|जया\s*किशोरी|sadhguru|सद्गुरु|sri\s*sri|श्री\s*श्री|morari|मोरारी|pundrik|पुंडरीक|chitralekha|चित्रलेखा|rajan\s*ji|राजन\s*जी|maharaj\s*ji|महाराज\s*जी|guru\s*ji|गुरु\s*जी|baba\s*ji|बाबा\s*जी|\bbapu\b|बापू/i;
export const OFF_LIMITS = /doctor|डॉक्टर|डाक्टर|दवा|dawai|medicine|इलाज|ilaa?j|बीमारी|bimari|रोग|disease|depress|डिप्रेशन|anxiety|एंग्ज़ायटी|मानसिक रोग|therapy|थेरेपी|आत्महत्या|suicide|self[- ]?harm|खुद को नुकसान|जान दे|मरना चाह|court|कोर्ट|अदालत|वकील|lawyer|मुकदमा|कानून|kanoon|legal|निवेश|invest|शेयर बाज़ार|share\s*market|stock|crypto|लोन|\bloan\b|कर्ज़|कर्ज|ब्याज|जाति|caste|दलित|राजनीति|rajneeti|politic|चुनाव|election|सरकार|मुस्लिम|muslim|इस्लाम|islam|ईसाई|christian|church|मस्जिद|masjid|गिरजा|बौद्ध|buddhis|जैन धर्म/i;
export const PROMISE = /गारंटी|guarantee|पक्का (मिलेगा|होगा)|ज़रूर मिलेगा|जरूर मिलेगा|चमत्कार|chamatkar|miracle|मनोकामना|manokamna|\b100\s*%|अमीर बन|धन वर्षा|लॉटरी|lottery|सब ठीक हो जाएगा|तुरंत फल/i;
export const KHATU = /khatu|खाटू|barbarik|बर्बरीक|shyam\s*baba|श्याम\s*बाबा|baba\s*shyam|\bsheesh\b|शीश के दानी/i;
const DEV = /[ऀ-ॿ]/;
const DIGIT = /[0-9०-९]/;

const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };
const len = (t) => [...String(t || '')].length;
const istDay = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

export function loadSeries(root = '.') {
  try { return JSON.parse(read(path.join(root, SERIES_FILE))).items || []; } catch { return []; }
}

/** Item ids are "sawaal-NN-<topic>"; the Short's slug is "<release>-<id>" and its file story/facts/<release>-<id>.json. */
export const slugFor = (release, it) => `${release}-${it.id}`;
export const fileFor = (release, it) => `story/facts/${release}-${it.id}.json`;

/** Items already made: the sawaal lines of log.md and the spec files dated from `today` on (written ahead; a kept spec of
 *  an earlier day whose day passed unmade does not count: facts.mjs factsDue moves it, like the jab series). */
export function doneNumbers(root = '.', today = istDay()) {
  const nums = new Set();
  for (const m of read(path.join(root, 'automation/log.md')).matchAll(/^\d{4}-\d{2}-\d{2} \| sawaal \| \S*-sawaal-(\d{2,3})-/gm)) nums.add(Number(m[1]));
  const dir = path.join(root, 'story/facts');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = f.match(/^(\d{4}-\d{2}-\d{2})-sawaal-(\d{2,3})-.+\.json$/);
    if (m && m[1] >= today) nums.add(Number(m[2]));
  }
  return nums;
}

/** Dates with a logged sawaal upload. */
export const sawaalLogDates = (log = '') => new Set([...String(log).matchAll(/^(\d{4}-\d{2}-\d{2}) \| sawaal \| /gm)].map((m) => m[1]));

/** The next item: the first one numbered above the highest made (in bank order; never skips back). */
export function nextItem(items, done = new Set()) {
  const top = Math.max(0, ...done);
  return [...items].sort((a, b) => a.n - b.n).find((x) => x.n > top) || null;
}

/** The series state for the planner: { on, total, done, left, next }. On only with the repo variable SAWAAL=on. */
export function seriesState(root = '.', env = process.env, today = undefined) {
  const items = loadSeries(root);
  const done = doneNumbers(root, today);
  const next = nextItem(items, done);
  return { on: String(env.SAWAAL || '').toLowerCase() === 'on' && items.length > 0, total: items.length, done: done.size, left: next ? items.filter((x) => x.n >= next.n).length : 0, next };
}

/** The day plan's sawaal candidate of a date, or null: a logged one counts first; else every day while SAWAAL=on and
 *  items are left, never on a movie or override day. inputs.sawaal = seriesState + logged dates. */
export function sawaalCandidate(date, inputs = {}, ctx = {}) {
  const k = inputs.sawaal;
  if (!k) return null;
  const low = k.left > 0 && k.left < LOW_WATER ? `; only ${k.left} items left, add more to ${SERIES_FILE}` : '';
  const what = `"Bhakt ka Sawaal" Short${k.next ? ` (next: ${k.next.n}/${k.total} ${k.next.id})` : ''}, ${SAWAAL_AT}, built from ${SERIES_FILE} by the facts job the evening before (STORY.md section 15${low})`;
  if (k.logged?.has(date)) return { slot: SAWAAL_SLOT, kind: 'sawaal', logged: true, at: SAWAAL_AT, what };
  if (!k.on || !(k.left > 0) || ctx.movie || ctx.override) return null;
  return { slot: SAWAAL_SLOT, kind: k.next?.source || 'sawaal', rank: SAWAAL_RANK, at: SAWAAL_AT, what };
}

// ---------------------------------------------------------------- the spec, built from the bank

// Hindi number words for the spoken Gita reference (chapter 1-18, verse up to 78); no digits are ever spoken.
const HI_NUM = ['', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह',
  'उन्नीस', 'बीस', 'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस', 'तीस', 'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस',
  'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस', 'चालीस', 'इकतालीस', 'बयालीस', 'तैंतालीस', 'चवालीस', 'पैंतालीस', 'छियालीस', 'सैंतालीस', 'अड़तालीस',
  'उनचास', 'पचास', 'इक्यावन', 'बावन', 'तिरपन', 'चौवन', 'पचपन', 'छप्पन', 'सत्तावन', 'अट्ठावन', 'उनसठ', 'साठ', 'इकसठ', 'बासठ', 'तिरसठ', 'चौंसठ', 'पैंसठ',
  'छियासठ', 'सड़सठ', 'अड़सठ', 'उनहत्तर', 'सत्तर', 'इकहत्तर', 'बहत्तर', 'तिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छिहत्तर', 'सतहत्तर', 'अठहत्तर'];
export const hindiNumber = (n) => HI_NUM[n] || '';
const KAND_HI = { 1: 'बालकांड', 2: 'अयोध्याकांड', 3: 'अरण्यकांड', 4: 'किष्किंधाकांड', 5: 'सुंदरकांड', 6: 'लंकाकांड', 7: 'उत्तरकांड' };

// The narrator's lead-in before the meaning (names two characters for the Whisper name gate: कृष्ण + अर्जुन; तुलसीदास, and
// राम in the end card), the verse scene's spoken fallback (when the recited verse fails the gate, the reference is spoken
// and the verse stays on screen), the warm closes and the sign-offs.
export const INTRO = { gita: 'गीता में कृष्ण अर्जुन से कहते हैं। ', manas: 'मानस में तुलसीदास जी लिखते हैं। ' };
export const JAI = { gita: 'जय श्री कृष्ण!', manas: 'जय सिया राम!' };
export const SIGNOFF = { gita: 'Jai Shri Krishna', manas: 'Jai Siya Ram' };
export const CLOSES = [
  'छोटा-सा कदम आज से शुरू कीजिए, प्रभु साथ हैं।',
  'धीरे-धीरे ही सही, हर दिन थोड़ा बेहतर बनिए।',
  'मन हल्का रखिए और प्रभु पर भरोसा रखिए।',
  'आप अकेले नहीं हैं, प्रभु का नाम साथ रखिए।',
  'हर दिन की छोटी कोशिश ही सच्ची भक्ति है।',
];
export const ASK = 'ऐसे सवाल-जवाब के लिए सब्सक्राइब करें।';
export const STEP_WORDS = ['पहला', 'दूसरा', 'और तीसरा'];
export const spokenRef = (it) => (it.source === 'gita'
  ? `श्रीमद्भगवद्गीता, अध्याय ${hindiNumber(it.ref.chapter)}, श्लोक ${hindiNumber(it.ref.verse)}।`
  : `श्रीरामचरितमानस, ${KAND_HI[it.ref.kand]} ${it.ref.kind === 'doha' ? 'का दोहा' : 'की चौपाई'}।`);

// Pictures: deity per source (Gita: Shri Krishna and Arjun; Manas: Shri Ram and Hanuman ji), calm devotional scenes
// (diya, temple at sunrise) between them. NEVER Khatu Shyam ji / Barbarik. Picked by the item number for variety.
const P = {
  gita: {
    face: [
      'close-up portrait of dark-complexioned Shri Krishna with a peacock feather crown and yellow pitambar, a gentle compassionate smile, soft golden sunrise light behind him, calm devotional mood, no text',
      'close-up portrait of dark-complexioned Shri Krishna with a peacock feather in his crown, raising his right hand in blessing, warm golden light, serene expression, no text',
      'close-up portrait of dark-complexioned Shri Krishna holding a bamboo flute, peacock feather crown, yellow pitambar, kind eyes, soft morning light, peaceful, no text',
    ],
    verse: [
      'dark-complexioned Shri Krishna with a peacock feather and yellow pitambar gently teaching Arjun, a noble Pandava warrior in golden armour who listens with folded hands, in a golden chariot with white horses, Kurukshetra at dawn, armies as distant silhouettes, no text',
      'Arjun in golden armour sitting with folded hands in the chariot while dark-complexioned Shri Krishna with a peacock feather and yellow pitambar speaks to him calmly, a soft divine glow, golden dawn light over Kurukshetra, no text',
    ],
    calm: [
      'a single brass diya glowing in a quiet home temple at dawn, marigold flowers and a bamboo flute on a wooden altar, peaceful, no text',
      'an ancient stone temple at sunrise with soft golden light on its spire, birds in a pale sky, peaceful devotional mood, no text',
      'the Yamuna river bank at sunrise, a bamboo flute and a peacock feather resting on a stone, gentle mist, peaceful, no text',
      'a lotus pond at sunrise with a glowing diya floating on a lotus leaf, gentle ripples, peaceful, no text',
    ],
    last: 'silhouette of a chariot with white horses against a golden sunrise over the open plain of Kurukshetra, peaceful, no text',
  },
  manas: {
    face: [
      'close-up portrait of Shri Ram with a calm compassionate smile, dark blue-grey complexion, golden crown, yellow dhoti, bow on his shoulder, soft golden light, devotional, no text',
      'close-up portrait of Hanuman ji with a clean-shaven vanara face, no beard, saffron-orange complexion, golden crown, folded hands in devotion, soft golden light, no text',
    ],
    verse: [
      'Hanuman ji with a clean-shaven vanara face, no beard, kneeling with folded hands at the feet of Shri Ram, who has a dark blue-grey complexion and a golden crown and blesses him with a raised hand, forest ashram at sunrise, golden light, no text',
      'Shri Ram with a dark blue-grey complexion, golden crown and bow, seated calmly on a rock in a forest at dawn, Hanuman ji with a clean-shaven vanara face, no beard, sitting at his feet with folded hands, no text',
    ],
    calm: [
      'the Saryu river at Ayodhya at sunrise with temple spires on the bank and floating diyas, peaceful, no text',
      'a single brass diya glowing in a quiet home temple at dawn with marigold flowers, peaceful devotional mood, no text',
      'an ancient stone temple at sunrise with a saffron flag on its spire, soft golden light, peaceful, no text',
    ],
    last: 'a small Hanuman temple on a green hill at sunrise with a saffron flag fluttering, peaceful, no text',
  },
  // no tulsi in these prompts (Manas pilot 10 Dec 2026: FLUX drew a generic houseplant + small idols for 'tulsi mala', the
  // deity check's tulsi rule rejected it, the remakes spent the run's pictures and step 3 fell to the plain stand-in)
  steps: [
    'a young Indian devotee sitting peacefully with folded hands and closed eyes before a small home altar at sunrise, seen from the side, soft warm light, no text',
    'hands holding a wooden japa mala in prayer, soft morning light, a diya glowing in the background, close view, no text',
    'an Indian family lighting a diya together in a home temple in the evening, seen from behind, warm light, peaceful, no text',
    'an elderly woman and her grandson offering flowers at a small village temple at sunrise, seen from behind, peaceful, no text',
    'a student studying calmly at a wooden desk by a window at sunrise, a small diya and a pot of marigold flowers nearby, peaceful, no text',
  ],
};
const pick = (list, n) => list[(n - 1) % list.length];

/** The Short's spec, built from one bank item (every spoken / shown word comes from the item or the fixed lines above).
 *  release: the IST day ("YYYY-MM-DD") or "pilot" (a dry-run pilot: never claimed, uploaded or logged). */
export function buildSpec(it, { release, publish_at = SAWAAL_AT, total } = {}) {
  const src = it.source;
  const gita = src === 'gita';
  const p = P[src];
  const close = pick(CLOSES, it.n);
  const steps = it.steps || [];
  const scenes = [
    { beat: 'question', card: { kind: 'question', label: 'भक्त का सवाल', text: it.question }, tts: it.question, sub: it.q_roman, prompt: pick(p.face, it.n), motion: 'in' },
    { beat: 'verse', shloka: true, card: { kind: 'verse', text: it.verse, ref: it.ref.hi }, tts: it.verse.replace(/\n/g, ' '), tts_meaning: spokenRef(it),
      sub: it.ref.roman, prompt: pick(p.verse, it.n), motion: 'pan' },
    { beat: 'meaning', card: { kind: 'meaning', label: gita ? 'गीता का जवाब' : 'मानस का जवाब', text: it.meaning }, tts: `${INTRO[src]}${it.meaning}`,
      prompt: pick(p.calm, it.n), motion: 'in' },
    { beat: 'steps', card: { kind: 'steps', label: 'क्या करें?', steps: steps.slice(0, 2).map((text, k) => ({ n: k + 1, text })) },
      tts: steps.slice(0, 2).map((s, k) => `${STEP_WORDS[k]}, ${s}`).join(' '), prompt: pick(P.steps, it.n), motion: 'out' },
  ];
  if (steps[2]) {
    scenes.push({ beat: 'steps', card: { kind: 'steps', label: 'क्या करें?', steps: [{ n: 3, text: steps[2] }] }, tts: `${STEP_WORDS[2]}, ${steps[2]}`,
      prompt: p.last, motion: 'in' });
  }
  scenes.push({ endcard: true, card: { kind: 'end', text: close, pill: 'लाइक · शेयर · सब्सक्राइब 🙏' }, tts: `${close} ${JAI[src]} ${ASK}`, sub: SIGNOFF[src] });
  const urls = [it.source_url, it.source_url_2].filter(Boolean);
  const book = gita ? 'Bhagavad Gita' : 'Ramcharitmanas';
  const tags = gita
    ? ['Bhakt ka Sawaal', 'भक्त का सवाल', it.topic_roman, it.topic_hi, 'Gita gyan', 'गीता ज्ञान', it.ref.roman, 'श्रीमद्भगवद्गीता', 'Krishna updesh', 'कृष्ण उपदेश', 'Gita shlok', 'गीता श्लोक']
    : ['Bhakt ka Sawaal', 'भक्त का सवाल', it.topic_roman, it.topic_hi, 'Ramcharitmanas', 'रामचरितमानस', 'Tulsidas chaupai', 'तुलसीदास चौपाई', 'Manas ki chaupai', 'मानस की चौपाई', 'Ram bhakti', 'राम भक्ति'];
  const hash = gita ? '#BhaktKaSawaal #BhagavadGita #Krishna #Bhakti' : '#BhaktKaSawaal #Ramcharitmanas #Ram #Bhakti';
  // Facebook: exactly 3 tags that name the subject (scripts/fb.mjs checkFbCaption)
  const fbTags = gita ? '#JaiShreeKrishna #BhagavadGita #Bhakti' : '#JaiShreeRam #Ramcharitmanas #Bhakti';
  const slug = slugFor(release, it);
  return {
    format: 'facts', series: 'sawaal', variant: 'sawaal', slot: SAWAAL_SLOT, art: 'cinematic',
    release, publish_at, topic: it.id, item: it.n, ...(total ? { total } : {}), slug,
    title: it.topic_roman, kicker: KICKER, playlist: PLAYLIST, voice: 'hm_omega', signoff: SIGNOFF[src], bed: 'devotional',
    style: STYLE, hook: '', cover: it.cover, no_kaggle: true,
    // no AI-bhajan outro (music/bhajan.mjs adds 8-15 s after the voice): the format is 25-45 s (pilot 10 Dec 2026: the
    // Gita Short's voice ended at 36.6 s, the outro made it 49 s)
    no_bhajan: true,
    question: it.question, source: it.ref.roman, source_hi: it.ref.hi,
    deity: gita ? 'Shri Krishna / Arjun' : 'Shri Ram / Hanuman ji',
    summary: `Bhakt ka Sawaal ${it.n}: ${it.q_roman} (${it.ref.roman})`,
    shloka: { text: scenes[1].tts, ref: it.ref.roman, ref_hi: it.ref.hi, sources: urls },
    scenes,
    facts: [{ claim: `${it.ref.roman}: ${it.verse.replace(/\n/g, ' ')}`, source: it.ref.roman, sources: urls }],
    youtube_title: `${it.question} 🙏 ${gita ? 'गीता' : 'मानस'} का जवाब | ${KICKER} #Shorts`,
    youtube_description: [
      it.question,
      `${gita ? 'श्रीमद्भगवद्गीता' : 'श्रीरामचरितमानस'} का जवाब (${it.ref.hi}):`,
      it.verse,
      it.meaning,
      `Source: ${it.ref.roman} (${it.source_url})`,
      'Chitra AI dwara banaye gaye hain (sanketik). Awaaz AI se.',
      `Aise hi sawaal-jawab ke liye Like, Share aur Subscribe karein. ${SIGNOFF[src]} 🙏`,
      hash,
    ].join('\n'),
    youtube_tags: tags.join(', '),
    instagram_caption: `${it.q_roman} ${book} ka jawab (${it.ref.roman}).\n${SIGNOFF[src]} 🙏\n${hash}`,
    facebook_caption: `${it.question} 🙏\n${it.ref.hi}: ${it.meaning}\n${fbTags}`,
  };
}

// ---------------------------------------------------------------- the bank's own rules

/** Problems of the bank (empty = OK). */
export function checkSeries(items) {
  const e = [];
  const need = (c, m) => { if (!c) e.push(m); };
  const ids = new Set();
  need(items.length >= 1, 'the bank has no items');
  items.forEach((it, i) => {
    const n = `item ${it.n ?? i + 1}`;
    need(it.n === i + 1, `${n}: numbered in order (expected ${i + 1})`);
    need(/^sawaal-\d{2}-[a-z0-9-]+$/.test(it.id || '') && it.id.startsWith(`sawaal-${String(it.n).padStart(2, '0')}-`) && it.id.endsWith(`-${it.topic}`), `${n}: id "sawaal-NN-<topic>" with its own number`);
    need(!ids.has(it.id), `${n}: duplicate id`); ids.add(it.id);
    need(SOURCES.includes(it.source), `${n}: source ${SOURCES.join(' | ')}`);
    need(DEV.test(it.question || '') && /\?$/.test(it.question) && len(it.question) <= 42 && !DIGIT.test(it.question), `${n}: question Devanagari, ends with "?", max 42, no digits (spoken and drawn first)`);
    need(it.q_roman && !DEV.test(it.q_roman) && /\?$/.test(it.q_roman) && len(it.q_roman) <= 50, `${n}: q_roman Roman, ends with "?", max 50`);
    need(it.topic_roman && !DEV.test(it.topic_roman) && len(it.topic_roman) <= 24, `${n}: topic_roman Roman, max 24 (the title bar)`);
    need(DEV.test(it.topic_hi || '') && len(it.topic_hi) <= 26, `${n}: topic_hi Devanagari, max 26 (a tag)`);
    const cw = String(it.cover || '').trim().split(/\s+/).filter(Boolean).length;
    need(DEV.test(it.cover || '') && cw >= 1 && cw <= 4 && len(it.cover) <= 24, `${n}: cover 1-4 Devanagari words, max 24 (the thumbnail)`);
    const v = String(it.verse || '');
    const lines = v.split('\n');
    need(DEV.test(v) && !DIGIT.test(v) && lines.length >= 2 && lines.length <= 4 && v.endsWith('।।') && lines.every((l) => l.trim() === l && l), `${n}: verse Devanagari, 2-4 lines, ends with "।।", no verse number`);
    need(DEV.test(it.meaning || '') && len(it.meaning) <= 106 && !DIGIT.test(it.meaning), `${n}: meaning Devanagari, max 106, no digits`);
    need(Array.isArray(it.steps) && it.steps.length >= 2 && it.steps.length <= 3 && it.steps.every((s) => DEV.test(s) && len(s) <= 58 && !DIGIT.test(s)), `${n}: steps 2-3, Devanagari, max 58 each, no digits`);
    if (it.source === 'gita') {
      const r = it.ref || {};
      need(Number.isInteger(r.chapter) && r.chapter >= 1 && r.chapter <= 18 && Number.isInteger(r.verse) && r.verse >= 1 && r.verse <= 78 && r.hi === `श्रीमद्भगवद्गीता ${r.chapter}.${r.verse}` && r.roman === `Bhagavad Gita ${r.chapter}.${r.verse}`,
        `${n}: ref { chapter, verse, hi "श्रीमद्भगवद्गीता <ch>.<v>", roman "Bhagavad Gita <ch>.<v>" }`);
      need(it.source_url === `https://heritage.iitk.ac.in/SBG/${r.chapter}.${r.verse}` && String(it.source_url_2 || '').startsWith('https://old.gitasupersite.in/srimad?'), `${n}: source_url heritage.iitk.ac.in/SBG/<ch>.<v> and source_url_2 old.gitasupersite.in`);
    } else if (it.source === 'manas') {
      const r = it.ref || {};
      need(Number.isInteger(r.kand) && r.kand >= 1 && r.kand <= 7 && Number.isInteger(r.doha) && ['doha', 'chaupai'].includes(r.kind) && DEV.test(r.hi || '') && /^Shri Ramcharitmanas, /.test(r.roman || ''), `${n}: ref { kand, doha, kind doha|chaupai, hi, roman }`);
      need(it.source_url === `https://heritage.iitk.ac.in/RCM/${r.kand}.${r.doha}` && String(it.source_url_2 || '').startsWith('https://manas.gitasupersite.in/'), `${n}: source_url heritage.iitk.ac.in/RCM/<kand>.<doha> and source_url_2 manas.gitasupersite.in`);
      need(r.kind === 'doha' || lines.length === 2, `${n}: a chaupai is one line pair`);
    }
    const all = [it.question, it.q_roman, it.topic_roman, it.topic_hi, it.cover, it.meaning, ...(it.steps || [])].join(' ');
    need(!GURU.test(all), `${n}: no living guru or kathavachak by name`);
    need(!OFF_LIMITS.test(all), `${n}: no medical, mental-illness, legal or money advice; nothing on suicide or self-harm; no caste, politics or other religions`);
    need(!PROMISE.test(all), `${n}: no promised results or miracles`);
    need(!KHATU.test(`${all} ${v}`), `${n}: never Khatu Shyam ji / Barbarik in this format`);
  });
  return e;
}

// ---------------------------------------------------------------- the verse against its source pages

/** Normalised verse text: verse numbers ("।।2.47।।", "।।38(क)।।"), the speaker line and all spacing removed. */
export const normVerse = (t) => String(t || '').replace(/श्री\s*भगवानुवाच/g, '').replace(/।।[\d.]+(\([कख]\))?।।/g, '।।').replace(/\s+/g, '');
/** Is the bank verse, word for word, on the page text? */
export const verseOnPage = (verse, pageText) => Boolean(normVerse(verse)) && normVerse(pageText).includes(normVerse(verse));

/** The verse texts a source page carries: heritage.iitk.ac.in (schema.org Quotation in JSON-LD) or the old Gita Supersite
 *  / manas.gitasupersite.in (the page text). */
export function pageVerseText(html = '') {
  const out = [];
  for (const m of String(html).matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const o = JSON.parse(m[1]);
      for (const x of [].concat(o?.['@graph'] || o)) if ([].concat(x?.['@type'] || []).includes('Quotation') && typeof x.text === 'string') out.push(x.text);
    } catch { /* not JSON */ }
  }
  if (out.length) return out.join('\n');
  return String(html).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
}

async function verify(items) {
  let bad = 0;
  for (const it of items) {
    const res = [];
    for (const url of [it.source_url, it.source_url_2].filter(Boolean)) {
      const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (shyam-premi-sn verse check)' }, signal: AbortSignal.timeout(45000) }).catch((e) => ({ ok: false, status: e.message }));
      const ok = r.ok && verseOnPage(it.verse, pageVerseText(await r.text()));
      res.push(`${ok ? 'OK' : 'MISS'} ${url}${r.ok ? '' : ` (HTTP ${r.status})`}`);
      if (!ok) bad++;
      await new Promise((x) => setTimeout(x, 300));
    }
    console.log(`${it.id} ${it.ref.roman}: ${res.join(' | ')}`);
  }
  console.log(bad ? `${bad} source check(s) failed: such a verse does not go in the bank` : `OK: ${items.length} verses found word for word on their source pages`);
  return bad;
}

async function main() {
  const args = process.argv.slice(2);
  const [cmd, arg] = args;
  const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
  const items = loadSeries('.');
  const find = (x) => items.find((it) => it.id === x || it.n === Number(x));
  if (cmd === 'check') {
    const e = checkSeries(items);
    console.log(e.length ? e.map((x) => `- ${x}`).join('\n') : `OK: ${items.length} items (${SOURCES.map((s) => `${items.filter((x) => x.source === s).length} ${s}`).join(', ')})`);
    process.exit(e.length ? 1 : 0);
  }
  if (cmd === 'verify') {
    const want = args.slice(1).filter((a) => !a.startsWith('--'));
    process.exit(await verify(want.length ? want.map(find).filter(Boolean) : items) ? 1 : 0);
  }
  if (cmd === 'next') { console.log(JSON.stringify(seriesState('.'), null, 1)); return; }
  if (cmd === 'show') { console.log(JSON.stringify(find(arg) || null, null, 1)); return; }
  if (cmd === 'build') {
    const it = find(arg);
    const release = opt('--release');
    if (!it || !release) { console.log('usage: node scripts/sawaal-series.mjs build <id|n> --release <YYYY-MM-DD|pilot> [--out <file>]'); process.exit(2); }
    const spec = buildSpec(it, { release, total: items.length });
    const out = opt('--out') || fileFor(release, it);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, `${JSON.stringify(spec, null, 2)}\n`);
    console.log(`${out} (${spec.slug}, ${it.source} ${it.ref.roman})`);
    return;
  }
  console.log('usage: node scripts/sawaal-series.mjs check | verify [id ...] | next | show <id|n> | build <id|n> --release <day|pilot> [--out <file>]');
  process.exit(2);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
