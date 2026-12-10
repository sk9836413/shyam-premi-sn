// Rules of a "Bhakt ka Sawaal" Short spec (scripts/sawaal-series.mjs, STORY.md section 15). The spec is BUILT from its
// bank item (automation/sawaal-bank.json), so every shown or spoken word must be the bank's, word for word: the question
// first, ONE verse exactly as on its source pages with its reference, the meaning, the 2-3 steps, a warm close. Plus the
// owner's content rules (no living guru, no medical / mental-illness / legal / money advice, nothing on suicide or
// self-harm, no caste, politics or other religions, no promised results or miracles), the picture rules (the deity of
// the source: Shri Krishna / Arjun for the Gita, Shri Ram / Hanuman ji for the Manas; never Khatu Shyam ji / Barbarik;
// Workers AI only: no_kaggle) and the length (25-45 s).
import { estimateSeconds } from './facts.mjs';
import { ASK, buildSpec, CLOSES, GURU, INTRO, JAI, KHATU, KICKER, OFF_LIMITS, PLAYLIST, PROMISE, SAWAAL_SLOT, spokenRef, STEP_WORDS } from './sawaal-series.mjs';

export const SECONDS = [25, 45];
export const TTS_MAX = 160;
const DIGIT = /[0-9०-९]/;
const norm = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();
const DEITY = {
  gita: { need: /\bKrishna\b/i, also: /\bArjun\b/i, not: /\b(Ram|Hanuman)\b/ },
  manas: { need: /\b(Ram|Hanuman)\b/, not: /\bArjun\b|Kurukshetra/i },
};

/** Problems of a sawaal spec (empty = OK). items = automation/sawaal-bank.json items. */
export function checkSawaalSpec(s, items = []) {
  const e = [];
  const need = (c, m) => { if (!c) e.push(m); };
  need(s.format === 'facts' && s.series === 'sawaal' && s.variant === 'sawaal' && s.slot === SAWAAL_SLOT, 'format "facts", series / variant / slot "sawaal"');
  const it = items.find((x) => x.id === s.topic);
  if (!it) { e.push(`topic: "${s.topic}" is not an item of automation/sawaal-bank.json (the verse must come from the bank)`); return e; }
  need(/^\d{4}-\d{2}-\d{2}$|^pilot$/.test(s.release || ''), 'release: the IST day (YYYY-MM-DD) or "pilot"');
  need(s.slug === `${s.release}-${it.id}`, `slug: "<release>-${it.id}"`);
  need(s.playlist === PLAYLIST && s.kicker === KICKER, `playlist and kicker "${PLAYLIST}"`);
  need(s.no_kaggle === true, 'no_kaggle: true (Workers AI pictures only, no Kaggle GPU session)');
  need(s.no_bhajan === true, 'no_bhajan: true (no AI-bhajan outro: the Short stays 25-45 s)');
  need(/no text/i.test(s.style || ''), 'style says "no text"');
  const scenes = Array.isArray(s.scenes) ? s.scenes : [];
  const src = it.source;
  // the beats, word for word
  const q = scenes[0] || {};
  need(q.beat === 'question' && q.card?.kind === 'question' && norm(q.card.text) === norm(it.question) && norm(q.tts) === norm(it.question),
    `scene 1: the question card and voice, the bank's question word for word ("${it.question}"; on screen from the first frame)`);
  const verses = scenes.filter((x) => x.shloka);
  need(verses.length === 1, `exactly ONE verse scene (has ${verses.length})`);
  const v = verses[0] || {};
  need(scenes[1] === v, 'scene 2 is the verse');
  need(v.card?.kind === 'verse' && v.card.text === it.verse, 'verse card: the bank verse exactly (line by line, as on its source pages)');
  need(v.card?.ref === it.ref.hi, `verse card: the reference "${it.ref.hi}"`);
  need(norm(v.tts) === norm(it.verse) && norm(s.shloka?.text) === norm(it.verse), 'verse voice and shloka.text: the bank verse word for word (the Whisper gate judges it; on a fail only the reference is spoken)');
  need(norm(v.tts_meaning) === norm(spokenRef(it)), `verse tts_meaning: the spoken reference ("${spokenRef(it)}")`);
  need(s.shloka?.ref === it.ref.roman && JSON.stringify(s.shloka?.sources) === JSON.stringify([it.source_url, it.source_url_2].filter(Boolean)), 'shloka: the reference and the source URLs of the bank item');
  const m = scenes[2] || {};
  need(m.beat === 'meaning' && m.card?.kind === 'meaning' && norm(m.card.text) === norm(it.meaning) && norm(m.tts) === norm(`${INTRO[src]}${it.meaning}`),
    'scene 3: the meaning card and voice, the bank\'s meaning word for word');
  const steps = scenes.filter((x) => x.beat === 'steps');
  const shown = steps.flatMap((x) => x.card?.steps || []);
  need(steps.length >= 1 && JSON.stringify(shown.map((x) => norm(x.text))) === JSON.stringify(it.steps.map(norm)) && shown.every((x, k) => x.n === k + 1),
    'steps: the bank\'s 2-3 steps word for word, numbered in order');
  need(norm(steps.map((x) => x.tts).join(' ')) === norm(it.steps.map((x, k) => `${STEP_WORDS[k]}, ${x}`).join(' ')), 'steps voice: the bank\'s steps word for word');
  const end = scenes.at(-1) || {};
  need(end.endcard && end.card?.kind === 'end' && CLOSES.includes(end.card.text) && norm(end.tts) === norm(`${end.card.text} ${JAI[src]} ${ASK}`), 'end card: a warm close, the jaikara and the subscribe line');
  need(scenes.length === 4 + steps.length && scenes.slice(3, 3 + steps.length).every((x) => x.beat === 'steps'), 'beats in order: question, verse, meaning, steps, end card');
  // the whole spec is the bank item's build (no added or changed word anywhere)
  const built = buildSpec(it, { release: s.release, publish_at: s.publish_at, total: s.total });
  need(JSON.stringify(s) === JSON.stringify(built), 'the spec differs from `node scripts/sawaal-series.mjs build` of its item (it is built from the bank, never written by hand)');
  // voice: no digits (numbers are read in words), lines short enough for one breath group
  scenes.forEach((x, i) => {
    need(norm(x.tts) && !DIGIT.test(`${x.tts}${x.tts_meaning || ''}`), `scene ${i + 1}: tts without digits`);
    need(String(x.tts || '').length <= TTS_MAX, `scene ${i + 1}: tts max ${TTS_MAX} characters`);
  });
  const secs = estimateSeconds(scenes);
  need(secs >= SECONDS[0] && secs <= SECONDS[1], `length ${Math.round(secs)} s: ${SECONDS[0]}-${SECONDS[1]} s`);
  // content rules (owner, 9 Dec 2026)
  const own = [s.title, s.cover, s.question, s.summary, s.youtube_title, s.youtube_description, s.youtube_tags, s.instagram_caption, s.facebook_caption,
    ...scenes.flatMap((x) => [x.tts, x.tts_meaning, x.sub, x.card?.text, x.card?.label, ...(x.card?.steps || []).map((y) => y.text)])].map((x) => String(x || '')).join(' \n ');
  need(!GURU.test(own) && !GURU.test(scenes.map((x) => x.prompt || '').join(' ')), 'no living guru or kathavachak by name or look (our own narrator and pictures only)');
  need(!OFF_LIMITS.test(own), 'no medical, mental-illness, legal or money advice; nothing on suicide or self-harm; no caste, politics or other religions');
  need(!PROMISE.test(own), 'no promised results or miracles');
  // pictures: the source's deity, never Khatu Shyam ji / Barbarik, no text in the picture
  const prompts = scenes.filter((x) => !x.endcard).map((x) => String(x.prompt || ''));
  need(prompts.every((p) => p.length >= 40 && /no text/i.test(p)), 'every picture scene has a prompt (40+ characters) that says "no text"');
  need(!KHATU.test(`${JSON.stringify(s)}`), 'never Khatu Shyam ji / Barbarik (no AI picture of them, owner rule)');
  const d = DEITY[src];
  need(d.need.test(prompts.join(' ')) && (!d.also || d.also.test(prompts.join(' '))) && !d.not.test(prompts.join(' ')), src === 'gita'
    ? 'pictures: Shri Krishna and Arjun (Gita), no Ram / Hanuman' : 'pictures: Shri Ram / Hanuman ji (Manas), no Arjun / Kurukshetra');
  // title: the Hindi question first
  const t = String(s.youtube_title || '');
  need(t.startsWith(it.question) && t.includes(`${src === 'gita' ? 'गीता' : 'मानस'} का जवाब`) && t.includes(`| ${KICKER}`) && [...t].length <= 100,
    `youtube_title: the Hindi question first, then "🙏 ${src === 'gita' ? 'गीता' : 'मानस'} का जवाब | ${KICKER}" (max 100)`);
  // AI labels stay honest: the description says the pictures and the voice are AI
  need(/Chitra AI dwara banaye gaye hain/.test(s.youtube_description || '') && /Awaaz AI se/.test(s.youtube_description || ''), 'youtube_description: the AI labels (pictures and voice)');
  need(String(s.youtube_description || '').includes(it.verse) && String(s.youtube_description || '').includes(it.source_url), 'youtube_description: the verse and its source URL');
  return e;
}
