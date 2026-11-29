import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL(`../src/game/${file}`, import.meta.url), 'utf8');
const bank = read('windows/NpcDialogAndSmithWindow.js');
const bag = read('ui/bag.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const scroll = read('ui/scroll.js');

function block(source, marker, from = 0) {
  const start = source.indexOf(marker, from);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  let depth = 0;
  for (let index = source.indexOf('{', start); index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function mount({ ratio = 2, scale = 0.81, dev = 'land', touch = true, width = 356.76 } = {}) {
  const root = { k: ratio * scale, dirty() {} };
  const transfers = [];
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.c = { x: 0, y: 0, setPosition(x, y) { this.x = x; this.y = y; }, bringToTop() {} };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    remove(child) { this.kids.splice(this.kids.indexOf(child), 1); }
    clear() { this.kids = []; }
    paint() {}
    placeY(value) { this.c.y = Math.round(value * this.k); }
  }
  class Item extends Node {
    constructor(root, lay, options) {
      super(root, { w: options.size * options.k, h: options.size * options.k, ...lay });
      this.options = options;
    }
    set(value) { Object.assign(this.options, value); }
  }
  class Help extends Node {
    constructor(root, lay, title, lines, size) {
      super(root, { w: 28 / scale, h: 28 / scale, ...lay });
      this.title = title; this.lines = lines; this.size = size;
    }
  }
  const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
  const context = {
    j: { dev, touch, short: dev === 'land' }, z: Node, s: Node, Ht: class {},
    Sa: Item, Ii: Help, pt: pads, A: (node) => node.root.dirty(),
    Hr: () => ratio, Kr: () => touch ? 1.15 : 1, qr: { bag: 60 },
    Nr: () => undefined, Wi: (value) => value, cn: () => 1,
    ua: () => true, aa: (...args) => transfers.push(args), k: (key) => key, v: (value) => value < 1 ? 0 : value,
  };
  const factorsStart = bank.indexOf('var Qc = ');
  const factorsEnd = bank.indexOf(', _l = class {', factorsStart);
  const fitsStart = bag.indexOf('P = (e2, t2) => (n2) => {');
  const fitsEnd = bag.indexOf(', I = class', fitsStart);
  const scrollStart = scroll.indexOf('U = class e2 extends s {');
  assert.ok(factorsStart >= 0 && factorsEnd > factorsStart);
  assert.ok(fitsStart >= 0 && fitsEnd > fitsStart && scrollStart >= 0);
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    var ${bag.slice(fitsStart, fitsEnd)};
    var Ho = P, Wo = F;
    ${bank.slice(factorsStart, factorsEnd)};
    var ${block(bag, 'M = class extends s {')};
    globalThis.Grid = M;
    globalThis.Scroller = class e2 extends s {
      static edgeOf = null;
      constructor(root) {
        super(root); this.content = new s(root, { dir: 'col', align: 'stretch' });
        this.axis = 'y'; this.bar = true; this.gutter = true; this.pins = []; this.lists = [];
        this.pos = 0; this.target = null;
      }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      place() {}
      cull() {}
    };
    ${block(bank, 'function bankHelp(e2, t2, n2, r2)')}
    globalThis.help = bankHelp;
    globalThis.metrics = { fit: dl, size: fl, extent: ml, gap: hl };
    globalThis.actions = { ${block(bank, '  cell(e2, t2, n2) {')} };
  `, context);
  Object.assign(Node.prototype, context.flex);
  const logicalWidth = width / scale;
  const nominal = context.metrics.extent(root), gap = context.metrics.gap(root);
  const camera = new context.Scroller(root);
  camera.cap = () => 180 / scale;
  const grid = camera.content.add(new context.Grid(root, {}, {
    width: () => logicalWidth, fit: (value) => context.metrics.fit(value, nominal, gap, root),
    gap, rowGap: gap, center: dev === 'phone', make: (size) => new Node(root, { w: size, h: size }),
  }));
  const controller = { r: root, cells: new WeakMap() };
  grid.sync(64, (cell) => context.actions.cell.call(controller, cell, null, 'put'));
  const arrange = () => {
    // Native grid corrects its initial width after the real scroll gutter is allocated.
    for (let pass = 0; pass < 3; pass++) {
      camera.lay.w = logicalWidth;
      camera.measure();
      camera.arrange(0, 0, logicalWidth, camera.mh);
    }
  };
  arrange();
  return { root, context, Node, camera, grid, controller, arrange, transfers, scale, ratio, width };
}

test('bank grids reserve separate full-size touch slots inside the real scroll allocation', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 1, 1.1]) {
    for (const dev of ['phone', 'land', 'tablet']) for (const width of [270, 330, 356.76]) {
      const { grid, scale: cssScale, ratio: density, width: cameraWidth } = mount({ ratio, scale, dev, width });
      assert.equal(grid.cells.length, 64, 'all bag/storage slots remain available on extra scroll rows');
      const firstRow = grid.cells.filter((cell) => cell.y === 0);
      assert.ok(firstRow.length >= 2);
      for (const [index, cell] of firstRow.entries()) {
        const item = cell.kids[0];
        const x = (grid.c.x + cell.c.x + item.c.x) / density;
        const size = item.w * cssScale;
        assert.ok(size >= 44, `${dev}/${density}/${cssScale}: native item size ${size}`);
        assert.ok(cell.w * cssScale >= size - 0.02, 'the grid allocates the full native item width');
        assert.ok(x >= 0 && x + size <= cameraWidth + 0.01, 'edge hits stay inside the scroll camera');
        if (index) {
          const previous = firstRow[index - 1];
          assert.ok(previous.x + previous.w <= cell.x + 0.01, 'adjacent slot allocations never overlap');
        }
      }
      assert.ok(grid.mh > grid.h * 0.5 && grid.mh * cssScale > 180, 'the full capacity remains vertically scrollable');
    }
  }
});

test('bank retains its native withdraw action after reserving larger mobile slots', () => {
  const { context, controller, grid, transfers } = mount();
  context.actions.cell.call(controller, grid.cells[0], { uid: 'owned-material', qty: 3 }, 'take');
  const item = grid.cells[0].kids[0];
  item.options.onuse();
  assert.deepEqual(transfers, [['take', 'owned-material', 3]]);
  assert.equal(item.options.actions[0].icon, 'knapsack');
});

test('landscape bank help keeps its original icon inside a complete 44px allocation', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 1.1]) {
    const { context, root, Node } = mount({ ratio, scale });
    const slot = context.help(root, 'Kho đồ', ['original-help'], 24);
    const row = new Node(root, { dir: 'row', align: 'center', justify: 'end' });
    row.add(new Node(root, { w: 170 / scale, h: 44 / scale }));
    row.add(slot);
    row.measure(); row.arrange(0, 0, 356.76 / scale, row.mh);
    const icon = slot.kids[0];
    const hitX = slot.x * scale + icon.x * scale + (icon.w * scale - 44) / 2;
    assert.ok(slot.w * scale >= 44 && slot.h * scale >= 44);
    assert.ok(Math.abs(icon.w * scale - 28) < 0.01, 'the visible help glyph keeps its original physical size');
    assert.ok(hitX >= slot.x * scale && hitX + 44 <= (slot.x + slot.w) * scale + 0.01);
    assert.ok(hitX + 44 <= 356.76 + 0.01, 'right help hit stays inside the enclosing camera');
    assert.equal(icon.title, 'Kho đồ');
    assert.equal(icon.lines[0], 'original-help');
    assert.equal(icon.size, 24);
  }
  const desktop = mount({ dev: 'desktop', touch: false });
  const original = desktop.context.help(desktop.root, 'Kho đồ', [], 29);
  assert.equal(original.kids.length, 0, 'pointer help is still the original native helper');
  assert.equal(desktop.context.metrics.size(desktop.root), 57);
  assert.equal(desktop.context.metrics.fit(440, 57, 6.6, desktop.root).size, 57);
});
