import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { flushDeferredPaint } from '../src/game/ui/deferredPaintQueue.js';

function fixture() {
  let time = 0;
  const calls = [], caches = [];
  const state = { pending: new Set(), faces: new Set(), changedRoots: new Set(),
    now: () => time, contains: (job, roots) => roots.has(job.root) };
  return {
    state, calls, caches, get time() { return time; },
    job(name, cost = 0, complete = true, root) {
      return { name, root, flushPend(cache) {
        calls.push(name); caches.push(cache); time += cost;
        return typeof complete === 'function' ? complete() : complete;
      } };
    },
    flush() { flushDeferredPaint(state); },
  };
}

test('body rasterization and texture uploads share a bounded render budget', () => {
  const f = fixture();
  for (let index = 0; index < 200; index++) {
    f.state.faces.add(f.job(`face-${index}`, 0.25));
    f.state.pending.add(f.job(`texture-${index}`, 0.5));
  }
  f.flush();
  assert.equal(f.time, 4, 'the complete pass yields after 4ms of work');
  assert.equal(f.calls.filter((name) => name.startsWith('face-')).length, 4,
    'body faces yield after 1ms so pending texture uploads still advance');
  assert.equal(f.state.faces.size, 196);
  assert.equal(f.state.pending.size, 194);
  assert.ok(f.caches.every((cache) => cache === f.caches[0]), 'one visibility cache serves the whole pass');
});

test('urgent window invalidation drains over frames without the former 48ms burst', () => {
  const f = fixture(), root = {};
  f.state.changedRoots.add(root);
  for (let index = 0; index < 100; index++) f.state.pending.add(f.job(`texture-${index}`, 1, true, root));
  for (let frame = 0; frame < 25; frame++) {
    const before = f.time;
    f.flush();
    assert.equal(f.time - before, 4);
    if (frame < 24) assert.equal(f.state.changedRoots.size, 1, 'unfinished invalidation keeps its priority');
  }
  assert.equal(f.calls.length, 100);
  assert.equal(new Set(f.calls).size, 100);
  assert.equal(f.state.pending.size, 0);
  f.flush();
  assert.equal(f.state.changedRoots.size, 0);
});

test('blocked uploads retry once per frame and rotate behind ready work', () => {
  const f = fixture(), root = {};
  f.state.changedRoots.add(root);
  f.state.pending.add(f.job('waiting', 2, false, root));
  f.state.pending.add(f.job('ready-1', 2, true, root));
  f.state.pending.add(f.job('ready-2', 2, true, root));
  f.flush();
  assert.deepEqual(f.calls, ['waiting', 'ready-1']);
  assert.deepEqual([...f.state.pending].map((job) => job.name), ['ready-2', 'waiting']);
  f.flush();
  assert.deepEqual(f.calls, ['waiting', 'ready-1', 'ready-2', 'waiting']);
});

test('hidden work has a visit cap and cannot indefinitely starve later uploads', () => {
  const f = fixture();
  for (let index = 0; index < 1000; index++) f.state.pending.add(f.job(`hidden-${index}`, 0, false));
  f.state.pending.add(f.job('ready', 0));
  for (let frame = 0; frame < 8; frame++) {
    const before = f.calls.length;
    f.flush();
    assert.ok(f.calls.length - before <= 128);
  }
  assert.ok(f.calls.includes('ready'));
  assert.equal(f.state.pending.size, 1000);
});

test('a stale dirty root cannot spend the entire visit budget scanning unrelated jobs', () => {
  const f = fixture();
  f.state.changedRoots.add({});
  for (let index = 0; index < 1000; index++) f.state.pending.add(f.job(`texture-${index}`));
  f.flush();
  assert.ok(f.calls.length > 0, 'normal uploads receive their reserved visits');
  while (f.state.pending.size) f.flush();
  assert.equal(new Set(f.calls).size, 1000);
  assert.equal(f.state.changedRoots.size, 0);
});

test('a callback that queues more work yields that work to the next frame', () => {
  const f = fixture();
  const later = f.job('later');
  f.state.pending.add(f.job('first', 0, () => { f.state.pending.add(later); return true; }));
  f.flush();
  assert.deepEqual(f.calls, ['first']);
  assert.deepEqual([...f.state.pending], [later]);
  f.flush();
  assert.deepEqual(f.calls, ['first', 'later']);
});

test('the active scene pre-render path uses the bounded scheduler for all deferred queues', () => {
  const source = readFileSync(new URL('../src/game/ui/canvasFlexLayoutNode.js', import.meta.url), 'utf8');
  const start = source.indexOf('function kt(e4) {');
  const end = source.indexOf('\nfunction X(', start);
  assert.ok(start > 0 && end > start);
  const f = fixture(), scene = { events: new EventEmitter() }, roots = new WeakMap(), faces = new WeakMap();
  roots.set(scene, f.state.changedRoots);
  faces.set(scene, f.state.faces);
  const context = { scene, Ct: new WeakMap(), Et: roots, wt: faces,
    y: { Scenes: { Events: { PRE_RENDER: 'prerender' } } }, Dt: f.state.contains,
    flushDeferredPaint: (options) => flushDeferredPaint({ ...options, now: f.state.now }) };
  vm.runInNewContext(source.slice(start, end) + '\nglobalThis.pending = kt(scene); kt(scene);', context);
  assert.equal(scene.events.listenerCount('prerender'), 1);
  const root = {};
  f.state.changedRoots.add(root);
  for (let index = 0; index < 100; index++) {
    f.state.faces.add(f.job(`face-${index}`, 1));
    context.pending.add(f.job(`texture-${index}`, 1, true, root));
  }
  scene.events.emit('prerender');
  assert.equal(f.time, 4);
  assert.equal(f.state.faces.size, 99);
  assert.equal(context.pending.size, 97);
  assert.equal(f.state.changedRoots.size, 1);
});
