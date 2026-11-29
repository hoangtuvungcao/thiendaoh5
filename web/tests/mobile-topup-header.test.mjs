import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/game/windows/TopupAndVipWindow.js', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../src/game/ui/canvasFlexLayoutNode.js', import.meta.url), 'utf8');

function block(text, marker) {
  const start = text.indexOf(marker);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  const open = text.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < text.length; index++) {
    if (text[index] === '{') depth++;
    if (text[index] === '}' && --depth === 0) return text.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function mountHeader(width, { narrow = true, short = false, tier = 0, artwork = false } = {}) {
  class Node {
    constructor(root, lay = {}) {
      this.root = root;
      this.k = 1;
      this.lay = { ...lay };
      this.kids = [];
      this.shownV = true;
      this.c = {};
    }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    clear() { this.kids = []; }
    set(value) { Object.assign(this, value); }
    fire() {}
    tick() {}
    paint() {}
    placeY(value) { this.c.y = value; }
  }
  class Dynamic extends Node {
    constructor(root, lay, fit) { super(root, lay); this.fit = fit; }
    intrinsic() { this.fit?.(); return Node.prototype.intrinsic.call(this); }
  }
  class Banner extends Node {
    constructor(root, lay, spec) {
      super(root, { dir: 'col', align: spec.align, ...(spec.url ? { pad: spec.pad } : {}), ...lay });
      this.content = this.add(new Node(root, { dir: 'col', align: 'stretch' }));
    }
  }
  class Label extends Node {
    constructor(root, lay, style, text = '') { super(root, lay); this.text = text; }
    intrinsic() { return [this.text.length * 8, 24]; }
    setWrap(width) { this.lay.maxW = width; }
  }
  class Button extends Node {
    constructor(root, lay, spec, action) { super(root, lay); this.spec = spec; this.action = action; }
    set(value) { Object.assign(this.spec, value); }
    // The real portrait capture measured the translated reward button at 232.7 CSS pixels.
    intrinsic() { return [232.7, 44]; }
  }
  class Emblem extends Node {
    constructor(root, lay, spec) { super(root, { ...lay, w: spec.size, h: spec.size }); this.icon = {}; }
  }
  class Progress extends Node {
    intrinsic() { return [160, 18]; }
  }
  class Tooltip extends Node {
    intrinsic() { return [22, 22]; }
  }
  const root = { fs: () => 16 }, callbacks = [];
  const controller = { r: root, inner: () => width, ui: {}, bind: (callback) => callbacks.push(callback) };
  const context = {
    L: { narrow, short, row: 'lg' }, ce: () => artwork, se: () => 'topup-art',
    Nt: Banner, $: Dynamic, G: Node, Zt: Node, Xt: Node, Et: Emblem,
    W: Label, Y: Button, Ut: Progress, gn: Progress, et: Node, q: Label, St: Tooltip,
    H: {}, K: {}, X: (_root, value) => value, nt: (px) => ({ px }),
    F: (key, values) => key === 'ui.topup.nextGift' ? `Quà thăng Tiên Duyên${values.n}` : key,
    V: { wallet: { topupVnd: 0 } }, ae: () => tier,
    r: [{ need: 0 }, { need: 100000 }, { need: 250000 }],
    Le: () => tier, We: String, I: String, ie: (value) => value,
    Ht: Label,
    pt: (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value,
  };
  vm.runInNewContext(`${block(layout, 'function $e(e4, t2, n2, r2)')}\nglobalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };\n${block(source, 'function hn(e2, t2)')}\nglobalThis.mount = hn;`, context);
  Object.assign(Node.prototype, context.flex);
  const host = new Node(root, { align: 'stretch' });
  context.mount(controller, host);
  callbacks.forEach((callback) => callback());
  host.measure();
  host.arrange(0, 0, width, host.mh);
  const descendants = (node) => [node, ...node.kids.flatMap(descendants)];
  const button = descendants(host).find((node) => node instanceof Button);
  const worldX = (node) => node.x + (node.parent ? worldX(node.parent) : 0);
  return { controller, button, right: worldX(button) + button.w, host };
}

test('portrait topup reward occupies its own stretched row inside the header', () => {
  for (const width of [280, 340, 370, 440, 560]) {
    const { button, right } = mountHeader(width);
    assert.equal(button.parent.lay.dir, 'col');
    assert.equal(button.parent.lay.align, 'stretch');
    assert.ok(right <= width, `${width}px header must contain its reward button (${right}px)`);
    assert.ok(button.h >= 44, 'the reward action remains a full-height touch target');
  }
});

test('topup reward retains the next-VIP action and disappears after the maximum tier', () => {
  for (const tier of [0, 1]) {
    const { button, controller } = mountHeader(340, { tier });
    assert.equal(button.shown, true);
    assert.equal(button.spec.text, `Quà thăng Tiên Duyên${tier + 1}`);
    button.action();
    assert.equal(controller.ui.tab, 'vip');
    assert.equal(controller.ui.pickVip, tier + 1);
  }
  assert.equal(mountHeader(340, { tier: 2 }).button.shown, false);
});

test('wide and short topup headers retain their existing horizontal reward placement', () => {
  for (const options of [{ narrow: false }, { narrow: false, artwork: true }, { short: true }]) {
    const { button } = mountHeader(1000, options);
    assert.equal(button.parent.lay.dir, 'row');
  }
});
