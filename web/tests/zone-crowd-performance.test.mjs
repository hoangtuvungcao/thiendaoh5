import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

function fixture({ floor = false, lazy = false } = {}) {
  const source = readFileSync(new URL('../src/game/core/gameWorldController.js', import.meta.url), 'utf8');
  const start = source.indexOf('var _a = class {');
  const end = source.indexOf('}, va = class {', start);
  assert.ok(start >= 0 && end > start);
  const emitters = [], images = [], loads = [], removals = [];
  const view = { x: 0, y: 0, right: 640, bottom: 360, width: 640, height: 360,
    contains(x, y) { return x >= this.x && x <= this.right && y >= this.y && y <= this.bottom; } };
  function image() {
    const object = { width: 64, scale: 1, visible: true, destroyed: false };
    for (const method of ['setDepth', 'setAlpha', 'setScale', 'setPosition', 'setDisplaySize', 'setTint'])
      object[method] = () => object;
    object.setVisible = (visible) => { object.visible = visible; return object; };
    object.destroy = () => { object.destroyed = true; };
    images.push(object);
    return object;
  }
  const scene = { cameras: { main: { worldView: view, midPoint: { x: 320, y: 180 } } },
    add: { image,
      particles() {
        const object = { active: true, emitting: true, visible: true, paused: 0, resumed: 0, destroyed: false,
          setDepth() { return this; }, setVisible(value) { this.visible = value; return this; },
          pause() { this.active = false; this.paused++; return this; },
          resume() { this.active = true; this.resumed++; return this; },
          stop() { this.emitting = false; return this; }, start() { this.emitting = true; return this; },
          destroy() { this.destroyed = true; } };
        emitters.push(object);
        return object;
      } },
    textures: { exists: () => floor }, time: { delayedCall: (_ms, fn) => removals.push(fn) },
    tweens: { add() {} },
  };
  const context = { q: { Geom: { Circle: class Circle {} } }, Zr: value => value,
    ga: () => ({ floor: floor ? 'floor' : '', lazy, tex: 'particle', tint: [1] }),
    Lr: (_scene, key) => { loads.push(key); return true; }, mi: { lite: false }, M: { sfx() {} } };
  vm.runInNewContext(source.slice(start, end) + '}; globalThis.ZoneEffects = _a;', context);
  const effects = new context.ZoneEffects(scene);
  return { effects, scene, view, emitters, images, loads, removals,
    sync(zones, at = 1000) { effects.sync(zones.map(([id, zone]) => [id, { fx: 'fire', r: 2, ...zone }]), at); } };
}

test('a thousand distant zones allocate no particle emitters, floors or lazy assets', () => {
  const f = fixture({ floor: true, lazy: true });
  f.sync(Array.from({ length: 1000 }, (_, id) => [id, { x: 100 + id, y: 100 }]));
  assert.equal(f.effects.zones.size, 0);
  assert.equal(f.emitters.length, 0);
  assert.equal(f.images.length, 0);
  assert.equal(f.loads.length, 0);
});

test('leaving and returning to the viewport pauses and reuses existing particles and danger art', () => {
  const f = fixture({ floor: true });
  const zones = [['fire', { x: 5, y: 5, hostile: true }]];
  f.sync(zones);
  const native = f.effects.zones.get('fire'), emitter = native.e;
  assert.equal(native.floor.visible, true);
  assert.equal(native.danger.visible, true);
  Object.assign(f.view, { x: 4000, y: 4000, right: 4640, bottom: 4360 });
  f.sync(zones, 1100);
  assert.equal(emitter.active, false);
  assert.equal(emitter.visible, false);
  assert.equal(native.floor.visible, false);
  assert.equal(native.danger.visible, false);
  f.sync(zones, 1200);
  assert.equal(emitter.paused, 1, 'culling does not queue repeated pause operations');
  Object.assign(f.view, { x: 0, y: 0, right: 640, bottom: 360 });
  f.sync(zones, 1300);
  assert.equal(f.effects.zones.get('fire'), native);
  assert.equal(f.emitters.length, 1);
  assert.equal(emitter.resumed, 1);
  assert.equal(emitter.active, true);
  assert.equal(emitter.visible, true);
  assert.equal(native.floor.visible, true);
  assert.equal(native.danger.visible, true);
});

test('large hostile telegraphs remain visible when their origin is outside the camera', () => {
  const f = fixture();
  f.sync([['boss', { x: 30, y: 5, r: 12, hostile: true }], ['far', { x: 50, y: 5, r: 2 }]]);
  assert.equal(f.effects.zones.has('boss'), true);
  assert.equal(f.effects.zones.has('far'), false);
  assert.equal(f.effects.zones.get('boss').danger.visible, true);
});

test('an ended hidden zone still destroys its emitter without being recreated', () => {
  const f = fixture();
  f.sync([['fire', { x: 5, y: 5 }]]);
  const emitter = f.emitters[0];
  f.sync([['fire', { x: 100, y: 100 }]]);
  assert.equal(emitter.active, false);
  f.sync([]);
  assert.equal(f.effects.zones.size, 0);
  assert.equal(emitter.emitting, false);
  f.removals.forEach(fn => fn());
  assert.equal(emitter.destroyed, true);
});

test('hidden-to-visible transitions retain overlap and low-quality emission policies', () => {
  const f = fixture();
  const zones = [['a', { x: 5, y: 5 }], ['b', { x: 5, y: 5 }]];
  f.sync(zones);
  assert.equal(f.effects.zones.get('a').e.emitting, true);
  assert.equal(f.effects.zones.get('b').e.emitting, false);
  Object.assign(f.view, { x: 4000, y: 4000, right: 4640, bottom: 4360 });
  f.sync(zones);
  Object.assign(f.view, { x: 0, y: 0, right: 640, bottom: 360 });
  f.sync(zones);
  assert.equal(f.effects.zones.get('a').e.emitting, true);
  assert.equal(f.effects.zones.get('b').e.emitting, false);
});
