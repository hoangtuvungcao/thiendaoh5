import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const tick = () => new Promise((resolve) => setImmediate(resolve));
const castSource = readFileSync(new URL('../src/game/engine/cast.js', import.meta.url), 'utf8');
const textureSource = readFileSync(new URL('../src/game/engine/tex.js', import.meta.url), 'utf8');
const safeRemoveStart = textureSource.indexOf('function N(e2, t2) {');
const safeRemoveEnd = textureSource.indexOf('\nfunction P(', safeRemoveStart);
assert.ok(safeRemoveStart > 0 && safeRemoveEnd > safeRemoveStart);

function fixture({ calm = true, deferredDecode = false, deferredWorker = false, workerFallback = false } = {}) {
  const flushers = new Set(), textures = new Map(), images = new Map();
  const decodes = [], renders = [], products = [], uploads = [], removed = [], tweenList = [], canvases = [];
  const sects = Object.fromEntries(['a', 'b', 'c', 'd', 'e', 'f'].map((id) => [id, { colors: { accent: '#ffc000' } }]));
  let rendererDestroyed = 0;

  class Bitmap {
    closes = 0;
    constructor(name) { this.name = name; }
    close() { this.closes++; }
  }
  const canvasContext = () => ({ drawImage() {}, fillRect() {}, createLinearGradient: () => ({ addColorStop() {} }) });
  const scene = { children: { list: [] }, game: { loop: { frame: 0 }, scene: { scenes: [] } } };
  scene.game.scene.scenes.push(scene);
  function detach(object) {
    const list = object.parent?.list ?? scene.children.list;
    const index = list.indexOf(object);
    if (index >= 0) list.splice(index, 1);
  }
  class DisplayObject {
    active = true;
    alpha = 1;
    x = 0;
    y = 0;
    constructor(key) {
      if (key) this.texture = { key };
      else this.list = [];
      scene.children.list.push(this);
    }
    setDepth(value) { this.depth = value; return this; }
    setAlpha(value) { this.alpha = value; return this; }
    setX(value) { this.x = value; return this; }
    setOrigin() { return this; }
    setScale(value) { this.scale = value; return this; }
    setPosition(x, y) { this.x = x; this.y = y; return this; }
    add(objects) {
      for (const object of objects) { detach(object); object.parent = this; this.list.push(object); }
      return this;
    }
    bringToTop(object) { detach(object); this.list.push(object); return this; }
    destroy() {
      if (!this.active) return;
      this.active = false;
      for (const object of this.list?.slice() ?? []) object.destroy();
      detach(this);
    }
  }
  scene.add = { container: () => new DisplayObject(), image: (x, y, key) => new DisplayObject(key) };
  scene.textures = {
    exists: (key) => textures.has(key),
    addImage(key, image) { textures.set(key, image); },
    remove(key) { removed.push(key); textures.delete(key); },
  };
  scene.tweens = {
    add(config) {
      const tween = { ...config, removed: false, remove() { this.removed = true; } };
      tweenList.push(tween);
      return tween;
    },
    killTweensOf(targets) {
      for (const tween of tweenList) if ([targets].flat().includes(tween.targets)) tween.removed = true;
    },
  };
  scene.time = { delayedCall(delay, callback) { callback(); } };
  function image(url) {
    if (!images.has(url)) {
      const value = new EventEmitter();
      Object.assign(value, { complete: true, naturalWidth: 100, naturalHeight: 160,
        addEventListener(event, callback, options) { options?.once ? this.once(event, callback) : this.on(event, callback); },
        removeEventListener(event, callback) { this.off(event, callback); },
      });
      images.set(url, value);
    }
    return images.get(url);
  }
  const renderer = {
    render(source, options) {
      const request = { source, options, settled: false };
      renders.push(request);
      return new Promise((resolve) => {
        request.resolve = (value) => { request.settled = true; resolve(value); };
        if (!deferredWorker) {
          if (workerFallback) return request.resolve(null);
          const layers = { front: new Bitmap('front'), back: new Bitmap('back') };
          products.push(layers);
          request.resolve(layers);
        }
      });
    },
    destroy() {
      rendererDestroyed++;
      for (const request of renders) if (!request.settled) request.resolve(null);
    },
  };
  const context = {
    constrainedDevice: false, ImageBitmap: Bitmap,
    createPortraitLayerRenderer: () => renderer,
    e: sects, t: (key) => key, n: () => true, o: () => calm,
    c: { navy900: '#172040' }, u: (color, alpha) => `${color}:${alpha}`,
    l: (entry) => flushers.add(entry), d: image, f: (image) => image.complete,
    r(url, width, height) {
      const bitmap = new Bitmap(url);
      const request = { url, width, height, bitmap };
      decodes.push(request);
      return new Promise((resolve) => {
        request.resolve = () => resolve(bitmap);
        if (!deferredDecode) request.resolve();
      });
    },
    a(scene, key, width, height, draw) {
      draw(canvasContext());
      uploads.push({ key, width, height, frame: scene.game.loop.frame });
      textures.set(key, { width, height });
      return true;
    },
    document: { createElement() {
      const canvas = { width: 0, height: 0, getContext: canvasContext };
      canvases.push(canvas);
      return canvas;
    } },
  };
  vm.runInNewContext(textureSource.slice(safeRemoveStart, safeRemoveEnd) + '\nglobalThis.i = N;', context);
  const start = castSource.indexOf('\ns();') + '\ns();'.length;
  const end = castSource.lastIndexOf('\nexport {');
  assert.ok(start > 0 && end > start);
  vm.runInNewContext(castSource.slice(start, end) + '\nglobalThis.PortraitCast = m;', context);
  const cast = new context.PortraitCast(scene, 10);
  cast.place({ x: 0, y: 0, w: 240, h: 160, hb: 0.7, hf: 1, bx: 0.3, fx: 0.6 }, 1);

  function frame() {
    scene.game.loop.frame++;
    for (const entry of flushers) if (entry.flushPend()) flushers.delete(entry);
  }
  function completeFades() {
    for (const tween of tweenList.slice()) {
      if (tween.removed || !tween.onComplete) continue;
      tween.removed = true;
      tween.onComplete();
    }
  }
  async function drain() {
    await tick();
    for (let count = 0; count < 32 && flushers.size; count++) frame();
    await tick();
  }
  return { cast, scene, decodes, renders, products, uploads, removed, textures, flushers,
    images, tweenList, canvases, Bitmap, frame, drain, completeFades, get rendererDestroyed() { return rendererDestroyed; } };
}

test('an already-loaded portrait can be selected directly without prepare', async () => {
  const f = fixture();
  f.cast.set('a', 'nam');
  await f.drain();
  assert.equal(f.cast.vis?.sect, 'a');
  assert.equal(f.cast.cur.pts.length, 2);
  assert.equal(f.decodes.length, 2);
  assert.equal(f.uploads.length, 4);
});

test('prepare and selection share one decode/worker job per portrait and revisit reuses textures', async () => {
  const f = fixture({ deferredDecode: true });
  f.cast.prepare('a');
  f.cast.set('a', 'nam');
  assert.equal(f.decodes.length, 2);
  for (const request of f.decodes) request.resolve();
  await f.drain();
  assert.equal(f.renders.length, 2);
  assert.equal(f.uploads.length, 4);
  f.cast.set('b', 'nu');
  for (const request of f.decodes.slice(2)) request.resolve();
  await f.drain();
  assert.equal(f.cast.vis.sect, 'b');
  const uploads = f.uploads.length, decodes = f.decodes.length;
  f.cast.set('a', 'nu');
  await f.drain();
  assert.equal(f.cast.vis.sect, 'a');
  assert.equal(f.cast.cur.pts.length, 2);
  assert.equal(f.uploads.length, uploads);
  assert.equal(f.decodes.length, decodes);
  assert.equal(f.cast.textureJobs.size, 0);
  assert.ok(f.products.every((pair) => pair.front.closes === 1 && pair.back.closes === 1));
  assert.equal(new Set(f.uploads.map((entry) => entry.frame)).size, f.uploads.length,
    'front/back GPU uploads are paced at one per frame across both genders');
});

test('LRU eviction respects the count and byte limits while preserving the visible portrait', async () => {
  const f = fixture();
  for (const sect of ['a', 'b', 'c', 'd', 'e']) {
    f.cast.prepare(sect);
    f.cast.set(sect, 'nam');
    await f.drain();
    assert.ok(f.cast.textureCache.size <= 6);
  }
  assert.ok(f.removed.some((key) => key.includes('-a-')));
  const visible = [...f.cast.textureCache.keys()].filter((key) => key.includes('-e-'));
  assert.equal(visible.length, 2);
  f.cast.cacheBudget = 1;
  f.cast.prep = null;
  f.cast.trimCache();
  assert.equal(f.cast.textureCache.size, 2, 'live textures remain pinned even if they exceed the budget');
  assert.ok(visible.every((key) => f.textures.has(`${key}:front`) && f.textures.has(`${key}:back`)));
  const bytes = [...f.cast.textureCache.values()].reduce((sum, entry) => sum + entry.bytes, 0);
  assert.equal(f.cast.cacheBytes, bytes);
});

test('fading portraits pin their textures until the fade finishes', async () => {
  const f = fixture({ calm: false });
  f.cast.set('a', 'nam');
  await f.drain();
  const first = f.cast.vis;
  f.cast.cacheBudget = 1;
  f.cast.set('b', 'nam');
  await f.drain();
  assert.equal(f.cast.vis.sect, 'b');
  assert.equal(first.c.active, true);
  assert.ok(f.textures.has('cast:create/portrait-a-nam:front'));
  f.completeFades();
  assert.equal(first.c.active, false);
  assert.ok(!f.textures.has('cast:create/portrait-a-nam:front'));
  assert.ok(f.textures.has('cast:create/portrait-b-nam:front'));
  assert.equal(f.cast.textureCache.size, 2);
});

test('fast switching discards stale decoded portraits and closes their source bitmaps', async () => {
  const f = fixture({ deferredDecode: true });
  f.cast.set('a', 'nam');
  const first = f.cast.cur;
  f.cast.set('b', 'nu');
  for (const request of f.decodes.slice(0, 2)) request.resolve();
  await f.drain();
  assert.equal(first.alive, false);
  assert.equal(f.renders.length, 0);
  assert.ok(f.decodes.slice(0, 2).every((request) => request.bitmap.closes === 1));
  for (const request of f.decodes.slice(2)) request.resolve();
  await f.drain();
  assert.equal(f.cast.vis.sect, 'b');
  assert.ok(f.uploads.every((entry) => entry.key.includes('-b-')));
  assert.equal(f.cast.textureJobs.size, 0);
});

test('a stale worker completion releases both layers without replacing the new selection', async () => {
  const f = fixture({ deferredWorker: true });
  f.cast.set('a', 'nam');
  await tick();
  assert.equal(f.renders.length, 2);
  f.cast.set('b', 'nu');
  await tick();
  const stale = f.renders.slice(0, 2).map((request) => {
    const pair = { front: new f.Bitmap('stale-front'), back: new f.Bitmap('stale-back') };
    request.resolve(pair);
    return pair;
  });
  await f.drain();
  assert.ok(stale.every((pair) => pair.front.closes === 1 && pair.back.closes === 1));
  assert.equal(f.uploads.length, 0);
  for (const request of f.renders.slice(2)) request.resolve({
    front: new f.Bitmap('current-front'), back: new f.Bitmap('current-back'),
  });
  await f.drain();
  assert.equal(f.cast.vis.sect, 'b');
  assert.ok(f.uploads.every((entry) => entry.key.includes('-b-')));
  assert.equal(f.cast.textureJobs.size, 0);
});

test('a worker-null result keeps the canvas fallback and releases its temporary canvases', async () => {
  const f = fixture({ workerFallback: true });
  f.cast.set('a', 'nam');
  await f.drain();
  assert.equal(f.cast.vis.sect, 'a');
  assert.equal(f.uploads.length, 4);
  assert.equal(f.products.length, 0);
  assert.equal(f.canvases.length, 4, 'each gender uses a source-fade canvas and a temporary glow canvas');
  assert.ok(f.canvases.every((canvas) => canvas.width === 0 && canvas.height === 0));
  assert.ok(f.decodes.every((request) => request.bitmap.closes === 1));
});

test('destroy during a fade destroys every group and removes its cached textures', async () => {
  const f = fixture({ calm: false });
  f.cast.set('a', 'nam');
  await f.drain();
  const first = f.cast.vis;
  f.cast.set('b', 'nam');
  await f.drain();
  f.cast.destroy();
  assert.equal(first.c.active, false);
  assert.equal(f.scene.children.list.length, 0);
  assert.equal(f.textures.size, 0);
  assert.equal(f.cast.textureCache.size, 0);
  assert.equal(f.cast.cacheBytes, 0);
  assert.equal(f.rendererDestroyed, 1);
  f.completeFades();
  assert.equal(f.textures.size, 0);
});

test('destroy between front/back uploads removes partial textures and closes worker outputs', async () => {
  const f = fixture();
  f.cast.set('a', 'nam');
  await tick();
  f.frame();
  assert.equal(f.textures.size, 1);
  f.cast.destroy();
  assert.equal(f.textures.size, 0);
  assert.equal(f.cast.textureJobs.size, 0);
  assert.ok(f.products.every((pair) => pair.front.closes === 1 && pair.back.closes === 1));
  await f.drain();
  assert.equal(f.textures.size, 0);
  assert.equal(f.flushers.size, 0);
});

test('destroy while the worker is pending settles jobs and releases decoded bitmaps', async () => {
  const f = fixture({ deferredWorker: true });
  f.cast.set('a', 'nam');
  await tick();
  assert.equal(f.renders.length, 2);
  f.cast.destroy();
  await f.drain();
  assert.equal(f.cast.textureJobs.size, 0);
  assert.equal(f.uploads.length, 0);
  assert.ok(f.decodes.every((request) => request.bitmap.closes === 1));
  assert.equal(f.scene.children.list.length, 0);
});

test('destroy removes pending image listeners and allows no late portrait recreation', async () => {
  const f = fixture();
  const waiting = new EventEmitter();
  Object.assign(waiting, { complete: false, naturalWidth: 100, naturalHeight: 160,
    addEventListener(event, callback) { this.on(event, callback); },
    removeEventListener(event, callback) { this.off(event, callback); },
  });
  f.images.set('create/portrait-a-nam', waiting);
  f.cast.set('a', 'nam');
  assert.equal(waiting.listenerCount('load'), 1);
  f.cast.destroy();
  waiting.emit('load');
  await f.drain();
  assert.equal(waiting.listenerCount('load'), 0);
  assert.equal(waiting.listenerCount('error'), 0);
  assert.equal(f.textures.size, 0);
  assert.equal(f.scene.children.list.length, 0);
});
