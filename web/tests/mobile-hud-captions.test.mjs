import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/core/gem.js', import.meta.url), 'utf8');
const caption = source.slice(source.indexOf('  caption(e2, t2 = {}) {'), source.indexOf('\n  capPx_ = 0;'));
const sync = source.slice(source.indexOf('var J = '), source.indexOf('\nvar X = '));
const fit = source.slice(source.indexOf('function q('), source.indexOf('\nvar J = '));

function captions(scale, dpr, touch = true) {
  class Label {
    constructor(root, lay, style, lineHeight, max) {
      Object.assign(this, { root, lay, k: root.k, px: style.px, text: '', max, lineHeight, wrap: 0 });
    }
    style(style) { Object.assign(this, style); return this; }
    setWrap(width) { this.wrap = Math.max(0, Math.round(width)); }
    setLetterSpacing() {}
    get fontPx() { return this.px; }
    get boxW() { return this.text.length * this.px * 0.6; }
    measure() {
      const natural = this.boxW / this.k;
      this.mw = this.wrap ? Math.min(natural, this.wrap) : natural;
      this.rows = Math.min(this.max, this.wrap ? Math.ceil(natural / this.wrap) : 1);
      this.mh = Math.max(1, this.rows) * this.px * this.lineHeight / this.k;
    }
  }
  const root = { k: scale * dpr, tz: 1, fs: () => 9.5 * scale * dpr, dirty() {} };
  const context = {
    r: { dev: touch ? 'land' : 'desktop', short: touch, narrow: touch, touch },
    density: () => dpr, W: (root) => root.fs(), O: 0.85, G: 3, K: 0.07, k: () => 14,
    A: Label, p: {},
    j: (label, px, width) => {
      const chosen = Math.max(px * 0.8, Math.min(px, px * width * label.k / Math.max(1, label.boxW)));
      label.style({ px: chosen }); return chosen;
    },
  };
  vm.runInNewContext(`${fit}\n${sync}\nclass Gem {
    constructor(root, size) { this.root=root; this.size=size; this.lay={}; }
    add(label) { return label; }
    get natural() { return this.nat_; }
    set capPx(px) { this.capPx_=px; this.captionLabel.style({px}); }
    ${caption}
  }\nglobalThis.Gem=Gem;`, context);
  return { create: (size = 52) => new context.Gem(root, size), context, root };
}

test('long touch captions stay legible without reducing neighboring captions', () => {
  for (const scale of [0.65, 0.85, 0.9, 1.1]) {
    for (const density of [1, 2, 3]) {
      const { create, root } = captions(scale, density);
      const regular = create().caption('Túi đồ', { width: 58 });
      const before = regular.captionLabel.px;
      const long = create().caption('Một nhãn tính năng dài cần xuống dòng', { width: 58 });
      assert.equal(regular.captionLabel.px, before, 'a long label does not shrink its peers');
      assert.ok(regular.captionLabel.px / density >= 12, 'caption font has a CSS pixel floor');
      assert.ok(long.captionLabel.px / density >= 12, 'overflow wraps instead of shrinking');
      assert.equal(long.captionLabel.max, 2);
      assert.ok(long.captionLabel.mw <= 52, 'caption remains inside its allotted width');
      assert.ok(long.lay.h >= long.size - 2 + long.captionLabel.mh, 'both caption rows are reserved');
      const floating = create().caption('Tự động', { floating: true });
      assert.equal(floating.captionLabel.max, 1);
      assert.equal(floating.lay.h, floating.size, 'floating combat captions do not move the action arc');
      assert.ok(floating.captionLabel.px / root.k * scale >= 12);
    }
  }
});

test('mouse captions retain their single-line group fitting', () => {
  const { create } = captions(1, 1, false);
  const regular = create().caption('Túi đồ', { width: 58 });
  const before = regular.captionLabel.px;
  const long = create().caption('A longer desktop label', { width: 58 });
  assert.equal(regular.captionLabel.px, long.captionLabel.px);
  assert.ok(regular.captionLabel.px < before);
  assert.equal(long.captionLabel.max, 1);
  assert.equal(long.captionLabel.wrap, 0);
});

test('floating touch action captions fit their full names at readable sizes', () => {
  for (const scale of [0.65, 0.85, 0.9, 1.1]) {
    for (const density of [1, 2, 3]) {
      const { create } = captions(scale, density);
      for (const name of ['Ngự kiếm', 'Tu Luyện', 'Tự động', 'Đả tọa']) {
        const action = create(Math.max(46, 44 / scale)).caption(name, { floating: true });
        assert.equal(action.captionLabel.rows, 1);
        assert.ok(action.captionLabel.boxW / action.captionLabel.k <= action.captionLabel.wrap, `${name} fits without clipping`);
        assert.equal(action.lay.h, action.size, 'the combat action positions stay fixed');
        assert.ok(action.captionLabel.px / density >= 12);
      }
    }
  }
});
