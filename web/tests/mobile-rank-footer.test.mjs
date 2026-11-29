import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL(`../src/game/${file}`, import.meta.url), 'utf8');
const rank = read('windows/Rank.js');
const social = read('ui/social.kd.js');
const layout = read('ui/node.kd.js');
const pop = read('ui/pop.kd.js');
const item = read('data/item.kd.js');
const windows = read('ui/window.kd.js');
const plate = read('core/rankRow.kd.js');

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

const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
const glyphWidth = (text, size) => [...text].reduce((width, char) => width + size * (/\s/u.test(char) ? 0.29 : /[ilI1]/u.test(char) ? 0.32 : 0.58), 0);

function mount({ width = 740, ratio = 2, scale = 0.81, touch = true, short = true, tall = false, title = 'Audit00d6ba7', sub = 'Đứng đầu bảng!' } = {}) {
  const device = { touch, short, narrow: tall };
  const root = { k: ratio * scale, tz: 1, dirty() {}, fs: (key) => ({ xs: 12, sm: 13, md: 14, lg: 15, xl: 17 }[key] ?? 13) * ratio };
  class Node {
    constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = { setVisible() {} }; }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    remove(child) { this.kids.splice(this.kids.indexOf(child), 1); }
    clear() { this.kids = []; }
    onTap(action) { this.action = action; return this; }
    setSkin() {}
    paint() {}
    placeY(value) { this.c.y = Math.round(value * this.k); }
  }
  // Only the raster text primitive is replaced. Production L -> vl -> Z
  // wrapping, native footer/plate constructors, flex and Ut all run below.
  class RasterText extends Node {
    constructor(root, lay, style, text = '') {
      super(root, lay); this.st = { ...style }; this.fontPx = style.px; this._text = text;
      this.t = { style: {}, getWrappedText: (value) => {
        const limit = this.t.style.wordWrapWidth ?? (this.st.wrap ? this.st.wrap * this.k : Infinity);
        return String(value).split('\n').flatMap((line) => {
          const rows = [''];
          for (const char of line) {
            if (rows.at(-1) && glyphWidth(rows.at(-1) + char, this.fontPx) > limit) rows.push('');
            rows[rows.length - 1] += char;
          }
          return rows;
        });
      } };
    }
    get text() { return this._text; }
    set text(value) { this._text = value; }
    style(value) { Object.assign(this.st, value); this.fontPx = this.st.px; this.configureText?.(this.t); }
    fontSizePx() { return this.fontPx; }
    intrinsic() { return [Math.max(0, ...String(this.text).split('\n').map((line) => glyphWidth(line, this.fontPx))) / this.k, this.fontPx * 1.25 / this.k]; }
  }
  const context = { Node, RasterText, device, ratio, glyphWidth, mt: pads, Wt: class {} };
  vm.runInNewContext(`
    ${block(layout, 'function rt(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.Wrapped = (() => { const O = RasterText, C = () => ratio, ae = value => value; return ${block(pop, 'L = class extends O {').replace('L = ', '')}; })();
    globalThis.WordWrapped = (() => { const J = Wrapped, Gs = 'test', nc = () => false, q = (font, text) => glyphWidth(text, Number(font.match(/([\\d.]+)px/)[1])); return ${block(item, 'vl = class extends J {').replace('vl = ', '')}; })();
    globalThis.AutoLabel = (() => { const Sn = WordWrapped, Cn = node => node.root.dirty(), vt = () => {}; return ${block(windows, 'Z = class extends Sn {').replace('Z = ', '')}; })();
    globalThis.Plate = (() => { const o = Node, e = device, s = Node; return ${block(plate, 'f = class t2 extends o {').replace('f = ', '')}; })();
    globalThis.Footer = (() => {
      const M = Node, H = Plate, b = device, A = RasterText, z = AutoLabel;
      const O = { body: '#333', sub: '#666', title: '#111', up: '#080' }, J = { mineName: 'sm', mineSub: 'xs' };
      const U = () => ({ col: device.narrow ? 30 : 36, top: 40, badge: 28 });
      const It = root => new RasterText(root, {}, { px: root.fs('lg') }, '—');
      const B = class extends Node { constructor(root, lay, size) { super(root, { w: size * 0.87, h: size, ...lay }); } };
      return ${block(social, 'Lt = class extends M {').replace('Lt = ', '')};
    })();
    globalThis.RankLayout = (() => {
      const B = Node, q = Node, vt = Node, Pe = Node, _t = Footer, d = device, ee = ratio, Ge = Plate, Nt = 6, _e = () => 32;
      const rankGroupStrip = (root, tall, lay, gap) => new Node(root, { ...lay, dir: 'row', align: tall ? 'start' : 'stretch', gap });
      ${block(rank, 'function rankListRowHeight(e2, t2)')}
      ${block(rank, 'function rankBindRow(e2, t2, n2, r2, i2)')}
      ${block(rank, 'function rankFitMine(e2, t2)')}
      globalThis.rowMetrics = { height: rankListRowHeight, bind: rankBindRow };
      return ${block(rank, 'var Ut = class extends B {').replace('var Ut = ', '')};
    })();
  `, context);
  Object.assign(Node.prototype, context.flex);
  const fits = [];
  const page = new context.RankLayout(root, tall, null, (...values) => fits.push(values));
  page.head.add(new Node(root, { w: 200 / scale, h: 20 / scale }));
  page.subs.add(new Node(root, { w: 450 / scale, h: 46 / scale }));
  page.pager.add(new Node(root, { w: 140 / scale, h: 44 / scale }));
  page.mb.set({ title, sub, pos: 1, ok: true });
  page.mb.lead.add(new Node(root, { w: 38, h: 38 }));
  const realm = page.mb.value.add(new Node(root, { dir: 'row', align: 'center', gap: 4 }));
  realm.add(new Node(root, { w: 14, h: 14 }));
  const realmText = realm.add(new context.Wrapped(root, {}, { px: root.fs('sm') }, 1.15, 0, width <= 820 ? 'Hợp\u00a0Thể\nBát\u00a0Trọng' : 'Hợp\u00a0Thể Bát\u00a0Trọng'));
  let currentWidth = width;
  const arrange = (nextWidth = currentWidth) => {
    currentWidth = nextWidth;
    const logicalWidth = (nextWidth - 34) / scale;
    const logicalHeight = (tall ? 680 : 296) / scale;
    for (let pass = 0; pass < 4; pass++) { page.measure(); page.arrange(0, 0, logicalWidth, logicalHeight); }
  };
  arrange();
  const bounds = (node) => {
    let x = 0, y = 0;
    for (let cursor = node; cursor; cursor = cursor.parent) { x += cursor.x ?? 0; y += cursor.y ?? 0; }
    return { x: x * scale, y: y * scale, w: node.w * scale, h: node.h * scale };
  };
  return { page, root, device, arrange, bounds, realm, realmText, fits, scale, Node, context };
}

function contained(inner, outer, label) {
  assert.ok(inner.x >= outer.x - 0.02 && inner.x + inner.w <= outer.x + outer.w + 0.02, `${label} horizontal bounds: ${JSON.stringify({ inner, outer })}`);
  assert.ok(inner.y >= outer.y - 0.02 && inner.y + inner.h <= outer.y + outer.h + 0.02, `${label} vertical bounds: ${JSON.stringify({ inner, outer })}`);
}

test('740px Rank footer reserves the full wrapped native labels beside the pager', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 1.1]) {
    for (const title of ['Audit00d6ba7', 'NgườiChơiThiênĐạoHợpThểBátTrọng']) {
      const { page, bounds, realmText } = mount({ ratio, scale, title });
      assert.equal(page.mb.who.lay.dir, 'col');
      for (const [label, node] of [['name', page.mb.title], ['status', page.mb.sub], ['realm', realmText]]) contained(bounds(node), bounds(page.mine), label);
      const status = bounds(page.mb.sub), name = bounds(page.mb.title), mine = bounds(page.mine), pager = bounds(page.pager);
      assert.ok(status.w >= 60, 'status keeps a usable width rather than wrapping each character');
      assert.ok(status.h < 40, 'the complete top-rank status remains at most two lines');
      assert.ok(status.y >= name.y + name.h - 0.02, 'name and status use distinct rows');
      assert.ok(mine.x + mine.w <= pager.x + 0.02, 'footer and pager never overlap');
      contained(mine, bounds(page), 'footer'); contained(pager, bounds(page), 'pager');
      assert.ok(bounds(page.list).y + bounds(page.list).h <= mine.y + 0.02, 'list reserves the final measured footer height');
    }
  }
});

test('long Rank status grows the reserved footer without clipping the list or pager', () => {
  const { page, bounds, arrange } = mount({ title: 'ThiênĐạoNgườiChơi', sub: '▲ Vượt người xếp hạng 1 ở cảnh giới tiếp theo' });
  const before = bounds(page.mine);
  contained(bounds(page.mb.sub), before, 'long status');
  assert.ok(bounds(page.list).y + bounds(page.list).h < before.y);
  arrange();
  assert.deepEqual(bounds(page.mine), before, 'late native wrapping settles to a stable reservation');
  contained(bounds(page.pager), bounds(page), 'pager');
});

test('Rank footer restores its original row layout when the same page gains width', () => {
  const { page, arrange, bounds } = mount();
  for (const width of [915, 740, 915]) {
    arrange(width);
    assert.equal(page.mb.who.lay.dir, width === 740 ? 'col' : 'row');
    assert.equal(page.mb.sub.lay.grow, width === 740 ? 0 : 1);
    contained(bounds(page.mb.sub), bounds(page.mine), 'resized status');
  }
  for (const options of [{ touch: false }, { short: false }, { short: false, tall: true }]) {
    const original = mount(options);
    assert.equal(original.page.mb.who.lay.dir, 'row', 'pointer and portrait preserve the existing native footer mode');
    assert.equal(original.page.mb.title.lay.shrink, 0);
  }
});

test('native Rank rows keep both realm lines and the tie label within their virtual pitch', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 1.1]) {
    const { root, Node, context, bounds } = mount({ ratio, scale });
    vm.runInNewContext(`
      globalThis.RankRow = (() => {
        const M = Node, b = device, H = Plate, A = RasterText, R = Wrapped, z = AutoLabel, k = Node, Te = Node;
        const O = { title: '#111', body: '#333', sub: '#666' }, E = { ink900: '#111' }, J = { name: 'sm', col: 'sm' }, j = { lg: 9 };
        const U = () => ({ avatar: 36, col: 36, top: 40, badge: 28 });
        const B = class extends Node { constructor(root, lay, size) { super(root, { w: size, h: size, ...lay }); } set() {} };
        const Ce = class extends Node { constructor(root, lay, options) { super(root, { w: options.size, h: options.size, ...lay }); } set() {} };
        const Ie = class extends Node { constructor(root, lay, realm, size) { super(root, { w: size, h: size, ...lay }); } set() {} };
        const w = { realm: () => 'Hợp\\u00a0Thể', sect: () => 'Thái Hư Kiếm Tông' }, t = { thaiHu: { colors: { accent: '#111' } } };
        const ce = value => value, le = value => value, T = () => 'Hợp\\u00a0Thể Bát\\u00a0Trọng', lt = () => '#111';
        const et = () => 'realm', nt = value => ({ realm: value, layer: 8 }), v = key => key === 'ui.rank.tie' ? 'Bảng điểm' : key;
        const X = () => false, q = () => null, Pe = () => {}, we = () => 44, xt = () => 1, Et = () => 96;
        const Dt = () => 32, Ot = () => Math.min(32 * 1.36, H.bigRh()), At = root => root.fs('sm');
        const Z = () => 132, Q = () => 44, St = () => 72, Tt = () => 124, N = value => value, ve = value => value, jt = () => ({});
        var ${block(social, 'mt = class extends M {')};
        var ${block(social, 'Y = class extends M {')};
        var ${block(social, '_t = class extends M {')};
        var ${block(social, 'vt = class extends M {')};
        var ${block(social, 'Mt = class extends M {')};
        return ${block(social, 'Nt = class extends M {').replace('Nt = ', '')};
      })();
    `, context);
    const pitch = context.rowMetrics.height(root, null);
    const list = new Node(root, { dir: 'col', align: 'stretch', gap: context.Plate.bigGap() });
    const rows = [];
    for (const [index, name] of ['Audit00d6ba7', 'NguyễnThiênĐạo'].entries()) {
      const row = list.add(new context.RankRow(root));
      context.rowMetrics.bind(row, { name, sect: 'thaiHu', value: 6 }, index, { tab: 'realm', big: true, tie: () => true, onTap() {} }, pitch);
      row.lay.h = pitch;
      rows.push(row);
    }
    list.lay.w = 475 / scale;
    list.measure(); list.arrange(0, 0, list.mw, list.mh);
    for (const row of rows) {
      const realm = row.line.cell.kids[0].tx;
      assert.equal(realm.rows, 2, 'production realm renderer keeps the full split realm');
      contained(bounds(realm), bounds(row), 'native realm');
      contained(bounds(row.line.tie), bounds(row), 'native tie label');
      assert.ok(bounds(realm).y + bounds(realm).h + 4 <= bounds(row.line.tie).y + 0.02, 'native trailing stack reserves the physical tie gap');
      assert.ok(row.h * scale >= 56);
    }
    assert.ok(bounds(rows[0].line.tie).y + bounds(rows[0].line.tie).h < bounds(rows[1].line.cell).y, 'first tie ends before the next realm begins');
  }
});
