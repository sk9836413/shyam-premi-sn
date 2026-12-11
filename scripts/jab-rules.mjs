// "Jab... Pauranik Katha" rules (STORY.md section 14; automation/jab-series.json; owner, 5 Dec 2026). Pure functions
// used by scripts/validate.mjs (a facts spec with "series": "jab") and scripts/facts.mjs check; tested by
// scripts/jab-series.test.mjs.
//
// The series tells one famous, dramatic moment of the Mahabharat, Ramayan, Bhagavat or Shiv Puran as a 40-62 s
// cinematic Short: the "जब…" hook -> the setup -> the tension -> the payoff -> the source line -> an end card with one
// genuine question. The item's hook and source line are spoken WORD FOR WORD, a tradition says it is one (the item's
// source_hi), and nothing the item does not have is added (numbers, eras, science claims). Our own words and pictures:
// never another creator's lines, voice, title style or look.
import { CURE, DEMEAN, estimateSeconds, PROVEN, PSEUDO, STUDIO, WEAK } from './facts.mjs';
import { ERA, normText, NUM, SCI } from './ramayan-rules.mjs';
import { BAIT_ASK, kahaniVisualProblems } from './kahani-rules.mjs';
import { JAB_AT, KICKER, PLAYLIST, slugFor } from './jab-series.mjs';
import { kathaTimes } from './kahani-series.mjs';

export const DEVANAGARI = /[ऀ-ॿ]/;
export const LENGTH = [40, 62]; // seconds: the "जब…" winners run 43-63 s
export const SCENES = [7, 11]; // including the end card
export const BEAT_ORDER = /^hook( setup){1,2}( tension){1,3}( payoff){1,2} source$/;
const nums = (t) => (String(t || '').match(NUM) || []).map((x) => x.toLowerCase());
const urls = (a) => (Array.isArray(a) ? a : []).filter((u) => /^https?:\/\/\S+$/.test(u));
const itemText = (it) => [it.title, it.hook, it.hook_hi, it.story, it.source, it.source_hi, it.question_hi].join(' ');

/** Problems of one scene image prompt: the kahani visual rules (the Ramayan rules: no text, dark-complexioned Shri Ram /
 *  Shri Krishna, clean-shaven Hanuman ji, no gore, no studio look; plus Shyam Baba / Barbarik never drawn, Vitthal
 *  dark, Jagannath ji in his own form). */
export const jabVisualProblems = (prompt, where = 'prompt') => kahaniVisualProblems(prompt, where);

/** The jab rules for one facts spec ("series": "jab"); items = loadSeries(). Problems (empty = OK). */
export function checkJabSpec(s, items = []) {
  const e = [];
  const need = (ok, msg) => { if (!ok) e.push(msg); };
  const it = items.find((x) => x.id === s.topic);
  need(it, `topic: an item id of automation/jab-series.json (is "${s.topic}")`);
  if (!it) return e;
  need(s.format === 'facts' && s.series === 'jab' && s.variant === 'jab' && s.slot === 'jab', 'format "facts", series "jab", variant "jab", slot "jab"');
  need(s.art === 'cinematic', 'art: "cinematic" (the series is an epic, cinematic moment)');
  need(/^\d{4}-\d{2}-\d{2}$/.test(s.release || '') && s.slug === slugFor(s.release, it), `slug: exactly "${s.release}-${it.id}"`);
  // the daily katha Short from 12 Dec 2026 (kahani-series.mjs KATHA_FROM): its own time (20:00, or 18:00)
  const times = kathaTimes('jab', String(s.release || ''), JAB_AT);
  need(times.includes(s.publish_at), `publish_at: "${times.join('" or "')}"`);
  need(s.kicker === KICKER(it.n), `kicker: exactly "${KICKER(it.n)}"`);
  need(s.title && s.title.length <= 45 && !DEVANAGARI.test(s.title), 'title: Roman, max 45 characters (the title bar; e.g. the item title)');
  need(s.playlist === PLAYLIST, `playlist: "${PLAYLIST}"`);
  need(s.deity && !/[|\n]/.test(s.deity) && s.summary && s.summary.length <= 160 && !/[|\n]/.test(s.summary), 'deity and summary (max 160, no "|") for the log line');
  need(/no text/i.test(s.style || '') && /cinematic/i.test(s.style || '') && !STUDIO.test(s.style || ''), 'style: "hyper-real cinematic ... golden ... no text", never a studio name');
  need(s.source === it.source, `source: exactly the item's source line "${it.source}"`);
  const desc = s.youtube_description || '';
  need(desc.includes(`Source: ${it.source}`), `youtube_description: the line "Source: ${it.source}"`);
  need(/sanketik/i.test(desc) && /AI/.test(desc), 'youtube_description: "Chitra AI dwara banaye gaye hain (sanketik). Awaaz AI se."');
  need(/subscribe/i.test(desc) && DEVANAGARI.test(desc), 'youtube_description: a Devanagari line and a like/share/subscribe line');
  need(/#bhakti\b/i.test(desc) && /#katha\b/i.test(desc), 'youtube_description hashtags: #bhakti #katha + 1-2 subject tags');
  const yt = s.youtube_title || '';
  const titleRe = new RegExp(`^Jab [^|]{4,44} \\| जब [^|]*[ऀ-ॿ][^|]* \\| Pauranik Katha ${it.n} #Shorts$`, 'u');
  need(titleRe.test(yt) && yt.length <= 100, `youtube_title: "Jab <Roman, max 48> | जब <देवनागरी> | Pauranik Katha ${it.n} #Shorts" (max 100)`);
  need(s.real === undefined && (s.scenes || []).every((sc) => !sc.real), 'no real photos in a jab Short (cinematic pictures only)');

  // the moment checked against sources (the job verified it): at least one claim with 2 URLs, one not a blog
  const facts = Array.isArray(s.facts) ? s.facts : [];
  need(facts.length >= 1, 'facts: at least 1 {claim, sources: [2+ URLs]} (the moment as the sources tell it)');
  facts.forEach((f, i) => {
    need(f?.claim && urls(f.sources).length >= 2, `fact ${i + 1}: a claim and 2 source URLs`);
    need(urls(f?.sources).some((u) => !WEAK.test(u)), `fact ${i + 1}: one URL not Wikipedia, a blog or a video site`);
  });

  // beats: hook -> setup (1-2) -> tension (1-3) -> payoff (1-2) -> source -> end card
  const scenes = Array.isArray(s.scenes) ? s.scenes : [];
  need(scenes.length >= SCENES[0] && scenes.length <= SCENES[1], `${SCENES[0]}-${SCENES[1]} scenes including the end card (has ${scenes.length})`);
  const body = scenes.filter((sc) => !sc.endcard);
  need(scenes.at(-1)?.endcard === true && !scenes.at(-1)?.prompt, 'the last scene is the end card {endcard: true, tts, sub} (no prompt)');
  const order = body.map((sc) => sc.beat).join(' ');
  need(BEAT_ORDER.test(order), `beats in order: hook, setup (1-2), tension (1-3), payoff (1-2), source, then the end card (has "${order}")`);
  const by = (b) => body.filter((sc) => sc.beat === b);
  const hook = by('hook')[0] || {};
  need(normText(hook.tts) === normText(it.hook_hi), `hook scene: tts is the item's hook_hi word for word ("${it.hook_hi}")`);
  need(normText(hook.sub) === normText(it.hook), `hook scene: sub is the item's hook word for word ("${it.hook}")`);
  need(/close[- ]?up|portrait/i.test(hook.prompt || ''), 'hook scene: a dramatic close-up (it is the cover frame)');
  need(by('payoff')[0]?.reveal === true, 'the first payoff scene has "reveal": true (the music swell lands on it)');
  const sb = by('source')[0] || {};
  need(sb.source_line === it.source, `source scene: "source_line": "${it.source}" (drawn on screen)`);
  need(normText(sb.sub) === normText(it.source), 'source scene: sub is the source line');
  need(normText(sb.tts) === normText(it.source_hi), `source scene: tts is the item's source_hi word for word ("${it.source_hi}")`);
  const end = scenes.at(-1) || {};
  need(normText(end.tts).includes(normText(it.question_hi)), `end card: tts asks the item's question word for word ("${it.question_hi}")`);
  need(/जय|हर हर महादेव/.test(end.tts || '') && /subscribe/i.test(end.sub || '') && /like/i.test(end.sub || '') && /share/i.test(end.sub || ''), 'end card: a jaikara, the question and the like, share and subscribe ask');
  const spoken = scenes.map((sc) => sc.tts || '').join(' ');
  for (const n of it.names || []) need(spoken.includes(n), `the narration says "${n}" (the Whisper name gate checks it)`);

  const secs = estimateSeconds(scenes);
  need(secs >= LENGTH[0] && secs <= LENGTH[1], `estimated length ${Math.round(secs)} s; a jab Short is ${LENGTH[0]}-${LENGTH[1]} s`);
  scenes.forEach((sc, i) => {
    const n = `scene ${i + 1}`;
    need(sc.tts && DEVANAGARI.test(sc.tts) && !/\d/.test(sc.tts), `${n}: tts Devanagari, numbers as words`);
    need(sc.tts && sc.tts.length <= (sc.endcard ? 150 : 140), `${n}: tts max ${sc.endcard ? 150 : 140} characters`);
    need(sc.sub && !DEVANAGARI.test(sc.sub) && sc.sub.length <= 130, `${n}: sub Roman Hinglish, max 130 characters`);
    if (sc.endcard) return;
    for (const p of jabVisualProblems(sc.prompt, n)) e.push(p);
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
  need(!SCI.test(all), 'no "scientific proof", NASA or archaeology claims: tell the katha as the text tells it');
  need(!ERA.test(all) || ERA.test(itemText(it)), 'no BCE years / "N saal pehle" / "years ago" claims (not in the item)');
  need(!PSEUDO.test(all) && !PROVEN.test(all) && !CURE.test(all), 'no pseudo-science, "proven" or cure claims');
  need(!DEMEAN.test(all), 'respect rule: nobody humiliated, hit or mocked; nothing vulgar');
  need(![end.tts, end.sub, s.instagram_caption, s.facebook_caption, desc].some((t) => BAIT_ASK.test(String(t || ''))), 'no comment bait ("comment karein", "... likhein", "type karo"): the plain question only');
  const allowed = new Set(nums(itemText(it)));
  const strip = (t) => String(t || '').replace(/Pauranik Katha \d+/gi, ' ').replace(/पौराणिक कथा \d+/g, ' ').replace(/^Source:.*$/gim, ' ').replace(/#[\p{L}\p{N}_]+/gu, ' ');
  const own = [s.hook, s.title, s.cover, ...(s.cover_lines || []), yt, desc, s.instagram_caption, s.facebook_caption, s.summary, ...scenes.flatMap((sc) => [sc.tts, sc.sub])];
  const extra = [...new Set(own.flatMap((t) => nums(strip(t))))].filter((x) => !allowed.has(x));
  need(!extra.length, `numbers not in the item (no invented numbers, ages or amounts): ${extra.join(', ')}`);
  return e;
}
