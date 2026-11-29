import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

function fixture() {
  const source = readFileSync(new URL('../src/game/core/gameWorldController.js', import.meta.url), 'utf8');
  const visibilityStart = source.indexOf('      let te2 = Rt.n, T2 = performance.now(), E2 = new Bt(), ne2 =');
  const visibilityEnd = source.indexOf('\n      document.addEventListener(`visibilitychange`, ne2);', visibilityStart);
  const sampleStart = source.indexOf('      let k2 = setInterval(() => {', visibilityEnd);
  const sampleEnd = source.indexOf('      }, 500), ie2 = new ResizeObserver', sampleStart);
  assert.ok(visibilityStart > 0 && visibilityEnd > visibilityStart && sampleStart > visibilityEnd && sampleEnd > sampleStart);
  const calls = { pause: 0, samples: 0, downgraded: 0 };
  let now = 1000;
  const context = {
    document: { visibilityState: 'hidden' }, performance: { now: () => now },
    Rt: { n: 5 }, It: { fps: 60 }, p2: { renderer: null }, b2: 19, C2: 19, S2: 59, x2: 0, Ur: 3,
    Bt: class { pause() { calls.pause++; } sample() { calls.samples++; } },
    N: { fps: 'auto', otherFx: 'auto', saver: false }, R: { worldReady: true, mapId: 'village' },
    w2: () => 60, Et: () => calls.downgraded++, i: { on: false }, L: {}, _2: 0,
    Lt: { scene: { views: new Map() } }, St() {},
  };
  const sampleBody = source.slice(source.indexOf('\n', sampleStart) + 1, sampleEnd);
  vm.runInNewContext(source.slice(visibilityStart, visibilityEnd) + `\nglobalThis.onVisibility = ne2; globalThis.tick = () => { ${sampleBody} };`, context);
  return { context, calls, at(value) { now = value; } };
}

test('a hidden tab does not feed throttled frames into adaptive quality or FPS telemetry', () => {
  const f = fixture();
  for (let index = 0; index < 1000; index++) f.context.tick();
  assert.equal(f.calls.samples, 0);
  assert.equal(f.calls.downgraded, 0);
  assert.deepEqual([f.context.b2, f.context.C2, f.context.S2, f.context.It.fps], [19, 19, 59, 60]);
});

test('visibility resets frame time and accumulated downgrade counters before foreground sampling resumes', () => {
  const f = fixture();
  f.at(120000);
  f.context.document.visibilityState = 'visible';
  f.context.onVisibility();
  assert.deepEqual([f.context.b2, f.context.C2, f.context.S2], [0, 0, 0]);
  f.at(120500);
  f.context.Rt.n += 30;
  f.context.tick();
  assert.equal(f.context.It.fps, 60, 'the hidden two minutes are excluded from the foreground FPS window');
  assert.equal(f.calls.samples, 1);
  assert.equal(f.calls.pause, 1);
  assert.equal(f.calls.downgraded, 0);
});
