import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// Exercise the actual active actor/FX classes without booting their browser UI
// imports. Sprite/timer doubles expose animation behavior rather than pixels.
const source = readFileSync(new URL('../src/game/data/liveHero.js', import.meta.url), 'utf8');
const actorStart = source.indexOf('Mn = class {');
const actorEnd = source.indexOf('\n};\nfunction Nn(', actorStart);
const fxStart = source.indexOf('Qr = class e2 {');
const fxEnd = source.indexOf('\n}, $r = te,', fxStart);
assert.ok(actorStart > 0 && actorEnd > actorStart && fxStart > actorEnd && fxEnd > fxStart);
const context = {
  performance: { now: () => 1000 },
  At: class {}, he: {}, A: (key) => key, N: () => true,
  De: new Map(), Se: () => false, Kr: () => '',
};
vm.runInNewContext(
  `globalThis.Actor = ${source.slice(actorStart + 'Mn = '.length, actorEnd + 2)};\n` +
  `globalThis.Fx = ${source.slice(fxStart + 'Qr = '.length, fxEnd + 2)};`,
  context,
);
const { Actor, Fx } = context;

test('monster skill fallback keeps the original creature definition when its displayed atlas changes', () => {
  const monster = { id: 'huyetLang', projectile: 'flame' };
  context.v = { huyetLang: monster };
  const fx = Object.assign(Object.create(Fx.prototype), {
    v() { return { kind: 'monster', idleTex: 'mob/huyetLang', spr: { texture: { key: 'motion/monster/test' } } }; },
  });
  assert.equal(fx.monsterDefinition({ from: 'wolf' }), monster);
});

function actor(overrides = {}) {
  return Object.assign(Object.create(Actor.prototype), {
    id: 'actor', x: 0, y: 0, bodyH: 64, maxHp: 1000, hp: 1000,
    attackUntil: 0, castUntil: 0, attackMs: 300, freezeUntil: 0,
    punchAt: -Infinity, punchK: 0, lastAtkAt: -Infinity,
    self: false, moving: false, warmExtras() {}, faceTowards() {},
    flash() {}, hurt() {},
  }, overrides);
}

test('repeated impact feedback does not pause, rewind, or lengthen a running attack', () => {
  const view = actor();
  view.attack(1000, 2, 3, { ms: 340, heavy: true, row: 2 });
  const before = view.attackK(1100);
  for (let now = 1100; now <= 1200; now += 20) view.impact(now, 0.4);
  assert.equal(view.attackUntil, 1340);
  assert.ok(view.attackK(1200) > before, 'the original attack clock advances through impacts');
  assert.equal(view.attackK(1340), -1);
  assert.equal(view.punchAt, 1200);
  assert.equal(view.punchK, 0.4);
  assert.equal(view.freezeUntil, 0);
});

test('local movement and the local attacker keep their original impact behavior', () => {
  for (const overrides of [{ self: true }, { moving: true }, { attackUntil: 900 }]) {
    const view = actor({ attackUntil: 1300, ...overrides });
    view.impact(1100, 0.4);
    assert.equal(view.punchAt, -Infinity);
    assert.equal(view.attackUntil, overrides.attackUntil ?? 1300);
  }
});

test('critical hits keep strong feedback and exact server damage without freezing the victim', () => {
  const attacker = actor({ id: 'self', self: true });
  const target = actor({ id: 'mob' });
  const views = new Map([['self', attacker], ['mob', target]]);
  const fx = new Fx({ time: { now: 1100 } }, () => views, () => null);
  const numbers = [];
  fx.grammarOn = false;
  fx.burst = fx.ring = () => {};
  fx.anim = () => true;
  fx.number = (...args) => numbers.push(args);
  attacker.attack(1000, 0, 0);
  fx.hit({ from: 'self', to: 'mob', dmg: 123, crit: true }, 'self');
  assert.equal(target.freezeUntil, 0);
  assert.deepEqual([target.punchAt, target.punchK], [1100, 1]);
  assert.deepEqual([attacker.attackUntil, target.hp], [1300, 1000]);
  assert.equal(numbers[0][1], '123');
  assert.equal(numbers[0][2], 'crit');
  target.punchAt = -Infinity;
  fx.hit({ from: 'self', to: 'mob', dmg: 5, dot: true }, 'self');
  assert.equal(target.punchAt, -Infinity, 'damage over time does not add impact recoil');
});

test('explicit special-move freezes remain available independently of ordinary hit feedback', () => {
  const view = actor();
  view.freeze(1000, 120);
  assert.deepEqual([view.freezeUntil, view.punchAt], [1120, 1120]);
});

test('monster hits retain their artwork instead of replacing every pose with a full-body flash', () => {
  let mutations = 0, timers = 0;
  const view = actor({ kind: 'monster', flash: Actor.prototype.flash,
    spr: { setTint() { mutations++; return this; }, setTintMode() { mutations++; return this; } },
    scene: { time: { delayedCall() { timers++; } } },
  });
  for (let hit = 0; hit < 20; hit++) view.flash(hit % 2 === 0);
  assert.equal(mutations, 0);
  assert.equal(timers, 0);
  view.hurt = Actor.prototype.hurt;
  view.hurt(1100, true);
  assert.deepEqual([view.hurtUntil, view.hurtHeavy], [1360, true], 'the impact reaction remains available');
});

class Sprite extends EventEmitter {
  constructor(x, y, key, frame) {
    super();
    Object.assign(this, { x, y, texture: { key }, frame, height: 32,
      alpha: 1, active: true, rotation: 0, flipX: false, blendMode: 0 });
  }
  setOrigin() { return this; }
  setDepth(value) { this.depth = value; return this; }
  setRotation(value) { this.rotation = value; return this; }
  setFlipX(value) { this.flipX = value; return this; }
  setVisible(value) { this.visible = value; return this; }
  setScale(x, y = x) { this.scaleX = x; this.scaleY = y; return this; }
  setAlpha(value) { this.alpha = value; return this; }
  setFrame(value) { this.frame = value; return this; }
  setPosition(x, y) { this.x = x; this.y = y; return this; }
  setBlendMode(value) { this.blendMode = value; return this; }
  clearTint() { this.isTinted = false; return this; }
  setTint(value) { this.isTinted = true; this.tintTopLeft = value; return this; }
  destroy() { if (this.active) { this.active = false; this.emit('destroy'); } }
}

function animation() {
  const delayed = [], timers = [], sprites = [];
  const scene = {
    events: new EventEmitter(), game: { loop: { delta: 16 } },
    textures: { get: () => ({ frameTotal: 9 }), list: {} },
    time: { now: 1000,
      delayedCall(delay, callback) { delayed.push({ delay, callback }); },
      addEvent(config) { const timer = { ...config, paused: false }; timers.push(timer); return timer; },
    },
    tweens: { add: (config) => config },
    add: { sprite(...args) { const sprite = new Sprite(...args); sprites.push(sprite); return sprite; } },
  };
  const fx = new Fx(scene, () => new Map(), () => null);
  return { fx, scene, sprites, delayed, timers,
    start(options) {
      const scheduledAt = delayed.length;
      const sprite = fx.anim('hitAnim', 20, 30, options);
      delayed.splice(scheduledAt, 1)[0].callback();
      return sprite;
    },
  };
}

test('the existing FX update blends sprite frames smoothly without per-effect scene listeners', () => {
  const { fx, scene, sprites, timers, start } = animation();
  const main = start({ fps: 20, alpha: 0.8 });
  const overlay = sprites[1];
  assert.equal(scene.events.listenerCount('update'), 0);
  assert.equal(fx.frameBlends.size, 1);
  scene.time.now = 1025;
  fx.update();
  assert.equal(overlay.alpha, 0.4);
  assert.deepEqual([overlay.x, overlay.y, overlay.scaleX], [main.x, main.y, main.scaleX]);
  scene.time.now = 1050;
  timers[0].callback();
  fx.update();
  assert.deepEqual([main.frame, overlay.frame, overlay.alpha], [1, 2, 0]);
  main.destroy();
  assert.equal(fx.frameBlends.size, 0);
  assert.equal(overlay.active, false);
});

test('paused peaks retain their frame and concurrent effects clean up their shared blend registry', () => {
  const { fx, scene, sprites, timers, start } = animation();
  start({ fps: 20, peakMs: 100, peakAt: 1 });
  scene.time.now = 1050;
  timers[0].callback();
  assert.equal(timers[0].paused, true);
  scene.time.now = 1075;
  fx.update();
  assert.equal(sprites[1].alpha, 0, 'intentional peak holds do not blend into the next frame');
  for (let index = 0; index < 100; index++) start({ fps: 20 });
  assert.equal(scene.events.listenerCount('update'), 0);
  assert.equal(fx.frameBlends.size, 101);
  fx.update();
  for (const sprite of sprites.slice()) sprite.destroy();
  assert.equal(fx.frameBlends.size, 0);
  assert.equal(scene.events.listenerCount('update'), 0);
  start();
  fx.destroy();
  assert.equal(fx.frameBlends.size, 0);
});
