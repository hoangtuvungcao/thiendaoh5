import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL(`../src/game/${file}`, import.meta.url), 'utf8');
const character = read('windows/KyNgo.kd.js');
const layout = read('ui/node.kd.js');
const windows = read('ui/window.kd.js');
const attributes = ['canCot', 'lucDao', 'thanPhap', 'linhThuc'];
const names = { canCot: 'Căn cốt', lucDao: 'Lực đạo', thanPhap: 'Thân pháp', linhThuc: 'Linh thức' };

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  let depth = 0;
  for (let index = source.indexOf('{', start); index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function mount(width, scale, free = 0, phone = true) {
  const cssScale = 0.85 * scale;
  const root = { k: cssScale * 2, dirty() {} };
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.c = { setPosition() {} };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    onTap(action) { this.action = action; return this; }
    paint() {}
    placeY(value) { this.c.y = value; }
  }
  class Label extends Node {
    constructor(root, lay, style, text = '') { super(root, lay); this.st = style; this.text = text; }
    intrinsic() { return [this.text.length * this.st.px * 0.62 / this.k, this.st.px * 1.25 / this.k]; }
    style(style) { Object.assign(this.st, style); }
  }
  class Icon extends Node {
    constructor(root, size) { super(root, { w: size, h: size, shrink: 0 }); }
  }
  class Button extends Node {
    constructor(root, lay, spec, action) {
      super(root, { dir: 'row', align: 'center', minW: 44 / cssScale, minH: 44 / cssScale, ...lay });
      this.variant = spec.variant;
      this.label = this.add(new Label(root, {}, { px: 28 }, spec.text));
      this.action = action;
    }
    set(spec) { this.variant = spec.variant ?? this.variant; return this; }
  }
  class Guide extends Node {
    constructor(root, lay, child) { super(root, lay); this.child = this.add(child); }
    set(on) { this.on = on; }
    pulse() {}
  }
  const state = { attrFree: free, attrs: {}, stats: { attrs: Object.fromEntries(attributes.map((key) => [key, 120])) } };
  const draft = { shown: {}, draft: {}, saveP: { on: false }, drafted: 0, add: (...args) => actions.push(['add', ...args]), sub: (...args) => actions.push(['sub', ...args]) };
  const callbacks = [], actions = [];
  const context = {
    R: Node, Wt: class {}, Cn() {},
    mt: (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value,
  };
  vm.runInNewContext(`${block(layout, 'function rt(e4, t2, n2, r2)')}\nglobalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };\n${block(windows, 'var Wi = class extends R {')}\nglobalThis.G = Wi;`, context);
  Object.assign(Node.prototype, context.flex);
  Object.assign(context, {
    L: Node, P: Node, F: Label, Xr: Label, R: Icon, V: Button, Ln: Guide,
    O: { dev: phone ? 'phone' : 'tablet', ctl: 'sm' }, _e: { w: width }, r: attributes, k: state,
    X: (_root, value) => value, J: (_root, value) => Math.max(14, value * cssScale) * 2, Y: () => 0,
    oi: () => ({}), Qt: {}, j: { attr: (key) => names[key] }, N: {}, M: {}, pe: {},
    H: (_node, callback) => callbacks.push(callback), t: (callback) => callback(), gn: () => new Map(),
    E: (key) => key === 'ui.pmenu.view' ? 'Xem' : key, D: String, un: () => [], ln: () => undefined,
    In() {}, ii: () => false, dn: () => '', ui() {},
    $(button, spec) { button.lay.h = spec.h; },
  });
  const begin = character.indexOf('qr = { head:');
  const end = character.indexOf(' }, Jr = ', begin);
  vm.runInNewContext(`globalThis.spec = { ${character.slice(begin + 7, end)} };\n${block(character, 'function si(e2, n2, i2, a2)')}\nglobalThis.mount = si;`, context);
  const host = new Node(root, { dir: 'col', align: 'stretch' });
  host.w = (width - 48) / cssScale;
  context.mount({ inner: () => host.w, crash(error) { throw error; } }, host, context.spec, draft);
  const arrange = () => { callbacks.forEach((callback) => callback()); host.measure(); host.arrange(0, 0, host.w, host.mh); };
  arrange();
  const descendants = (node) => [node, ...node.kids.flatMap(descendants)];
  const all = descendants(host);
  const cards = all.filter((node) => node.kids.some((child) => child instanceof Guide));
  const globalY = (node) => node.y + (node.parent ? globalY(node.parent) : 0);
  const globalX = (node) => node.x + (node.parent ? globalX(node.parent) : 0);
  return { host, root, state, draft, actions, arrange, cards, all, globalY, globalX, cssScale, Label, Button, Guide };
}

test('phone attribute names use the full title row with and without free points', () => {
  for (const width of [320, 360, 390, 430]) for (const scale of [0.85, 1, 1.1]) {
    const fixture = mount(width, scale);
    const { cards, state, arrange, globalY, globalX, cssScale, Label, Button, Guide } = fixture;
    assert.equal(cards.length, 4);
    for (const free of [0, 12, 0]) {
      state.attrFree = free;
      arrange();
      for (const card of cards) {
        const descendants = (node) => [node, ...node.kids.flatMap(descendants)];
        const nodes = descendants(card);
        const name = nodes.find((node) => node instanceof Label && Object.values(names).includes(node.text));
        assert.ok(name.w + 0.01 >= name.mw, `${width}/${scale}: ${name.text} must fit without ellipsis`);
        const plus = nodes.find((node) => node instanceof Button && node.label.text === '+');
        const minus = nodes.find((node) => node instanceof Button && node.label.text === '−');
        const guide = nodes.find((node) => node instanceof Guide);
        assert.equal(guide.shown, free > 0);
        assert.equal(minus.shown, free > 0);
        if (free) {
          for (const button of [plus, minus]) {
            assert.ok(button.w * cssScale >= 44 - 0.01 && button.h * cssScale >= 44 - 0.01);
            assert.ok(globalY(name) + name.h <= globalY(button) + 0.01, 'the title stays above both controls');
            assert.ok(globalX(button) >= globalX(card) && globalX(button) + button.w <= globalX(card) + card.w + 0.01);
            assert.ok(globalY(button) >= globalY(card) && globalY(button) + button.h <= globalY(card) + card.h + 0.01);
          }
          assert.ok(globalX(minus) + minus.w <= globalX(plus) + 0.01, 'plus and minus targets stay separate');
        }
      }
    }
  }
});

test('phone attribute controls retain add and subtract actions', () => {
  const fixture = mount(390, 1, 12);
  const buttons = fixture.all.filter((node) => node instanceof fixture.Button);
  buttons.find((button) => button.label.text === '+').action();
  buttons.find((button) => button.label.text === '−').action();
  assert.deepEqual(fixture.actions, [['add', 'canCot', false], ['sub', 'canCot', false]]);
});

test('tablet attribute titles retain their existing side-by-side card structure', () => {
  const { cards, Label } = mount(1024, 1, 0, false);
  const title = cards[0].kids.flatMap((node) => node.kids).flatMap((node) => node.kids).find((node) => node instanceof Label && node.text === 'Căn cốt');
  assert.equal(title.parent.lay.dir, 'col');
  assert.ok(cards[0].kids[0].lay.w > 0, 'the tablet icon remains beside the text column');
});
