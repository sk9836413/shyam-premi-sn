// node --test scripts/stats-now.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, isDate, mdTable, pick, reelRows, SECTIONS, trialLinks } from './stats-now.mjs';

test('mdTable escapes and aligns', () => {
  const t = mdTable(['Name', 'Views'], [['a|b', 5]]).split('\n');
  assert.equal(t[1], '| --- | ---: |');
  assert.equal(t[2], '| a\\|b | 5 |');
  assert.match(mdTable(['A'], []), /no rows/);
});

test('dates', () => {
  assert.ok(isDate('2026-11-24'));
  assert.ok(!isDate('2026-11-24;x'));
  assert.equal(addDays('2026-12-01', -1), '2026-11-30');
});

test('pick', () => {
  assert.deepEqual(pick('all'), SECTIONS);
  assert.deepEqual(pick('social'), ['social']);
  assert.throws(() => pick('website'));
});

test('trialLinks reads the trial Reels from published.md', () => {
  const pub = [
    '- 2026-12-08-status-x-trial | instagram: https://www.instagram.com/reel/DgrCrjkzGjY/ (trial reel, SS_PERFORMANCE)',
    '- 2026-12-12-ranisati-x | instagram: https://www.instagram.com/reel/Abc_d-1/ (trial reel, SS_PERFORMANCE, daily test)',
    '- 2026-12-12-shyamdaily-x | instagram: https://www.instagram.com/reel/Zzz/',
  ].join('\n');
  const t = trialLinks(pub);
  assert.equal(t.size, 2);
  assert.equal(t.get('DgrCrjkzGjY'), 'trial (SS_PERFORMANCE)');
  assert.equal(t.get('Abc_d-1'), 'trial (SS_PERFORMANCE, daily test)');
  assert.equal(t.get('Zzz'), undefined);
});

test('reelRows: newest first, IST time, kind, insights or dashes', () => {
  const media = [
    { id: '1', timestamp: '2026-12-12T01:00:00+0000', permalink: 'https://www.instagram.com/reel/Zzz/', like_count: 3, comments_count: 0, caption: '\nJai Shree Shyam\nmore' },
    { id: '2', timestamp: '2026-12-12T03:00:00+0000', permalink: 'https://www.instagram.com/reel/Abc_d-1/', like_count: 5, comments_count: 1, caption: 'Rani Sati Dadi' },
  ];
  const rows = reelRows(media, new Map([['Abc_d-1', 'trial (SS_PERFORMANCE, daily test)']]), new Map([['2', { views: 420, reach: 300 }]]));
  assert.deepEqual(rows[0], ['12-12 08:30', 'trial (SS_PERFORMANCE, daily test)', 420, 300, 5, 1, 'Rani Sati Dadi']);
  assert.deepEqual(rows[1], ['12-12 06:30', 'normal', '-', '-', 3, 0, 'Jai Shree Shyam']);
});
