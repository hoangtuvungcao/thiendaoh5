import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const market = read('windows/MarketAuctionWindow.js');
const nav = read('core/nav.js');
const controls = read('ui/canvasButtonsAndInputs.js');
const scroll = read('ui/scroll.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const welfare = read('windows/WelfareAndGiftcodeWindow.js');
const events = read('windows/SpecialEventsWindow.js');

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

const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;

function fixture({ ratio = 2, scale = 0.765, touch = true, short = false, narrow = true, legacy = false } = {}) {
  const root = { k: ratio * scale, dirty() {} };
  class Node {
    constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = {}; }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    clear() { this.kids = []; }
    onTap(action) { this.action = action; return this; }
    placeY(value) { this.c.y = value; }
    paint() {}
    setSkin() {}
    fit() {}
  }
  class Pill extends Node {
    constructor(root, item, variant) {
      // Capture: 23.63px primary / 24.565px category cameras at k=1.53.
      const height = variant === 'chip' ? 21.505 : variant === 'folder' ? 22.1 : 30.6;
      super(root, { w: (90 + item[0].length * 3) / scale, h: height / scale });
      this.id = item[0]; this.tx = { style() {}, measure() {} }; this.sx = {}; this.locked = '';
    }
    sel() {}
    scale() {}
    tight() {}
    stack() {}
    fold() {}
    fullW() { return this.lay.w; }
    setLock() {}
    hover() {}
  }
  class Label extends Node {
    constructor(root, lay, style, text) { super(root, lay); this.text = text; }
    intrinsic() { return [120 / scale, 15 / scale]; }
    style() {}
  }
  class Item extends Node {
    constructor(root, lay, options) { super(root, { w: options.size, h: options.size, ...lay }); this.action = options.onselect; }
  }
  const responsive = { touch, short, narrow, ctl: 'sm' };
  const context = {
    s: Node, k: Node, _: Node, R: Node, I: Node, _e: Node, jt: Node,
    L: Label, J: Item, Ht: Label, pt: pads, v: (value) => value < 1 ? 0 : value,
    o: responsive, b: responsive, t: responsive, zt: () => narrow && !short,
    devicePixelRatio: () => ratio, x: () => ratio, Wt: () => 26 / scale,
    rt: Pill, ce: Pill, it: 8, $: { min: 0.6 }, u: { sky100: '#eef' }, y: {}, N: { sky700: '#777' }, z: { md: 4 },
    W() {}, P: () => '#777', $t: '#aaa', V: () => 1, Ct: () => 'Hồi Khí Đan ×20', Mt: () => '#777',
    fe() {}, He() {}, st: () => [],
  };
  const scrollStart = scroll.indexOf('U = class e2 extends s {');
  let navClass = block(nav, 'le = class extends _ {').replace('le = ', '');
  let suggestion = block(market, 'Qt = class extends R {').replace('Qt = ', '');
  if (legacy) {
    navClass = navClass.replace(/a2 && t\.touch && t\.narrow && !t\.short && \(this\.sc\.lay\.minH = Math\.ceil\(46 \* x\(\) \/ e2\.k \+ 8\)\);/, '');
    suggestion = suggestion.replace(', b.touch && (this.lay.minH = 44 * devicePixelRatio() / e2.k)', '');
  }
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.Scroller = class e2 extends s {
      static edgeOf = null;
      constructor(root, lay, spec) {
        super(root, lay); this.axis = spec.axis; this.content = new s(root, spec.content);
        this.pins = []; this.lists = []; this.pos = 0; this.target = null;
      }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      place() {}
      cull() {}
      snapReveal() {}
      reveal() {}
      scrollTo() {}
    };
    var V = Scroller, fe = Scroller, E = s;
    globalThis.Tabs = ${block(controls, 'at = class extends k {').replace('at = ', '')};
    ${block(market, 'function marketTouchTabCamera(e2)')}
    globalThis.reserve = marketTouchTabCamera;
    var L = Scroller, I = Scroller;
    globalThis.Nav = ${navClass};
    var L = globalThis.MarketLabel, I = s, V = () => 1, fe = () => {};
    globalThis.Suggestion = ${suggestion};
  `, Object.assign(context, { MarketLabel: Label }));
  Object.assign(Node.prototype, context.flex);
  return { Node, Item, root, context, scale, ratio };
}

function arrange(node, width, scale) {
  node.lay.w = width / scale;
  node.measure(); node.arrange(0, 0, node.lay.w, node.mh);
}

function hits(camera, scale) {
  return camera.content.kids.map((pill) => {
    const height = Math.max(44, pill.h * scale);
    return { y: pill.y * scale + (pill.h * scale - height) / 2, h: height };
  });
}

function mountMarket(variant, options = {}, reserve = true) {
  const base = fixture(options);
  const { context, root, scale } = base;
  // The real tab group resolves these mutable aliases during construction.
  context.V = context.Scroller; context.fe = context.Scroller; context.I = () => 22;
  const items = (variant === 'folder' ? ['buy', 'sell', 'mine'] : ['', 'gear', 'consumable', 'material']).map((id) => [id, id]);
  const actions = [];
  const tabs = new context.Tabs(root, {}, { variant, items, value: items[0][0], rule: false }, (value) => actions.push(value));
  if (variant === 'folder') tabs.row.lay.pad = [2, 2, 0, 2];
  if (reserve) context.reserve(tabs);
  arrange(tabs, variant === 'folder' ? 245.38 : 357.55, scale);
  return { ...base, tabs, camera: tabs.sc, actions };
}

test('market primary and category cameras contain every complete touch hit', () => {
  for (const variant of ['folder', 'chip']) {
    const old = mountMarket(variant, {}, false);
    assert.ok(old.camera.h * old.scale < 25, 'fixture reproduces the compact captured cameras');
    assert.ok(hits(old.camera, old.scale).some((hit) => hit.y < 0));
    for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.765, 0.81, 0.85, 1.1]) {
      const { camera } = mountMarket(variant, { ratio, scale });
      for (const hit of hits(camera, scale)) {
        assert.ok(hit.y >= 0, `${variant}: complete hit top at ${ratio}/${scale}`);
        assert.ok(hit.y + hit.h <= camera.h * scale, `${variant}: complete hit bottom`);
      }
      const last = camera.content.kids.at(-1);
      assert.ok(last.x + last.w - camera.max <= camera.w + 0.001, 'last tab remains reachable through native scrolling');
    }
  }
  assert.match(market, /marketTouchTabCamera\(y2\)/, 'buy categories mount the tested reservation');
  assert.match(market, /marketTouchTabCamera\(p2\)/, 'primary tabs mount the tested reservation');
});

test('market tab selection survives and pointer/landscape allocations retain their geometry', () => {
  const { tabs, actions } = mountMarket('folder');
  tabs.btns[1].action(); tabs.btns[2].action();
  assert.deepEqual(actions, ['sell', 'mine']);
  assert.equal(tabs.value, 'mine');
  for (const options of [{ touch: false }, { short: true }, { narrow: false }]) for (const variant of ['folder', 'chip']) {
    const current = mountMarket(variant, options), old = mountMarket(variant, options, false);
    assert.equal(current.camera.lay.minH, undefined);
    assert.equal(current.camera.h, old.camera.h);
  }
});

function mountNav(options = {}) {
  const base = fixture(options);
  const { context, root, scale } = base;
  context.L = context.Scroller; context.I = context.Scroller;
  const actions = [];
  const items = ['sign', 'level', 'online', 'gift', 'code', 'recall'].map((id) => [id, id, 'present']);
  const tabs = new context.Nav(root, {}, { items, value: 'sign', row: options.row !== false, strip: true }, (value) => actions.push(value));
  arrange(tabs, 354.11, scale);
  return { ...base, tabs, camera: tabs.sc, actions };
}

test('welfare and events native row cameras retain all six full touch hits', () => {
  const old = mountNav({ legacy: true });
  assert.ok(Math.abs(old.camera.h * old.scale - 36.72) < 0.001, 'fixture reproduces the real shared nav capture');
  assert.ok(hits(old.camera, old.scale).some((hit) => hit.y < 0));
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.765, 0.81, 0.85, 1.1]) {
    const { tabs, camera, actions } = mountNav({ ratio, scale });
    for (const hit of hits(camera, scale)) {
      assert.ok(hit.y >= 0 && hit.y + hit.h <= camera.h * scale, 'every hit stays fully inside the production scroll camera');
    }
    tabs.btns[1].action(); tabs.btns[5].action();
    assert.deepEqual(actions, ['level', 'recall']);
    assert.equal(tabs.value, 'recall');
  }
  assert.match(welfare, /new b\(P2, \{\}, \{ items: r2, value: a2, row: I/);
  assert.match(events, /new fr\(n2, s2 \? \{\} : \{ grow: 1 \}, \{ items:[^\n]+row: s2, strip: s2/);
});

test('shared nav camera change is restricted to touch portrait rows', () => {
  for (const options of [{ touch: false }, { short: true }, { narrow: false }, { row: false }]) {
    const current = mountNav(options), old = mountNav({ ...options, legacy: true });
    assert.equal(current.camera?.lay.minH, undefined);
    assert.equal(current.tabs.mh, old.tabs.mh);
  }
});

test('market suggestion rows allocate a complete 44px action while keeping item art and callbacks', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.765, 0.81, 0.85, 1.1]) for (const touch of [true, false]) {
    const { Item, root, context } = fixture({ ratio, scale, touch });
    const actions = [];
    const options = { icon: 23.8 / scale, name: 12 * ratio, pad: 0.85 / scale, gap: 6 / scale };
    const row = new context.Suggestion(root, { id: 'qi', qty: 20 }, null, false, () => actions.push('sell'), false, options);
    arrange(row, 359, scale);
    const item = row.kids.find((child) => child instanceof Item);
    assert.ok(Math.abs(row.h * scale - (touch ? 44 : 25.5)) < 0.001);
    assert.ok(Math.abs(item.h * scale - 23.8) < 0.001, 'existing item artwork keeps its size');
    row.action(); item.action();
    assert.deepEqual(actions, ['sell', 'sell'], 'row and nested icon preserve the original sell action');
    assert.equal(row.tapFloor, false, 'native row allocation supplies the hit without overlapping its neighbors');
  }
});
