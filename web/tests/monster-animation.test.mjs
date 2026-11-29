import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import test from 'node:test';
import { createMonsterAnimator, selectMonsterFrame } from '../src/game/engine/monsterAnimation.js';
import { monsterAtlasLayout, rasterizeMonsterFrame } from '../src/game/engine/monsterAnimationWorker.js';

const rig = { idleMs: 2000 };
const quiet = { time: 0, phase: 0, moving: false, seed: 0, attack: -1, cast: -1, hurt: -1 };

test('monster walk frames follow travelled phase and action clips keep their final pose', () => {
  assert.deepEqual(selectMonsterFrame(rig, { ...quiet, moving: true, phase: Math.PI / 2 }),
    { clip: 'walk', frame: 4 });
  assert.deepEqual(selectMonsterFrame(rig, { ...quiet, moving: true, phase: Math.PI / 2, time: 10000 }),
    { clip: 'walk', frame: 4 });
  assert.deepEqual(selectMonsterFrame(rig, { ...quiet, moving: true, phase: Math.PI * 2 }),
    { clip: 'walk', frame: 0 });
  assert.deepEqual(selectMonsterFrame(rig, { ...quiet, attack: 1, cast: 0.5, hurt: 0.5 }),
    { clip: 'attack', frame: 11 });
  assert.deepEqual(selectMonsterFrame(rig, { ...quiet, cast: 1, hurt: 0.5 }),
    { clip: 'cast', frame: 7 });
  assert.deepEqual(selectMonsterFrame(rig, { ...quiet, hurt: 1 }), { clip: 'hurt', frame: 3 });
});

test('calm mode holds only the decorative idle animation, preserving movement and attacks', () => {
  assert.equal(selectMonsterFrame(rig, { ...quiet, time: 1000 }).frame, 6);
  assert.equal(selectMonsterFrame(rig, { ...quiet, time: 1000, calm: true }).frame, 0);
  assert.equal(selectMonsterFrame(rig, { ...quiet, time: 1000, calm: true, moving: true, phase: Math.PI }).frame, 8);
  assert.equal(selectMonsterFrame(rig, { ...quiet, calm: true, attack: 0.5 }).clip, 'attack');
  assert.equal(selectMonsterFrame(rig, { ...quiet, attack: NaN, cast: Infinity }).clip, 'idle');
});

test('atlas layout preserves every frame footprint and remains within mobile texture limits', () => {
  const boss = monsterAtlasLayout(256, 256);
  assert.equal(boss.frames, 52);
  assert.equal(boss.atlasWidth, 2048);
  assert.equal(boss.atlasHeight, 1792);
  assert.deepEqual(boss.clips.walk, { start: 12, frames: 16 });
  const wide = monsterAtlasLayout(160, 80);
  assert.equal(wide.width / wide.height, 2);
  assert.equal(wide.atlasWidth, 1280);
  assert.equal(wide.atlasHeight, 560);
  assert.throws(() => monsterAtlasLayout(300, 300));
  assert.throws(() => monsterAtlasLayout(0, 64));
});

test('identity mesh retains exact pixels, including semitransparent artwork', () => {
  const width = 13, height = 17;
  const source = new Uint8ClampedArray(width * height * 4);
  for (let index = 0; index < source.length; index += 4) {
    source[index] = index * 13 % 256;
    source[index + 1] = index * 7 % 256;
    source[index + 2] = index * 3 % 256;
    source[index + 3] = index % 3 ? 128 : 255;
  }
  assert.deepEqual(rasterizeMonsterFrame(source, width, height, (u, v) => [u, v]), source);
});

test('mesh rasterization has no transparent seams and keeps neighboring atlas cells untouched', () => {
  const width = 31, height = 25;
  const source = new Uint8ClampedArray(width * height * 4).fill(255);
  const output = new Uint8ClampedArray(width * height * 4 * 3);
  rasterizeMonsterFrame(source, width, height, (u, v) => [
    u + Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.08, v,
  ], output, width, 0, width * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width * 3; x++) {
      assert.equal(output[(y * width * 3 + x) * 4 + 3], x >= width && x < width * 2 ? 255 : 0);
    }
  }
});

test('bilinear sampling retains bright transparent edges without mixing hidden matte colors', () => {
  const width = 4, height = 2;
  const source = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      source[index] = x < 2 ? 255 : 0;
      source[index + 2] = x < 2 ? 0 : 255;
      source[index + 3] = x < 2 ? 255 : 0;
    }
  }
  const output = rasterizeMonsterFrame(source, width, height, (u, v) => [u - 0.125, v]);
  assert.deepEqual([...output.slice(4, 8)], [255, 0, 0, 128]);
});

function mockScene() {
  const events = new EventEmitter(), generated = new Map(), removed = [];
  const sourceKeys = new Set(['mob/huyetLang']);
  const sourceImage = { width: 512, height: 256, original: true };
  const sourceTexture = { get: () => ({ cutWidth: 512, cutHeight: 256, cutX: 0, cutY: 0,
    source: { image: sourceImage } }) };
  const textures = {
    exists(key) { return sourceKeys.has(key) || generated.has(key); },
    get(key) { return sourceKeys.has(key) ? sourceTexture : generated.get(key); },
    addImage(key, image) {
      const frames = new Map();
      const texture = { image, frames, add(name, sourceIndex, x, y, width, height) {
        const frame = { source: { flipY: true }, u0: x / image.width, u1: (x + width) / image.width,
          v0: 1 - y / image.height, v1: 1 - (y + height) / image.height,
          setUVs(w, h, u0, v0, u1, v1) { Object.assign(this, { u0, v0, u1, v1 }); } };
        frames.set(name, frame);
        return frame;
      } };
      generated.set(key, texture);
      return texture;
    },
    remove(key) { removed.push(key); generated.delete(key); },
  };
  return { textures, sys: { events }, events, generated, removed, sourceImage, sourceKeys };
}

function mockSprite() {
  return { texture: { key: 'mob/huyetLang' }, frame: { name: '__BASE' }, changes: [],
    tint: 0x88aaee, flipX: true, originX: 0.5, originY: 0.9, scaleX: 0.5, scaleY: 0.5,
    setTexture(key, frame) {
      this.texture = { key };
      this.frame = { name: frame };
      this.changes.push([key, frame]);
      return this;
    } };
}

async function workerFixture(callback) {
  const names = ['Worker', 'OffscreenCanvas', 'createImageBitmap'];
  const previous = new Map(names.map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  const workers = [], clones = [];
  class FakeWorker {
    constructor() { this.jobs = []; this.terminated = false; workers.push(this); }
    postMessage(message) { this.jobs.push(message); }
    terminate() { this.terminated = true; }
    complete(index = this.jobs.length - 1) {
      const job = this.jobs[index], layout = monsterAtlasLayout(job.options.width, job.options.height);
      const bitmap = { width: layout.atlasWidth, height: layout.atlasHeight, closed: false,
        close() { this.closed = true; } };
      this.onmessage?.({ data: { id: job.id, layout, bitmap } });
      return bitmap;
    }
  }
  Object.defineProperty(globalThis, 'Worker', { configurable: true, writable: true, value: FakeWorker });
  Object.defineProperty(globalThis, 'OffscreenCanvas', { configurable: true, writable: true, value: class {} });
  Object.defineProperty(globalThis, 'createImageBitmap', { configurable: true, writable: true,
    value: async (image, x, y, width, height, options) => {
      const clone = { width: options.resizeWidth, height: options.resizeHeight, closed: false,
        close() { this.closed = true; } };
      clones.push({ image, x, y, width, height, options, bitmap: clone });
      return clone;
    } });
  const tick = async () => { await Promise.resolve(); await Promise.resolve(); await Promise.resolve(); };
  try { await callback({ workers, clones, tick }); }
  finally {
    for (const name of names) {
      const descriptor = previous.get(name);
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  }
}

test('actors share one off-thread atlas while retaining tint, origin, scale and facing', async () => {
  await workerFixture(async ({ workers, clones, tick }) => {
    const scene = mockScene(), first = mockSprite(), second = mockSprite();
    const a = createMonsterAnimator(scene, 'mob/huyetLang', { id: 'huyetLang' });
    const b = createMonsterAnimator(scene, 'mob/huyetLang', { id: 'huyetLang' });
    assert.ok(a && b);
    try {
      assert.equal(a.update(first, quiet), null);
      assert.equal(b.update(second, quiet), null);
      await tick();
      assert.equal(workers.length, 1);
      assert.equal(workers[0].jobs.length, 1);
      assert.equal(clones.length, 1);
      assert.equal(clones[0].image, scene.sourceImage);
      assert.ok(clones[0].options.resizeWidth <= 160);
      assert.ok(clones[0].options.resizeHeight <= 256);
      const bitmap = workers[0].complete();
      const scale = a.update(first, { ...quiet, moving: true, phase: Math.PI / 2 });
      assert.equal(scale, 256 / workers[0].jobs[0].options.height);
      b.update(second, { ...quiet, moving: true, phase: Math.PI });
      assert.equal(first.texture.key, second.texture.key);
      assert.notEqual(first.frame.name, second.frame.name);
      assert.equal(scene.generated.size, 1);
      assert.equal([...scene.generated.values()][0].frames.size, 52);
      const atlas = [...scene.generated.values()][0];
      assert.equal(atlas.frames.get(0).v0, 0, 'ImageBitmap ignores WebGL upload flip and needs upright frame UVs');
      assert.ok(Math.abs(atlas.frames.get(0).v1 - workers[0].jobs[0].options.height / bitmap.height) < 1e-12);
      assert.deepEqual([first.tint, first.flipX, first.originX, first.originY, first.scaleX, first.scaleY],
        [0x88aaee, true, 0.5, 0.9, 0.5, 0.5]);
      a.update(first, { ...quiet, moving: true, phase: Math.PI / 2 });
      assert.equal(first.changes.length, 1, 'same animation frame does not rebind texture');
      a.destroy();
      assert.equal(bitmap.closed, false, 'one remaining actor owns the shared atlas');
      b.destroy();
      assert.equal(bitmap.closed, false, 'short lived actor clones retain a cache grace period');
      scene.events.emit('shutdown');
      assert.equal(bitmap.closed, true);
      assert.equal(scene.generated.size, 0);
      assert.equal(workers[0].terminated, true);
      assert.equal(a.update(first, quiet), null);
      assert.ok(scene.textures.exists('mob/huyetLang'), 'the asset loader retains its source image');
    } finally { scene.events.emit('shutdown'); }
  });
});

test('scene shutdown closes a bitmap clone that finishes after cancellation', async () => {
  await workerFixture(async ({ workers, clones, tick }) => {
    const scene = mockScene(), sprite = mockSprite();
    const animator = createMonsterAnimator(scene, 'mob/huyetLang', { id: 'huyetLang' });
    animator.update(sprite, quiet);
    scene.events.emit('shutdown');
    await tick();
    assert.equal(workers[0].terminated, true);
    assert.equal(clones[0].bitmap.closed, true);
    assert.equal(workers[0].jobs.length, 0);
    assert.equal(scene.generated.size, 0);
  });
});

test('worker failure preserves the original sprite and stops subsequent generation', async () => {
  await workerFixture(async ({ workers, tick }) => {
    const scene = mockScene(), sprite = mockSprite();
    const animator = createMonsterAnimator(scene, 'mob/huyetLang', { id: 'huyetLang' });
    try {
      animator.update(sprite, quiet);
      await tick();
      workers[0].onerror({ preventDefault() {} });
      assert.equal(animator.update(sprite, { ...quiet, attack: 0.5 }), null);
      assert.equal(sprite.texture.key, 'mob/huyetLang');
      assert.equal(sprite.changes.length, 0);
      assert.equal(workers[0].terminated, true);
      assert.equal(scene.generated.size, 0);
    } finally { scene.events.emit('shutdown'); }
  });
});

test('many active creature types use a bounded atlas cache and clone only the active job', async () => {
  await workerFixture(async ({ workers, clones, tick }) => {
    const scene = mockScene();
    const actors = Array.from({ length: 20 }, (_, index) => {
      const key = `mob/testCreature${index}`;
      scene.sourceKeys.add(key);
      return { sprite: mockSprite(), animator: createMonsterAnimator(scene, key, { id: key.slice(4) }) };
    });
    try {
      for (const actor of actors) actor.animator.update(actor.sprite, quiet);
      await tick();
      assert.equal(clones.length, 1, 'queued assets retain no extra full-size bitmap copies');
      for (let completed = 0; completed < actors.length; completed++) {
        workers[0].complete();
        for (const actor of actors) actor.animator.update(actor.sprite, quiet);
        await tick();
        const estimatedBytes = [...scene.generated.values()]
          .reduce((sum, texture) => sum + texture.image.width * texture.image.height * 8, 0);
        assert.ok(estimatedBytes <= 48 * 1024 * 1024, `generated cache used ${estimatedBytes} bytes`);
      }
      assert.equal(scene.generated.size, 20);
      assert.equal(workers.length, 1);
      assert.equal(clones.length, 20);
      for (const actor of actors) assert.match(actor.sprite.texture.key, /^motion\/monster\//);
    } finally { scene.events.emit('shutdown'); }
    assert.equal(scene.generated.size, 0);
  });
});

test('a stale worker response closes its transferred atlas after scene shutdown', async () => {
  await workerFixture(async ({ workers, tick }) => {
    const scene = mockScene(), sprite = mockSprite();
    const animator = createMonsterAnimator(scene, 'mob/huyetLang', { id: 'huyetLang' });
    animator.update(sprite, quiet);
    await tick();
    const receive = workers[0].onmessage;
    scene.events.emit('shutdown');
    const stale = { closed: false, close() { this.closed = true; } };
    receive({ data: { id: workers[0].jobs[0].id, bitmap: stale } });
    assert.equal(stale.closed, true);
    assert.equal(scene.generated.size, 0);
  });
});

test('staggered actor releases eventually free every inactive atlas after its grace period', async (context) => {
  const originalPerformance = Object.getOwnPropertyDescriptor(globalThis, 'performance');
  let now = 0;
  context.mock.timers.enable({ apis: ['setTimeout'] });
  Object.defineProperty(globalThis, 'performance', { configurable: true, value: { now: () => now } });
  try {
    await workerFixture(async ({ workers, tick }) => {
      const scene = mockScene();scene.sourceKeys.add('mob/linhTho');
      const a = createMonsterAnimator(scene, 'mob/huyetLang', { id: 'huyetLang' });
      const b = createMonsterAnimator(scene, 'mob/linhTho', { id: 'linhTho' });
      try {
        a.update(mockSprite(), quiet);b.update(mockSprite(), quiet);
        await tick();workers[0].complete();await tick();workers[0].complete();
        assert.equal(scene.generated.size, 2);
        a.destroy();
        now = 1000;context.mock.timers.tick(1000);
        b.destroy();
        now = 2010;context.mock.timers.tick(1010);
        assert.equal(scene.generated.size, 1, 'recently released atlas keeps its own grace');
        now = 4020;context.mock.timers.tick(2010);
        assert.equal(scene.generated.size, 0, 'later release is eventually collected without another actor update');
      } finally { scene.events.emit('shutdown'); }
    });
  } finally {
    if (originalPerformance) Object.defineProperty(globalThis, 'performance', originalPerformance);
    else delete globalThis.performance;
    context.mock.timers.reset();
  }
});
