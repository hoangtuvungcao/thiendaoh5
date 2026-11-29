import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// Run the active renderer with display doubles; its browser imports are not
// needed to exercise packet interpolation and distance-driven sprite frames.
const source = readFileSync(new URL('../src/game/data/liveHero.js', import.meta.url), 'utf8');
const assets = readFileSync(new URL('../src/game/core/assets.js', import.meta.url), 'utf8');
const actorStart = source.indexOf('Mn = class {');
const actorEnd = source.indexOf('\n};\nfunction Nn(', actorStart);
const gaitStart = source.indexOf('var lt = ');
const gaitEnd = source.indexOf('var _t = ', gaitStart);
const timingStart = source.indexOf('}, rn = ') + 3;
const timingEnd = source.indexOf(', Sn = ', timingStart);
const framesStart = assets.indexOf('var xe = ');
const framesEnd = assets.indexOf(', P = ', framesStart);
assert.ok(actorStart > 0 && actorEnd > actorStart && gaitStart > 0 && gaitEnd > gaitStart);
assert.ok(timingStart > 3 && timingEnd > timingStart && framesStart > 0 && framesEnd > framesStart);
const context = { ie: { calm: false }, Cn() {} };
vm.runInNewContext(
  `${assets.slice(framesStart, framesEnd)};\n` +
  'var Be = we, We = Te, Fe = Ee, Pe = Oe, He = Ae, Ae = je, Ke = Me, ze = Ce;\n' +
  `${source.slice(gaitStart, gaitEnd)}\n` +
  `var ${source.slice(timingStart, timingEnd)};\n` +
  `globalThis.Actor = ${source.slice(actorStart + 'Mn = '.length, actorEnd + 2)};`,
  context,
);
const { Actor, R } = context;

function display() {
  return {
    x: 0, y: 0, depth: 0, visible: true, frame: { name: 0 },
    setPosition(x, y) { this.x = x; this.y = y; return this; },
    setDepth(value) { this.depth = value; return this; },
    setVisible(value) { this.visible = value; return this; },
    setFlipX(value) { this.flipX = value; return this; },
    setAlpha(value) { this.alpha = value; return this; },
    setAngle(value) { this.angle = value; return this; },
    setScale(x, y = x) { this.scaleX = x; this.scaleY = y; return this; },
    setY(value) { this.y = value; return this; },
    setFrame(value) { this.frame.name = value; return this; },
  };
}

function actor(overrides = {}) {
  return Object.assign(Object.create(Actor.prototype), {
    id: 'actor', kind: 'player', local: true, self: true,
    x: 0, y: 0, ox: 0, oy: 0, px: NaN, py: NaN,
    motionX: NaN, motionY: NaN, buf: [], phase: 0, mv: 0,
    gait: R.sprint, baseScale: 1, dir: 'down', flip: false,
    moving: false, lastMoveAt: -1e9, speedPx: 0,
    attackUntil: 0, castUntil: 0, aimedAt: 0, freezeUntil: 0,
    dead: false, realmHidden: false, realmObjs: [], ghost: false,
    dimMs: 0, plateA: 1, lift: 0, perch: 0, onStage: true,
    scene: { cameras: { main: { worldView: { x: -1000, y: -1000, right: 1000, bottom: 1000 } } },
      game: { loop: { frame: 1 } } },
    c: display(), animate() {}, drawBar() {}, clearCosmeticParticles() {},
  }, overrides);
}

function animatedActor(overrides = {}) {
  return actor({
    animate: Actor.prototype.animate,
    spr: display(), shadow: display(), frames: true,
    idleTex: 'char/test', animTex: 'anim/test', walkTex: 'walk/test',
    shrink: 1, texK: 1, artK: 1, fade: 1, seed: 0,
    shadowSX: 1, shadowSY: 1, prevAir: 0, bodyH: 64,
    airAt: -1e9, airMs: 1, punchAt: -1e9,
    hurtUntil: 0, surgeUntil: 0, bowAt: -1e9, bowMs: 0,
    extra() { return null; }, vert() { return null; }, guarding() { return false; },
    measureBody() {},
    useTex(key, frame) { this.rendered = { key, frame }; },
    ...overrides,
  });
}

test('position samples retain stops, reject invalid/stale data, and keep a bounded buffer', () => {
  const view = actor();
  for (let time = 0; time <= 1600; time += 80) view.push(1, 2, time);
  assert.equal(view.buf.length, 12);
  assert.equal(view.buf.at(-1).t, 1600);
  view.push(3, 4, 1600);
  assert.deepEqual([view.buf.at(-1).x, view.buf.at(-1).y], [96, 128]);
  view.push(99, 99, 1599);
  view.push(NaN, 2, 1680);
  view.push(1, Infinity, 1680);
  view.push(1, 2, NaN);
  assert.deepEqual([view.buf.length, view.buf.at(-1).t, view.buf.at(-1).x], [12, 1600, 96]);
  view.push(3, 4, 3000);
  assert.equal(view.buf.length, 12, 'a packet gap cannot grow the buffer past its limit');
});

test('players, automatic self movement, monsters and bosses use the same render timeline', () => {
  for (const options of [{ kind: 'player' }, { kind: 'player', self: true },
    { kind: 'player', motionAt: 180 }, { kind: 'monster' }, { kind: 'monster', boss: true }]) {
    const view = actor({ local: false, self: false, ...options });
    for (let time = 0; time <= 240; time += 80) view.push(time / 320, 0, time);
    view.update(180, 16);
    assert.equal(view.x, 8);
    view.update(340, 160);
    assert.equal(view.x, 24);
    view.update(500, 160);
    assert.equal(view.x, 24);
    assert.equal(view.moving, false);
    assert.equal(view.speedPx, 0, 'holding the final sample has no easing tail');
  }
});

test('an idle sample keeps the actor still until its next movement segment', () => {
  const view = actor({ local: false });
  view.push(0, 0, 0);
  view.push(1, 0, 80);
  view.push(1, 0, 160);
  view.push(1.5, 0, 240);
  view.update(220, 16);
  assert.equal(view.x, 32);
  view.update(240, 20);
  assert.equal(view.x, 32);
  assert.equal(view.moving, false);
  view.update(300, 60);
  assert.equal(view.x, 40);
});

test('walking covers the same sprite cycle for equal travel at 30 and 60 fps', () => {
  for (const fps of [30, 60]) {
    const view = actor();
    view.update(0, 0);
    for (let frame = 1; frame <= fps; frame++) {
      view.x = R.sprint.stride * frame / fps;
      view.update(frame * 1000 / fps, 1000 / fps);
    }
    assert.ok(Math.abs(view.phase - Math.PI * 2) < 1e-10);
    assert.equal(view.dir, 'side');
    assert.equal(view.flip, false);
    const phase = view.phase;
    view.update(1100, 100);
    assert.equal(view.moving, false);
    assert.equal(view.phase, phase, 'stopping does not continue playing steps');
    view.x += R.sprint.stride / 8;
    view.update(1200, 100);
    assert.ok(Math.abs(view.phase - phase - Math.PI / 4) < 1e-10,
      'resuming preserves the distance cycle');
  }
});

test('walking uses all eight directional frames and returns to a stable idle pose', () => {
  for (const [dir, base, dx, dy] of [['down', 0, 0, 1], ['up', 8, 0, -1], ['side', 16, 1, 0]]) {
    const view = animatedActor({ dir });
    view.update(0, 0);
    const frames = new Set();
    for (let step = 1; step <= 8; step++) {
      view.x += dx * R.sprint.stride / 8;
      view.y += dy * R.sprint.stride / 8;
      view.update(step * 80, 80);
      assert.equal(view.rendered.key, 'walk/test');
      frames.add(view.rendered.frame);
    }
    assert.deepEqual([...frames].sort((a, b) => a - b), Array.from({ length: 8 }, (_, frame) => base + frame));
    view.update(720, 80);
    const idle = { ...view.rendered };
    assert.equal(idle.key, 'anim/test');
    view.update(800, 80);
    assert.deepEqual(view.rendered, idle);
  }
});

test('characters without the optional walk sheet retain their four-frame fallback', () => {
  const view = animatedActor({ walkTex: null, gait: R.hero, dir: 'side' });
  view.update(0, 0);
  const frames = new Set();
  for (let step = 1; step <= 4; step++) {
    view.x += R.hero.stride / 4;
    view.update(step * 100, 100);
    assert.equal(view.rendered.key, 'anim/test');
    frames.add(view.rendered.frame);
  }
  assert.deepEqual([...frames].sort((a, b) => a - b), [8, 9, 10, 11]);
});

test('correction glides settle visually without fake steps or reversed facing', () => {
  const view = actor({ x: 96, dir: 'side', flip: true, phase: 1.25 });
  view.update(0, 0);
  view.glide(2, 0);
  assert.equal(view.x + view.ox, 96, 'the correction starts at the previous visible position');
  for (let now = 16; now <= 320; now += 16) view.update(now, 16);
  assert.equal(view.phase, 1.25);
  assert.equal(view.moving, false);
  assert.equal(view.speedPx, 0);
  assert.equal(view.flip, true);
  assert.equal(view.ox, 0);
  assert.equal(view.c.x, 64);
});

test('real travel during a correction advances feet and mount heading in the travel direction', () => {
  const calls = [];
  const view = actor({ x: 64, dir: 'side', flip: false, ride: true,
    rideStep(...args) { calls.push(args); } });
  view.update(0, 0);
  view.glide(3, 0);
  const phase = view.phase;
  view.x += 4;
  view.update(16, 16);
  assert.equal(view.flip, false);
  assert.equal(view.moving, true);
  assert.ok(Math.abs(view.phase - phase - 4 / R.sprint.stride * Math.PI * 2) < 1e-10);
  assert.deepEqual(calls.at(-1).slice(2, 4), [4, 0]);
});

test('explicit teleports reset walking and discontinuities do not spin through gait frames', () => {
  const view = actor({ moving: true, mv: 1, phase: 2 });
  view.update(0, 0);
  view.snap(50, 50);
  view.update(16, 16);
  assert.equal(view.phase, 2);
  assert.equal(view.moving, false);
  assert.equal(view.mv, 0);
  view.x += 300;
  view.update(32, 16);
  assert.equal(view.phase, 2);
  assert.equal(view.moving, false);
});

test('stale attack aim yields to travel while active casts and recent aimed attacks keep facing', () => {
  for (const [options, facesTarget] of [
    [{ attackUntil: 1300, aimedAt: 0 }, false],
    [{ attackUntil: 1300, aimedAt: 990 }, true],
    [{ castUntil: 1300, aimedAt: 0 }, true],
  ]) {
    const view = actor({ aim: { x: -5, y: 0 }, ...options });
    view.update(980, 0);
    view.x += 4;
    view.update(1000, 20);
    assert.equal(view.dir, 'side');
    assert.equal(view.flip, facesTarget);
    if (options.castUntil) assert.equal(view.castUntil, 1300);
    else assert.equal(view.attackUntil, facesTarget ? 1300 : 1000);
  }
});

test('zero travel cannot change the last facing direction', () => {
  const view = actor({ dir: 'up', flip: true });
  view.face(0, 0);
  assert.equal(view.dir, 'up');
  assert.equal(view.flip, true);
});

test('casting and intentional freezes retain animation priority over walk frames', () => {
  const view = animatedActor({ moving: true, castUntil: 1500 });
  view.animate(1000);
  assert.equal(view.rendered.key, 'anim/test');
  assert.equal(view.rendered.frame, 14);
  view.frozen = true;
  view.animate(1100);
  assert.equal(view.rendered.frame, 14);
  view.frozen = false;
  view.freezeUntil = 1400;
  view.animate(1200);
  assert.equal(view.rendered.frame, 14);
});

test('articulated monsters pass travel and action clocks without changing their world position or source scale', () => {
  let sampled;
  const view = animatedActor({
    kind: 'monster', frames: false, animTex: null, walkTex: null,
    idleTex: 'mob/huyetLang', gait: R.run, moving: true, mv: 0.8,
    x: 100, y: 200, phase: 2.5, shrink: 2, artK: 1.25,
    attackUntil: 1200, attackMs: 400,
    monsterAnimator: { update(sprite, state) { sampled = state; sprite.texture = { key: 'motion/monster/test' }; return 2; } },
  });
  view.animate(1000);
  assert.equal(sampled.time, 1000);
  assert.equal(sampled.phase, 2.5);
  assert.equal(sampled.moving, true);
  assert.equal(sampled.attack, 0.5);
  assert.equal(sampled.cast, -1);
  assert.equal(view.texK, 2);
  assert.deepEqual([view.x, view.y, view.phase, view.bodyH, view.artK], [100, 200, 2.5, 64, 1.25]);
  assert(view.spr.scaleX > 1 && view.spr.scaleX < 1.5, 'atlas resolution is compensated using the source art scale');
  view.frozen = true;
  sampled = null;
  view.animate(1050);
  assert.equal(sampled, null, 'intentional freezes hold the last articulated pose');
});

test('reduced motion keeps monster idle poses still while travel and attacks remain active', () => {
  const view = animatedActor({
    kind: 'monster', frames: false, animTex: null, walkTex: null,
    idleTex: 'mob/hoangPhong', gait: R.buzz,
    monsterAnimator: { update() { return 1; } },
  });
  context.ie.calm = true;
  try {
    view.animate(1000);
    const pose = [view.spr.x, view.spr.y, view.spr.angle, view.spr.scaleX, view.spr.scaleY];
    view.animate(1500);
    assert.deepEqual([view.spr.x, view.spr.y, view.spr.angle, view.spr.scaleX, view.spr.scaleY], pose);
    view.moving = true;
    view.mv = 1;
    view.animate(1700);
    assert.notDeepEqual([view.spr.x, view.spr.y, view.spr.angle, view.spr.scaleX, view.spr.scaleY], pose);
  } finally {
    context.ie.calm = false;
  }
});
