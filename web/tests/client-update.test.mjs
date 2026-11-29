import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { transform } from 'esbuild';

const source = readFileSync(new URL('../src/game/plugins/clientUpdate.js', import.meta.url), 'utf8');

async function client(dev) {
  const revision = 'a'.repeat(64);
  const listeners = new Map();
  const state = { streams: [], fetches: 0, reloads: 0, banners: [], closed: false };
  const listen = (event, handler) => listeners.set(event, handler);
  const code = await transform(source, { format: 'iife', define: { 'import.meta.env.DEV': String(dev) } });
  vm.runInNewContext(code.code, {
    document: {
      hidden: false,
      querySelector: () => ({ dataset: { revision } }),
      addEventListener: listen,
      createElement: () => ({ style: {}, setAttribute() {} }),
      body: { append: (banner) => state.banners.push(banner) },
    },
    window: { addEventListener: listen, dispatchEvent() {} },
    navigator: {},
    location: { reload: () => state.reloads++ },
    EventSource: class {
      constructor(url) { state.streams.push(url); }
      addEventListener(_event, handler) { state.message = handler; }
      close() { state.closed = true; }
    },
    fetch: async () => {
      state.fetches++;
      return { ok: true, json: async () => ({ revision }) };
    },
    AbortSignal, Event,
    setTimeout(callback) { callback(); return 0; },
  });
  return { state, listeners, revision };
}

test('Vite development never compares source HTML with a previous production release', async () => {
  const { state, listeners } = await client(true);
  for (const handler of listeners.values()) await handler();
  assert.equal(state.streams.length, 0);
  assert.equal(state.fetches, 0);
  assert.equal(state.reloads, 0);
});

test('production keeps its matching release and reloads once on a new revision', async () => {
  const { state, listeners, revision } = await client(false);
  assert.deepEqual(state.streams, ['/api/client-updates']);
  state.message({ data: JSON.stringify({ revision }) });
  state.message({ data: 'invalid JSON' });
  await listeners.get('focus')();
  assert.equal(state.fetches, 1);
  assert.equal(state.reloads, 0);
  state.message({ data: JSON.stringify({ revision: 'b'.repeat(64) }) });
  state.message({ data: JSON.stringify({ revision: 'c'.repeat(64) }) });
  await new Promise(setImmediate);
  assert.equal(state.closed, true);
  assert.equal(state.banners.length, 1);
  assert.equal(state.reloads, 1);
});
