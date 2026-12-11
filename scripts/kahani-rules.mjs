// "Bhakt aur Bhagwan Ki Kahani" rules (STORY.md section 13; automation/kahani-series.json; owner, 4 Dec 2026). Pure
// functions used by scripts/validate.mjs (a facts spec with "series": "kahani") and scripts/facts.mjs check; tested by
// scripts/kahani-series.test.mjs.
//
// The series tells traditional bhakt kathas (a bhakt offers something simple with love; Bhagwan comes and accepts it)
// as 50-88 s storybook Shorts: hook -> the bhakt -> the bhog -> (the test) -> the payoff -> the source line -> the sabak
// -> an end card with one genuine question. The item's hook, source line and sabak are spoken WORD FOR WORD, a folk
// story says it is one (the item's source_hi), and nothing the item does not have is added (numbers, miracles as
// history, health claims). Our own words and pictures: never another creator's characters, lines or look.
//
// 3D + DIALOGUE (owner, 6 Dec 2026, a viral 3D bhakt kahani as the reference: "Haan, banao"): art "3d" (a soft 3D animated
// family-film look of OUR OWN design: rounded friendly village characters, big kind eyes; Bhagwan graceful and divine),
// `characters` = the fixed look of each character pasted into every picture that shows it (scene `chars`), and the
// story told as a short play: every scene has a `speaker` (narrator / bhakt / bhagwan / saathi, scripts/speakers.mjs)
// with its own voice from `cast`. The hook, source, sabak and end card stay the narrator's (word for word lines).
import fs from 'node:fs';
import { CURE, DEMEAN, estimateSeconds, PROVEN, PSEUDO, STUDIO, WEAK } from './facts.mjs';
import { ERA, normText, NUM, SCI, visualProblems } from './ramayan-rules.mjs';
import { KAHANI_3D_FROM, KAHANI_AT, KICKER, PLAYLIST, slugFor, kathaTimes } from './kahani-series.mjs';
import { castProblems } from './speakers.mjs';

export const DEVANAGARI = /[ऀ-ॿ]/;
export const LENGTH = [50, 88]; // seconds: a Facebook / Instagram Reel stays under 90 s
export const SCENES = [8, 14]; // including the end card (dialogue lines are short)
export const BEAT_ORDER = /^hook( bhakt){1,2}( bhog){1,2}( pariksha){0,2}( payoff){1,2} source sabak$/;
// Comment bait (Meta demotes it; owner rule for captions): a plain question is fine, "comment / likhein / type karo" is not.
export const BAIT_ASK = /\bcomment\b|kament|कमेंट|कॉमेंट|लिखें|लिखिए|लिखो|\blikh(ein|iye|o)\b|type\s*kar/i;
const SHYAM_DRAWN = /khatu\s*shyam|shyam\s*baba|shyam\s*ji|barbarik|\bsheesh\b/i; // never AI-drawn (owner rule): the place, the cow, light
const DARK = /\b(blue|bluish|dark|dusky|shyam|syam|deep[- ]blue|cloud[- ]colou?red)\b/i;
const nums = (t) => (String(t || '').match(NUM) || []).map((x) => x.toLowerCase());
export const ART = '3d';
export { KAHANI_3D_FROM };
export const STYLE_3D = /\b3d\b|three[- ]dimensional/i;
export const CHARACTER_KEYS = ['bhakt', 'bhagwan', 'saathi'];
export const DIALOGUE_MIN = { bhakt: 2, bhagwan: 1 }; // lines each, so it plays as a dialogue, not a narration
// a line that promises the VIEWER something (a boon for whoever does X): never, in anyone's mouth
// the item's deity -> the cast.bhagwan voices that fit (Vitthal / Jagannath / Thakur ji are Shri Krishna's forms; Bal
// forms may use the child voice). Khatu Shyam (item 14): never drawn, Bhagwan need not speak.
export const BHAGWAN_FOR = { krishna: ['krishna', 'bal-bhagwan'], vitthal: ['krishna', 'bal-bhagwan'], ram: ['bhagwan'], vishnu: ['bhagwan'],
  hanuman: ['bhagwan'], ganesh: ['ganesh', 'bal-bhagwan'], shiv: ['mahadev'], devi: ['devi'], khatu: ['krishna', 'bhagwan'] };
export const PROMISE = /जो\s+(भी|कोई)[^।!?]*(करेगा|करेगी|करेंगे)[^।!?]*(पूरी|पूरा|मिलेगा|मिलेगी|मिलेंगे)|मनोकामना\s+पूरी\s+होगी|guarantee/i;
export const ROLES = (() => { try { return JSON.parse(fs.readFileSync(new URL('../voice/gemini-voices.json', import.meta.url), 'utf8')).roles || {}; } catch { return {}; } })();
const urls = (a) => (Array.isArray(a) ? a : []).filter((u) => /^https?:\/\/\S+$/.test(u));
const itemText = (it) => [it.title, it.hook, it.hook_hi, it.story, it.source, it.source_hi, it.sabak, it.sabak_hi, it.question_hi].join(' ');

/** Problems of one scene image prompt: the Ramayan visual rules (no text, dark-complexioned Shri Ram / Shri Krishna,
 *  clean-shaven Hanuman ji, no gore, no studio look) plus the kahani ones (Shyam Baba never drawn, Vitthal dark,
 *  Jagannath ji in his own Puri form). */
export function kahaniVisualProblems(prompt, where = 'prompt') {
  const e = visualProblems(prompt, where);
  const p = String(prompt || '');
  if (SHYAM_DRAWN.test(p)) e.push(`${where}: Shyam Baba is never AI-drawn (owner rule): show the bhakt, the cow, the Shyam Kund, the temple from outside or divine light from the earth`);
  if (/vitthal|vithoba|panduranga|pandurang/i.test(p) && !DARK.test(p)) e.push(`${where}: Vitthal is dark-complexioned (standing on a brick, hands on his hips): say so`);
  if (/jagannath/i.test(p) && /\b(murti|idol|deity|face|darshan)\b/i.test(p) && !/round eyes/i.test(p)) e.push(`${where}: Jagannath ji in his own Puri form ("large round eyes", dark face, wooden form), or Bal Krishna as the story's child`);
  return e;
}

/** The kahani rules for one facts spec ("series": "kahani"); items = loadSeries(). Problems (empty = OK). */
export function checkKahaniSpec(s, items = []) {
  const e = [];
  const need = (ok, msg) => { if (!ok) e.push(msg); };
  const it = items.find((x) => x.id === s.topic);
  need(it, `topic: an item id of automation/kahani-series.json (is "${s.topic}")`);
  if (!it) return e;
  need(s.format === 'facts' && s.series === 'kahani' && s.variant === 'kahani' && s.slot === 'kahani', 'format "facts", series "kahani", variant "kahani", slot "kahani"');
  // an episode released before KAHANI_3D_FROM and written as the old storybook keeps the old picture rules, no dialogue
  const legacy = String(s.release || '') < KAHANI_3D_FROM && s.art === 'illustrated';
  if (legacy) need(/no text/i.test(s.style || '') && /hand[- ]drawn|illustrat/i.test(s.style || '') && !STUDIO.test(s.style || ''), 'style: "warm hand-drawn storybook illustration ... no text", never a studio name');
  else need(s.art === ART, 'art: "3d" (a soft 3D animated family-film look of our own design, 6 Dec 2026)');
  need(/^\d{4}-\d{2}-\d{2}$/.test(s.release || '') && s.slug === slugFor(s.release, it), `slug: exactly "${s.release}-${it.id}"`);
  // the daily katha Short from 12 Dec 2026 (kahani-series.mjs KATHA_FROM): its own time (20:00, or 18:00)
  const times = kathaTimes('kahani', String(s.release || ''), KAHANI_AT);
  need(times.includes(s.publish_at), `publish_at: "${times.join('" or "')}"`);
  need(s.kicker === KICKER(it.n), `kicker: exactly "${KICKER(it.n)}"`);
  need(s.title && s.title.length <= 45 && !DEVANAGARI.test(s.title), 'title: Roman, max 45 characters (the title bar; e.g. the item title)');
  need(s.playlist === PLAYLIST, `playlist: "${PLAYLIST}"`);
  need(s.deity && !/[|\n]/.test(s.deity) && s.summary && s.summary.length <= 160 && !/[|\n]/.test(s.summary), 'deity and summary (max 160, no "|") for the log line');
  if (!legacy) need(/no text/i.test(s.style || '') && STYLE_3D.test(s.style || '') && /animat/i.test(s.style || '') && !STUDIO.test(s.style || '') && !/realistic|photo/i.test(s.style || ''),
    'style: "soft 3D animated family-film look, rounded friendly characters, big expressive eyes, warm cinematic light ... no text", never a studio name or "realistic"');
  // the fixed look of each character (pasted into every picture that shows it: scene `chars`)
  const chars = s.characters && typeof s.characters === 'object' ? s.characters : {};
  const shyam = it.deity === 'khatu';
  if (!legacy) { // Shyam Baba is never AI-drawn: no bhagwan look, no bhagwan in a picture
  need(typeof chars.bhakt === 'string' && (shyam || typeof chars.bhagwan === 'string'), 'characters: {"bhakt": "<fixed look>", "bhagwan": "<fixed look>"} (+ "saathi" when someone else matters)');
  if (shyam) need(chars.bhagwan === undefined, 'characters: no "bhagwan" look in a Khatu Shyam kahani (Shyam Baba is never AI-drawn)');
  const fit = BHAGWAN_FOR[it.deity];
  if (fit) need(fit.includes(s.cast?.bhagwan), `cast.bhagwan: ${fit.join(' or ')} for ${it.deity}`);
  }
  for (const [k, look] of Object.entries(chars)) {
    need(CHARACTER_KEYS.includes(k), `characters.${k}: only ${CHARACTER_KEYS.join(', ')}`);
    need(typeof look === 'string' && look.length >= 30 && look.length <= 300, `characters.${k}: one look of 30-300 characters (face, age, hair, clothes, colours)`);
    for (const p of kahaniVisualProblems(look, `characters.${k}`)) e.push(p);
  }
  need(s.source === it.source, `source: exactly the item's source line "${it.source}"`);
  const desc = s.youtube_description || '';
  need(desc.includes(`Source: ${it.source}`), `youtube_description: the line "Source: ${it.source}"`);
  need(/sanketik/i.test(desc) && /AI/.test(desc), 'youtube_description: "Chitra AI dwara banaye gaye hain (sanketik). Awaaz AI se."');
  need(/subscribe/i.test(desc) && DEVANAGARI.test(desc), 'youtube_description: a Devanagari line and a like/share/subscribe line');
  need(/#bhakti\b/i.test(desc) && /#kahani\b/i.test(desc), 'youtube_description hashtags: #bhakti #kahani + 1-2 subject tags');
  const yt = s.youtube_title || '';
  const titleRe = new RegExp(`^[^|]{8,50} \\| [^|]*[ऀ-ॿ][^|]* \\| Bhakt Kahani ${it.n} #Shorts$`, 'u');
  need(titleRe.test(yt) && yt.length <= 100, `youtube_title: "<Roman, the name first> | <देवनागरी> | Bhakt Kahani ${it.n} #Shorts" (max 100)`);
  need(s.real === undefined && (s.scenes || []).every((sc) => !sc.real), 'no real photos in a kahani Short (storybook pictures only)');

  // the story checked against sources (the job verified it): at least one claim with 2 URLs, one not a blog
  const facts = Array.isArray(s.facts) ? s.facts : [];
  need(facts.length >= 1, 'facts: at least 1 {claim, sources: [2+ URLs]} (the story as the sources tell it)');
  facts.forEach((f, i) => {
    need(f?.claim && urls(f.sources).length >= 2, `fact ${i + 1}: a claim and 2 source URLs`);
    need(urls(f?.sources).some((u) => !WEAK.test(u)), `fact ${i + 1}: one URL not Wikipedia, a blog or a video site`);
  });

  // beats: hook -> bhakt (1-2) -> bhog (1-2) -> pariksha (0-2) -> payoff (1-2) -> source -> sabak -> end card
  const scenes = Array.isArray(s.scenes) ? s.scenes : [];
  need(scenes.length >= SCENES[0] && scenes.length <= SCENES[1], `${SCENES[0]}-${SCENES[1]} scenes including the end card (has ${scenes.length})`);
  const body = scenes.filter((sc) => !sc.endcard);
  need(scenes.at(-1)?.endcard === true && !scenes.at(-1)?.prompt, 'the last scene is the end card {endcard: true, tts, sub} (no prompt)');
  const order = body.map((sc) => sc.beat).join(' ');
  need(BEAT_ORDER.test(order), `beats in order: hook, bhakt (1-2), bhog (1-2), pariksha (0-2), payoff (1-2), source, sabak, then the end card (has "${order}")`);
  const by = (b) => body.filter((sc) => sc.beat === b);
  const hook = by('hook')[0] || {};
  need(normText(hook.tts) === normText(it.hook_hi), `hook scene: tts is the item's hook_hi word for word ("${it.hook_hi}")`);
  need(normText(hook.sub) === normText(it.hook), `hook scene: sub is the item's hook word for word ("${it.hook}")`);
  need(/close[- ]?up|portrait/i.test(hook.prompt || ''), 'hook scene: a warm close-up (it is the cover frame)');
  need(by('payoff')[0]?.reveal === true, 'the first payoff scene has "reveal": true (the music swell lands on it)');
  const sb = by('source')[0] || {};
  need(sb.source_line === it.source, `source scene: "source_line": "${it.source}" (drawn on screen)`);
  need(normText(sb.sub) === normText(it.source), 'source scene: sub is the source line');
  need(normText(sb.tts) === normText(it.source_hi), `source scene: tts is the item's source_hi word for word ("${it.source_hi}")`);
  const sabak = by('sabak')[0] || {};
  need(sabak.moral === true, 'sabak scene: "moral": true');
  need(normText(sabak.tts) === normText(it.sabak_hi), `sabak scene: tts is the item's sabak_hi word for word ("${it.sabak_hi}")`);
  need(normText(sabak.sub) === normText(it.sabak), `sabak scene: sub is the item's sabak word for word ("${it.sabak}")`);
  const end = scenes.at(-1) || {};
  need(normText(end.tts).includes(normText(it.question_hi)), `end card: tts asks the item's question word for word ("${it.question_hi}")`);
  need(/जय/.test(end.tts || '') && /subscribe/i.test(end.sub || '') && /like/i.test(end.sub || '') && /share/i.test(end.sub || ''), 'end card: a jaikara, the question and the like, share and subscribe ask');
  // the play: who speaks each line (scripts/speakers.mjs); the word-for-word lines stay the narrator's
  if (!legacy) {
  for (const p of castProblems(s, scenes, ROLES)) e.push(p);
  for (const [b, sc] of [['hook', hook], ['source', sb], ['sabak', sabak], ['end card', end]]) need(sc.speaker === 'narrator', `${b} scene: speaker "narrator" (its words are the item's, word for word)`);
  for (const [sp, n] of Object.entries(DIALOGUE_MIN)) {
    if (sp === 'bhagwan' && shyam) continue;
    const has = body.filter((sc) => sc.speaker === sp).length;
    need(has >= n, `dialogue: at least ${n} ${sp} line${n > 1 ? 's' : ''} in the ${sp}'s own words (has ${has}); the story plays as a dialogue`);
  }
  need(!scenes.some((sc) => PROMISE.test(sc.tts || '') || PROMISE.test(sc.sub || '')), 'no line promises the viewer a boon ("jo bhi ... karega uski ... poori"): the story only');
  body.forEach((sc, i) => {
    for (const c of Array.isArray(sc.chars) ? sc.chars : []) need(typeof chars[c] === 'string', `scene ${i + 1}: chars "${c}" has no look in characters`);
    if (sc.speaker && sc.speaker !== 'narrator' && !(shyam && sc.speaker === 'bhagwan')) need(Array.isArray(sc.chars) && sc.chars.includes(sc.speaker), `scene ${i + 1}: the ${sc.speaker} speaks, so the picture shows them (chars includes "${sc.speaker}")`);
  });
  }
  const spoken = scenes.map((sc) => sc.tts || '').join(' ');
  for (const n of it.names || []) need(spoken.includes(n), `the narration says "${n}" (the Whisper name gate checks it)`);

  const secs = estimateSeconds(scenes);
  need(secs >= LENGTH[0] && secs <= LENGTH[1], `estimated length ${Math.round(secs)} s; a kahani Short is ${LENGTH[0]}-${LENGTH[1]} s (a Reel stays under 90 s)`);
  scenes.forEach((sc, i) => {
    const n = `scene ${i + 1}`;
    need(sc.tts && DEVANAGARI.test(sc.tts) && !/\d/.test(sc.tts), `${n}: tts Devanagari, numbers as words`);
    need(sc.tts && sc.tts.length <= (sc.endcard ? 150 : 140), `${n}: tts max ${sc.endcard ? 150 : 140} characters`);
    need(sc.sub && !DEVANAGARI.test(sc.sub) && sc.sub.length <= 130, `${n}: sub Roman Hinglish, max 130 characters`);
    if (sc.endcard) return;
    for (const p of kahaniVisualProblems(sc.prompt, n)) e.push(p);
    need(['in', 'out', 'pan'].includes(sc.motion), `${n}: motion in, out or pan`);
    if (sc.animate !== undefined) {
      need(typeof sc.animate === 'string' && sc.animate.length >= 20 && sc.animate.length <= 300 && !/\b(run|running|fight|fighting|dance|dancing|battle|explod|lightning strike|fast)\b/i.test(sc.animate), `${n}: animate: one sentence of GENTLE motion`);
      need(String(sc.tts || '').length <= 95, `${n}: an animated scene's tts is max 95 characters`);
    }
  });
  const marked = body.filter((sc) => sc.animate !== undefined).length;
  need(marked >= (s.no_kaggle === true ? 0 : 1) && marked <= 4, `mark 1-4 scenes with "animate" (has ${marked})`);

  // no science-proof / era / health claims; respectful; no comment bait; no numbers the item does not have
  const texts = [s.hook, s.title, s.cover, ...(s.cover_lines || []), yt, desc, s.youtube_tags, s.instagram_caption, s.facebook_caption, s.summary,
    ...scenes.flatMap((sc) => [sc.tts, sc.sub, sc.prompt, sc.animate])].map((x) => String(x || ''));
  const all = texts.join(' \n ');
  need(!SCI.test(all), 'no "scientific proof", NASA or archaeology claims: tell the katha as the tradition tells it');
  need(!ERA.test(all) || ERA.test(itemText(it)), 'no BCE years / "N saal pehle" / "years ago" claims (not in the item)');
  need(!PSEUDO.test(all) && !PROVEN.test(all) && !CURE.test(all), 'no pseudo-science, "proven" or cure claims');
  need(!DEMEAN.test(all), 'respect rule: nobody humiliated, hit or mocked; nothing vulgar');
  need(![end.tts, end.sub, s.instagram_caption, s.facebook_caption, desc].some((t) => BAIT_ASK.test(String(t || ''))), 'no comment bait ("comment karein", "... likhein", "type karo"): the plain question only');
  const allowed = new Set(nums(itemText(it)));
  const strip = (t) => String(t || '').replace(/Bhakt Kahani \d+/gi, ' ').replace(/भक्त कहानी \d+/g, ' ').replace(/^Source:.*$/gim, ' ').replace(/#[\p{L}\p{N}_]+/gu, ' ');
  const own = [s.hook, s.title, s.cover, ...(s.cover_lines || []), yt, desc, s.instagram_caption, s.facebook_caption, s.summary, ...scenes.flatMap((sc) => [sc.tts, sc.sub])];
  const extra = [...new Set(own.flatMap((t) => nums(strip(t))))].filter((x) => !allowed.has(x));
  need(!extra.length, `numbers not in the item (no invented numbers, ages or amounts): ${extra.join(', ')}`);
  return e;
}

// ---- Weekly long episode (owner, 6 Dec 2026; STORY.md section 13 "Weekly long episode") ------------------------------
// The full story of one series item as a 9-15 min 16:9 3D animated play (story/long/scenes.json, "series": "kahani",
// rendered by story/render-long.mjs). validate.mjs keeps every long-video rule and changes only the sizes below.
export const LONG = { seconds: [540, 900], scenes: [50, 110], images: [12, 18], chapters: [5, 10], uses: 7 };
export const LONG_DIALOGUE_MIN = { bhakt: 6, bhagwan: 3 };

/** The kahani rules of a weekly long episode; items = loadSeries(). Problems (empty = OK). */
export function checkKahaniLong(s, items = []) {
  const e = [];
  const need = (ok, msg) => { if (!ok) e.push(msg); };
  const it = items.find((x) => x.id === s.topic);
  need(it, `topic: the item id of automation/kahani-series.json the plan named (is "${s.topic}")`);
  if (!it) return e;
  need(new RegExp(`^\\d{4}-\\d{2}-\\d{2}-long-${it.id}$`).test(s.slug || ''), `slug: <date>-long-${it.id}`);
  need(s.playlist === PLAYLIST, `playlist: "${PLAYLIST}"`);
  need(s.art === ART, 'art: "3d"');
  need(/no text/i.test(s.style || '') && STYLE_3D.test(s.style || '') && /animat/i.test(s.style || '') && !STUDIO.test(s.style || '') && !/realistic|photo/i.test(s.style || ''),
    'style: "soft 3D animated family-film look, rounded friendly characters, big expressive eyes, warm cinematic light ... no text", never a studio name or "realistic"');
  const chars = s.characters && typeof s.characters === 'object' ? s.characters : {};
  const shyam = it.deity === 'khatu';
  need(typeof chars.bhakt === 'string' && (shyam || typeof chars.bhagwan === 'string'), 'characters: {"bhakt": "<fixed look>", "bhagwan": "<fixed look>"} (+ "saathi")');
  if (shyam) need(chars.bhagwan === undefined, 'characters: no "bhagwan" look in a Khatu Shyam kahani (Shyam Baba is never AI-drawn)');
  const fit = BHAGWAN_FOR[it.deity];
  if (fit) need(fit.includes(s.cast?.bhagwan), `cast.bhagwan: ${fit.join(' or ')} for ${it.deity}`);
  for (const [k, look] of Object.entries(chars)) {
    need(CHARACTER_KEYS.includes(k), `characters.${k}: only ${CHARACTER_KEYS.join(', ')}`);
    need(typeof look === 'string' && look.length >= 30 && look.length <= 300, `characters.${k}: one look of 30-300 characters (face, age, hair, clothes, colours)`);
    for (const p of kahaniVisualProblems(look, `characters.${k}`)) e.push(p);
  }
  need(s.source === it.source, `source: exactly the item's source line "${it.source}"`);
  const desc = s.youtube_description || '';
  need(desc.includes(`Source: ${it.source}`), `youtube_description: the line "Source: ${it.source}"`);
  need(/sanketik/i.test(desc) && /AI/.test(desc), 'youtube_description: "Chitra AI dwara banaye gaye hain (sanketik). Awaaz AI se."');
  need(/#bhakti\b/i.test(desc) && /#kahani\b/i.test(desc), 'youtube_description hashtags: #bhakti #kahani + 1-2 subject tags');
  need((s.youtube_title || '').includes(`Bhakt Kahani ${it.n}`), `youtube_title: "<Roman, the name first> | <देवनागरी> | Bhakt Kahani ${it.n} (Poori Kahani)"`);
  const facts = Array.isArray(s.facts) ? s.facts : [];
  need(facts.length >= 2, 'facts: at least 2 {claim, sources: [2+ URLs]} (the longer story as the sources tell it)');
  facts.forEach((f, i) => {
    need(f?.claim && urls(f.sources).length >= 2, `fact ${i + 1}: a claim and 2 source URLs`);
    need(urls(f?.sources).some((u) => !WEAK.test(u)), `fact ${i + 1}: one URL not Wikipedia, a blog or a video site`);
  });

  const images = Array.isArray(s.images) ? s.images : [];
  const scenes = (Array.isArray(s.chapters) ? s.chapters : []).flatMap((c) => (Array.isArray(c.scenes) ? c.scenes : []));
  const body = scenes.filter((sc) => !sc.endcard);
  images.forEach((im, i) => {
    need(!im?.real, `image ${i}: no real photos in a kahani episode`);
    for (const p of kahaniVisualProblems(im?.prompt, `image ${i}`)) e.push(p);
    for (const c of Array.isArray(im?.chars) ? im.chars : []) need(typeof chars[c] === 'string', `image ${i}: chars "${c}" has no look in characters`);
  });
  for (const p of castProblems(s, scenes, ROLES)) e.push(p);
  const said = (t) => body.find((sc) => normText(sc.tts) === normText(t));
  const first = s.chapters?.[0]?.scenes || [];
  need(first.some((sc) => normText(sc.tts) === normText(it.hook_hi) && sc.speaker === 'narrator'), `chapter 1: the narrator says the item's hook_hi word for word ("${it.hook_hi}")`);
  need(said(it.source_hi)?.speaker === 'narrator', `a narrator scene says the item's source_hi word for word ("${it.source_hi}")`);
  const sabak = said(it.sabak_hi);
  need(sabak?.speaker === 'narrator' && sabak?.moral === true, `a narrator scene with "moral": true says the item's sabak_hi word for word ("${it.sabak_hi}")`);
  const end = scenes.at(-1) || {};
  need(end.speaker === 'narrator' && normText(end.tts).includes(normText(it.question_hi)), `end card: speaker "narrator", asks the item's question word for word ("${it.question_hi}")`);
  for (const [sp, n] of Object.entries(LONG_DIALOGUE_MIN)) {
    if (sp === 'bhagwan' && shyam) continue;
    const has = body.filter((sc) => sc.speaker === sp).length;
    need(has >= n, `dialogue: at least ${n} ${sp} lines (has ${has}); the episode plays as a dialogue`);
  }
  need(!scenes.some((sc) => PROMISE.test(sc.tts || '') || PROMISE.test(sc.sub || '')), 'no line promises the viewer a boon ("jo bhi ... karega uski ... poori"): the story only');
  body.forEach((sc, i) => {
    if (!sc.speaker || sc.speaker === 'narrator' || (shyam && sc.speaker === 'bhagwan')) return;
    const im = images[sc.img];
    need(Array.isArray(im?.chars) && im.chars.includes(sc.speaker), `scene ${i + 1}: the ${sc.speaker} speaks, so its picture (image ${sc.img}) shows them (chars includes "${sc.speaker}")`);
  });
  const spoken = scenes.map((sc) => sc.tts || '').join(' ');
  for (const n of it.names || []) need(spoken.includes(n), `the narration says "${n}" (every name of the item is spoken)`);
  const all = [s.title, s.hook, s.youtube_title, desc, s.youtube_tags, s.summary, ...images.map((im) => im?.prompt), ...scenes.flatMap((sc) => [sc.tts, sc.sub])].map((x) => String(x || '')).join(' \n ');
  need(!SCI.test(all), 'no "scientific proof", NASA or archaeology claims: tell the katha as the tradition tells it');
  need(!ERA.test(all) || ERA.test(itemText(it)), 'no BCE years / "N saal pehle" / "years ago" claims (not in the item)');
  need(!PSEUDO.test(all) && !PROVEN.test(all) && !CURE.test(all), 'no pseudo-science, "proven" or cure claims');
  need(!DEMEAN.test(all), 'respect rule: nobody humiliated, hit or mocked; nothing vulgar');
  need(![end.tts, end.sub, desc].some((t) => BAIT_ASK.test(String(t || ''))), 'no comment bait ("comment karein", "... likhein", "type karo"): the plain question only');
  return e;
}
