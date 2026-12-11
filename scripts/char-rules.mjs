// Rules of the two recurring character series (scripts/char-series.mjs; STORY.md section 16; owner, 11 Dec 2026): a
// facts spec with "series": "kaka" (Gopal Kaka Ki Seva) or "chintu" (Chintu Ki Seekh). Pure functions used by
// scripts/validate.mjs and scripts/facts.mjs check; tested by scripts/char-series.test.mjs.
//
// The same 3D play engine as the kahani Short (scripts/kahani-rules.mjs), with three differences:
// - the characters are FIXED: `characters` and `cast` exactly as char-series.mjs CHARS gives them (the same face,
//   clothes and voice every day); a Chintu episode may add the look of its katha's Bhagwan;
// - Gopal Kaka's stories are OUR fiction: the description says "Ye ek kalpanik kahani hai", nothing is told as a true
//   event, no source / facts; Chintu's katha moment is sourced (2 URLs) and its source line is shown and spoken;
// - beats: kaka  hook, ghar (1-2), mushkil (1-3), bharosa (1-2), leela (1-2), sabak;
//          chintu hook, ghar (1-2), mushkil (1-2), katha (1-3), source, badlav (1-2), sabak; then the end card.
// Everything else is the kahani rules: hook / sabak / question word for word, 50-88 s, the dialogue, the visual rules
// (Shri Krishna dark-complexioned, Shyam Baba never drawn ...), no promise to the viewer, no comment bait, no invented
// numbers, no science / cure claims, respect.
import { CURE, DEMEAN, estimateSeconds, PROVEN, PSEUDO, STUDIO, WEAK } from './facts.mjs';
import { ERA, normText, NUM, SCI } from './ramayan-rules.mjs';
import { ART, BAIT_ASK, BHAGWAN_FOR, DEVANAGARI, kahaniVisualProblems, LENGTH, PROMISE, ROLES, SCENES, STYLE_3D } from './kahani-rules.mjs';
import { CHARS, KICKER, slugFor } from './char-series.mjs';
import { castProblems } from './speakers.mjs';

export const BEATS = {
  kaka: /^hook( ghar){1,2}( mushkil){1,3}( bharosa){1,2}( leela){1,2} sabak$/,
  chintu: /^hook( ghar){1,2}( mushkil){1,2}( katha){1,3} source( badlav){1,2} sabak$/,
};
export const DIALOGUE_MIN = { kaka: { bhakt: 2 }, chintu: { bhakt: 2, saathi: 2 } };
export const FICTION_LINE = 'Ye ek kalpanik kahani hai';
// a fiction series never says its story really happened
const TRUE_STORY = /सच्ची\s+घटना|सत्य\s+घटना|सच्ची\s+कहानी|true\s+story|real\s+story|sach(ch)?i\s+(ghatna|kahani)|satya\s+ghatna/i;
const nums = (t) => (String(t || '').match(NUM) || []).map((x) => x.toLowerCase());
const urls = (a) => (Array.isArray(a) ? a : []).filter((u) => /^https?:\/\/\S+$/.test(u));
const itemText = (it) => [it.title, it.hook, it.hook_hi, it.story, it.sabak, it.sabak_hi, it.question_hi, it.look,
  it.katha?.what, it.katha?.source, it.katha?.source_hi].join(' ');

/** The rules for one character-series spec; items = char-series.mjs loadSeries(char). Problems (empty = OK). */
export function checkCharSpec(s, items = []) {
  const e = [];
  const need = (ok, msg) => { if (!ok) e.push(msg); };
  const char = s.series;
  const c = CHARS[char];
  if (!c) return [`series: one of ${Object.keys(CHARS).join(', ')}`];
  const it = items.find((x) => x.id === s.topic);
  need(it, `topic: an item id of ${c.file} (is "${s.topic}")`);
  if (!it) return e;
  need(s.format === 'facts' && s.variant === char && s.slot === char, `format "facts", series "${char}", variant "${char}", slot "${char}"`);
  need(s.art === ART, 'art: "3d" (the soft 3D animated family-film look of our own design)');
  need(/^\d{4}-\d{2}-\d{2}$/.test(s.release || '') && s.slug === slugFor(s.release, it), `slug: exactly "${s.release}-${it.id}"`);
  need([c.at, c.alt].includes(s.publish_at), `publish_at: "${c.at}" (or "${c.alt}" when the plan moved it)`);
  need(s.kicker === KICKER(char, it.n), `kicker: exactly "${KICKER(char, it.n)}"`);
  need(s.title && s.title.length <= 45 && !DEVANAGARI.test(s.title), 'title: Roman, max 45 characters (the title bar; e.g. the item title)');
  need(s.playlist === c.playlist, `playlist: "${c.playlist}"`);
  need(s.deity && !/[|\n]/.test(s.deity) && s.summary && s.summary.length <= 160 && !/[|\n]/.test(s.summary), 'deity and summary (max 160, no "|") for the log line');
  need(/no text/i.test(s.style || '') && STYLE_3D.test(s.style || '') && /animat/i.test(s.style || '') && !STUDIO.test(s.style || '') && !/realistic|photo/i.test(s.style || ''),
    'style: "soft 3D animated family-film look, rounded friendly characters, big expressive eyes, warm cinematic light ... no text", never a studio name or "realistic"');

  // the FIXED characters and voices (char-series.mjs CHARS): the same people every day
  const chars = s.characters && typeof s.characters === 'object' ? s.characters : {};
  for (const [k, look] of Object.entries(c.characters)) need(chars[k] === look, `characters.${k}: exactly the series look "${look}"`);
  const deity = char === 'chintu' ? it.katha?.deity : 'krishna';
  for (const k of Object.keys(chars)) {
    if (c.characters[k]) continue;
    need(char === 'chintu' && k === 'bhagwan' && deity && deity !== 'none', `characters.${k}: only ${Object.keys(c.characters).join(', ')}${char === 'chintu' ? ' (+ "bhagwan", the look of the katha\'s Bhagwan, when the item has a deity)' : ''}`);
    const look = chars[k];
    need(typeof look === 'string' && look.length >= 30 && look.length <= 300, `characters.${k}: one look of 30-300 characters (face, age, hair, clothes, colours)`);
    for (const p of kahaniVisualProblems(look, `characters.${k}`)) e.push(p);
  }
  const cast = s.cast && typeof s.cast === 'object' ? s.cast : {};
  for (const [k, v] of Object.entries(c.cast)) need(cast[k] === v, `cast.${k}: "${v}" (the series voice)`);
  if (char === 'chintu' && deity && deity !== 'none') need((BHAGWAN_FOR[deity] || []).includes(cast.bhagwan), `cast.bhagwan: ${(BHAGWAN_FOR[deity] || []).join(' or ')} for ${deity}`);

  const desc = s.youtube_description || '';
  need(/sanketik/i.test(desc) && /AI/.test(desc), 'youtube_description: "Chitra AI dwara banaye gaye hain (sanketik). Awaaz AI se."');
  need(/subscribe/i.test(desc) && DEVANAGARI.test(desc), 'youtube_description: a Devanagari line and a like/share/subscribe line');
  need(/#bhakti\b/i.test(desc) && /#kahani\b/i.test(desc) && desc.toLowerCase().includes(c.hashtag), `youtube_description hashtags: #bhakti #kahani ${c.hashtag} + 1-2 subject tags`);
  const yt = s.youtube_title || '';
  const titleRe = new RegExp(`^[^|]{8,48} \\| [^|]*[ऀ-ॿ][^|]* \\| ${KICKER(char, it.n)} #Shorts$`, 'u');
  need(titleRe.test(yt) && yt.length <= 100, `youtube_title: "<Roman, the name first> | <देवनागरी> | ${KICKER(char, it.n)} #Shorts" (max 100)`);
  need(s.real === undefined && (s.scenes || []).every((sc) => !sc.real), 'no real photos in a character Short (3D pictures only)');
  const facts = Array.isArray(s.facts) ? s.facts : [];
  if (c.fiction) {
    need(desc.includes(FICTION_LINE), `youtube_description: the line "${FICTION_LINE}." (Gopal Kaka's stories are our fiction)`);
    need(s.source === undefined || s.source === '', 'source: none (our own story)');
  } else {
    const k = it.katha || {};
    need(s.source === k.source, `source: exactly the katha's source line "${k.source}"`);
    need(desc.includes(`Source: ${k.source}`), `youtube_description: the line "Source: ${k.source}"`);
    // the katha moment checked against sources (the job verified it): at least one claim with 2 URLs, one not a blog
    need(facts.length >= 1, 'facts: at least 1 {claim, sources: [2+ URLs]} (the katha moment as the sources tell it)');
    facts.forEach((f, i) => {
      need(f?.claim && urls(f.sources).length >= 2, `fact ${i + 1}: a claim and 2 source URLs`);
      need(urls(f?.sources).some((u) => !WEAK.test(u)), `fact ${i + 1}: one URL not Wikipedia, a blog or a video site`);
    });
  }

  // beats
  const scenes = Array.isArray(s.scenes) ? s.scenes : [];
  need(scenes.length >= SCENES[0] && scenes.length <= SCENES[1], `${SCENES[0]}-${SCENES[1]} scenes including the end card (has ${scenes.length})`);
  const body = scenes.filter((sc) => !sc.endcard);
  need(scenes.at(-1)?.endcard === true && !scenes.at(-1)?.prompt, 'the last scene is the end card {endcard: true, tts, sub} (no prompt)');
  const order = body.map((sc) => sc.beat).join(' ');
  need(BEATS[char].test(order), char === 'kaka'
    ? `beats in order: hook, ghar (1-2), mushkil (1-3), bharosa (1-2), leela (1-2), sabak, then the end card (has "${order}")`
    : `beats in order: hook, ghar (1-2), mushkil (1-2), katha (1-3), source, badlav (1-2), sabak, then the end card (has "${order}")`);
  const by = (b) => body.filter((sc) => sc.beat === b);
  const hook = by('hook')[0] || {};
  need(normText(hook.tts) === normText(it.hook_hi), `hook scene: tts is the item's hook_hi word for word ("${it.hook_hi}")`);
  need(normText(hook.sub) === normText(it.hook), `hook scene: sub is the item's hook word for word ("${it.hook}")`);
  need(/close[- ]?up|portrait/i.test(hook.prompt || '') && (hook.chars || []).includes('bhakt'), 'hook scene: a warm close-up of the series character (chars includes "bhakt"; it is the cover frame)');
  const turn = by(char === 'kaka' ? 'leela' : 'badlav')[0] || {};
  need(turn.reveal === true, `the first ${char === 'kaka' ? 'leela' : 'badlav'} scene has "reveal": true (the music swell lands on it)`);
  let sb = {};
  if (char === 'chintu') {
    const k = it.katha || {};
    sb = by('source')[0] || {};
    need(sb.source_line === k.source, `source scene: "source_line": "${k.source}" (drawn on screen)`);
    need(normText(sb.sub) === normText(k.source), 'source scene: sub is the source line');
    need(normText(sb.tts) === normText(k.source_hi), `source scene: tts is the katha's source_hi word for word ("${k.source_hi}")`);
  }
  const sabak = by('sabak')[0] || {};
  need(sabak.moral === true, 'sabak scene: "moral": true');
  need(normText(sabak.tts) === normText(it.sabak_hi), `sabak scene: tts is the item's sabak_hi word for word ("${it.sabak_hi}")`);
  need(normText(sabak.sub) === normText(it.sabak), `sabak scene: sub is the item's sabak word for word ("${it.sabak}")`);
  const end = scenes.at(-1) || {};
  need(normText(end.tts).includes(normText(it.question_hi)), `end card: tts asks the item's question word for word ("${it.question_hi}")`);
  need(/जय/.test(end.tts || '') && /subscribe/i.test(end.sub || '') && /like/i.test(end.sub || '') && /share/i.test(end.sub || ''), 'end card: a jaikara, the question and the like, share and subscribe ask');

  // the play
  for (const p of castProblems(s, scenes, ROLES)) e.push(p);
  const fixed = [['hook', hook], ['sabak', sabak], ['end card', end], ...(char === 'chintu' ? [['source', sb]] : [])];
  for (const [b, sc] of fixed) need(sc.speaker === 'narrator', `${b} scene: speaker "narrator" (its words are the item's, word for word)`);
  for (const [sp, n] of Object.entries(DIALOGUE_MIN[char])) {
    const has = body.filter((sc) => sc.speaker === sp).length;
    need(has >= n, `dialogue: at least ${n} ${sp} lines in the ${sp}'s own words (has ${has}); the story plays as a dialogue`);
  }
  if (char === 'chintu' && (!deity || deity === 'none')) need(!body.some((sc) => sc.speaker === 'bhagwan'), 'no bhagwan lines: the item\'s katha has no deity');
  need(!scenes.some((sc) => PROMISE.test(sc.tts || '') || PROMISE.test(sc.sub || '')), 'no line promises the viewer a boon ("jo bhi ... karega uski ... poori"): the story only');
  body.forEach((sc, i) => {
    for (const ch of Array.isArray(sc.chars) ? sc.chars : []) need(typeof chars[ch] === 'string', `scene ${i + 1}: chars "${ch}" has no look in characters`);
    if (sc.speaker && sc.speaker !== 'narrator') need(Array.isArray(sc.chars) && sc.chars.includes(sc.speaker), `scene ${i + 1}: the ${sc.speaker} speaks, so the picture shows them (chars includes "${sc.speaker}")`);
  });
  const spoken = scenes.map((sc) => sc.tts || '').join(' ');
  for (const n of it.names || []) need(spoken.includes(n), `the narration says "${n}" (the Whisper name gate checks it)`);

  const secs = estimateSeconds(scenes);
  need(secs >= LENGTH[0] && secs <= LENGTH[1], `estimated length ${Math.round(secs)} s; a character Short is ${LENGTH[0]}-${LENGTH[1]} s (a Reel stays under 90 s)`);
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

  // no science-proof / era / health claims; respectful; no comment bait; no invented numbers; fiction stays fiction
  const texts = [s.hook, s.title, s.cover, ...(s.cover_lines || []), yt, desc, s.youtube_tags, s.instagram_caption, s.facebook_caption, s.summary,
    ...scenes.flatMap((sc) => [sc.tts, sc.sub, sc.prompt, sc.animate])].map((x) => String(x || ''));
  const all = texts.join(' \n ');
  need(!SCI.test(all), 'no "scientific proof", NASA or archaeology claims');
  need(!ERA.test(all) || ERA.test(itemText(it)), 'no BCE years / "N saal pehle" / "years ago" claims (not in the item)');
  need(!PSEUDO.test(all) && !PROVEN.test(all) && !CURE.test(all), 'no pseudo-science, "proven" or cure claims');
  need(!DEMEAN.test(all), 'respect rule: nobody humiliated, hit or mocked; nothing vulgar');
  if (c.fiction) need(!TRUE_STORY.test(all), 'our own story: never "sachchi ghatna" / "true story"');
  need(![end.tts, end.sub, s.instagram_caption, s.facebook_caption, desc].some((t) => BAIT_ASK.test(String(t || ''))), 'no comment bait ("comment karein", "... likhein", "type karo"): the plain question only');
  const allowed = new Set(nums(itemText(it)));
  const strip = (t) => String(t || '').split(KICKER(char, it.n)).join(' ').replace(/^Source:.*$/gim, ' ').replace(/#[\p{L}\p{N}_]+/gu, ' ');
  const own = [s.hook, s.title, s.cover, ...(s.cover_lines || []), yt, desc, s.instagram_caption, s.facebook_caption, s.summary, ...scenes.flatMap((sc) => [sc.tts, sc.sub])];
  const extra = [...new Set(own.flatMap((t) => nums(strip(t))))].filter((x) => !allowed.has(x));
  need(!extra.length, `numbers not in the item (no invented numbers, ages or amounts): ${extra.join(', ')}`);
  return e;
}
