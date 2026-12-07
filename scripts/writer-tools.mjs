#!/usr/bin/env node
// Counts the tools a Short's writer (anthropics/claude-code-action) called, from its execution file, without printing
// any of its text (the action hides the transcript; this keeps it hidden).
//   node scripts/writer-tools.mjs <execution.json> [--need-web]
// prints {"tools":{"Read":3,"WebSearch":2,...},"calls":9,"web":2}. --need-web exits 1 when the file shows tool calls but
// not one WebSearch / WebFetch: the kahani and jab Shorts must re-check their item's story and source (STORY.md sections
// 13 and 14). Added 4 Dec 2026, when the first kahani Short was written in 7 turns and the log could not say whether it
// searched; the jab series (5 Dec 2026) uses it too.
// A missing or unreadable file prints {"note": ...} and exits 0 (never blocks on the action's own format).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const WEB_TOOLS = ['WebSearch', 'WebFetch'];

// Every {type: "tool_use", name} anywhere in the parsed file (an array of SDK messages, or one object per line).
export function toolCounts(data) {
  const tools = {};
  const seen = new Set();
  const walk = (v) => {
    if (!v || typeof v !== 'object' || seen.has(v)) return;
    seen.add(v);
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v.type === 'tool_use' && typeof v.name === 'string') tools[v.name] = (tools[v.name] || 0) + 1;
    Object.values(v).forEach(walk);
  };
  walk(data);
  const calls = Object.values(tools).reduce((a, b) => a + b, 0);
  const web = WEB_TOOLS.reduce((a, t) => a + (tools[t] || 0), 0);
  return { tools, calls, web };
}

/** Why a writer wrote nothing (7 Dec 2026): its denied tool calls (name + 160 characters of input) and its own words
 *  (400 characters a message), plus the names of the tools it called; never any tool output. Lines to print. */
export function whyLines(data) {
  const lines = [];
  for (const m of Array.isArray(data) ? data : []) {
    if (m?.type === 'result') lines.push(`DENIED: ${JSON.stringify((m.permission_denials || []).map((d) => ({ tool: d.tool_name, input: String(JSON.stringify(d.tool_input)).slice(0, 160) })))}`);
    if (m?.type !== 'assistant') continue;
    for (const c of m.message?.content || []) {
      if (c.type === 'text') lines.push(`SAID: ${String(c.text).slice(0, 400)}`);
      if (c.type === 'tool_use') lines.push(`TOOL: ${c.name} ${String(c.input?.file_path || c.input?.command || c.input?.url || c.input?.query || '').slice(0, 120)}`);
    }
  }
  return lines;
}

export function parseExecution(text) {
  try { return JSON.parse(text); } catch { /* JSON lines */ }
  return text.split(/\r?\n/).filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [file, ...rest] = process.argv.slice(2);
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) {
    console.log(JSON.stringify({ note: `no execution file (${file || 'none given'})` }));
    process.exit(0);
  }
  if (rest.includes('--why')) { console.log(whyLines(parseExecution(text)).join('\n') || 'no messages in the execution file'); process.exit(0); }
  const r = toolCounts(parseExecution(text));
  console.log(JSON.stringify(r));
  if (rest.includes('--need-web') && r.calls > 0 && r.web === 0) process.exitCode = 1;
}
