import assert from 'node:assert/strict';
import test from 'node:test';
import { MovementPrediction } from '../src/game/engine/movementPrediction.js';

const replay = (from, step) => ({ x: from.x + step.dx, y: from.y + step.dy });

test('acknowledgements include subsequent sent and unsent input exactly once', () => {
  const history = new MovementPrediction();
  history.track(1, 0, 0.2);
  history.sent(1, 1, 0);
  history.track(0, 1, 0.2);
  history.sent(2, 1, 1);
  history.track(0.2, 0, 0.04);
  assert.deepEqual(history.acknowledge({ s: 1, x: 0.9, y: 0 }, replay), { x: 1.1, y: 1 });
  assert.deepEqual(history.acknowledge({ s: 2, x: 1, y: 1 }, replay), { x: 1.2, y: 1 });
  assert.equal(history.acknowledge({ s: 1, x: 0, y: 0 }, replay), null);
});

test('malformed or unknown acknowledgements cannot consume pending input', () => {
  const history = new MovementPrediction();
  history.sent(1, 1, 2);
  for (const packet of [{ s: 1, x: NaN, y: 2 }, { s: 2, x: 1, y: 2 },
    { s: 0, x: 1, y: 2 }, { s: 1.5, x: 1, y: 2 }]) {
    assert.equal(history.acknowledge(packet, replay), null);
    assert.equal(history.samples.length, 1);
  }
});

test('prolonged network stalls keep bounded prediction history and recover on a recent acknowledgement', () => {
  const history = new MovementPrediction();
  for (let s = 1; s <= 1000; s++) {
    for (let frame = 0; frame < 10; frame++) history.track(0.01, 0, 1 / 60);
    history.sent(s, s / 10, 0);
  }
  assert.ok(history.samples.length <= 64);
  assert.ok(history.samples.reduce((sum, sample) => sum + sample.steps.length, 0) <= 360);
  for (let i = 0; i < 1000; i++) history.track(0.01, 0, 1 / 60);
  assert.ok(history.steps.length <= 120);
  assert.equal(history.acknowledge({ s: 1, x: 0, y: 0 }, replay), null);
  assert.ok(history.acknowledge({ s: 1000, x: 100, y: 0 }, replay).x > 100);
  history.reset();
  assert.equal(history.pending, false);
  assert.equal(history.acknowledge({ s: 1000, x: 0, y: 0 }, replay), null);
});
