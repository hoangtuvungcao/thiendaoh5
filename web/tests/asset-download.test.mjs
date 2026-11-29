import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const tick = () => new Promise((done) => setImmediate(done));

function fixture({ saved = {}, streaming = true } = {}) {
  const source = readFileSync(new URL('../src/game/core/assetDownload.js', import.meta.url), 'utf8');
  const requests = [], responses = [], listeners = new Map(), timers = [];
  const document = { visibilityState: 'visible',
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener: (type) => listeners.delete(type) };
  const navigator = { onLine: true, connection: { type: 'wifi', effectiveType: '4g' } };
  let arrayBuffers = 0, releases = 0;
  const context = {
    e: (state) => state, c: 'thkdcm', l: ['combat', 'world'],
    u: [{ path: 'vfx/first', pack: 'combat', bytes: 5 }, { path: 'art/second', pack: 'world', bytes: 7 }],
    a: [{ id: 'combat', priority: 0 }, { id: 'world', priority: 1 }],
    r: (key) => `/map/${key}`, t: (key) => `/bg/${key}`,
    n: (key) => `/assets/${key}`, o: (url) => url, s: (key) => `/audio/${key}`, i: () => false,
    document, navigator,
    localStorage: { getItem: (key) => saved[key], setItem: (key, value) => { saved[key] = value; } },
    setTimeout: (fn) => { timers.push(fn); return timers.length; }, clearTimeout() {},
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener: (type) => listeners.delete(type),
    fetch(url, options) {
      requests.push({ url, options });
      let resolve;
      const finished = new Promise((done) => { resolve = done; });
      let step = 0;
      responses.push(() => resolve({ done: false, value: new Uint8Array(requests.length === 1 ? 5 : 7) }));
      return Promise.resolve({ ok: true,
        ...(streaming ? { body: { getReader: () => ({
          read: () => ++step === 1 ? finished : Promise.resolve({ done: true }),
          releaseLock: () => { releases++; },
        }) } } : {}),
        arrayBuffer: async () => { arrayBuffers++; return new ArrayBuffer(requests.length === 1 ? 5 : 7); },
      });
    },
  };
  vm.runInNewContext(source.slice(source.indexOf('var f =')).replace(/^export .*$/m, '') +
    '; globalThis.download = { start: L, state: y };', context);
  return { ...context.download, requests, responses, listeners, timers, document, navigator, saved,
    counts: () => ({ arrayBuffers, releases }),
    async finish(index) { responses[index](); await tick(); },
  };
}

test('entering the game offers the full pack without downloading it, including on Wi-Fi', () => {
  const f = fixture();
  f.start();
  assert.equal(f.state.blocked, true);
  assert.equal(f.state.active, false);
  assert.equal(f.requests.length, 0);
});

test('manual full download uses one low-priority streamed request and retains original bytes', async () => {
  const f = fixture();
  f.start(true);
  await tick();
  assert.equal(f.requests.length, 1);
  assert.equal(f.requests[0].options.priority, 'low');
  await f.finish(0);
  assert.equal(f.requests.length, 2);
  assert.equal(f.state.doneFiles, 1);
  assert.equal(f.state.done, 5);
  await f.finish(1);
  assert.equal(f.state.finished, true);
  assert.equal(f.state.doneFiles, 2);
  assert.equal(f.state.done, 12);
  assert.equal(f.saved.tkl_assets_v, 'thkdcm');
  assert.deepEqual(f.counts(), { arrayBuffers: 0, releases: 2 });
  assert.equal(f.listeners.size, 0);
});

test('hiding or disconnecting pauses after the current file and resumes when ready', async () => {
  for (const reason of ['hidden', 'offline']) {
    const f = fixture();
    f.start(true);
    await tick();
    if (reason === 'hidden') f.document.visibilityState = 'hidden';
    else f.navigator.onLine = false;
    f.listeners.get(reason === 'hidden' ? 'visibilitychange' : 'offline')();
    await f.finish(0);
    assert.equal(f.state.pauseReason, reason);
    assert.equal(f.requests.length, 1);
    f.document.visibilityState = 'visible';
    f.navigator.onLine = true;
    f.listeners.get(reason === 'hidden' ? 'visibilitychange' : 'online')();
    await tick();
    assert.equal(f.requests.length, 2);
    await f.finish(1);
    assert.equal(f.state.finished, true);
  }
});

test('older responses without a readable stream retain the full-download fallback', async () => {
  const f = fixture({ streaming: false });
  f.start(true);
  await tick();
  assert.equal(f.state.finished, true);
  assert.equal(f.state.done, 12);
  assert.deepEqual(f.counts(), { arrayBuffers: 2, releases: 0 });
});

test('a previously completed or user-paused pack does not create another offer', () => {
  for (const saved of [{ tkl_assets_v: 'thkdcm' }, { tkl_assets_pause: '1' }]) {
    const f = fixture({ saved });
    f.start();
    assert.equal(f.state.blocked, false);
    assert.equal(f.requests.length, 0);
  }
});
