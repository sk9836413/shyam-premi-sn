// scripts/speakers.mjs: the kahani dialogue voices and the fixed character looks (6 Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { framePrompt } from '../animate/kaggle.mjs';
import { BHAGWAN, castProblems, lookLine, NARRATOR, PERSON, speakerVoice } from './speakers.mjs';

const roles = JSON.parse(fs.readFileSync('voice/gemini-voices.json', 'utf8')).roles;
const spec = { cast: { bhakt: 'old-female', bhagwan: 'bal-bhagwan', saathi: 'old-male' }, characters: { bhakt: 'a small old woman in an orange saree', bhagwan: 'a dark-complexioned child with a peacock feather' } };

test('every cast type has a Gemini role in voice/gemini-voices.json and an edge-tts fallback', () => {
  for (const p of [NARRATOR, ...Object.values(PERSON), ...Object.values(BHAGWAN)]) {
    assert.ok(roles[p.gemini]?.voice, `role ${p.gemini}`);
    assert.match(p.edge.edge, /^hi-IN-(Madhur|Swara)Neural$/);
    assert.ok(!/as shri|as lord|as bhagwan/i.test(roles[p.gemini].style), `${p.gemini}: the style describes a voice, never a deity persona`);
  }
});
test('a scene speaker picks its own voice; no speaker = the spec narrator', () => {
  assert.deepEqual(speakerVoice(spec, { speaker: 'bhakt' }), { voice: PERSON['old-female'].edge, gemini: 'bhakt-old-female' });
  assert.equal(speakerVoice(spec, { speaker: 'bhagwan' }).gemini, 'bal-bhagwan');
  assert.equal(speakerVoice(spec, { speaker: 'narrator' }).gemini, 'narrator');
  assert.deepEqual(speakerVoice(spec, {}), {});
  assert.deepEqual(speakerVoice({ cast: {} }, { speaker: 'bhakt' }), {});
});
test('cast problems: unknown types, a missing saathi, two speakers on one Gemini voice', () => {
  const sc = (speaker) => ({ speaker, tts: 'x' });
  assert.deepEqual(castProblems(spec, [sc('narrator'), sc('bhakt'), sc('bhagwan'), sc('saathi')], roles), []);
  const e = castProblems({ cast: { bhakt: 'boy', bhagwan: 'bal-bhagwan' } }, [sc('saathi'), sc('x')], roles);
  assert.ok(e.some((x) => /cast\.bhakt/.test(x)) && e.some((x) => /needs cast\.saathi/.test(x)) && e.some((x) => /scene 2: speaker/.test(x)));
  const f = castProblems({ cast: { bhakt: 'child', bhagwan: 'bal-bhagwan' } }, [sc('bhakt'), sc('bhagwan')], roles);
  assert.ok(f.some((x) => /share the Gemini voice/.test(x)));
});
test('the fixed looks go into every FLUX prompt that shows the character', () => {
  assert.equal(lookLine({ chars: ['bhakt', 'bhagwan'] }, spec), ' Characters (same look in every scene): a small old woman in an orange saree; a dark-complexioned child with a peacock feather.');
  assert.equal(lookLine({}, spec), '');
  assert.equal(lookLine({ chars: ['saathi'] }, spec), '');
  const p = framePrompt({ prompt: 'a hut kitchen at dawn', chars: ['bhakt'] }, { ...spec, style: 'soft 3D animated look, no text' });
  assert.match(p, /^a hut kitchen at dawn\. Characters \(same look in every scene\): a small old woman in an orange saree\. soft 3D animated look/);
});
