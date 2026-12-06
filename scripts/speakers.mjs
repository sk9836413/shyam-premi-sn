// Dialogue voices of the "Bhakt aur Bhagwan Ki Kahani" Shorts and weekly long episodes (owner, 6 Dec 2026: "is tarah ke
// video bahut chal rhe h" about a 3D animated bhakt kahani with dialogue). A scene says WHO speaks (`speaker`), the
// spec says what kind of person or form each speaker is (`cast`), and this table gives each one a Gemini role
// (voice/gemini-voices.json; only voices that passed the 15 Nov 2026 deity-name test) and an edge-tts fallback with its
// own fixed pitch/rate, so the dialogue keeps distinct voices even when Gemini is out of quota. Every line still goes
// through the per-line Whisper name check and the facts pronunciation gate (never loosened). Never a cloned or famous
// voice; the Gemini style prompts describe a voice, never a deity persona (SAFETY lesson of 15 Nov 2026).
//
// No imports: story/render-story.mjs and story/render-long.mjs read it too.

export const SPEAKERS = ['narrator', 'bhakt', 'bhagwan', 'saathi'];

const MADHUR = 'hi-IN-MadhurNeural';
const SWARA = 'hi-IN-SwaraNeural';

/** A person in the story (cast.bhakt, cast.saathi): Gemini role + edge fallback. */
export const PERSON = {
  female: { gemini: 'bhakt-female', edge: { edge: SWARA, rate: '-4%', pitch: '+0Hz' } },
  'old-female': { gemini: 'bhakt-old-female', edge: { edge: SWARA, rate: '-12%', pitch: '-10Hz' } },
  male: { gemini: 'bhakt-male', edge: { edge: MADHUR, rate: '-2%', pitch: '-14Hz' } },
  'old-male': { gemini: 'bhakt-old-male', edge: { edge: MADHUR, rate: '-14%', pitch: '-20Hz' } },
  child: { gemini: 'bhakt-child', edge: { edge: MADHUR, rate: '+6%', pitch: '+45Hz', child: true } },
};

/** The form of Bhagwan in the story (cast.bhagwan). Vitthal / Jagannath / Thakur ji are Shri Krishna's forms. */
export const BHAGWAN = {
  krishna: { gemini: 'krishna', edge: { edge: MADHUR, rate: '-6%', pitch: '+10Hz' } },
  'bal-bhagwan': { gemini: 'bal-bhagwan', edge: { edge: MADHUR, rate: '+4%', pitch: '+46Hz', child: true } },
  bhagwan: { gemini: 'bhagwan', edge: { edge: MADHUR, rate: '-10%', pitch: '+4Hz' } },
  devi: { gemini: 'parvati', edge: { edge: SWARA, rate: '-8%', pitch: '-4Hz' } },
  mahadev: { gemini: 'mahadev', edge: { edge: MADHUR, rate: '-12%', pitch: '-30Hz' } },
  ganesh: { gemini: 'ganesh', edge: { edge: MADHUR, rate: '+6%', pitch: '+46Hz', child: true } },
};

export const NARRATOR = { gemini: 'narrator', edge: { edge: MADHUR, rate: '-4%', pitch: '-4Hz' } };

/** { gemini, edge } of one speaker under the spec's cast, or null (no such speaker / cast type). */
export function speakerProfile(cast = {}, speaker) {
  if (speaker === 'narrator') return NARRATOR;
  if (speaker === 'bhagwan') return BHAGWAN[cast.bhagwan] || null;
  if (speaker === 'bhakt' || speaker === 'saathi') return PERSON[cast[speaker]] || null;
  return null;
}

/** The voice of one scene for voice/humanize.py: { voice, gemini } when the scene has a known `speaker`, else {}. */
export function speakerVoice(spec = {}, scene = {}) {
  if (!scene.speaker) return {};
  const p = speakerProfile(spec.cast || {}, scene.speaker);
  return p ? { voice: p.edge, gemini: p.gemini } : {};
}

/** Problems of a spec's cast and its scenes' speakers (empty = OK). `roles` = voice/gemini-voices.json roles, to check
 *  that two speakers never share a Gemini voice (a child bhakt and Bal Ganesh would sound alike). */
export function castProblems(spec = {}, scenes = [], roles = {}) {
  const e = [];
  const cast = spec.cast || {};
  if (!PERSON[cast.bhakt]) e.push(`cast.bhakt: one of ${Object.keys(PERSON).join(', ')}`);
  if (!BHAGWAN[cast.bhagwan]) e.push(`cast.bhagwan: one of ${Object.keys(BHAGWAN).join(', ')} (Vitthal, Jagannath, Thakur ji = krishna; Ram, Vishnu = bhagwan)`);
  if (cast.saathi !== undefined && !PERSON[cast.saathi]) e.push(`cast.saathi: one of ${Object.keys(PERSON).join(', ')} (or leave it out)`);
  const used = new Set(scenes.filter((s) => !s.endcard).map((s) => s.speaker));
  scenes.forEach((s, i) => {
    if (!SPEAKERS.includes(s.speaker)) e.push(`scene ${i + 1}: speaker ${SPEAKERS.join(' | ')}`);
    else if (s.speaker === 'saathi' && cast.saathi === undefined) e.push(`scene ${i + 1}: speaker "saathi" needs cast.saathi`);
  });
  const voices = {};
  for (const sp of used) {
    const p = speakerProfile(cast, sp);
    const v = p && roles[p.gemini]?.voice;
    if (!p) continue;
    if (v && voices[v]) e.push(`cast: ${sp} and ${voices[v]} would share the Gemini voice ${v}: pick another cast type`);
    if (v) voices[v] = sp;
  }
  return e;
}

/** The fixed look of the characters a picture shows (`chars` of a scene or long-video image, keys of spec.characters),
 *  pasted into its FLUX prompt so the bhakt and Bhagwan look the same in every scene: ' Characters (same look in every
 *  scene): <look>; <look>.' or ''. */
export function lookLine(item = {}, spec = {}) {
  const looks = (Array.isArray(item.chars) ? item.chars : []).map((id) => spec.characters?.[id]).filter((x) => typeof x === 'string' && x.trim());
  return looks.length ? ` Characters (same look in every scene): ${looks.join('; ')}.` : '';
}
