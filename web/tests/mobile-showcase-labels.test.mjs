import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const character = read('engine/char.kd.js');
const layout = read('ui/node.kd.js');

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function showcase({ scale = 0.85, density = 2, phone = true, short = false } = {}) {
  class Node {
    constructor(root, lay = {}) { this.root = root; this.k = root.k; this.lay = { ...lay }; this.kids = []; this.c = { moveTo() {} }; this.shownV = true; }
    add(node) { node.parent = this; this.kids.push(node); return node; }
    paint() {}
    placeY(value) { this.c.y = value; }
  }
  class Label extends Node {
    constructor(root) { super(root, { shrink: 1 }); this.text = ''; this.st = { px: 14 * density }; }
    get fontPx() { return this.st.px; }
    style(style) { Object.assign(this.st, style); }
    intrinsic() {
      const lines = this.text.split('\n');
      return [Math.max(...lines.map((line) => line.length)) * this.fontPx * 0.7 / this.k, lines.length * this.fontPx * 1.3 / this.k];
    }
  }
  class Button extends Node {
    constructor(root, action) {
      super(root, { dir: 'row', align: 'center', minH: 44 / scale, minW: 44 / scale });
      this.icon = this.add(new Node(root));
      this.label = this.add(new Label(root));
      this.action = action;
      this.o = {};
    }
    set(options) {
      this.o = { ...this.o, ...options };
      if (options.text !== undefined) this.label.text = options.text;
      Object.assign(this.lay, options.dims ?? {});
      // Native restyles can change the caption font after an icon/state update.
      if (options.icon) {
        this.label.style({ px: 18 * density });
        this.icon.lay.w = this.icon.lay.h = 34;
      }
      return this;
    }
  }
  const context = {
    _: { dev: phone ? 'phone' : 'desktop', short }, P: Node, A: Node, re: { white: {} }, N: { pill: 999 }, Wt: Label,
    mt: (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value,
  };
  vm.runInNewContext(`${block(layout, 'function rt(e4, t2, n2, r2)')}\nglobalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };\n${block(character, 'function Q(e2, t2, n2)')}\n${block(character, 'function Be(e2, t2, n2)')}\nglobalThis.style = Be;`, context);
  Object.assign(Node.prototype, context.flex);
  const root = { k: scale * density }, rail = new Node(root, { dir: 'row', align: 'start', gap: 8 });
  const calls = [];
  for (const name of ['Mệnh luân', 'Mặc ngọc', 'Ngoại hình']) {
    const button = rail.add(new Button(root, () => calls.push(name)));
    context.style(button, name, [83, 24, 20, 14.5, 9 * density]);
  }
  return { rail, calls };
}

test('portrait showcase captions retain full words and their measured two-line height', () => {
  for (const width of [320, 360, 390, 430]) for (const scale of [0.85, 1, 1.1]) for (const density of [1, 2, 3]) {
    const { rail, calls } = showcase({ scale, density });
    for (const update of [false, true]) {
      if (update) rail.kids.forEach((button) => button.set({ icon: 'updated-equipped-item' }));
      rail.measure();
      rail.arrange(0, 0, (width - 16) / scale, rail.mh);
      for (const [index, button] of rail.kids.entries()) {
        assert.equal(button.label.text.split('\n').length, 2);
        assert.ok(button.label.w >= button.label.mw, `${width}/${scale}: full caption cannot be ellipsized`);
        assert.ok(button.label.y >= 0 && button.label.y + button.label.h <= button.h, 'button allocates the full caption height');
        assert.ok(button.h * scale >= 44 && button.w * scale >= 44, 'native touch target retains its 44px minimum');
        assert.ok(button.x * scale >= 0 && (button.x + button.w) * scale <= width - 16, 'all three buttons fit the portrait rail');
        assert.equal(button.label.fontPx, 14 * density, 'restyles cannot grow the measured caption into another row');
        assert.equal(button.icon.lay.w, 14.5, 'equipment icon restyles retain the reserved icon width');
        const disc = button.kids.at(-1);
        assert.equal(disc.lay.abs.y + disc.lay.h / 2, button.h / 2, 'decorative disc remains aligned with its icon');
        button.action();
        assert.equal(calls.at(-1), ['Mệnh luân', 'Mặc ngọc', 'Ngoại hình'][index]);
      }
    }
  }
});

test('desktop and short landscape showcase labels retain their original inline form', () => {
  for (const options of [{ phone: false }, { phone: true, short: true }]) {
    const { rail } = showcase(options);
    rail.measure();
    for (const button of rail.kids) {
      assert.ok(!button.label.text.includes('\n'));
      assert.equal(button.lay.h, 24);
      assert.equal(button.label.st.align, undefined);
    }
  }
});
