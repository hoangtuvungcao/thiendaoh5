import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { monsterSkillLayout, playMonsterSkillVisual, warmMonsterSkillVisual } from '../src/game/engine/monsterSkillRenderer.js';
import { MONSTER_SKILL_VISUALS, resolveMonsterSkillVisual } from '../src/game/engine/monsterSkillVisuals.js';

const sql = readFileSync(new URL('../../database.sql', import.meta.url), 'utf8').split('$h5_doc$');
const catalogIndex = sql.findIndex((part) => part.includes("VALUES ('tkl_full_maps_monsters_quests_npcs'"));
const monsters = JSON.parse(sql[catalogIndex + 1]).monsters;
const worldSource = readFileSync(new URL('../src/game/data/liveHero.js', import.meta.url), 'utf8');
const start = worldSource.indexOf('Qr = class e2 {');
const end = worldSource.indexOf('\n}, $r = te,', start);

function harness({ loaded = false } = {}) {
  const graphics = [], animations = [], lines = [], bursts = [], tweens = [], warmed = [];
  class Graphics {
    commands = [];
    active = true;
    x = 0;
    y = 0;
    scaleX = 1;
    scaleY = 1;
    constructor() { graphics.push(this); }
    setPosition(x, y) { this.x = x; this.y = y; return this; }
    setDepth(value) { this.depth = value; return this; }
    setAlpha(value) { this.alpha = value; return this; }
    setRotation(value) { this.rotation = value; return this; }
    setScale(x, y = x) { this.scaleX = x; this.scaleY = y; return this; }
    lineStyle(...args) { this.commands.push(['style', ...args]); return this; }
    beginPath() { this.commands.push(['begin']); return this; }
    moveTo(...args) { this.commands.push(['move', ...args]); return this; }
    lineTo(...args) { this.commands.push(['line', ...args]); return this; }
    closePath() { this.commands.push(['close']); return this; }
    strokePath() { this.commands.push(['stroke']); return this; }
    arc(...args) { this.commands.push(['arc', ...args]); return this; }
    destroy() { this.active = false; }
  }
  const fx = {
    s: { time: { now: 1000 }, add: { graphics: () => new Graphics() }, tweens: { add: (config) => tweens.push(config) } },
    has() { return loaded; },
    warmMonsterSkillArtwork(key) { warmed.push(key); return loaded; },
    anim(...args) { animations.push(args); return loaded; },
    hgLine(...args) { lines.push(args); return loaded; },
    burst(...args) { bursts.push(args); },
  };
  return { fx, graphics, animations, lines, bursts, tweens, warmed };
}

function event(monster, ability) {
  const def = monsters[monster].abilities.find((definition) => definition.id === ability);
  assert.ok(def, `${monster}/${ability} exists in the actual server catalog`);
  return { k: 'boom', from: 'boss', monster, ability, name: def.name,
    x: 10, y: 12, dir: 0, shape: def.shape, el: monsters[monster].element };
}

function realFx(views = new Map(), overrides = {}) {
  const context = {
    resolveMonsterSkillVisual, playMonsterSkillVisual, warmMonsterSkillVisual,
    v: monsters, te: {}, c: () => false, Pr: { player: 16, monster: 12 }, Xr: 100,
    B: { hide: false, lite: false },
    le: false, N: () => false,
    performance: { now: () => 1000 },
    ...overrides,
  };
  assert.ok(start > 0 && end > start);
  vm.runInNewContext(`globalThis.Fx = ${worldSource.slice(start + 'Qr = '.length, end + 2)};`, context);
  const fx = new context.Fx({ time: { now: 1000 } }, () => views, () => null);
  fx.full = () => true;
  return fx;
}

function warningHarness() {
  const images = [], timers = [], f = harness();
  class Image {
    active = true;
    tintTopLeft = 0xffffff;
    scaleX = 1;
    mutate(key, value) {
      assert.ok(this.active, 'removed warning images cannot be mutated by stale tween callbacks');
      this[key] = value;
      return this;
    }
    setOrigin(x, y) { return this.mutate('origin', [x, y]); }
    setRotation(value) { return this.mutate('rotation', value); }
    setScale(x, y = x) { this.mutate('scaleX', x); return this.mutate('scaleY', y); }
    setDepth(value) { return this.mutate('depth', value); }
    setAlpha(value) { return this.mutate('alpha', value); }
    setTint(value) { return this.mutate('tintTopLeft', value); }
    clearTint() { return this.setTint(0xffffff); }
    destroy() { assert.ok(this.active, 'warning cleanup is idempotent'); this.active = false; }
  }
  const caster = { kind: 'monster', x: 320, y: 384, castUntil: 0, spr: new Image(), attacks: 0,
    cast(now, ms) { this.castUntil = now + ms; },
    attack(now, x, y, { ms }) { this.attackUntil = now + ms; this.attacks++; } };
  caster.spr.texture = { key: 'mob/baoNhaTruVuong' };
  const fx = realFx(new Map([['boss', caster]]));
  fx.s = f.fx.s;
  fx.s.textures = { exists: () => true };
  fx.s.add.image = (x, y, texture) => {
    const image = new Image();
    Object.assign(image, { x, y, texture });
    images.push(image);
    return image;
  };
  fx.s.tweens.add = (config) => {
    const tween = { ...config, removed: false, remove() { this.removed = true; } };
    f.tweens.push(tween);
    return tween;
  };
  fx.s.time.delayedCall = (ms, callback) => {
    const timer = { ms, callback, removed: false,
      remove(dispatch) { assert.equal(dispatch, false); this.removed = true; } };
    timers.push(timer);
    return timer;
  };
  fx.has = f.fx.has;
  fx.burst = f.fx.burst;
  fx.callout = fx.sound = () => {};
  fx.floorCell = fx.offscreen = () => false;
  return { ...f, fx, caster, images, timers };
}

test('real monster impacts use distinct skill silhouettes while their art is loading', () => {
  const signatures = [];
  for (const [monster, ability] of [['baoNhaTruVuong', 'diaChan'], ['thuYeu', 'canTrien'],
    ['huyetMangVuong', 'docTri'], ['cuuViHo', 'meHon'], ['hanBangChanQuan', 'bangTru']]) {
    const e = event(monster, ability), f = harness();
    assert.equal(playMonsterSkillVisual(f.fx, e, resolveMonsterSkillVisual(e, monsters[monster])), true);
    assert.equal(f.graphics.length, 1);
    assert.equal(f.animations.length, 0);
    signatures.push(JSON.stringify(f.graphics[0].commands.map(([command, ...args]) => command === 'style' ? [command] : [command, ...args])));
    assert.equal(f.tweens.length, 1);
    f.tweens[0].onComplete();
    assert.equal(f.graphics[0].active, false);
  }
  assert.equal(new Set(signatures).size, signatures.length, 'shape changes with the actual ability, independently of color');
});

test('every registered skill profile can draw immediately without a browser canvas or loaded bitmap', () => {
  for (const profile of new Set(Object.values(MONSTER_SKILL_VISUALS))) {
    const f = harness();
    assert.equal(playMonsterSkillVisual(f.fx, { x: 1, y: 2, dir: 0, shape: { kind: 'circle', radius: 2 } }, profile), true, profile.anim);
    assert.equal(f.graphics.length, 1, profile.anim);
    assert.ok(f.graphics[0].commands.some(([command]) => command === 'stroke'), profile.anim);
  }
});

test('windup warms only the chosen animation and loaded directional attacks use the server line', () => {
  const e = event('baoNhaTruVuong', 'xungPhong'), profile = resolveMonsterSkillVisual(e, monsters[e.monster]);
  const f = harness({ loaded: true });
  warmMonsterSkillVisual(f.fx, profile);
  assert.deepEqual(f.warmed, [profile.anim]);
  playMonsterSkillVisual(f.fx, e, profile);
  assert.equal(f.graphics.length, 0);
  assert.equal(f.lines.length, 1);
  assert.equal(f.lines[0][0], profile.anim);
  assert.equal(f.lines[0][3], e.shape.length * 32);
});

test('normal-mode cold monster windup requests just its selected animation through the real asset loader', () => {
  const source = readFileSync(new URL('../src/game/core/assets.js', import.meta.url), 'utf8');
  const loaderStart = source.indexOf('function Ze(e2, t2, n2 = true) {');
  const loaderEnd = source.indexOf('\nvar Z = ', loaderStart);
  assert.ok(loaderStart > 0 && loaderEnd > loaderStart);
  const queued = [], loaded = new Set(), listeners = [];
  const loaderContext = { Je: new WeakMap(), Ye: new WeakSet(), Xe: 30000,
    performance: { now: () => 1000 }, f: (key) => key.startsWith('vfx/'),
    Q: () => false, Z: new Map(), Y: (scene, key) => queued.push(key) };
  vm.runInNewContext(`${source.slice(loaderStart, loaderEnd)}; globalThis.loadArtwork = Ze;`, loaderContext);
  const fx = realFx(new Map(), { N: loaderContext.loadArtwork, le: false });
  fx.s.textures = { exists: (key) => loaded.has(key) };
  fx.s.game = {};
  fx.s.load = { on: (...args) => listeners.push(args), isLoading: () => true };
  const e = event('baoNhaTruVuong', 'xungPhong'), profile = fx.monsterVisual(e);
  assert.equal(fx.has(profile.anim), false);
  assert.deepEqual(queued, [], 'normal readiness checks only probe the texture cache');
  fx.monsterWarmup({ ...e, k: 'tele', ms: 1200 });
  assert.deepEqual(queued, [`vfx/${profile.anim}`], 'the selected cold animation is explicitly queued');
  assert.equal(listeners.length, 1, 'the shared loader owns retries and failure tracking');
  queued.length = 0;
  fx.others = true;
  fx.monsterWarmup({ ...e, k: 'tele', ms: 1200 });
  assert.deepEqual(queued, [], 'other-player suppression still reaches the shared loader');
  fx.others = false;
  loaded.add(`vfx/${profile.anim}`);
  fx.monsterWarmup({ ...e, k: 'tele', ms: 1200 });
  assert.deepEqual(queued, [], 'loaded artwork is reused without another request');
});

test('ring abilities place art on the dangerous band and preserve the safe centre', () => {
  const e = event('cuuViHo', 'cuuViTao'), profile = resolveMonsterSkillVisual(e, monsters[e.monster]);
  const layout = monsterSkillLayout(e, profile), f = harness({ loaded: true });
  assert.equal(layout.points.length, 4);
  for (const point of layout.points) {
    const distance = Math.hypot(point.x - layout.x, point.y - layout.y);
    assert.ok(distance > e.shape.inner * 32);
    assert.ok(distance < e.shape.outer * 32);
    assert.ok(distance - layout.size / 2 > e.shape.inner * 32, 'art does not fill the safe hole');
  }
  playMonsterSkillVisual(f.fx, e, profile);
  assert.equal(f.animations.length, 4);
  assert.ok(f.animations.every(([, x, y]) => x !== layout.x || y !== layout.y));
});

test('crowded boss waves bound live skill objects and use simpler art for distant casts', () => {
  const e = event('baoNhaTruVuong', 'diaChan'), profile = resolveMonsterSkillVisual(e, monsters[e.monster]);
  const f = harness({ loaded: true });
  for (let index = 0; index < 100; index++) playMonsterSkillVisual(f.fx, e, profile);
  assert.equal(f.animations.length, 6);
  assert.equal(f.graphics.length, 6);
  assert.equal(f.bursts.length, 6);
  f.fx.s.time.now += 1000;
  playMonsterSkillVisual(f.fx, e, profile);
  assert.equal(f.animations.length, 7, 'the cap recovers after the previous effects expire');
  const distant = harness({ loaded: true });
  playMonsterSkillVisual(distant.fx, e, profile, false);
  assert.equal(distant.graphics.length, 1);
  assert.equal(distant.animations.length, 0);
  assert.equal(distant.bursts.length, 0);
});

test('the active FX dispatcher uses authoritative ability identity and bypasses generic colored blasts', () => {
  const attacks = [], caster = { kind: 'monster', x: 320, y: 384,
    spr: { texture: { key: 'mob/baoNhaTruVuong' } }, attack: (...args) => attacks.push(args) };
  const fx = realFx(new Map([['boss', caster]])), f = harness();
  fx.s = f.fx.s;
  fx.has = f.fx.has;
  fx.burst = f.fx.burst;
  fx.shapeImg = () => { throw Error('identified monster skills must use their actual art'); };
  const e = event('baoNhaTruVuong', 'diaChan');
  assert.equal(fx.monsterVisual(e).abilityId, 'diaChan');
  fx.boom(e);
  assert.equal(f.graphics.length, 1);
  assert.equal(attacks.length, 1);
  assert.equal(fx.monsterVisual({ from: 'environment', x: 1, y: 2, shape: e.shape }), null,
    'environmental and existing special encounter effects retain their own dispatcher');
});

test('the active FX dispatcher restores each ranged monster projectile from its species catalog', () => {
  const delayed = [], projectiles = [];
  const source = { kind: 'monster', x: 320, y: 384, flip: false, c: { active: true },
    spr: { texture: { key: 'mob/hoMi' } }, attack() {} };
  const target = { kind: 'player', x: 384, y: 384, c: { active: true } };
  const fx = realFx(new Map([['fox', source], ['player', target]]));
  fx.defer = () => ({ at: (callback) => delayed.push(callback), run: (callback) => callback() });
  fx.projectile = (...args) => projectiles.push(args);
  fx.basic({ from: 'fox', to: 'player', monster: 'hoMi' }, 1000);
  assert.equal(delayed.length, 1);
  delayed[0]();
  assert.equal(projectiles[0][4], 'foxFire');
});

test('delayed monster telegraph and impact packets cannot resume a stale windup after the strike', () => {
  const caster = { kind: 'monster', x: 320, y: 384, castUntil: 0,
    spr: { texture: { key: 'mob/baoNhaTruVuong' } },
    cast(now, ms) { this.castUntil = now + ms; },
    attack(now, x, y, { ms }) { this.attackUntil = now + ms; } };
  const fx = realFx(new Map([['boss', caster]])), f = harness();
  fx.s = f.fx.s;
  fx.has = f.fx.has;
  fx.burst = f.fx.burst;
  fx.callout = () => {};
  const e = event('baoNhaTruVuong', 'diaChan');
  fx.monsterWarmup({ ...e, k: 'tele', ms: 1200 });
  assert.equal(caster.castUntil, 2200);
  fx.monsterBoom(e);
  assert.equal(caster.castUntil, 1000, 'the authoritative impact ends even a just-arrived windup');
  fx.s.time.now = caster.attackUntil + 1;
  assert.ok(caster.castUntil <= fx.s.time.now, 'the monster returns to its normal pose after striking');
});

test('a real delayed telegraph/impact batch cancels the ground warning without tinting the monster', () => {
  const { fx, caster, images, timers, tweens, graphics } = warningHarness();
  const e = event('baoNhaTruVuong', 'diaChan');
  fx.play([{ ...e, k: 'tele', ms: 1200 }, e], 'player');
  assert.equal(images.length, 2, 'the real shapeImg dispatcher created both warning images');
  assert.ok(images.every((image) => !image.active));
  assert.equal(tweens[0].removed, true);
  assert.equal(timers.length, 0, 'monster windups never schedule full-body tint resets');
  assert.equal(caster.spr.tintTopLeft, 0xffffff);
  assert.equal(caster.castUntil, fx.s.time.now);
  assert.equal(caster.attacks, 1);
  assert.equal(fx.monsterWarnings.size, 0);
  assert.equal(graphics.length, 1, 'the semantic impact still renders');
  caster.spr.setTint(0x123456);
  tweens[0].onUpdate();
  tweens[0].onComplete();
  assert.equal(caster.spr.tintTopLeft, 0x123456, 'stale callbacks cannot clear a later tint');
});

test('wrong-caster and stale different-ability impacts preserve the newer warning and cast pose', () => {
  const { fx, caster, images, timers, tweens } = warningHarness();
  const e = event('baoNhaTruVuong', 'diaChan');
  fx.telegraph({ ...e, k: 'tele', ms: 1200 });
  fx.boom({ ...e, from: 'other-monster' });
  fx.boom(event('baoNhaTruVuong', 'xungPhong'));
  assert.ok(images.every((image) => image.active));
  assert.equal(fx.monsterWarnings.size, 1);
  assert.equal(tweens[0].removed, false);
  assert.equal(timers.length, 0);
  assert.equal(caster.spr.tintTopLeft, 0xffffff);
  assert.equal(caster.castUntil, 2200);
  assert.equal(caster.attacks, 0);
  fx.boom(e);
  assert.ok(images.every((image) => !image.active));
  assert.equal(fx.monsterWarnings.size, 0);
});

test('replacement and normal expiry release warning entries without clearing unrelated sprite feedback', () => {
  const { fx, caster, images, timers, tweens } = warningHarness();
  const e = event('baoNhaTruVuong', 'diaChan');
  fx.telegraph({ ...e, k: 'tele', ms: 1200 });
  fx.telegraph({ ...event('baoNhaTruVuong', 'xungPhong'), k: 'tele', ms: 1600 });
  assert.ok(images.slice(0, 2).every((image) => !image.active));
  assert.ok(images.slice(2).every((image) => image.active));
  assert.equal(tweens[0].removed, true);
  assert.equal(timers.length, 0);
  assert.equal(fx.monsterWarnings.size, 1);
  tweens[0].onComplete();
  assert.equal(caster.spr.tintTopLeft, 0xffffff, 'replacement windups preserve the monster artwork');
  caster.spr.setTint(0x123456);
  tweens[1].onComplete();
  assert.equal(fx.monsterWarnings.size, 0);
  assert.ok(images.every((image) => !image.active));
  assert.equal(timers.length, 0);
  assert.equal(caster.spr.tintTopLeft, 0x123456, 'the cast only owns its warning tint');
  tweens[1].onUpdate();
  tweens[1].onComplete();
});

test('monster warnings keep a steady danger boundary and a restrained monotonic charge fill', () => {
  for (const shape of [
    { kind: 'line', length: 8, width: 3 },
    { kind: 'circle', radius: 4 },
    { kind: 'ring', inner: 2, outer: 5 },
  ]) {
    const { fx, caster, images, timers, tweens } = warningHarness();
    fx.telegraph({ ...event('baoNhaTruVuong', 'xungPhong'), shape, k: 'tele', ms: 1200 });
    const [boundary, fill] = images, tween = tweens[0];
    const footprint = [boundary.x, boundary.y, boundary.rotation, boundary.scaleX, boundary.scaleY];
    let previousAlpha = 0, previousScale = 0;
    for (let step = 0; step <= 24; step++) {
      tween.targets.t = step / 24;
      tween.onUpdate();
      assert.equal(boundary.alpha, 0.72, 'the outline never strobes during windup');
      assert.deepEqual([boundary.x, boundary.y, boundary.rotation, boundary.scaleX, boundary.scaleY], footprint);
      assert.ok(fill.alpha >= previousAlpha && fill.alpha <= 0.2200001);
      assert.ok(fill.scaleX >= previousScale, 'charge progress never reverses');
      previousAlpha = fill.alpha;
      previousScale = fill.scaleX;
    }
    assert.equal(caster.spr.tintTopLeft, 0xffffff);
    assert.equal(timers.length, 0);
  }
});

test('special encounter telegraphs retain their existing early dispatcher', () => {
  for (const route of ['eye', 'floor', 'lk']) {
    const { fx, images } = warningHarness();
    const e = { ...event('baoNhaTruVuong', 'diaChan'), k: 'tele', ms: 1200 };
    let routed = false;
    fx.eyeMark = () => { routed = true; return true; };
    fx.fallWarn = () => { routed = true; return true; };
    fx.lkWarn = () => { routed = true; return true; };
    if (route === 'floor') fx.floorCell = () => true;
    else e[route] = true;
    fx.telegraph(e);
    assert.equal(routed, true);
    assert.equal(images.length, 0);
    assert.equal(fx.monsterWarnings.size, 0);
  }
});
