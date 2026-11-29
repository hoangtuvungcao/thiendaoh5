import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { touchFont, touchRoleFont, touchUnits } from '../src/game/ui/touchUiMetrics.js';

const source = path => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const section = (code, first, last) => {
  const begin = code.indexOf(first), end = code.indexOf(last, begin);
  assert.ok(begin >= 0 && end > begin, first);
  return code.slice(begin, end);
};

function metrics(touch, density, scale, short = true) {
  const code = source('ui/canvasButtonsAndInputs.js');
  const context = { o: { touch, narrow: true, short }, P: () => density, b: () => density * scale, c: () => 1, touchFont, touchUnits };
  const q = section(code, 'var q = ', '\nfunction Oe(');
  const minimum = section(code, 'Ge = { xs: 28', ';\nfunction Z(');
  const size = section(code, 'function Z(', '\nvar Je = ');
  const label = section(code, 'function Ze(', '\nvar Q = ');
  vm.runInNewContext(`${q}\nvar ${minimum};\n${size}\n${label}\nglobalThis.metrics = { height: Z, label: Ze };`, context);
  return context.metrics;
}

test('visible controls and labels retain CSS sizes across DPR and saved mobile scale', () => {
  for (const density of [1, 2, 3]) for (const scale of [0.6, 0.85, 1, 1.1]) for (const short of [false, true]) {
    const root = { k: density * scale * (short ? 0.9 : 0.85), tz: 1 };
    const m = metrics(true, density, scale, short);
    for (const size of ['xs', 'sm', 'md', 'lg']) {
      const height = m.height(root, size), cssHeight = height * root.k / density;
      const cssFont = m.label(root, height).px * root.k / density;
      assert.ok(cssHeight >= (size === 'lg' ? 48 : 44) - 1e-8);
      assert.ok(cssFont >= 14 - 1e-8 && cssFont <= cssHeight * 0.36 + 1e-8);
    }
    assert.ok(Math.abs(touchUnits(root, 44, density, 60 * density / root.k) * root.k / density - 60) < 1e-8);
  }
  const mouse = metrics(false, 1, 1);
  assert.deepEqual(['xs', 'sm', 'md', 'lg'].map(size => mouse.height({}, size)), [24, 27, 32, 42]);
});

test('main role fonts have readable phone floors without changing mouse typography', () => {
  const fonts = section(source('ui/canvasFlexLayoutNode.js'), 'Te = { micro: ', ', je = ');
  for (const density of [1, 2, 3]) for (const short of [false, true]) {
    const context = { s: { touch: true, narrow: true, short }, h: density, we: () => 0, touchRoleFont };
    vm.runInNewContext(`var ${fonts};globalThis.font = Ae;`, context);
    for (const [role, floor] of Object.entries({ micro: 10, microSm: 10, xs: 12, sm: 13, md: 14, lg: 15, xl: 16, x2: 18, x3: 22 })) {
      assert.equal(context.font(role) / density, floor);
    }
    context.s.touch = false;
    assert.equal(context.font('md') / density, short ? 11.5 : 12);
  }
});

test('explicit compact button dimensions preserve touch space and free art stays opt-in', () => {
  const code = source('ui/canvasButtonsAndInputs.js');
  const begin = code.indexOf('  restyle() {'), end = code.indexOf('\n    let s2 = this.look()', begin);
  const sizing = `${code.slice(begin, end)}\n  }`;
  for (const density of [1, 3]) {
    const root = { k: density * 0.7 };
    const context = { o: { touch: true, narrow: true }, P: () => density, Z: () => 30, Je: (_root, v) => v, touchUnits };
    vm.runInNewContext(`globalThis.controller = { ${sizing} };`, context);
    for (const square of [false, true]) {
      const node = { root, o: { size: 'xs' }, lay: { w: 12, h: 12 }, square };
      context.controller.restyle.call(node);
      assert.ok(node.lay.h * root.k / density >= 44 - 1e-8);
      assert.ok(node.lay.minW * root.k / density >= 44 - 1e-8);
      if (square) assert.ok(node.lay.w * root.k / density >= 44 - 1e-8);
    }
    const art = { root, o: { size: 'xs', free: true }, lay: { w: 12, h: 12 }, square: true };
    context.controller.restyle.call(art);
    assert.equal(art.lay.h, 12);
  }
});

test('vertical flex shrinking honors explicit minimum touch heights', () => {
  const code = source('ui/canvasFlexLayoutNode.js');
  const arrange = section(code, '  arrange(e4, t2, n2, r2) {', '\n  paint() {');
  let minimums;
  const context = { pt: () => [0, 0, 0, 0], Ht: class {}, $e: (sizes, _weights, floors) => { minimums = floors; return sizes; } };
  vm.runInNewContext(`globalThis.node = { ${arrange} };`, context);
  const children = [44, 0].map(minH => ({ shownV: true, lay: { shrink: 1, minH }, mw: 50, mh: 60, arrange() {} }));
  context.node.arrange.call({ k: 1, c: {}, lay: { dir: 'col' }, kids: children, placeY() {}, paint() {} }, 0, 0, 100, 80);
  assert.deepEqual(Array.from(minimums), [44, 0]);
});
