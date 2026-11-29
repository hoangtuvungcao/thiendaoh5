import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// Run the actual loop wrapper and policy without initializing Phaser/browser UI.
const source = readFileSync(new URL('../src/game/ui/canvasFlexLayoutNode.js', import.meta.url), 'utf8');
const start = source.indexOf('function Xe(');
const end = source.indexOf('function $e(', start);
assert.ok(start > 0 && end > start);
const context = { L(error) { throw error; }, Je: 120, qe: Error };
vm.runInNewContext(source.slice(start, end) + '\nglobalThis.pace = Xe; globalThis.choose = Qe;', context);

function loop(target = 60) {
  const frames = [];
  let samples = 0;
  const state = { target };
  const tick = context.pace((at, delta) => frames.push({ at, delta }), () => state.target, () => samples++);
  return { frames, state, tick, get samples() { return samples; } };
}

for (const refresh of [60, 90, 120, 144, 165]) {
  for (const target of [30, 60]) {
    test(`${target} FPS remains ${target} FPS on a ${refresh} Hz display and conserves simulation time`, () => {
      const f = loop(target), duration = 10000, step = 1000 / refresh;
      for (let index = 0; index < refresh * duration / 1000; index++) {
        f.tick(index * step, index ? step : 0);
      }
      assert.ok(Math.abs(f.frames.length - target * duration / 1000) <= 1, `${f.frames.length} frames`);
      const elapsed = f.frames.reduce((total, frame) => total + frame.delta, 0);
      assert.ok(Math.abs(elapsed - f.frames.at(-1).at) < 0.001, 'skipped RAF deltas reach the next simulation update');
      assert.equal(f.samples, f.frames.length, 'telemetry counts only executed game frames');
      const gaps = f.frames.slice(1).map((frame, index) => frame.at - f.frames[index].at);
      assert.ok(Math.max(...gaps) <= 1000 / target + step + 0.001, 'no cumulative scheduling drift');
    });
  }
}

test('a display slower than the requested rate renders once per RAF without losing delta', () => {
  const f = loop(60);
  for (let index = 0; index < 300; index++) f.tick(index * 40, 40);
  assert.equal(f.frames.length, 300);
  assert.equal(f.frames.reduce((total, frame) => total + frame.delta, 0), 12000);
});

test('rate changes take effect immediately and then retain their new deadlines', () => {
  const f = loop(60);
  f.tick(0, 0);
  f.tick(8, 8);
  f.tick(17, 9);
  f.state.target = 30;
  for (const [at, delta] of [[25, 8], [34, 9], [42, 8], [50, 8], [59, 9]]) f.tick(at, delta);
  assert.deepEqual(f.frames.map(frame => frame.at), [0, 17, 25, 59]);
  f.state.target = 60;
  f.tick(67, 8);
  f.tick(75, 8);
  f.tick(84, 9);
  assert.deepEqual(f.frames.map(frame => frame.at), [0, 17, 25, 59, 67, 84]);
  assert.equal(f.frames.reduce((total, frame) => total + frame.delta, 0), 84);
});

test('returning after a long pause does not schedule catch-up bursts', () => {
  const f = loop(30);
  f.tick(0, 0);
  f.tick(2000, 2000);
  for (const at of [2008, 2016, 2024, 2032, 2040]) f.tick(at, 8);
  assert.deepEqual(f.frames.map(frame => frame.at), [0, 2000, 2040]);
  assert.deepEqual(f.frames.map(frame => frame.delta), [0, 2000, 40]);
});

test('a restarted clock resets the deadline without freezing the loop', () => {
  const f = loop(30);
  for (const [at, delta] of [[1000, 0], [1010, 10], [0, 0], [10, 10], [20, 10], [34, 14]]) f.tick(at, delta);
  assert.deepEqual(f.frames.map(frame => frame.at), [1000, 0, 34]);
  assert.equal(f.frames.reduce((total, frame) => total + frame.delta, 0), 44);
});

test('native FPS executes every RAF and switching back reinstates a cap', () => {
  const f = loop(0);
  for (const at of [0, 6, 12]) f.tick(at, 6);
  f.state.target = 30;
  for (const at of [18, 24, 30, 36, 42, 48, 54]) f.tick(at, 6);
  assert.deepEqual(f.frames.map(frame => frame.at), [0, 6, 12, 18, 54]);
  assert.equal(f.frames.reduce((total, frame) => total + frame.delta, 0), 60);
});

const idle = { narrow: true, viewing: false, auto: false, moving: false, combat: false, idle: 180000, hot: false, uiPressAge: 180000 };

test('Auto keeps movement and combat at 60 FPS on mobile and desktop after UI boost ends', () => {
  for (const narrow of [false, true]) {
    for (const auto of [false, true]) {
      for (const signal of ['moving', 'combat']) {
        assert.equal(context.choose({ ...idle, narrow, auto, [signal]: true }), 60);
      }
    }
  }
});

test('a mobile gesture retains 60 FPS beyond the old 250 ms boost before idling', () => {
  for (const age of [0, 249, 250, 1000, 4999]) {
    assert.equal(context.choose({ ...idle, idle: age, uiPressAge: age }), 60, `${age} ms after input`);
  }
  assert.equal(context.choose({ ...idle, idle: 5000, uiPressAge: 5000 }), 30);
  assert.equal(context.choose(idle), 30);
});

test('measured sustained overload still limits active Auto play', () => {
  assert.equal(context.choose({ ...idle, hot: true, moving: true, combat: true, idle: 0, uiPressAge: 0 }), 30);
});

test('idle desktop and open-window policies retain their power limits', () => {
  assert.equal(context.choose({ ...idle, narrow: false, auto: true, idle: 21000 }), 30);
  assert.equal(context.choose({ ...idle, narrow: false, auto: false, idle: 21000 }), 60);
  assert.equal(context.choose({ ...idle, narrow: false }), 30);
  assert.equal(context.choose({ ...idle, viewing: true, idle: 15000 }), 60);
});
