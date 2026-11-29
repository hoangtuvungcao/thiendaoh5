import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { fm as effects } from '../src/game/data/maps.js';
import { ActorBodyIndex, PLAYER_BODY_RADIUS, actorBodyRadius, resolveActorMovement } from '../src/game/engine/actorMovement.js';
import { MovementPrediction } from '../src/game/engine/movementPrediction.js';

const source = readFileSync(new URL('../src/game/core/gameWorldController.js', import.meta.url), 'utf8');
const start = source.indexOf('var ac = 0.14, oc = 0.85, sc = class {');
const end = source.indexOf('}, cc = ', start);
const worldStart = source.indexOf('  resolveBodyMove(from, to) {');
const worldEnd = source.indexOf('  xray(', worldStart);
const clockStart = source.indexOf('function Ua(');
const clockEnd = source.indexOf('\nvar Wa = ', clockStart);
assert.ok(start > 0 && end > start && worldStart > end && worldEnd > worldStart);

function fixture() {
  let now = 1000;
  const packets = [], map = { blocked: () => false };
  const player = { hp: 100, stats: { speed: 4.6 }, effects: [], auto: false };
  const context = {
    L: player, le: effects, Pt: () => now, syncServerClock(value) { now = value; },
    PLAYER_BODY_RADIUS, ActorBodyIndex, actorBodyRadius, resolveActorMovement, MovementPrediction,
    terrainBodyBlocked: (grid, x, y) => grid.blocked(x, y),
    Ce(grid, x, y, dx, dy) {
      if (!grid.blocked(x + dx, y + dy)) return [x + dx, y + dy];
      if (!grid.blocked(x + dx, y)) x += dx;
      if (!grid.blocked(x, y + dy)) y += dy;
      return [x, y];
    },
    mn: () => map,
    window: { addEventListener() {}, removeEventListener() {} },
    performance: { now: () => 1000 },
    nc: { d: [1, 0], a: [-1, 0], w: [0, -1], s: [0, 1] }, rc: 46,
    B: { hint: '', autoPath: '' }, U: (...args) => packets.push(args),
    cn: () => null, j: { boss: { boss: {} } }, Qe: {},
  };
  vm.runInNewContext(source.slice(start, end + 1) + '; globalThis.Controller = sc;\n' +
    'globalThis.World = class {' + source.slice(worldStart, worldEnd) + '};\n' +
    source.slice(clockStart, clockEnd) + '\nglobalThis.patchClock = Ua;', context);
  const state = { players: new Map(), monsters: new Map() };
  const world = Object.assign(new context.World(), { selfId: 'self', patchAt: 1, bodyIndexAt: -Infinity,
    bodyIndex: new ActorBodyIndex(), views: new Map(), state: () => state, effectsOn() {} });
  const controller = new context.Controller('map', { x: 0, y: 0 }, {
    moveAck: () => true,
    serverPos: () => state.players.get('self') ?? { x: 2, y: 0 }, resolveMove: (from, to) => world.resolveBodyMove(from, to),
  });
  controller.checkPortal = controller.hint = () => {};
  world.ctrl = controller;
  return { controller, world, state, player, map, packets, context, setNow(value) { now = value; } };
}

test('predicted speed matches timed additive modifiers, stacks, expiry and server limits', () => {
  const f = fixture(), c = f.controller;
  assert.equal(c.speed, 4.6);
  f.player.effects = [{ id: 'slow', until: 2000 }, { id: 'haste', ends: 2000 },
    { id: 'hanKhi', until: 2000, stacks: 4 }, { id: 'enrage', until: 1000 }];
  assert.ok(Math.abs(c.speed - 4.6 * (1 - 0.35 + 0.4 - 0.05 * 4)) < 1e-12);
  f.setNow(2000);
  assert.equal(c.speed, 4.6, 'effects stop changing speed at their authoritative expiry');
  f.setNow(1000);
  f.player.effects = [{ id: 'hanKhi', until: 2000, stacks: 30 }];
  assert.equal(c.speed, 0);
  f.player.effects = [{ id: 'haste', until: 2000 }];
  f.player.stats.speed = 100;
  assert.equal(c.speed, 30);
});

test('casting and live crowd control block input while expired stun/root do not', () => {
  const f = fixture();
  f.player.effects = undefined;
  f.player.casting = { id: 'cast' };
  assert.equal(f.controller.blocked(), true);
  f.player.casting = null;
  f.player.effects = [{ id: 'stun', until: 1000 }, { id: 'root', ends: 900 }];
  assert.equal(f.controller.blocked(), false);
  f.player.effects.push({ id: 'root', ends: 1001 });
  assert.equal(f.controller.blocked(), true);
  f.controller.keys.add('d');
  f.controller.update(0.1, 1000);
  assert.equal(f.controller.pos.x, 0);
});

test('running away cancels manual attacks and queued skill pursuit without restarting on release', () => {
  for (const kind of ['attack', 'cast']) for (const input of ['keyboard', 'joystick']) {
    const f = fixture(), c = f.controller;
    f.context.B.target = { id: 'monster', kind: 'monster' };
    c.goal = { kind, id: 'monster', skill: 'skill' };
    c.path = [[-5, 0]];
    if (input === 'keyboard') c.keys.add('d');
    else c.setStick(1, 0);
    c.update(0.1, 1000);
    assert.equal(c.goal, null);
    assert.equal(f.context.B.target, null);
    assert.ok(c.pos.x > 0, 'movement follows the escape input');
    c.update(0.1, 1100);
    c.keys.clear();
    c.setStick(0, 0);
    const position = { ...c.pos };
    c.update(0, 1200);
    assert.deepEqual([c.pos.x, c.pos.y], [position.x, position.y], 'releasing movement never restores the old pursuit');
    assert.equal(c.fighting, false);
    assert.equal(f.packets.filter(([type]) => type === 'target').length, 1);
    assert.deepEqual(JSON.parse(JSON.stringify(f.packets.find(([type]) => type === 'target'))), ['target', { id: null }]);
  }
});

test('manual escape disables auto once per gesture while the server acknowledgement is delayed', () => {
  const f = fixture(), c = f.controller;
  f.player.auto = c.wasAuto = true;
  c.keys.add('d');
  c.update(0.1, 1000);
  c.update(0.1, 1100);
  assert.deepEqual(JSON.parse(JSON.stringify(f.packets.filter(([type]) => type !== 'pos'))), [
    ['auto', { on: false }], ['target', { id: null }],
  ]);
  f.player.auto = false;
  c.keys.clear();
  c.update(0, 1200);
  c.keys.add('d');
  c.update(0.1, 1300);
  assert.equal(f.packets.filter(([type]) => type === 'target').length, 1, 'ordinary idle movement sends no combat commands');
});

test('ground movement and NPC interaction cancel old combat while explicit monster clicks still attack', () => {
  for (const action of ['move', 'talk']) {
    const f = fixture(), c = f.controller;
    f.context.ic = (_map, x, y) => [x, y];
    c.attack('monster');
    assert.equal(c.goal.kind, 'attack');
    f.packets.length = 0;
    if (action === 'move') c.moveTo(4, 5);
    else c.talk('npc');
    assert.equal(c.goal.kind, action === 'move' ? 'point' : 'npc');
    assert.equal(f.context.B.target, null);
    assert.deepEqual(JSON.parse(JSON.stringify(f.packets)), [['target', { id: null }]]);
    c.attack('another-monster');
    assert.equal(c.goal.kind, 'attack', 'a new deliberate click can start combat again');
    assert.equal(f.packets.at(-1)[1].id, 'another-monster');
  }
});

test('a new monster click survives a pending auto-off reply and approaches once manual mode is confirmed', () => {
  const f = fixture(), c = f.controller;
  f.player.auto = true;
  f.player.sect = 'tinhLien';
  f.context.ic = (_map, x, y) => [x, y];
  f.context.m = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  f.context.p = { tinhLien: { attack: { range: 1.8 } } };
  f.context.Mn = () => false;
  f.context.pe = () => true;
  c.q.serverPos = () => ({ x: 0, y: 0 });
  c.q.monsterPos = () => ({ x: 3, y: 0 });
  c.moveTo(4, 0);
  assert.equal(c.autoOffPending, true);
  c.attack('far');
  c.update(0, 1000);
  assert.equal(c.goal?.kind, 'attack', 'the automatic-mode transition cannot erase the new click');
  assert.equal(c.goal.id, 'far');
  f.player.auto = false;
  c.update(0.1, 1100);
  assert.equal(c.autoOffPending, false);
  assert.equal(c.goal?.id, 'far');
  assert.ok(c.pos.x > 0, 'manual pursuit begins after the auto-off acknowledgement');
});

test('automatic steering retains prediction across delayed sends and waits for its final committed acknowledgement', () => {
  const f = fixture(), c = f.controller;
  f.player.auto = c.wasAuto = c.steering = true;
  c.keys.add('d');
  c.update(0.1, 1000);
  c.update(0.1, 1400);
  assert.ok(Math.abs(c.pos.x - 0.92) < 1e-10, 'a 400 ms reply gap never substitutes an older room position');
  c.keys.clear();
  c.update(0, 1500);
  c.update(0, 1700);
  assert.equal(c.awaitingMove, true);
  assert.ok(Math.abs(c.pos.x - 0.92) < 1e-10, 'releasing steering holds prediction until the final commit');
  const last = f.packets.at(-1)[1];
  assert.equal(c.acknowledge({ ...last, x: 0.92 }), true);
  assert.equal(c.awaitingMove, false);
});

test('a sub-threshold final waypoint commits once at rest or immediate auto handoff instead of waiting forever', () => {
  for (const immediateAuto of [false, true]) {
    const f = fixture(), c = f.controller;
    const body = { hp: 100, x: 0.46, y: 0 };
    f.state.players.set('self', body);
    c.pos = { x: 0.46, y: 0 };
    c.sent = { ...c.pos };
    c.path = [[0.465, 0]];
    c.update(0.01, 1000);
    assert.equal(c.path.length, 0);
    assert.equal(f.packets.length, 0, 'tiny moving samples retain the existing coalescing threshold');
    assert.equal(c.prediction.steps.length, 1);
    if (immediateAuto) f.player.auto = true;
    c.update(0, 1100);
    assert.equal(f.packets.length, 1, 'the last unsent step must reach the server when movement stops');
    const final = f.packets[0][1];
    assert.equal(final.x, 0.465);
    assert.equal(c.awaitingMove, true, 'wait only until the real final commit reply');
    c.update(0, 1200);
    assert.equal(f.packets.length, 1, 'waiting at rest does not resend committed samples');
    body.x = final.x;
    assert.equal(c.acknowledge(final), true);
    assert.equal(c.awaitingMove, false);
    f.player.auto = true;
    body.x = 0.95;
    c.update(0, 1300);
    assert.equal(c.pos.x, body.x, 'auto can resume following the authoritative position');
    assert.equal(f.packets.length, 1);
  }
});

test('auto combat follows server movement after manual input on servers without input acknowledgements', () => {
  for (const moveAck of [undefined, () => false]) {
    const f = fixture(), c = f.controller;
    c.q.moveAck = moveAck;
    const body = { hp: 100, x: 0, y: 0 };
    f.state.players.set('self', body);
    c.keys.add('d');
    c.update(0.1, 1000);
    c.keys.clear();
    assert.equal(c.prediction.pending, true, 'the server never sends a moveAck');
    const samples = [];
    const view = { id: 'self', kind: 'player', local: true, labelVisible: true,
      x: c.pos.x * 32, y: 0, attackUntil: 0, castUntil: 0,
      glide(x, y) { this.x = x * 32; this.y = y * 32; },
      snap() { assert.fail('ordinary auto movement must not teleport'); },
      push(x, y) { samples.push([x, y]); },
    };
    f.player.auto = true;
    for (const x of [3, 5, 10, 20]) {
      body.x = x;
      f.world.patchAt++;
      c.update(0, 1000 + x * 1000);
      f.world.stepActor(view, f.state, 1000 + x * 1000, true);
      assert.equal(c.awaitingMove, false);
      assert.equal(c.pos.x, x);
      assert.equal(view.local, false, 'the hero must use server movement while auto approaches a monster');
      assert.deepEqual(samples.at(-1), [x, 0]);
    }
  }
});

test('corrections apply authoritative effects, clock and base speed without losing the epoch', () => {
  const f = fixture(), c = f.controller;
  c.epoch = 7;
  c.path = [[10, 0]];
  assert.equal(c.correct({ x: 1, y: 2, now: 5000, speed: 5,
    effects: { slow: { ends: 6000 } } }), true);
  assert.deepEqual([c.pos.x, c.pos.y, c.epoch, c.path.length], [1, 2, 7, 0]);
  assert.equal(c.speed, 3.25);
  assert.equal(f.player.effects[0].id, 'slow');
  assert.equal(f.player.effects[0].stacks, 1);
  assert.equal(c.correct({ x: NaN, y: 0, e: 9 }), false);
  assert.equal(c.epoch, 7);
  c.correct({ x: 3, y: 4, e: 8, effects: null });
  assert.equal(c.epoch, 8);
  assert.equal(f.player.effects.length, 0);
  c.flush(true);
  assert.equal(f.packets.at(-1)[1].e, 8);
});

test('a delayed correction replays only later input, then converges to committed acknowledgements', () => {
  const f = fixture(), c = f.controller;
  c.keys.add('d');
  c.update(0.1, 1000);
  c.update(0.1, 1100);
  c.update(0.1, 1200);
  c.goal = { kind: 'point', x: 10, y: 0 };
  c.path = [[10, 0]];
  assert.equal(c.correct({ s: 1, e: 1, x: 0.4, y: 0, now: 1200, speed: 4.6, effects: [] }), true);
  assert.ok(Math.abs(c.pos.x - 1.32) < 1e-10, 'two later steps survive the delayed reply');
  assert.equal(c.path.length, 1, 'an ordinary late reply retains the active route');
  assert.equal(c.acknowledge({ s: 2, e: 1, x: 0.92, y: 0 }), true);
  assert.ok(Math.abs(c.pos.x - 1.38) < 1e-10);
  assert.equal(c.correct({ s: 1, e: 1, x: 0, y: 0, effects: [{ id: 'stun', until: 9000 }] }), false);
  assert.equal(f.player.effects.length, 0, 'stale replies cannot restore expired crowd control');
  assert.equal(c.acknowledge({ s: 3, e: 1, x: 1.38, y: 0 }), true);
  assert.equal(c.awaitingMove, false);
});

test('correction replay obeys new slow, crowd control and boss body collisions', () => {
  for (const mode of ['slow', 'stun', 'body']) {
    const f = fixture(), c = f.controller;
    c.keys.add('d');
    c.update(0.1, 1000);
    c.update(0.1, 1100);
    const effects = mode === 'body' ? [] : [{ id: mode, until: 5000 }];
    if (mode === 'body') {
      f.state.monsters.set('boss', { kind: 'boss', hp: 100, x: 1.3, y: 0 });
      f.world.patchAt++;
    }
    assert.equal(c.correct({ s: 1, e: 1, x: 0, y: 0, now: 1100, speed: 4.6, effects }), true);
    const expected = mode === 'slow' ? 0.299 : mode === 'stun' ? 0 : 0.3999;
    assert.ok(Math.abs(c.pos.x - expected) < 1e-8, `${mode} is enforced during replay`);
  }
});

test('teleport invalidates in-flight movement acknowledgements from the previous epoch', () => {
  for (const marker of [{ teleport: true }, { k: 'teleport' }, { k: 'blink' }]) {
    const f = fixture(), c = f.controller;
    c.keys.add('d');
    c.update(0.1, 1000);
    const before = f.packets.at(-1)[1];
    assert.equal(c.correct({ ...marker, x: 20, y: 10 }), true);
    assert.equal(c.epoch, 2);
    assert.equal(c.acknowledge({ ...before }), false);
    assert.equal(c.correct({ ...before, reason: 'body_collision' }), false);
    assert.deepEqual([c.pos.x, c.pos.y], [20, 10]);
  }
});

test('auto release uses the committed ack position while newer predicted input stays local', () => {
  const f = fixture(), c = f.controller;
  f.player.auto = c.wasAuto = true;
  f.state.players.set('self', { hp: 100, x: 2, y: 0 });
  c.keys.add('d');
  c.update(0.1, 1000);
  c.update(0.1, 1100);
  const final = f.packets.at(-1)[1];
  c.keys.clear();
  f.world.acknowledgeActor({ s: 1, e: 1, x: 2.46, y: 0 });
  assert.ok(Math.abs(c.pos.x - 2.92) < 1e-10);
  assert.equal(c.awaitingMove, true);
  c.update(0, 1200);
  const release = f.packets.at(-1)[1];
  f.world.acknowledgeActor({ ...final });
  assert.equal(c.awaitingMove, true, 'the final forced release sample is still outstanding');
  f.world.acknowledgeActor({ ...release });
  c.update(0, 1300);
  assert.ok(Math.abs(c.pos.x - release.x) < 1e-10);
  assert.equal(c.awaitingMove, false);
});

test('a collision correction followed by its duplicate commit ack cannot restore an older room position', () => {
  const f = fixture(), c = f.controller;
  f.player.auto = c.wasAuto = true;
  f.state.players.set('self', { hp: 100, x: 2, y: 0 });
  c.keys.add('d');
  c.update(0.1, 1000);
  c.keys.clear();
  c.update(0, 1100);
  const final = f.packets.at(-1)[1];
  f.world.correctActor({ ...final, x: 2.3, reason: 'body_collision' });
  f.world.acknowledgeActor({ ...final, x: 2.3 });
  c.update(0, 1200);
  assert.equal(c.pos.x, 2.3);
  assert.equal(f.state.players.get('self').x, 2.3);
  assert.equal(c.awaitingMove, false);
});

test('ordinary corrections glide; explicit and large teleports snap', () => {
  const f = fixture(), calls = [];
  f.world.views.set('self', { x: 64, y: 0,
    glide: (...args) => calls.push(['glide', ...args]), snap: (...args) => calls.push(['snap', ...args]) });
  f.world.correctActor({ x: 1, y: 0 });
  f.world.correctActor({ x: 1, y: 0, k: 'blink' });
  f.world.correctActor({ x: 1, y: 0, k: 'teleport' });
  f.world.correctActor({ x: 1, y: 0, teleport: true });
  f.world.correctActor({ x: 10, y: 0 });
  f.world.correctActor({ x: Infinity, y: 0 });
  assert.deepEqual(calls.map(([kind]) => kind), ['glide', 'snap', 'snap', 'snap', 'snap']);
  assert.equal(f.controller.pos.x, 10, 'simulation accepts the authoritative position immediately');
});

test('keyboard prediction and the final waypoint both stop at a boss foot body', () => {
  for (const usePath of [false, true]) {
    const f = fixture();
    f.state.monsters.set('boss', { kind: 'boss', hp: 100, x: 1.5, y: 0 });
    if (usePath) {
      f.controller.path = [[1, 0]];
      f.controller.follow(2, 1000);
      assert.equal(f.controller.stuck, true);
      assert.equal(f.controller.repathAt, 1200, 'body contacts do not run pathfinding every frame');
    } else {
      f.controller.keys.add('d');
      f.controller.update(0.24, 1000);
    }
    assert.ok(Math.abs(f.controller.pos.x - 0.5999) < 1e-7);
    assert.equal(f.controller.pos.y, 0);
  }
});

test('body prediction ignores self/dead actors and refreshes the cached grid on a patch', () => {
  const f = fixture();
  f.state.players.set('self', { hp: 100, x: 0.5, y: 0 });
  f.state.players.set('dead', { hp: 0, x: 0.5, y: 0 });
  f.state.monsters.set('dead-boss', { kind: 'boss', hp: 0, x: 0.5, y: 0 });
  let rebuilds = 0, rebuild = f.world.bodyIndex.rebuild.bind(f.world.bodyIndex);
  f.world.bodyIndex.rebuild = (bodies) => { rebuilds++; return rebuild(bodies); };
  assert.equal(f.world.resolveBodyMove({ x: 0, y: 0 }, { x: 1, y: 0 }).x, 1);
  f.world.resolveBodyMove({ x: 0, y: 0 }, { x: 1, y: 0 });
  assert.equal(rebuilds, 1);
  f.state.players.set('alive', { hp: 100, x: 1, y: 0 });
  f.world.patchAt++;
  assert.ok(Math.abs(f.world.resolveBodyMove({ x: 0, y: 0 }, { x: 1, y: 0 }).x - 0.3999) < 1e-8);
  assert.equal(rebuilds, 2);
});

test('short terrain steps and final waypoints cannot jump across a blocking tile', () => {
  const f = fixture();
  f.map.blocked = (x) => x >= 0.5 && x < 1.5;
  assert.equal(f.controller.isBlockedAt(1, 0), true);
  f.controller.path = [[2, 0]];
  f.controller.follow(2, 1000);
  assert.ok(f.controller.pos.x < 0.5);
  assert.equal(f.controller.path.length, 0);
});

test('patch samples are sent once and cannot overwrite a fresh motion packet', () => {
  const f = fixture(), calls = [];
  const view = { local: false, push: (...args) => calls.push(args) };
  const body = { x: 1, y: 2 };
  f.world.pushActorSample(view, body, 100, 100);
  f.world.pushActorSample(view, body, 100, 120);
  assert.equal(calls.length, 1);
  view.motionAt = 150;
  f.world.pushActorSample(view, body, 180, 200);
  assert.equal(calls.length, 1);
  f.world.pushActorSample(view, body, 420, 420);
  assert.equal(calls.length, 2);
  view.local = true;
  f.world.pushActorSample(view, body, 500, 500);
  assert.equal(calls.length, 2);
});

test('the sample clock follows 80 ms ticks and irregular action patches without accumulating drift', () => {
  const { context } = fixture();
  let previous = 0;
  for (let tick = 1; tick <= 200; tick++) {
    const arrival = tick * 80;
    previous = context.patchClock(previous, arrival);
    assert.equal(previous, arrival);
    if (tick % 3 === 0) {
      previous = context.patchClock(previous, arrival + 25);
      assert.equal(previous, arrival + 25);
    }
  }
  const sameTime = context.patchClock(previous, previous);
  assert.ok(sameTime > previous && sameTime - previous < 0.01,
    'batched arrivals remain ordered without inventing a whole simulation tick');
});

test('both manual/auto handoffs reconcile with a glide while preserving the visible position', () => {
  const f = fixture(), calls = [];
  const body = { x: 2, y: 0, hp: 100 };
  f.state.players.set('self', body);
  const view = { id: 'self', kind: 'player', local: false, labelVisible: true,
    x: 32, y: 0, ox: 0, oy: 0, attackUntil: 0, castUntil: 0,
    glide(x, y) {
      calls.push('glide');
      this.ox += this.x - x * 32;
      this.oy += this.y - y * 32;
      this.x = x * 32;
      this.y = y * 32;
    },
    snap() { calls.push('snap'); }, push() {},
  };
  f.controller.pos.x = 2;
  f.world.stepActor(view, f.state, 1000, true);
  assert.equal(view.local, true);
  assert.equal(view.x + view.ox, 32);
  f.player.auto = true;
  body.x = 2.5;
  f.world.stepActor(view, f.state, 1080, true);
  assert.equal(view.local, false);
  assert.equal(view.x + view.ox, 32);
  assert.deepEqual(calls, ['glide', 'glide']);
});
