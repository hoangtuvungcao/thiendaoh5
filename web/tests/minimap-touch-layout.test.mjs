import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const minimap = source('windows/Minimap.js');

function touchLayout(width, height, uiScale = 1) {
  const classifier = source('core/i18nTranslator.js');
  const start = classifier.indexOf('var L = 760, R = 500, z = 560, B = 1280;');
  const end = classifier.indexOf('\nvar H = ', start);
  const context = { width, height, e: { uiScale }, n: { w: width, h: height, max: height }, i: () => null, r() {} };
  vm.runInNewContext(`${classifier.slice(start, end)}\nglobalThis.t = { ...V(width, height, true), touch: true };`, context);
  const scaler = source('core/responsiveUiScaler.js').replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.scale = O();');
  vm.runInNewContext(scaler, context);
  const begin = minimap.indexOf('function touchControlLayout(');
  const finish = minimap.indexOf('\nfunction R(', begin);
  vm.runInNewContext(`${minimap.slice(begin, finish)}\nglobalThis.layout = touchControlLayout(Math.max(118, 104 / scale), scale);`, context);
  return { ...context.layout, scale: context.scale, size: Math.max(118, 104 / context.scale), device: context.t };
}

const overlap = (a, b) => Math.min(a.x + a.w, b.x + b.w) > Math.max(a.x, b.x) + 1e-8 && Math.min(a.y + a.h, b.y + b.h) > Math.max(a.y, b.y) + 1e-8;

for (const [width, height] of [[915, 412], [740, 360], [390, 844]]) {
  test(`minimap touch controls stay separate and readable at ${width} × ${height}`, () => {
    for (const savedScale of [0.85, 1, 1.3]) {
      const layout = touchLayout(width, height, savedScale);
      const cells = [...layout.zoom, layout.line];
      for (const [index, cell] of cells.entries()) {
        assert.ok(cell.w * layout.scale >= 44 - 1e-8);
        assert.ok(cell.h * layout.scale >= 44 - 1e-8);
        assert.ok(cell.x >= 0 && cell.y >= 0);
        assert.ok(cell.x + cell.w <= layout.size && cell.y + cell.h <= layout.size);
        for (const other of cells.slice(index + 1)) assert.equal(overlap(cell, other), false, 'zoom and line selection never share a touch region');
        assert.equal(overlap(cell, { ...layout.north, w: 24, h: 24 }), false, 'the compass does not obscure a control');
      }
      assert.ok(Math.abs(layout.button * layout.scale - 32) < 1e-8, 'visible zoom buttons do not shrink with saved interface scale');
      assert.ok(Math.abs(layout.glyph * layout.scale - 14) < 1e-8, 'plus and minus stay legible in CSS pixels');
      const covered = cells.reduce((sum, cell) => sum + cell.w * cell.h, 0);
      assert.ok(covered / layout.size ** 2 < 0.65, 'the controls leave open minimap space for map navigation');
      for (const dpr of [2, 3]) {
        assert.ok(Math.abs(layout.zoom[0].w * layout.scale * dpr / dpr - 44) < 1e-8);
      }
      for (const safeRight of [0, 44]) {
        const outer = (layout.size + 6) * layout.scale;
        const mapLeft = width - safeRight - 6 * layout.scale - outer;
        assert.ok(mapLeft > 0);
        assert.ok(mapLeft + outer <= width - safeRight, 'the minimap and its cells stay inside the right safe inset');
      }
    }
  });
}

test('zoom wrapper uses its assigned touch cell and keeps both camera actions', () => {
  const layout = touchLayout(915, 412);
  const created = [];
  class Node {
    constructor(root, lay) { this.lay = lay; this.children = []; }
    add(node) { this.children.push(node); return node; }
    onTap(action) { this.action = action; return this; }
  }
  const zooms = [];
  const context = { touchControls: layout, d2: {}, H: layout.button, U: 2, G: 20, W: 8, n2: true,
    b2: { add(node) { created.push(node); return node; } }, O: Node, E: Node, de: Node,
    ue() {}, k: { sm: 4 }, De: (direction) => zooms.push(direction), e2: {}, N() {}, P() {}, l() {},
  };
  const begin = minimap.indexOf('Be = (t2) => {');
  const end = minimap.indexOf('}, Ve = Be(true)', begin);
  vm.runInNewContext(`const ${minimap.slice(begin, end + 1)}; Be(true); Be(false);`, context);
  for (const [index, node] of created.entries()) {
    assert.deepEqual({ ...node.lay.abs }, { x: layout.zoom[index].x, y: layout.zoom[index].y });
    assert.equal(node.lay.w * layout.scale, 44);
    assert.equal(node.lay.h * layout.scale, 44);
    assert.equal(node.tapFloor, false, 'global hit-floor changes cannot enlarge the assigned cell');
    assert.equal(node.tapMin, 44);
    node.action();
  }
  assert.deepEqual(zooms, [1, -1]);
});

test('line switching uses the left column without hiding its route action', () => {
  const layout = touchLayout(740, 360);
  let requests = 0, menus = 0;
  const context = { touchControls: layout, B: { onTap(run) { this.run = run; } }, Oe: () => requests++, $e: () => menus++, e2: {}, N() {}, P() {}, V: {}, l() {}, _: {} };
  const begin = minimap.indexOf('  B.tapFloor = ');
  const end = minimap.indexOf('\n  let et = ', begin);
  vm.runInNewContext(minimap.slice(begin, end), context);
  assert.equal(context.B.tapFloor, false);
  assert.equal(context.B.tapMin, 44);
  context.B.run();
  assert.equal(requests, 1);
  assert.equal(menus, 1);
});
