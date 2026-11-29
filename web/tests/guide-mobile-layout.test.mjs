import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/game/windows/Guide.js', import.meta.url), 'utf8');
const helpers = source.slice(source.indexOf('function guideFont('), source.indexOf('\nvar ae = '));
const profile = (width, height, scale, density, inset = {}) => {
  const root = { k: scale * density };
  const context = { i: { touch: true, short: width > height, narrow: true }, se: () => 8 * density,
    guideDensity: () => density, document: { documentElement: {} },
    getComputedStyle: () => ({ getPropertyValue: (name) => inset[name.replace('--safe-', '')] || 0 }),
  };
  vm.runInNewContext(`${helpers}\nglobalThis.helpers = { guideFont, guideSafeBounds, guideViewport };`, context);
  return { ...context.helpers, context, root, width: width / scale, height: height / scale };
};

for (const [width, height, scale] of [[740, 360, 0.9], [915, 412, 0.9], [390, 844, 0.85]]) {
  test(`coach remains readable and its skip control stays usable at ${width} × ${height}`, () => {
    for (const density of [2, 3]) {
      const fixture = profile(width, height, scale, density);
      assert.equal(fixture.guideFont(fixture.root, 8.8) / density, 12);
      assert.equal(fixture.guideFont(fixture.root, 14, 14) / density, 14);
      const context = { ...fixture.context, i: { touch: true }, W: fixture.root,
        Le: { lay: {} }, Oe: { lay: { h: 1 } } };
      const begin = source.indexOf('    if (i.touch) {\n      const unit = guideDensity() / W.k;');
      const end = source.indexOf('\n    let l2 = R(', begin);
      vm.runInNewContext(source.slice(begin, end), context);
      assert.ok(Math.abs(context.Le.lay.minW * scale - 44) < 1e-8);
      assert.ok(Math.abs(context.Le.lay.minH * scale - 44) < 1e-8, 'skip reserves its full height in the coach row');
      assert.equal(context.Le.lay.justify, 'center');
    }
  });
}

test('coach placement clamps all paths inside landscape notch and home-indicator insets', () => {
  const fixture = profile(740, 360, 0.9, 3, { left: 44, right: 44, bottom: 21 });
  const begin = source.indexOf('    let bounds = guideViewport(W, e2, t2), place = ');
  const end = source.indexOf('\n  } }), G = ', begin);
  const context = { ...fixture.context, guideViewport: fixture.guideViewport, W: fixture.root,
    k: (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max)),
    G: (value) => value, R: (value) => value, P: false, I: {}, H: 15,
    F: 'compact', _e: [], y2: true, Q: { lay: { h: 0 } }, X: { h: 0 }, te: () => ({ chatBottom: 26 }),
  };
  vm.runInNewContext(`globalThis.placeCoach = (e2, t2, n2, r2) => { ${source.slice(begin, end)} };`, context);
  for (const target of [null, { x: 0, y: 0, w: 44, h: 44 }, { x: fixture.width - 20, y: fixture.height - 30, w: 44, h: 44 }]) {
    for (const cue of ['fight', 'cpPick', 'turnIn']) {
      context.M2 = target;
      context.j2 = { cue };
      const [x, y] = context.placeCoach(fixture.width, fixture.height, 300, 160);
      assert.ok(x * 0.9 >= 44 + 8 - 1e-8);
      assert.ok((x + 300) * 0.9 <= 740 - 44 - 8 + 1e-8);
      assert.ok(y * 0.9 >= 8 - 1e-8);
      assert.ok((y + 160) * 0.9 <= 360 - 21 - 8 + 1e-8);
    }
  }
});

test('short mobile coach selects a compact card without portrait artwork', () => {
  const begin = source.indexOf('F = e2 || i.touch && i.short ?');
  const end = source.indexOf(', Be(), L.shown = ', begin);
  const context = { i: { touch: true, short: true }, e2: null, g2: { x: 0, w: 40 }, y2: true, c2: 800,
    mobileCoach: { main: 16, wrap: 280 }, he: {}, de: {}, A: {}, ue: {}, le: {} };
  vm.runInNewContext(source.slice(begin, end), context);
  assert.equal(context.F, 'compact');
  assert.equal(context.b2, context.mobileCoach);
  const artwork = source.slice(source.indexOf('Q.shown = F !== `compact`'), source.indexOf(', Q.lay.w = ', source.indexOf('Q.shown = F !== `compact`')));
  context.Q = {};
  vm.runInNewContext(artwork, context);
  assert.equal(context.Q.shown, false);
});

test('skip preserves the existing guide and contextual-hint dismiss actions', () => {
  const begin = source.indexOf('  Le.tapFloor = ');
  const end = source.indexOf('\n  let Z = ', begin);
  const actions = [];
  const context = { i: { touch: true }, Le: { onTap(run) { this.run = run; } }, j2: { hint: 'test-hint' },
    e: (hint) => hint, c: (...args) => actions.push(args), f: (...args) => actions.push(args), $: 'fight' };
  vm.runInNewContext(source.slice(begin, end), context);
  assert.equal(context.Le.tapMin, 44);
  context.Le.run();
  assert.deepEqual(actions[0], ['test-hint', 'skip']);
  context.j2 = null;
  context.Le.run();
  assert.deepEqual(actions[1], ['fight']);
});
