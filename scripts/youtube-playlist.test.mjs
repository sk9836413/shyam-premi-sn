import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { PLAYLIST_RETRY, earlierInPlaylist } from './youtube.mjs';

test('playlist add retries the passing YouTube errors only', () => {
  for (const m of [
    'Playlist add: The operation was aborted. (HTTP 409, SERVICE_UNAVAILABLE)', // 4 Dec 2026, the first kahani Short
    'Playlist add: Playlist not found. (HTTP 404, playlistNotFound)',
    'Playlist add: Backend Error (HTTP 503, backendError)',
    'Playlist add: Internal error (HTTP 500)',
  ]) assert.match(m, PLAYLIST_RETRY);
  for (const m of ['Playlist add: Video not found. (HTTP 404, videoNotFound)', 'Playlist add: quota (HTTP 403, quotaExceeded)']) {
    assert.doesNotMatch(m, PLAYLIST_RETRY);
  }
});

test('earlierInPlaylist: the latest uploads of the same playlist from published.md, newest first', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pl-'));
  fs.mkdirSync(path.join(root, 'automation'));
  fs.mkdirSync(path.join(root, 'story/published'), { recursive: true });
  const K = 'Bhakt aur Bhagwan Ki Kahani';
  const spec = (slug, playlist) => fs.writeFileSync(path.join(root, 'story/published', `${slug}.json`), JSON.stringify({ slug, playlist }));
  spec('2026-12-05-kahani-01-karmabai-khichdi', K);
  spec('2026-12-05-facts-ramayan-x', 'Ramayan Ke Rochak Tathya');
  spec('2026-12-06-kahani-02-vidur', K);
  fs.writeFileSync(path.join(root, 'automation/published.md'), [
    '# Published',
    '- 2026-12-05-kahani-01-karmabai-khichdi | youtube: https://youtube.com/shorts/bvCppXSlUAY (public at 2026-12-05T07:30:00.000Z) | facts kahani',
    '- 2026-12-05-facts-ramayan-x | youtube: https://youtube.com/shorts/AAAAAAAAAAA (public at x)',
    '- 2026-12-05-no-spec-file | youtube: https://youtube.com/shorts/BBBBBBBBBBB (public at x)',
    '- 2026-12-06-kahani-02-vidur | youtube: https://youtube.com/shorts/CCCCCCCCCCC (public at x)',
    '- 2026-12-06-kahani-02-vidur | youtube: https://youtube.com/shorts/CCCCCCCCCCC (public at x)',
  ].join('\r\n'));
  assert.deepEqual(earlierInPlaylist(K, { root }), ['CCCCCCCCCCC', 'bvCppXSlUAY']);
  assert.deepEqual(earlierInPlaylist(K, { root, except: 'CCCCCCCCCCC' }), ['bvCppXSlUAY']);
  assert.deepEqual(earlierInPlaylist(K, { root, n: 1 }), ['CCCCCCCCCCC']);
  assert.deepEqual(earlierInPlaylist('Nothing', { root }), []);
  assert.deepEqual(earlierInPlaylist(K, { root: path.join(root, 'missing') }), []);
});
