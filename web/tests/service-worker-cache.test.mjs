import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const origin = 'https://game.test';
const code = () => new Response('window.ready = true;', { headers: { 'content-type': 'application/javascript; charset=utf-8' } });

function worker({ quotaFailure = false } = {}) {
  const listeners = new Map(), stores = new Map(), network = [];
  let respond = code;
  const key = (request) => typeof request === 'string' ? request : request.url;
  const caches = {
    async keys() { return [...stores.keys()]; },
    async delete(name) { return stores.delete(name); },
    async open(name) {
      if (quotaFailure) throw new Error('Cache storage unavailable');
      if (!stores.has(name)) stores.set(name, new Map());
      const entries = stores.get(name);
      return {
        async match(request) { return entries.get(key(request))?.clone(); },
        async put(request, response) { entries.set(key(request), response.clone()); },
        async keys() { return [...entries.keys()].map((url) => new Request(url)); },
        async delete(request) { return entries.delete(key(request)); },
      };
    },
  };
  vm.runInNewContext(source, {
    self: {
      location: new URL(origin),
      addEventListener: (name, listener) => listeners.set(name, listener),
      skipWaiting() {},
      clients: { claim: async () => {} },
    },
    caches, Request, Response, URL,
    fetch: async (request) => { network.push(request); return respond(request); },
  });
  return {
    stores, caches, network,
    responder(value) { respond = value; },
    async get(path, options) {
      const request = new Request(new URL(path, origin), options), pending = [];
      let response;
      listeners.get('fetch')({ request, respondWith: (work) => { response = work; }, waitUntil: (work) => pending.push(work) });
      const result = response ? await response : null;
      await Promise.all(pending);
      return result;
    },
    async activate() {
      const pending = [];
      listeners.get('activate')({ waitUntil: (work) => pending.push(work) });
      await Promise.all(pending);
    },
  };
}

test('hashed chunks reuse cached bytes without another network request', async () => {
  const sw = worker(), path = '/app/chunks/world-ab12cd34.js';
  assert.equal(await (await sw.get(path)).text(), 'window.ready = true;');
  sw.responder(() => { throw new Error('Network should not be needed'); });
  assert.equal(await (await sw.get(path)).text(), 'window.ready = true;');
  assert.equal(sw.network.length, 1);
});

test('stable entrypoints and styles revalidate and can fall back while offline', async () => {
  const sw = worker();
  for (const path of ['/app/main.js', '/app/chunks/windowManagerStore.js', '/styles/game-client.css']) {
    await sw.get(path);
    await sw.get(path);
  }
  assert.equal(sw.network.length, 6);
  assert.ok(sw.network.every((request) => request.cache === 'no-cache'));
  sw.responder(() => { throw new Error('Offline'); });
  assert.equal(await (await sw.get('/app/main.js')).text(), 'window.ready = true;');
});

test('updates preserve hash-pinned code while retiring old stable caches', async () => {
  const sw = worker();
  await sw.caches.open('tkl-app-older-release');
  await sw.get('/app/chunks/world-ab12cd34.js');
  await sw.activate();
  assert.ok(!sw.stores.has('tkl-app-older-release'));
  sw.responder(() => { throw new Error('Network should not be needed'); });
  assert.equal((await sw.get('/app/chunks/world-ab12cd34.js')).status, 200);
  assert.equal(sw.network.length, 1);
});

test('private API responses never enter code caches and bypass HTTP caches', async () => {
  const sw = worker();
  await sw.get('/api/me');
  await sw.get('/api/me');
  assert.equal(sw.network.length, 2);
  assert.ok(sw.network.every((request) => request.cache === 'no-store'));
  assert.equal(sw.stores.size, 0);
});

test('media, cross-origin, partial and non-GET requests use normal browser handling', async () => {
  const sw = worker();
  assert.equal(await sw.get('/assets/char/original.webp'), null);
  assert.equal(await sw.get('https://cdn.test/app/chunks/world-ab12cd34.js'), null);
  assert.equal(await sw.get('/app/chunks/world-ab12cd34.js', { headers: { range: 'bytes=0-10' } }), null);
  assert.equal(await sw.get('/api/action', { method: 'POST' }), null);
  assert.equal(sw.network.length, 0);
});

test('missing chunks and HTML error pages are not stored as executable code', async () => {
  const sw = worker();
  for (const response of [
    () => new Response('Not found', { status: 404 }),
    () => new Response('<html>Maintenance</html>', { headers: { 'content-type': 'text/html' } }),
    () => Response.redirect(origin + '/login'),
  ]) {
    sw.responder(response);
    await sw.get('/app/chunks/missing-ab12cd34.js');
    await sw.get('/app/chunks/missing-ab12cd34.js');
  }
  assert.equal(sw.network.length, 6);
});

test('code cache has a fixed entry bound across many releases', async () => {
  const sw = worker();
  for (let index = 0; index < 105; index++) await sw.get(`/app/chunks/world-${String(index).padStart(8, '0')}.js`);
  const cache = sw.stores.get('tkl-immutable-v1');
  assert.equal(cache.size, 96);
  assert.ok(!cache.has(origin + '/app/chunks/world-00000000.js'));
  assert.ok(cache.has(origin + '/app/chunks/world-00000104.js'));
});

test('unavailable cache storage does not interrupt online loading', async () => {
  const sw = worker({ quotaFailure: true });
  assert.equal((await sw.get('/app/chunks/world-ab12cd34.js')).status, 200);
  assert.equal((await sw.get('/app/main.js')).status, 200);
  assert.equal(sw.network.length, 2);
});
