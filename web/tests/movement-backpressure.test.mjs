import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { MovementPrediction } from '../src/game/engine/movementPrediction.js';

function fixture() {
  const source = readFileSync(new URL('../src/game/core/gameWorldController.js', import.meta.url), 'utf8');
  const start = source.indexOf('  flush(e5, t2 = performance.now()) {');
  const end = source.indexOf('\n  checkPortal(', start);
  assert.ok(start > 0 && end > start);
  const packets = [];
  const context = { MovementPrediction, performance: { now: () => 1000 }, U(type, packet, options) {
    packets.push({ type, packet, options });
    return !context.blocked || options?.reliable === true;
  } };
  vm.runInNewContext(`globalThis.controller = { pos: {x: 1, y: 2}, sent: {x: 0, y: 0}, epoch: 1, prediction: new MovementPrediction(), lastSend: 0, ${source.slice(start, end)} };`, context);
  return { controller: context.controller, packets, context };
}

test('controller retries the newest position after backpressure and preserves sample pacing', () => {
  const { controller, packets, context } = fixture();
  context.blocked = true;
  assert.equal(controller.flush(false, 100), false);
  assert.deepEqual([controller.sent.x, controller.sent.y, controller.lastSend], [0, 0, 100]);
  controller.pos.x = 4;
  controller.epoch = 2;
  context.blocked = false;
  assert.equal(controller.flush(false, 150), true);
  assert.deepEqual([controller.sent.x, controller.sent.y, packets.at(-1).packet.e], [4, 2, 2]);
  controller.flush(false, 200);
  assert.equal(packets.length, 2, 'stationary ticks do not replay old samples');
});

test('forced positions before portal, manual takeover or combat bypass sample backpressure', () => {
  const { controller, packets, context } = fixture();
  context.blocked = true;
  assert.equal(controller.flush(true, 100), true);
  assert.equal(packets[0].options.reliable, true);
  assert.deepEqual([controller.sent.x, controller.sent.y], [1, 2]);
});

test('the real net facade propagates failure and forwards local-only transport options', () => {
  const source = readFileSync(new URL('../src/game/network/net.js', import.meta.url), 'utf8');
  const start = source.indexOf('function $(e2, t2, transportOptions) {');
  const end = source.indexOf('\nasync function Px(', start);
  const packets = [];
  const context = { Z: { room: { send(...args) { packets.push(args); return false; } } } };
  vm.runInNewContext(source.slice(start, end) + '\nglobalThis.send = $;', context);
  assert.equal(context.send('pos', { x: 1 }, { reliable: true }), false);
  assert.equal(packets[0][2].reliable, true);
  context.Z.room = null;
  assert.equal(context.send('pos', { x: 2 }), false);
});
