import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { createResourceLoadQueue } from '../src/game/shared/resourceLoadQueue.js';

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

const tick = () => new Promise((done) => setImmediate(done));

test('background samples occupy at most two fetch/decode slots until decoding completes', async () => {
  const starts = [], fetches = new Map(), decodes = new Map(), stored = [];
  const queue = createResourceLoadQueue({
    async load(key) {
      starts.push(key);
      const fetch = deferred(), decode = deferred();
      fetches.set(key, fetch);
      decodes.set(key, decode);
      await fetch.promise;
      await decode.promise;
      return key;
    },
    onLoad: (key) => stored.push(key),
  });
  const jobs = ['a', 'b', 'c', 'd'].map((key) => queue.request(key, null, false));
  assert.deepEqual(starts, ['a', 'b']);
  fetches.get('a').resolve();
  fetches.get('b').resolve();
  await tick();
  assert.deepEqual(starts, ['a', 'b'], 'completed downloads must not start a decode spike');
  decodes.get('a').resolve();
  await tick();
  assert.deepEqual(starts, ['a', 'b', 'c']);
  decodes.get('b').resolve();
  await tick();
  fetches.get('c').resolve();
  decodes.get('c').resolve();
  fetches.get('d').resolve();
  decodes.get('d').resolve();
  assert.deepEqual(await Promise.all(jobs), ['a', 'b', 'c', 'd']);
  assert.deepEqual(stored, ['a', 'b', 'c', 'd']);
});

test('a requested sample is promoted ahead of warm-up work and duplicate requests share one decode', async () => {
  const starts = [], pending = new Map(), stored = [];
  const queue = createResourceLoadQueue({
    concurrency: 1,
    load(key, context, urgent) {
      starts.push({ key, context, urgent });
      const done = deferred();
      pending.set(key, done);
      return done.promise;
    },
    onLoad: (key) => stored.push(key),
  });
  const context = {};
  const first = queue.request('active', context, false);
  const background = queue.request('background', context, false);
  const warm = queue.request('needed', context, false);
  assert.equal(queue.request('needed', context), warm);
  const urgent = queue.request('another-needed', context);
  pending.get('active').resolve('first');
  await first;
  assert.deepEqual(starts.map((entry) => entry.key), ['active', 'needed']);
  assert.equal(starts[1].urgent, true);
  assert.equal(starts[1].context, context);
  pending.get('needed').resolve('sample');
  await warm;
  assert.equal(starts[2].key, 'another-needed');
  pending.get('another-needed').resolve('sample');
  await urgent;
  assert.equal(starts[3].key, 'background');
  pending.get('background').resolve('sample');
  await background;
  assert.deepEqual(stored, ['active', 'needed', 'another-needed', 'background']);
});

test('transient failures retry after a cooldown, and evicted samples can load again', async () => {
  let now = 0, calls = 0;
  const stored = [];
  const queue = createResourceLoadQueue({
    now: () => now,
    load() {
      calls++;
      if (calls === 1) throw Error('temporary network failure');
      return 'original sample';
    },
    onLoad: (key, value) => stored.push([key, value]),
  });
  assert.equal(await queue.request('sample', null), null);
  assert.equal(await queue.request('sample', null), null);
  assert.equal(calls, 1, 'failed samples do not retry every combat frame');
  now = 30_000;
  assert.equal(await queue.request('sample', null), 'original sample');
  assert.equal(await queue.request('sample', null), 'original sample');
  assert.equal(calls, 2);
  queue.delete('sample');
  assert.equal(await queue.request('sample', null), 'original sample');
  assert.equal(calls, 3);
  assert.deepEqual(stored, [['sample', 'original sample'], ['sample', 'original sample']]);
});

test('the game warm-up queues its actual sample list and a combat request overtakes it', async () => {
  const source = readFileSync(new URL('../src/game/network/track.js', import.meta.url), 'utf8');
  const sampleList = source.match(/, me = (\[[\s\S]*?\]), b =/)[1];
  const starts = [], decodes = [], buffers = new Map();
  const audio = { decodeAudioData() {
    const decode = deferred();
    decodes.push(decode);
    return decode.promise;
  } };
  const context = { createResourceLoadQueue, b: buffers, ge: 0, he: Infinity,
    n: (key) => key,
    async fetch(key, options) {
      starts.push({ key, options });
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(1) };
    },
    ue: ['kim', 'moc', 'thuy', 'hoa', 'tho'],
  };
  vm.runInNewContext(`var me = ${sampleList};` +
    source.slice(source.indexOf('function ve('), source.indexOf('function we(')) +
    '; globalThis.audioQueue = { warm(context) { Se = true; Ce(context); }, request: x };', context);
  context.audioQueue.warm(audio);
  await tick();
  assert.equal(starts.length, 2, 'warming 144 effects must not launch 144 fetches');
  assert.ok(starts.every((entry) => entry.options.priority === 'low'));
  const needed = context.audioQueue.request(audio, 'hit-hoa');
  decodes[0].resolve({ length: 1, numberOfChannels: 1 });
  await tick();
  assert.equal(starts[2].key, 'sfx/hit-hoa');
  assert.equal(starts[2].options.priority, 'auto');
  decodes[2].resolve({ length: 1, numberOfChannels: 1 });
  const original = await needed;
  assert.equal(buffers.get('hit-hoa'), original);
});
