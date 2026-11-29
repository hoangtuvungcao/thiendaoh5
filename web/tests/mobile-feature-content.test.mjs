import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const readSource = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const skills = readSource('windows/MartialSkillsWindow.js');
const market = readSource('windows/MarketAuctionWindow.js');
const inputs = readSource('data/itemsAndEquipmentCatalog.js');
const inventory = readSource('windows/InventoryBagWindow.js');

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `missing source block: ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated source block: ${marker}`);
}

class Node {
  constructor(root, lay = {}, spec = {}) {
    this.root = root;
    this.lay = { ...lay };
    this.spec = spec;
    this.kids = [];
    this.c = { active: true };
    this.shown = true;
  }
  add(child) { child.parent = this; this.kids.push(child); return child; }
  set(options) { Object.assign(this, options); }
  setWrap(width) { this.wrap = width; }
  onTap(callback) { this.tap = callback; return this; }
  clear() { this.kids = []; }
  measure() {}
}

function descendants(node) {
  return [node, ...node.kids.flatMap(descendants)];
}

test('manual Tam Phap resizes its real map and sidebar without exceeding the body', () => {
  const method = block(skills, '  fitMap() {');
  for (const width of [220, 360, 540, 604, 650, 740, 900, 1100]) {
    let size;
    const context = { M: { short: true, narrow: true }, ri: () => 360 };
    vm.runInNewContext(`${block(skills, 'function manualTamPhapColumns(e2)')}\nglobalThis.methods = { ${method} };`, context);
    const controller = {
      w: { inner: () => width }, r: { dirty() {} }, shortSide: { lay: { w: 400 } },
      head: { measure() {}, mh: 40 }, map: { size: 0, measureAt: () => 300, setSize: (value) => size = value, sync() {} },
      view: () => ({}), pickId() {}, next() {}, st: {}, surge: false,
    };
    context.methods.fitMap.call(controller);
    const side = controller.shortSide.shown ? controller.shortSide.lay.w : 0;
    assert.ok(size + side + (side ? 8 : 0) <= width - 16, `${width}px body must contain both columns`);
    assert.ok(size >= Math.min(280, width - 16), 'map uses the full available width on small bodies');
    assert.equal(controller.inline, side > 0, 'hidden inline details use the existing node popup');
    if (side) assert.ok(side >= 280 && side <= 400);
  }
});

test('manual Tam Phap keeps node details reachable in the compact popup mode', () => {
  const context = { A: { sfx() {} } };
  vm.runInNewContext(`globalThis.methods = { ${block(skills, '  tap(e2, t2) {')} };`, context);
  let chosen;
  context.methods.tap.call({ inline: false, tray: null, choose: (...values) => chosen = values }, { id: 'tam-phap-node' }, 'anchor');
  assert.deepEqual(chosen, ['tam-phap-node', 'anchor']);
});

function sellLayout(width, { narrow = true, short = false } = {}) {
  const callbacks = [], forms = [];
  const root = { k: 1.8 };
  const state = { sel: null, cur: 'ngoc', qty: 1, lots: 1, unit: 1 };
  const inventory = [{ uid: 'owned-item', id: 'potion', qty: 10 }];
  class Bag extends Node {
    constructor(root, width, pick, geometry) { super(root); this.width = width; this.pick = pick; this.geometry = geometry; }
    fill() {}
  }
  class Form {
    constructor(_controller, _host, item, width) { forms.push({ item, width }); }
    sync() {}
    revealPrice() {}
  }
  const context = {
    b: { narrow, short, touch: true }, R: Node, I: Node, L: Node, pn: Bag, hn: Form, ye: Node,
    Tt: () => width, Q: () => !short, $: (_root, value) => value, Z: (_root, value) => value,
    V: () => 1.15, devicePixelRatio: () => 2, z: {}, v: (key) => key,
    we(parent) { return parent.add(new Node(root)).add(new Node(root)); },
    S: { inventory }, u: () => true, O: { mine: { total: 0 } },
    k: class { on = false; done() {} }, lt: () => [['ngoc']], Y: () => '', at: () => true, d: () => true, _t() {}, mt: () => ({ ref: 10 }),
  };
  // A normal heading contains a text child, as the live window helper does.
  context.we = (parent) => { const heading = parent.add(new Node(root)); heading.add(new Node(root)); return heading; };
  vm.runInNewContext(`${block(market, 'function sellBagCellSize(e2)')}\n${block(market, 'function mn(e2, t2)')}\nglobalThis.mount = mn;`, context);
  const host = new Node(root);
  context.mount({ w: {}, r: root, st: state, bind: (callback) => callbacks.push(callback), drop() {} }, host);
  const update = () => callbacks.forEach((callback) => callback());
  update();
  return { layout: host.kids[0], forms, state, update, inventory };
}

test('market sell keeps the full picker and form width before and after mobile selection', () => {
  for (const [width, short] of [[340, false], [440, false], [560, true], [700, true]]) {
    const mounted = sellLayout(width, { short });
    for (const selected of [null, 'owned-item', null]) {
      mounted.state.sel = selected;
      mounted.update();
      assert.equal(mounted.layout.lay.dir, 'col');
      assert.equal(mounted.layout.kids[0].lay.w, undefined, 'item picker stretches across the body');
      assert.ok(mounted.forms.at(-1).width >= width - 20, 'sell details retain the full body width');
    }
  }
  const desktop = sellLayout(900, { narrow: false });
  assert.equal(desktop.layout.lay.dir, 'row');
  assert.equal(desktop.layout.kids[0].lay.w, 443, 'wide windows retain both columns');
});

test('sell inventory cells keep a 44 CSS pixel floor at varying densities and UI scales', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.1]) {
    const context = { b: { touch: true }, devicePixelRatio: () => ratio, V: () => 1.15 };
    vm.runInNewContext(`${block(market, 'function sellBagCellSize(e2)')}\nglobalThis.size = sellBagCellSize;`, context);
    assert.ok(context.size({ k: ratio * scale }) * 1.15 * scale >= 44);
  }
});

function sellForm(width) {
  const root = { fs: () => 14 };
  class Stepper extends Node {
    constructor(...args) { super(...args); this.add(new Node(root)); this.add(new Node(root)); this.add(new Node(root)); }
  }
  const currencies = [['ngoc', 'gems'], ['td', 'coins'], ['ltt', 'stone']];
  const context = {
    U: Node, R: Node, I: Node, J: Node, L: Node, q: Node, G: Node, K: Node, Be: Stepper, Dt: Node, jt: Node,
    B: {}, N: {}, z: {}, b: { narrow: true, short: false, row: 'sm', ctl: 'lg' },
    v: (key) => key, At: (root, text, lay) => Object.assign(new Node(root, lay), { text }),
    ut: () => ({ stackable: true }), X: () => ({}), Mt: () => '#fff', lt: () => currencies, d: () => true, Y: () => '', mt: () => ({ ref: 10 }), m: () => 1000000,
    p: [12, 24, 48], f: 0.1,
  };
  vm.runInNewContext(`${block(market, 'var hn = class {')}\nglobalThis.Form = hn;`, context);
  const host = new Node(root);
  const form = new context.Form({ r: root, st: { qty: 1, lots: 1, cur: 'ngoc', unit: 10, hours: '24' }, cap: () => 10 }, host, { uid: 'owned', id: 'potion', qty: 99 }, width, {});
  return { host, form };
}

test('compact sell forms put labels and large controls on separate rows', () => {
  for (const width of [240, 320, 400]) {
    const { host, form } = sellForm(width);
    for (const key of ['ui.market.qty', 'ui.market.splitLots', 'ui.market.payCur', 'ui.market.duration']) {
      const label = descendants(host).find((node) => node.text === key);
      assert.equal(label.parent.lay.dir, 'col', `${key} must not squeeze the controls`);
    }
    assert.equal(form.unit.parent.lay.dir, 'col', 'typed price and reference-price action each use a full row');
    assert.equal(form.hours[0][1].parent.lay.dir, width < 260 ? 'col' : 'row', 'very narrow bodies keep every duration option reachable');
  }
  const wide = sellForm(500);
  assert.equal(wide.form.unit.parent.lay.dir, 'row');
});

function nativeInputDock() {
  const elements = [];
  const element = () => ({ style: {}, events: {}, append() {}, addEventListener(type, callback) { this.events[type] = callback; }, offsetHeight: 60 });
  const context = {
    e: () => ({}), ks() {}, k: { touch: true, narrow: true }, W: {}, Ws: { md: 6 }, Rs: () => '', Xi: () => '', As: 'sans-serif',
    document: { createElement() { const node = element(); elements.push(node); return node; }, body: { appendChild() {} } },
    visualViewport: { offsetTop: 5 }, oa: { vv: 250 },
  };
  vm.runInNewContext(`${inputs.slice(inputs.indexOf('var X = e(ks(), 1)'), inputs.indexOf('\nvar Q = null'))}\nglobalThis.getDock = Lc; globalThis.placeDock = zc; globalThis.styles = { hidden: Fc, visible: Ic };`, context);
  return { context, dock: context.getDock(), elements };
}

test('native keyboard dock has full-size input and submit controls without shrinking the input', () => {
  const { context, dock } = nativeInputDock();
  assert.equal(context.styles.visible.height, '44px');
  assert.equal(context.styles.visible.minHeight, '44px');
  assert.equal(context.styles.visible.fontSize, '16px', 'typing must not trigger iOS auto-zoom');
  assert.equal(context.styles.visible.boxSizing, 'border-box');
  assert.equal(context.styles.visible.minWidth, 'min(160px, 42vw)');
  assert.equal(dock.ok.style.height, '44px');
  assert.equal(dock.chip.style.minWidth, '0', 'long channel labels can shrink before the text field');
  const inputStyle = { ...context.styles.visible, ...context.styles.hidden };
  assert.equal(inputStyle.minWidth, '0');
  assert.equal(inputStyle.minHeight, '0', 'undocking restores the invisible input geometry');
  dock.box.style.display = 'flex';
  context.placeDock();
  assert.equal(dock.box.style.top, '195px');
  context.oa.vv = 20;
  context.placeDock();
  assert.equal(dock.box.style.top, '5px', 'an extreme keyboard resize cannot place the dock above the visible viewport');
});

test('default native canvas text fields retain 44 CSS pixels while explicit feature sizes remain honored', () => {
  const begin = inputs.indexOf('    let r2 = n2.size ?? `md`');
  const end = inputs.indexOf('\n    super(e2,', begin);
  assert.ok(begin >= 0 && end > begin);
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.1]) for (const size of ['sm', 'md', 'lg']) {
    const context = { n2: { size }, k: { touch: true, narrow: true }, e2: { k: ratio * scale, tz: 1 }, Os: ratio, Ps: () => ratio };
    vm.runInNewContext(`${inputs.slice(begin, end)}\nglobalThis.height = c2;`, context);
    assert.ok(context.height * scale >= 44);
  }
  const context = { n2: { size: 'sm', h: 32 }, k: { touch: true, narrow: true } };
  vm.runInNewContext(`${inputs.slice(begin, end)}\nglobalThis.height = c2;`, context);
  assert.equal(context.height, 32, 'a feature can still intentionally specify its field height');
});

test('inventory uses separate 44 CSS pixel cells and keeps every slot after reducing columns', () => {
  const bag = readSource('ui/bag.js');
  const start = bag.indexOf('P = (e2, t2) => (n2) => {');
  const end = bag.indexOf(', F = ', start);
  assert.ok(start >= 0 && end > start);
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.1]) for (const phone of [true, false]) {
    const context = {
      u: { touch: true, narrow: true }, inventoryDensity: () => ratio, q: () => phone,
      J: (_root, value) => value * 0.9, Q: { m: { cell: 41 } }, V: () => 64, de: () => 33,
    };
    vm.runInNewContext(`var ${bag.slice(start, end)}; var W = P; globalThis.methods = { ${block(inventory, '  fit(e3) {')} };`, context);
    const width = 330 / scale;
    const fit = context.methods.fit.call({ w: { root: { k: ratio * scale } }, gap: 4 }, width);
    assert.ok(fit.size * scale >= 44, 'a small saved UI scale cannot shrink inventory items below the touch floor');
    assert.ok(fit.cols * fit.size + (fit.cols - 1) * 4 <= width, 'each item gets its own space within the body');
    assert.ok(Math.ceil(64 / fit.cols) * fit.cols >= 64, 'extra rows retain the full bag capacity');
  }
});
