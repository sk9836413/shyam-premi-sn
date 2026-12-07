import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { parseExecution, toolCounts, whyLines } from './writer-tools.mjs';

const msg = (...names) => ({ type: 'assistant', message: { content: names.map((name) => ({ type: 'tool_use', id: name, name, input: {} })) } });

test('writer-tools counts tool_use blocks and the web ones', () => {
  const data = [{ type: 'system', subtype: 'init' }, msg('Read', 'Read'), msg('WebSearch'), msg('WebFetch', 'Write'), { type: 'result', num_turns: 4 }];
  assert.deepEqual(toolCounts(data), { tools: { Read: 2, WebSearch: 1, WebFetch: 1, Write: 1 }, calls: 5, web: 2 });
  assert.deepEqual(toolCounts([{ type: 'result' }]), { tools: {}, calls: 0, web: 0 });
});

test('writer-tools reads a JSON array or JSON lines', () => {
  assert.equal(toolCounts(parseExecution(JSON.stringify([msg('Read')]))).calls, 1);
  assert.equal(toolCounts(parseExecution(`${JSON.stringify(msg('Read'))}\n${JSON.stringify(msg('WebSearch'))}\nnot json\n`)).web, 1);
});

test('writer-tools --need-web: fails only when there are calls and none is a web check', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wt-'));
  const run = (data, ...a) => {
    const f = path.join(dir, `${Math.random()}.json`);
    if (data !== undefined) fs.writeFileSync(f, JSON.stringify(data));
    return spawnSync(process.execPath, ['scripts/writer-tools.mjs', f, ...a], { encoding: 'utf8' });
  };
  assert.equal(run([msg('Read', 'Write')], '--need-web').status, 1);
  assert.equal(run([msg('Read', 'Write')]).status, 0);
  assert.equal(run([msg('Read', 'WebSearch', 'Write')], '--need-web').status, 0);
  assert.equal(run([{ type: 'result' }], '--need-web').status, 0); // unknown format: never blocks
  const missing = run(undefined, '--need-web');
  assert.equal(missing.status, 0);
  assert.match(missing.stdout, /no execution file/);
});

test('--why lists the denied calls and the writer\'s own words, never tool output (7 Dec 2026)', () => {
  const data = [
    { type: 'assistant', message: { content: [{ type: 'text', text: 'Checking the citation.' }, { type: 'tool_use', name: 'Bash', input: { command: 'node scripts/ramayan-series.mjs next' } }] } },
    { type: 'user', message: { content: [{ type: 'tool_result', content: 'SECRET TOOL OUTPUT' }] } },
    { type: 'result', permission_denials: [{ tool_name: 'Bash', tool_input: { command: 'node scripts/ramayan-series.mjs next' } }] },
  ];
  const out = whyLines(data).join('\n');
  assert.match(out, /^SAID: Checking the citation\.$/m);
  assert.match(out, /^TOOL: Bash node scripts\/ramayan-series\.mjs next$/m);
  assert.match(out, /^DENIED: \[\{"tool":"Bash","input":".*ramayan-series\.mjs next/m);
  assert.doesNotMatch(out, /SECRET TOOL OUTPUT/);
});
