import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { touchUnits } from '../src/game/ui/touchUiMetrics.js';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const arena = read('windows/ArenaWindow.js');
const petEquipment = read('windows/PetEquipmentWindow.js');
const companion = read('data/companion.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const parts = read('shared/parts.v3.js');
const buttons = read('ui/canvasButtonsAndInputs.js');
const upA = read('shared/upA.js');
const soPage = read('core/soPage.js');
const windowSource = read('ui/window.js');
const catalog = read('data/itemsAndEquipmentCatalog.js');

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

function upPredicate(importName) {
  const imports = petEquipment.match(/import \{([^}]+)\} from "\.\.\/shared\/upA\.js"/)[1];
  const exported = imports.match(new RegExp(`(?:^|,)\\s*(\\w+) as ${importName}(?:,|$)`))[1];
  const local = upA.slice(upA.lastIndexOf('export{')).match(new RegExp(`(?:\\{|,)(\\w+) as ${exported}(?:,|\\})`))[1];
  const declaration = upA.match(new RegExp(`(?:var |,)(${local}=\\(\\)=>[^,;]+)`))[1];
  return { local, declaration };
}

function fixture({ ratio = 2, scale = 0.85, touch = true, short = false, phone = true } = {}) {
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.x = this.y = 0;
      this.c = { active: true, setPosition() {}, moveAbove() {} };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    clear() { this.kids = []; }
    setSkin() {}
    onTap(action) { this.action = action; return this; }
    placeY(value) { this.c.y = value; }
    paint() {}
  }
  class Label extends Node {
    constructor(root, lay, style, text = '') { super(root, lay); this.st = style; this.text = text; }
    intrinsic() {
      const widths = { '1000': 51.05, 'Điểm tuần': 68.05, 'Còn 50 điểm lên Bậc Bạc': 157.55, 'chốt bảng sau 10 giờ 54 phút': 193.55 };
      return [(widths[this.text] ?? String(this.text).length * 7) / scale, (this.st.size === 24 ? 24.05 : 19.05) / scale];
    }
  }
  const device = { touch, short, narrow: phone, dev: phone ? 'phone' : 'desktop' };
  const root = { k: ratio * scale, fs: () => 14 * ratio, dirtyCount: 0, dirty() { this.bad = true; this.dirtyCount++; } };
  const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
  const context = { Node, F: Node, Ht: Label, pt: pads, v: (value) => value < 1 ? 0 : value, K: Node, G: Label, Z: Label, xt: Node, U: { navy900: '#111', gold200: '#ffe39a' } };
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.Overlay = (() => { const P = Node; return ${block(parts, 'it=class extends P{').replace('it=', '')}; })();
    globalThis.PetStage = (() => { const K = Node, G = Ht, Z = Ht; return ${block(companion, 'Cn = class extends K {').replace('Cn = ', '')}; })();
  `, context);
  Object.assign(Node.prototype, context.flex);
  const sizingStart = buttons.indexOf('  restyle() {');
  const sizingEnd = buttons.indexOf('\n    let s2 = this.look()', sizingStart);
  const sizing = { o: device, P: () => ratio, Z: () => 32, Je: (_root, value) => value, touchUnits };
  vm.runInNewContext(`globalThis.native = { ${buttons.slice(sizingStart, sizingEnd)}\n } };`, sizing);
  class Button extends Node {
    constructor(root, lay, options = {}, action) {
      super(root, lay); this.o = options; this.square = false; this.action = action;
      sizing.native.restyle.call(this);
      this.lay.w = 123.665 / scale;
    }
  }
  return { Node, Label, Button, root, context, device, ratio, scale };
}

function mountArena(options = {}) {
  const base = fixture(options), { Node, Label, root, context, device, scale } = base;
  const actions = [];
  class Stage extends context.Overlay {
    constructor(root, lay, _art, spec) { super(root, lay); this.fillH = spec.fillH; }
    intrinsic() { return [0, this.fillH()]; }
  }
  class Medal extends Node { constructor(root, lay, _tier, size) { super(root, { ...lay, w: size, h: size }); } }
  class Help extends Node { constructor(root, lay) { super(root, { ...lay, w: 28 / scale, h: 28 / scale }); } }
  class Bar extends Node { constructor(root, lay, height) { super(root, { ...lay, h: height }); } }
  const text = (key) => ({ 'ui.arena.pts': 'Điểm tuần', 'ui.arena.toTier': 'Còn 50 điểm lên Bậc Bạc', 'ui.arena.settle': 'chốt bảng sau 10 giờ 54 phút', 'ui.arena.unranked': 'Chưa có hạng' }[key] ?? key);
  Object.assign(context, {
    l: device, $: () => device.dev === 'phone', Y: (_root, value) => value * 0.85 / scale,
    Ne: (_root, value) => value, De: (_root, size) => ({ size }), Fe: Stage, Z: context.Overlay,
    T: Node, w: Label, G: Medal, V: Help, se: Bar, C: Node, A: Label, x: {}, Pe: '#ffd43b',
    R: (_node, _key, run) => run(), U: (_node, run) => run(),
    m: { msg: { pts: 1000, win: 0, lose: 0 } }, n: () => ({ i: 1, min: 0, next: 1050 }),
    o: text, s: (value) => String(value), c: (value) => String(value), J: () => 'Bậc Đồng',
    Qe: () => 'arena-art', Ze: () => [], q() {}, M: (...values) => actions.push(values), N: (node) => node,
    Ee: () => undefined, je: () => 0, f: { sec: 1 }, v: () => '', Je: () => 'ranking details',
    it() {}, at() {}, nt: () => 1,
  });
  let hall = block(arena, 'function rt(e2, t2, r2, i2, a2)');
  if (options.legacy) hall = hall.replace('p2 && l.touch ?', 'false ?');
  vm.runInNewContext(`${hall}\nglobalThis.mount = rt;`, context);
  const host = new Node(root), width = options.width ?? 390;
  context.mount({ root, inner: () => (width - 24) / scale, bodyMax: () => 700 / scale }, host, { pick: 0 }, {}, () => {});
  const stage = host.kids[0];
  stage.measure(); stage.arrange(0, 0, (width - 24) / scale, stage.mh);
  const all = (node) => [node, ...node.kids.flatMap(all)];
  const labels = all(stage);
  return { ...base, stage, actions, score: labels.find((node) => node.text === 'Điểm tuần'), progress: labels.find((node) => node.text === 'Còn 50 điểm lên Bậc Bạc'), timer: labels.find((node) => node.text === 'chốt bảng sau 10 giờ 54 phút') };
}

const offset = (node, axis) => node[axis] + (node.parent ? offset(node.parent, axis) : 0);
const overlaps = (a, b) => Math.min(offset(a, 'x') + a.w, offset(b, 'x') + b.w) > Math.max(offset(a, 'x'), offset(b, 'x')) && Math.min(offset(a, 'y') + a.h, offset(b, 'y') + b.h) > Math.max(offset(a, 'y'), offset(b, 'y'));

test('Arena fixture reproduces the captured score/countdown overlap in the original header', () => {
  const { score, timer } = mountArena({ width: 390, legacy: true });
  assert.ok(overlaps(score, timer));
});

test('Arena portrait settlement occupies its own measured row below the score header', () => {
  for (const width of [320, 390, 430]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    const { score, progress, timer, stage, actions } = mountArena({ width, ratio, scale });
    assert.ok(!overlaps(score, timer), `${width}/${ratio}/${scale}: weekly score and countdown stay separate`);
    assert.ok(offset(timer, 'y') >= offset(progress, 'y') + progress.h, 'settlement follows the complete measured progress caption');
    assert.ok(offset(timer, 'x') >= 0 && offset(timer, 'x') + timer.w <= stage.w, 'complete countdown remains within the stage');
    assert.equal(timer.st.size, 10.5, 'the existing readable timer font request is preserved');
    timer.action(); assert.equal(actions.length, 1, 'ranking details still open from the timer');
  }
});

test('Arena pointer and landscape paths retain the original ranking column', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    for (const width of [320, 390, 430]) {
      const pointer = mountArena({ width, ratio, scale, touch: false });
      assert.equal(pointer.timer.parent.lay.dir, 'col');
    }
    for (const width of [740, 915]) {
      const wide = mountArena({ width, ratio, scale, phone: false, short: true });
      assert.equal(wide.timer.parent.lay.dir, 'col');
    }
  }
  assert.match(arena, /let h2 = e2\.body\.content\.add[\s\S]*_2 = !l\.short;/);
  assert.match(arena, /if \(r2 === `hall` && _2\)/, 'short landscape continues to use its original hall renderer');
});

function mountPet(options = {}, legacy = false) {
  const base = fixture(options), { Node, Button, root, context, device, scale } = base;
  const portrait = upPredicate('et'), tablet = upPredicate('K');
  Object.assign(context, { oe: device, device, scale, width: options.width ?? 390 });
  let reserve = block(petEquipment, 'function petEquipmentEmptyStage(e2, t2)');
  if (legacy) reserve = reserve.replace('!et()', '!K()');
  vm.runInNewContext(`
    globalThis.nativeRoot = { ${block(windowSource, '  layout() {')} };
    globalThis.paper = (() => { const p = Node, u = Node, o = () => false; return ${block(soPage, 'w = class extends p {').replace('w = ', '')}; })();
    globalThis.DeferredCaption = (() => {
      const J = class extends Node {
        constructor(root, lay, style, lineHeight, _maxLines, text) { super(root, lay); this.st = style; this.full = text; this.lineHeight = lineHeight; this.wrap = 0; }
        get fontPx() { return this.st.px; }
        get text() { return this.full; }
        set text(value) { this.full = value; }
        setWrap(width) { this.wrap = width; }
        intrinsic() {
          const height = Math.ceil(this.wrap ? 300 / (this.wrap * scale) : 1) * 16.8 / scale;
          captionMeasures.push({ wrap: this.wrap, height });
          return [300 / scale, height];
        }
      };
      const As = 'fixture-font', q = (_font, text) => text.length * 7, Ks = () => false;
      const ${block(catalog, 'cl = class extends J {')};
      ${block(catalog, 'function sl(e2)')}
      const rn = cl, mn = sl;
      const ${block(windowSource, 'Tr = class extends rn {')};
      return Tr;
    })();
    (() => {
      const _ = device, v = { w: width, max: 700 };
      const predicates = (() => { const ${portrait.declaration}, ${tablet.declaration}; return { portrait: ${portrait.local}, tablet: ${tablet.local} }; })();
      const et = predicates.portrait, K = predicates.tablet;
      const G = (_root, wide, phone) => (et() && phone !== undefined ? phone : wide) * .85 / scale;
      ${reserve}
      globalThis.reserve = petEquipmentEmptyStage;
      const O = Node, I = paper, xe = PetStage, Ve = class extends Node { min = () => 0; measure() { super.measure(); this.mh = Math.max(this.mh, this.min()); } };
      const Kportrait = et, q = G, ge = () => [0, 0, 0, 0], F = () => ({ paper: '#fff', base: '#aaa' }), w = { navy400: '#aaa' }, Ce = '#fff', k = { xl: 12 };
      globalThis.parentLayout = (() => { const K = Kportrait; ${block(upA, 'function He(e,t,n)')} return He; })();
    })();
  `, context);
  let empty = true, column, action, caption;
  const captionMeasures = context.captionMeasures = [];
  const width = options.width ?? 390;
  const host = new Node(root, { dir: 'col', align: 'stretch', gap: 10 });
  const win = { root, body: { content: host, offsetOf: () => 0, hold() {} }, foot: new Node(root), inner: () => (width - 24) / scale, bodyMax: () => 600 / scale, roomBelow: () => 400 / scale };
  const page = context.parentLayout(win, () => 0, { so: true, sw: 345, band: () => (device.dev === 'phone' && !device.short ? 244 : 0) * .85 / scale });
  const { stage, info } = page, originalHeight = stage.hFn();
  const allocate = context.reserve(stage, () => empty);
  info.add(new Node(root, { h: 80 / scale }));
  stage.art('empty', (body) => {
    column = body.add(new Node(root, { abs: { x: (width - 24 - 124.6644) / 2 / scale, y: 124.95 / scale }, w: 124.6644 / scale, dir: 'col', align: 'center', gap: 2.55 / scale }));
    caption = column.add(new context.DeferredCaption(root, { w: 124.6644 / scale }, { px: 14 }, 'Thú Cụ vẫn rèn được — con theo hầu sẽ hưởng', 1.2));
    action = column.add(new Button(root, {}, { size: 'md', dims: { h: 26 * 0.85 / scale } }, () => 'companion'));
    allocate(column);
  });
  root.place = () => { host.measure(); host.arrange(0, 0, (width - 24) / scale, host.mh); };
  root.onFail = (error) => { throw error; };
  const arrange = () => { root.bad = true; context.nativeRoot.layout.call(root); assert.equal(root.bad, false, 'native root layout settles'); };
  arrange();
  return { ...base, stage, host, info, column, action, caption, captionMeasures, arrange, originalHeight, setEmpty(value) { empty = value; } };
}

test('Thú Cụ actual imports and parent lifecycle reproduce the tablet-gated no-op on phones', () => {
  const { action, info, stage, originalHeight } = mountPet({}, true);
  assert.equal(stage.h, originalHeight, 'the old imported tablet gate leaves the native stage allocation unchanged');
  assert.ok(offset(action, 'y') + action.h > offset(info, 'y'), 'the actual native parent places forge content through the overflowing action');
});

test('Thú Cụ reservation follows the actual caption arrange/wrap/dirty lifecycle after first measurement', () => {
  const { stage, info, column, action, caption, captionMeasures, originalHeight, scale } = mountPet({ scale: 0.765 });
  assert.ok(Math.abs(originalHeight - 265.1111111111111) < 1e-7, 'fixture uses the captured production stage band');
  assert.ok(Math.abs(captionMeasures[0].height * scale - 16.8) < 1e-7, 'the first measure sees the production single-line caption');
  assert.ok(caption.at > 0, 'the real Tr.arrange wraps the subtitle after the initial measure');
  assert.ok(Math.abs(caption.mh * scale - 50.4) < 1e-7, 'the real Tr/cl caption grows to its three-line height');
  assert.ok(column.lay.abs.y + column.mh <= stage.h, 'live stage allocation follows the taller caption');
  assert.ok(offset(action, 'y') + action.h < offset(info, 'y'), 'the complete action remains before forge content after deferred wrapping');
});

test('Thú Cụ portrait stage reserves the complete native empty-state action before forge content', () => {
  for (const width of [320, 390, 430]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    const view = mountPet({ width, ratio, scale }), { action, stage, info, column } = view;
    assert.ok(action.h * scale >= 44 - 1e-8, 'production native sizing retains the 44px action');
    assert.ok(offset(action, 'y') + action.h < offset(info, 'y'), `${width}/${ratio}/${scale}: complete action precedes forge content`);
    assert.ok(column.lay.abs.y + column.mh <= stage.h, 'art stage contains the measured empty-state column');
    assert.equal(action.action(), 'companion');
    view.setEmpty(false); view.arrange();
    assert.ok(Math.abs(stage.h - view.originalHeight) < 1e-7, 'an equipped pet reclaims the original band');
  }
  assert.match(petEquipment, /reserveEmptyStage\(i3\)/, 'the production empty-state art actually reserves its measured column');
});

test('Thú Cụ pointer and 740/915 landscape stage allocations remain unchanged', () => {
  for (const width of [740, 915]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) for (const options of [{ touch: false }, { short: true }]) {
    const { stage, originalHeight } = mountPet({ width, ratio, scale, ...options });
    assert.ok(Math.abs(stage.h - originalHeight) < 1e-7);
  }
});
