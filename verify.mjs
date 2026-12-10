#!/usr/bin/env node
/**
 * Verification script: proves the hosted MCP endpoint is live and implements
 * the MCP Streamable HTTP protocol (initialize + tools/list + one tool call).
 * Run: node verify.mjs
 */
const ENDPOINT = process.env.MCP_ENDPOINT || 'https://ainews.pcfox.cn/api/mcp';

function sse(body) {
  const line = body.split('\n').map((l) => l.replace(/^data:\s*/, '').trim()).find((l) => l.startsWith('{'));
  if (!line) throw new Error('No JSON payload in response:\n' + body.slice(0, 300));
  return JSON.parse(line);
}

const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' };

// 1. initialize
let res = await fetch(ENDPOINT, {
  method: 'POST',
  headers,
  body: JSON.stringify({
    jsonrpc: '2.0', id: 1, method: 'initialize',
    params: {
      protocolVersion: '2025-03-26',
      capabilities: {},
      clientInfo: { name: 'aidrivelab-verify', version: '1.0.0' },
    },
  }),
});
if (res.status !== 200) throw new Error('initialize: HTTP ' + res.status);
const init = sse(await res.text());
if (init.error) throw new Error('initialize: ' + JSON.stringify(init.error));
console.log('✓ initialize →', init.result.serverInfo.name, init.result.protocolVersion);

// 2. tools/list
res = await fetch(ENDPOINT, {
  method: 'POST',
  headers,
  body: JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/list', params: {} }),
});
const tools = sse(await res.text());
if (tools.error) throw new Error('tools/list: ' + JSON.stringify(tools.error));
const names = tools.result.tools.map((t) => t.name);
console.log('✓ tools/list →', names.length, 'tools:', names.join(', '));

// 3. one real tool call
res = await fetch(ENDPOINT, {
  method: 'POST',
  headers,
  body: JSON.stringify({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'myhot_get_hot_topics', arguments: { limit: 3 } } }),
});
const call = sse(await res.text());
if (call.error) throw new Error('tools/call: ' + JSON.stringify(call.error));
const text = JSON.stringify(call.result).slice(0, 160);
console.log('✓ tools/call myhot_get_hot_topics(limit=3) →', text.replace(/\n/g, ' '));

console.log('\nALL CHECKS PASSED — hosted endpoint verifiable at ' + ENDPOINT);
