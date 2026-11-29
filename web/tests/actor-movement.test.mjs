import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ActorBodyIndex, BOSS_BODY_RADIUS, PLAYER_BODY_RADIUS, actorBodyRadius, resolveActorMovement,
} from '../src/game/engine/actorMovement.js';

const body = (x, y, id, radius = 0.3) => ({ x, y, radius, id });
const step = (from, to, bodies, extra = {}) => resolveActorMovement({
  fromX: from[0], fromY: from[1], toX: to[0], toY: to[1], bodies, ...extra,
});

test('swept foot circles stop fast movement before crossing another actor', () => {
  const result = step([0, 0], [10, 0], [body(5, 0)]);
  assert.ok(Math.abs(result.x - 4.3999) < 1e-7);
  assert.equal(result.y, 0);
  assert.equal(actorBodyRadius(), PLAYER_BODY_RADIUS);
  assert.equal(actorBodyRadius(true), BOSS_BODY_RADIUS);
});

test('a diagonal contact slides past the actor without overlap or extra movement', () => {
  const obstacle = body(1, 0);
  const result = step([0, 0], [2, 1], [obstacle]);
  assert.ok(result.y > 1);
  assert.ok(result.x < 2);
  assert.ok(Math.hypot(result.x - obstacle.x, result.y - obstacle.y) >= 0.6);
  assert.ok(Math.hypot(result.x, result.y) <= Math.hypot(2, 1) + 1e-9);
});

test('actors spawned together can leave without a push or deeper overlap', () => {
  const obstacles = [body(0.2, 0)];
  assert.deepEqual(step([0, 0], [-0.5, 0], obstacles), { x: -0.5, y: 0 });
  assert.deepEqual(step([0, 0], [0.1, 0], obstacles), { x: 0, y: 0 });
  assert.deepEqual(step([0, 0], [0, 0.4], obstacles), { x: 0, y: 0.4 });
  assert.deepEqual(step([0, 0], [1, 0], [body(0, 0)]), { x: 1, y: 0 });
  assert.deepEqual(obstacles, [body(0.2, 0)], 'stationary actors never get displaced');
});

test('multiple actors and the static terrain guard cannot force a passage', () => {
  const obstacles = [body(0.8, 0.25), body(0.8, -0.35)];
  const result = step([0, 0], [3, 0], obstacles);
  for (const obstacle of obstacles) {
    assert.ok(Math.hypot(result.x - obstacle.x, result.y - obstacle.y) >= 0.6 - 1e-9);
  }
  assert.ok(result.x < 0.5);
  assert.deepEqual(step([0, 0], [1, 1], [], { canOccupy: (x) => x < 0.5 }), { x: 0, y: 0 });
});

test('cached body queries omit self, include bosses at cell edges and track moved bodies', () => {
  const index = new ActorBodyIndex([
    body(0, 0, 'self'), body(1, 0, 'mob'), body(2.5, 0, 'boss', BOSS_BODY_RADIUS), body(50, 0, 'far'),
  ]);
  assert.deepEqual(index.nearby(0, 0, 2, 0, PLAYER_BODY_RADIUS, 'self').map((entry) => entry.id).sort(), ['boss', 'mob']);
  index.update(1, body(20, 0, 'mob'));
  assert.deepEqual(index.nearby(0, 0, 2, 0, PLAYER_BODY_RADIUS, 'self').map((entry) => entry.id), ['boss']);
  assert.equal(index.nearby(0, 0, 1e10, 1e10, 0.3).length, 4, 'huge queries have bounded fallback work');
  index.rebuild([body(2, 0, 'new')]);
  assert.deepEqual(index.nearby(0, 0, 2, 0, 0.3).map((entry) => entry.id), ['new']);
});

test('crowded movement retains its distance budget and never enters a separated body', () => {
  for (let seed = 0; seed < 100; seed++) {
    const angle = seed * 1.197;
    const to = [Math.cos(angle) * 3, Math.sin(angle) * 3];
    const obstacles = Array.from({ length: 12 }, (_, offset) => {
      const theta = offset * Math.PI / 6 + seed * 0.03;
      const distance = 0.9 + (offset % 3) * 0.45;
      return body(Math.cos(theta) * distance, Math.sin(theta) * distance);
    });
    const result = step([0, 0], to, obstacles);
    assert.ok(Math.hypot(result.x, result.y) <= 3 + 1e-9);
    for (const obstacle of obstacles) {
      assert.ok(Math.hypot(result.x - obstacle.x, result.y - obstacle.y) >= 0.6 - 1e-8);
    }
  }
});

test('indexed queries retain every secondary sliding contact', () => {
  const obstacles = Array.from({ length: 80 }, (_, index) => body(
    Math.sin(index * 2.17) * 5, Math.cos(index * 1.73) * 5, `mob:${index}`,
  ));
  const index = new ActorBodyIndex(obstacles);
  for (let sample = 0; sample < 100; sample++) {
    const from = [Math.sin(sample) * 2, Math.cos(sample * 0.7) * 2];
    const to = [from[0] + Math.cos(sample * 1.1) * 3, from[1] + Math.sin(sample * 1.1) * 3];
    const complete = step(from, to, obstacles);
    const indexed = step(from, to, index.nearby(...from, ...to, PLAYER_BODY_RADIUS));
    assert.ok(Math.hypot(complete.x - indexed.x, complete.y - indexed.y) < 1e-9);
  }
  assert.deepEqual(index.nearby(1e200, 1e200, 1e200, 1e200, 0.3), []);
});
