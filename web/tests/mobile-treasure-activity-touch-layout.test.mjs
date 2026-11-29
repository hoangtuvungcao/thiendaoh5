import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { touchUnits } from '../src/game/ui/touchUiMetrics.js';

const read = path => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const treasure = read('windows/TreasureGachaWindow.js');
const activity = read('windows/ActivityWindow.js');
const nav = read('core/nav.js');
const parts = read('shared/parts.js');
const controls = read('ui/canvasButtonsAndInputs.js');
const nodes = read('ui/canvasFlexLayoutNode.js');
const scroll = read('ui/scroll.js');

function block(source, marker, from = 0) {
  const start = source.indexOf(marker, from);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function fixture({ density = 2, scale = 0.85, touch = true, narrow = true, short = false } = {}) {
  const responsive = { touch, narrow, short };
  const root = { k: density * scale, fs: () => 13 * density, dirty() {} };
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.tapFloor = true; this.tapMin = 0; this.tapRound = 0;
      this.c = { x: 0, y: 0, setAlpha() {}, getWorldTransformMatrix: () => ({ a: 1, b: 0, c: 0, d: 1 }) };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    setSkin() {}
    paintSep() {}
    onTap(action) {
      this.action = action;
      this.c.input = { hitArea: { setTo: (...bounds) => { this.hit = bounds; } } };
      return this;
    }
  }
  class Label extends Node {
    constructor(root, lay, style = {}, text = '', lineHeight = 1.2) {
      super(root, lay); this.text = text; this.fontPx = style.px ?? 13 * density; this.lineHeight = lineHeight;
    }
    intrinsic() {
      return [Math.min(this.wrap || Infinity, this.text.length * this.fontPx * 0.5 / this.k), this.fontPx * this.lineHeight / this.k];
    }
    style(style) { if (style.px) this.fontPx = style.px; }
    setWrap(width) { this.wrap = width; }
    flow(width) { this.setWrap(width); return false; }
    fontCtx() { return { measureText: text => ({ width: text.length * this.fontPx * 0.5 }) }; }
  }
  class WrapLabel extends Label {
    constructor(root, lay, style, lineHeight, lines, text) { super(root, lay, style, text, lineHeight); this.lines = lines; }
  }
  class NavLabel extends Label {
    constructor(root, px, weight, color, text, lineHeight) { super(root, {}, { px }, text, lineHeight); }
  }
  class Icon extends Node {
    constructor(root, size) { super(root, { w: size, h: size, shrink: 0 }); }
  }
  const palette = new Proxy({}, { get: () => '#333333' });
  const context = {
    _: Node, s: Node, h: Node, E: Node, P: Node, ht: Node, k: Node, F: Icon, S: Icon,
    g: Label, D: Label, w: WrapLabel, U: NavLabel, Ht: Label,
    t: responsive, o: responsive, u: palette, y: palette, M: palette, A: { lg: 6 },
    v: { lg: 6 }, H: { gold: { ink: ['#111', '#222'] } },
    x: () => density, r: () => scale, z: (root, value) => value / scale, C: value => value,
    m: () => 0, b: color => color, gt: () => null, q: (root, value) => value / scale,
    G() {}, W() {}, se: 74, $: () => short ? 'sm' : 'md', ie: 'medal:',
    B: (host, text) => host.add(new Label(root, {}, { px: 12 * density }, text)),
    Y: (root, size) => new Icon(root, size),
    Be: () => density, dt: {}, ft: {},
    pt: value => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value,
    treasurePixelRatio: density, touchUnits,
  };
  const scrollStart = scroll.indexOf('U = class e2 extends s {');
  vm.runInNewContext(`
    ${block(nodes, 'function $e(e4, t2, n2, r2)')}
    globalThis.Methods = class {
      ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {', '  paint() {', '  placeY(e4) {', '  syncHit() {'].map(marker => block(nodes, marker)).join('\n')}
    };
    ${block(nav, 'function oe(e2, t2, n2, r2, i2, a2, o2 = Math.round(r2 * 0.45))')}
    const Z = {}, Q = {};
    const ce = ${block(nav, 'ce = class extends _ {').replace('ce = ', '')};
    globalThis.Nav = ${block(nav, 'le = class extends _ {').replace('le = ', '')};
    globalThis.TaskBase = ((D, o) => ${block(controls, '_t = class extends ht {').replace('_t = ', '')})(D, o);
    globalThis.Scroll = ((v) => class e2 extends s {
      static edgeOf = null;
      constructor(root, lay, spec) {
        super(root, lay); this.axis = 'y'; this.content = new s(root, spec.content);
        this.pins = []; this.lists = []; this.pos = 0; this.target = null;
      }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      place() {}
      cull() {}
    })(value => value < 1 ? 0 : value);
    globalThis.reserveTreasure = ((g) => {
      ${block(treasure, 'function reserveMobileTreasureSidebar(nav)')}
      return reserveMobileTreasureSidebar;
    })(t);
  `, context);
  for (const name of ['intrinsic', 'measure', 'arrange', 'paint', 'placeY', 'syncHit']) Node.prototype[name] = context.Methods.prototype[name];
  context.f = context.TaskBase; context.e = responsive; context.o = palette; context.l = WrapLabel;
  context.p = (label, width) => label.setWrap(width); context.ue = () => density;
  vm.runInNewContext(`
    globalThis.TaskRow = ${block(parts, 'var h=class extends f{').replace('var h=', '')};
    globalThis.reserveActivity = ((D) => {
      ${block(activity, 'function reserveMobileActivityTask(row, action)')}
      return reserveMobileActivityTask;
    })(t);
  `, context);
  return { Node, Icon, root, density, scale, context };
}

function bounds(node, density) {
  let y = node.hit[1] / density;
  for (let parent = node; parent; parent = parent.parent) y += parent.c.y / density;
  return { y, h: node.hit[3] / density };
}

function mountTreasure(options = {}, reserve = true) {
  const result = fixture(options), { root, context, scale } = result;
  const actions = [];
  const menu = new context.Nav(root, {}, {
    items: ['Nổi bật', 'Giới hạn', 'Gói quà', 'Gói Tiên Duyên', 'Thẻ tu hành', 'Vật liệu', 'Đan dược', 'Đổi Linh Thạch', 'Trang bị', 'Linh thú', 'Pháp bảo', 'Ngoại trang', 'Tiên phủ'].map((text, index) => [String(index), text, 'shop']),
    value: '0', heads: { 0: 'Nổi bật', 4: 'Tu hành', 8: 'Ngoại trang' }, wrap: true,
  }, value => actions.push(value));
  const icons = menu.btns.map(row => ({ ...row.ic.lay }));
  const headingLayouts = menu.kids.filter(row => !menu.btns.includes(row)).map(row => ({ ...row.lay }));
  if (reserve) context.reserveTreasure(menu);
  const width = (options.width > 390 ? options.width * 0.18 : 137.5) / scale;
  const camera = new context.Scroll(root, { w: width }, { content: { dir: 'col', align: 'stretch', pad: [5, 6, 0, 0] } });
  camera.content.add(menu); camera.measure(); camera.arrange(0, 0, width, (options.width > 390 ? 200 : 366.5) / scale);
  return { ...result, menu, camera, icons, headingLayouts, actions };
}

test('Treasure sidebar allocates full touch targets inside its existing native scroll', () => {
  const original = mountTreasure({}, false);
  assert.ok(original.menu.btns.some(row => row.h * original.scale < 44), 'fixture reproduces undersized sidebar rows');
  for (const width of [390, 740, 915]) for (const density of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.15]) {
    const { menu, camera, icons, headingLayouts, density: ratio, scale: zoom } = mountTreasure({ width, density, scale, short: width > 390 });
    let bottom = -Infinity;
    for (const [index, row] of menu.btns.entries()) {
      const hit = bounds(row, ratio);
      assert.ok(row.h * zoom >= 44 - 1e-8, 'the actual layout reserves 44 CSS px');
      assert.ok(hit.h >= 44 - 1e-8);
      assert.ok(hit.y >= bottom - 1e-8, 'neighboring targets never overlap');
      assert.deepEqual(row.ic.lay.w, icons[index].w, 'decorative icon width is preserved');
      assert.deepEqual(row.ic.lay.h, icons[index].h, 'decorative icon height is preserved');
      bottom = hit.y + hit.h;
    }
    const last = menu.btns.at(-1);
    assert.ok((menu.y + last.y + last.h - camera.max) * zoom <= camera.h * zoom + 1e-8, 'the last category is reachable by scrolling');
    assert.deepEqual(menu.kids.filter(row => !menu.btns.includes(row)).map(row => ({ ...row.lay })), headingLayouts, 'category headings keep their layout');
  }
  assert.match(treasure, /reserveMobileTreasureSidebar\(R2\), R2\.measure\(\)/);
});

test('Treasure selection callbacks and non-mobile row allocations remain intact', () => {
  const { menu, actions } = mountTreasure();
  for (const row of menu.btns) row.action();
  assert.deepEqual(actions, Array.from({ length: 12 }, (_, index) => String(index + 1)));
  for (const options of [{ touch: false }, { narrow: false }]) {
    const before = mountTreasure(options, false), after = mountTreasure(options);
    assert.equal(JSON.stringify(after.menu.btns.map(row => row.lay)), JSON.stringify(before.menu.btns.map(row => row.lay)));
  }
});

function mountActivity(options = {}, reserve = true) {
  const result = fixture(options), { root, context, Node, scale, density } = result;
  const camera = new context.Scroll(root, { w: 352.58 / scale }, { content: { dir: 'col', align: 'stretch' } });
  const actions = [], rows = [], icons = [];
  for (let index = 0; index < 12; index++) {
    const action = () => actions.push(index);
    const row = camera.content.add(new context.TaskRow(root, { pad: [0, 8 / scale], minH: (index % 2 ? 27.689 : 30.065) / scale }, {
      icon: 'checklist', iconSize: 22.5 / scale, title: index ? 'Hoàn thành nhiệm vụ hằng ngày / Truy Nã' : 'Tham gia Yêu Vương thế giới',
      titleLines: 2, titlePx: 10.5 * density, sub: '0/1 · Lần tới 14:30', subLines: 9, subPx: 9.5 * density,
      width: () => 352.58 / scale, lh: [1.15, 1.1], titleFit: 0.85,
    }, action));
    row.tapFloor = !options.short;
    icons.push({ ...row.lead.lay });
    if (reserve) context.reserveActivity(row, action);
    row.trail.add(new Node(root, { w: 20 / scale, h: 15 / scale }));
    rows.push(row);
  }
  camera.measure(); camera.arrange(0, 0, 352.58 / scale, 300 / scale);
  return { ...result, camera, rows, icons, actions };
}

test('Activity actionable task rows reserve 44 CSS px without enlarging task icons', () => {
  const original = mountActivity({}, false);
  assert.ok(original.rows.some(row => row.h * original.scale < 44), 'fixture reproduces the captured task row allocations');
  for (const width of [390, 740, 915]) for (const density of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.15]) {
    const { rows, camera, icons, density: ratio, scale: zoom } = mountActivity({ width, density, scale, short: width > 390 });
    let bottom = -Infinity;
    for (const [index, row] of rows.entries()) {
      const hit = bounds(row, ratio);
      assert.ok(row.h * zoom >= 44 - 1e-8);
      assert.ok(hit.h >= 44 - 1e-8);
      assert.ok(hit.y >= bottom - 1e-8, 'adjacent task targets never overlap');
      assert.equal(row.lead.lay.w, icons[index].w); assert.equal(row.lead.lay.h, icons[index].h);
      bottom = hit.y + hit.h;
    }
    const last = rows.at(-1);
    assert.ok((last.y + last.h - camera.max) * zoom <= camera.h * zoom + 1e-8, 'the last task remains reachable by scrolling');
  }
  assert.match(activity, /reserveMobileActivityTask\(E3, f3\), E3\.trail\.add\(T3\)/);
});

test('Activity keeps task actions, completed rows, desktop allocations and reset inset behavior', () => {
  const { rows, actions, context, root, Node } = mountActivity();
  for (const row of rows) row.action();
  assert.deepEqual(actions, Array.from({ length: 12 }, (_, index) => index));
  const completed = new Node(root, { minH: 25 });
  context.reserveActivity(completed);
  assert.deepEqual(completed.lay, { minH: 25 });
  for (const options of [{ touch: false }, { narrow: false }]) {
    const before = mountActivity(options, false), after = mountActivity(options);
    assert.deepEqual(after.rows.map(row => row.lay), before.rows.map(row => row.lay));
  }
  assert.match(activity, /activityResetInset\(r2, activityHelp\.mw, d2\(l2\.nr\)\) - m2/);
});
