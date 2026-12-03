// scripts/strip-links.mjs: the one-off cleanup of a domain's lines in published posts (owner, 3 Dec 2026).
// Run: node --test scripts/strip-links.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stripLines, findTargets } from './strip-links.mjs';

const D = 'example.com';
const card = 'Apne naam aur photo wala card banayein (free): https://www.Example.com/tools/card?theme=shyam';

test('drops only the lines with the domain and closes the gap', () => {
  const r = stripLines(`Jai Shree Shyam 🙏\n\n${card}\n\n#khatushyam #status`, D);
  assert.equal(r.removed, 1);
  assert.equal(r.text, 'Jai Shree Shyam 🙏\n\n#khatushyam #status');
});

test('text without the domain is returned unchanged', () => {
  const t = 'Jai Shree Shyam\n\n\nhttps://youtube.com/@shyampremisk  ';
  assert.deepEqual(stripLines(t, D), { text: t, removed: 0 });
  assert.deepEqual(stripLines(undefined, D), { text: '', removed: 0 });
});

test('finds the YouTube, Facebook and Instagram posts of the stories and photos that mention the domain', () => {
  const stories = {
    '2026-11-06-status-dhanteras': { youtube_description: `x\n${card}` },
    '2026-11-06-noon-choti-diwali': { facebook_caption: card },
    '2026-11-12-status-clean': { youtube_description: 'no link' },
  };
  const log = [
    '- 2026-11-06-status-dhanteras | youtube: https://youtube.com/shorts/8oLKZmQJiWQ (public at 2026-11-06T00:30:00.000Z) | social: fb: https://www.facebook.com/reel/1166935099231690 (scheduled 2026-11-06T00:30:00.000Z) | ig: pending 2026-11-06T00:30:00.000Z',
    '- 2026-11-06-status-dhanteras | instagram: https://www.instagram.com/reel/DfYq0QmKjo-/',
    '- 2026-11-06-noon-choti-diwali | youtube: https://youtube.com/shorts/Xe7wZXYXqp0 | social: fb: https://www.facebook.com/388779648425633/videos/994441376459429 | ig: error upload failed',
    '- 2026-11-12-status-clean | youtube: https://youtube.com/shorts/AAAAAAAAAAA | social: fb: https://www.facebook.com/reel/1',
  ].join('\n');
  const photos = {
    '2026-11-07': { posts: [{ n: 1, caption: `Diwali\n${card}`, fb: { id: '1596974459112185' }, ig: { url: 'https://www.instagram.com/p/Dfd0aAHlFLc/' } }, { n: 2, caption: 'clean', fb: { id: '9' } }] },
  };
  const t = findTargets({ domain: D, stories, photos, log });
  assert.deepEqual(t.youtube.map((x) => x.id), ['8oLKZmQJiWQ', 'Xe7wZXYXqp0']);
  assert.deepEqual(t.facebook.map((x) => x.id), ['1166935099231690', '994441376459429']);
  assert.deepEqual(t.fbPhotos.map((x) => x.id), ['1596974459112185']);
  assert.deepEqual(t.instagram.map((x) => x.url), ['https://www.instagram.com/reel/DfYq0QmKjo-/', 'https://www.instagram.com/p/Dfd0aAHlFLc/']);
});
