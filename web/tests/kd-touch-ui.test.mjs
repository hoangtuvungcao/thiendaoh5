import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { touchFont, touchRoleFont, touchUnits } from '../src/game/ui/touchUiMetrics.js';

const source = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const slice = (code, first, last) => {
  const begin = code.indexOf(first);
  const end = code.indexOf(last, begin);
  assert.ok(begin >= 0 && end > begin, `source boundaries exist: ${first}`);
  return code.slice(begin, end);
};

function profile(width, height, touch = true) {
  const context = { width, height, touch };
  const classifier = slice(source('core/i18nTranslator.js'), 'var L = 760, R = 500, z = 560, B = 1280;', '\nvar H = ');
  vm.runInNewContext(`${classifier}\nglobalThis.result = { ...V(width, height, touch), touch };`, context);
  return context.result;
}

function scaler(path, width, height, touch, uiScale) {
  const settings = { uiScale };
  const context = { e: settings, t: profile(width, height, touch), n: { w: width, h: height, max: height }, i: () => null, r() {} };
  const script = source(path).replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.result = { scale: O, user: v, range: g };');
  vm.runInNewContext(script, context);
  return { ...context.result, settings };
}

test('KD scaling matches the main viewport policy and preserves saved settings', () => {
  for (const [width, height, touch] of [[390, 844, true], [844, 390, true], [740, 360, true], [1024, 768, true], [1920, 1080, false], [1280, 800, false], [740, 360, false]]) {
    for (const saved of [0.85, 1, 1.1]) {
      const kd = scaler('core/uiScale.kd.js', width, height, touch, saved);
      const main = scaler('core/responsiveUiScaler.js', width, height, touch, saved);
      assert.equal(kd.scale(), main.scale(), `${width} × ${height}, touch=${touch}, saved=${saved}`);
      assert.equal(kd.user(), main.user());
      assert.deepEqual(Array.from(kd.range()), Array.from(main.range()));
      assert.equal(kd.settings.uiScale, saved);
    }
  }
});

function buttonMetrics(device, density, zoom) {
  const code = source('ui/controls.kd.js');
  const context = { o: device, x: () => density * zoom, v: () => density, c: () => 1, touchFont, touchUnits };
  const q = slice(code, 'var q = ', '\nfunction tt(');
  const sizes = slice(code, 'function Z(', '\nvar xt = ');
  const label = slice(code, 'function wt(', '\nvar Q = ');
  const minSizes = slice(code, 'vt = { xs: 28', ';\nfunction Z(');
  vm.runInNewContext(`${q}\nvar ${minSizes};\n${sizes}\n${label}\nglobalThis.metrics = { size: Z, label: wt };`, context);
  return context.metrics;
}

test('KD buttons reserve 44 CSS pixels and readable labels across density and saved zoom', () => {
  for (const short of [false, true]) for (const density of [1, 2, 3]) for (const zoom of [0.85, 1, 1.1]) {
    const root = { k: density * zoom * (short ? 0.9 : 0.85), tz: 1 };
    const metrics = buttonMetrics({ touch: true, narrow: true, short }, density, zoom);
    for (const size of ['xs', 'sm', 'md', 'lg']) {
      const height = metrics.size(root, size);
      const cssHeight = height * root.k / density;
      const cssFont = metrics.label(root, height).px * root.k / density;
      assert.ok(cssHeight >= (size === 'lg' ? 48 : 44) - 1e-8);
      assert.ok(cssFont >= 14 - 1e-8);
      assert.ok(cssFont <= cssHeight * 0.36 + 1e-8);
    }
  }
  const mouse = buttonMetrics({ touch: false, narrow: false, short: false }, 1, 1);
  assert.deepEqual(['xs', 'sm', 'md', 'lg'].map((size) => mouse.size({}, size)), [24, 27, 32, 42]);
});

test('KD role floors apply to touch phones while mouse font floors stay unchanged', () => {
  const code = source('ui/node.kd.js');
  const fonts = slice(code, 'Oe = { micro: ', ', Ne = ');
  const floors = { micro: 10, microSm: 10, xs: 12, sm: 13, md: 14, lg: 15, xl: 16, x2: 18, x3: 22 };
  for (const density of [1, 2, 3]) {
    for (const short of [false, true]) {
      const context = { o: { touch: true, narrow: true, short }, y: density, touchRoleFont };
      vm.runInNewContext(`var ${fonts}; globalThis.font = Me;`, context);
      for (const [role, floor] of Object.entries(floors)) assert.equal(context.font(role) / density, floor);
    }
    const context = { o: { touch: false, narrow: true, short: true }, y: density, touchRoleFont };
    vm.runInNewContext(`var ${fonts}; globalThis.font = Me;`, context);
    assert.equal(context.font('md') / density, 11.5);
  }
});

test('KD nested hit areas retain the 44 CSS pixel target', () => {
  const method = slice(source('ui/node.kd.js'), '  syncHit() {', '\n  destroy()');
  for (const density of [1, 2, 3]) for (const parentScale of [0.7, 1]) {
    const context = { o: { touch: true, narrow: true, short: true }, F: () => density, ft: {}, pt: {} };
    vm.runInNewContext(`globalThis.node = { ${method} };`, context);
    let hit;
    context.node.syncHit.call({
      w: 20, h: 20, k: 0.9 * density, tapMin: 0, tapFloor: true, tapRound: 0, pressAt: 0,
      c: { input: { hitArea: { setTo: (...value) => hit = value } }, getWorldTransformMatrix: () => ({ a: parentScale, b: 0, c: 0, d: parentScale }) },
    });
    assert.ok(Math.abs(hit[2] * parentScale / density - 44) < 1e-8);
    assert.ok(Math.abs(hit[3] * parentScale / density - 44) < 1e-8);
  }
});

class LayoutNode {
  constructor(root, lay) { this.root = root; this.lay = lay; this.kids = []; }
  add(child) { this.kids.push(child); return child; }
  onTap() {}
}

test('KD popup close buttons keep their visible floor with explicit small dimensions', () => {
  const code = source('ui/pop.kd.js');
  const classes = slice(code, 'Ot = () => a.narrow', '\nfunction Mt(');
  for (const density of [1, 2, 3]) for (const zoom of [0.85, 1.1]) {
    const root = { k: density * zoom * 0.9 };
    const context = { a: { touch: true, narrow: true, short: true }, re: () => density, touchUnits, E: LayoutNode, Et: {}, Dt: (_root, size) => ({ size }) };
    vm.runInNewContext(`var ${classes}\nglobalThis.close = { standard: At, sized: jt };`, context);
    const standard = new context.close.standard(root, { w: 12, h: 12 }, () => {});
    const automatic = new context.close.standard(root, { w: undefined, h: undefined }, () => {});
    const sized = new context.close.sized(root, 12, () => {});
    for (const close of [standard, automatic, sized]) {
      assert.ok(close.lay.w * root.k / density >= 44 - 1e-8);
      assert.ok(close.lay.h * root.k / density >= 44 - 1e-8);
    }
  }
});

test('KD tabs and chips reserve visible touch room before layout', () => {
  const code = source('ui/controls.kd.js');
  const chip = slice(code.slice(code.indexOf('Lt = class extends N')), '  constructor(', '\n    this.textPads =');
  const tab = slice(code, '    let _2 = [...g2], y2 = ', '\n    super(e2, { dir: `row`');
  for (const density of [1, 2, 3]) for (const zoom of [0.85, 1.1]) {
    const root = { k: density * zoom * 0.9, tz: 1 };
    const context = { o: { touch: true, narrow: true, short: true }, v: () => density, x: () => density * zoom, touchUnits, q: () => 24, bt: () => 24, N: LayoutNode };
    vm.runInNewContext(`globalThis.Chip = class extends N { ${chip} } };`, context);
    const pill = new context.Chip(root, { h: 12 }, { size: 'sm', text: 'Test' }, () => {});
    assert.ok(pill.lay.h * root.k / density >= 44 - 1e-8);
    assert.ok(pill.lay.minW * root.k / density >= 44 - 1e-8);
    for (const variant of ['folder', 'line', 'ribbon', 'seg', 'chip']) {
      Object.assign(context, { e2: root, g2: [0, 0, 0, 0], n2: variant, p2: false });
      vm.runInNewContext(`{ ${tab}\nglobalThis.dim = { width: b2, height: x2 }; }`, context);
      assert.ok(context.dim.width * root.k / density >= 44 - 1e-8);
      assert.ok(context.dim.height * root.k / density >= 44 - 1e-8);
    }
  }
});

test('KD shell rows keep the complete close target inside without enlarging shell art', () => {
  const code = source('ui/window.kd.js');
  const header = slice(code, '  headerH(', '\n  closeSz = ');
  const close = slice(code, 'function Xa(', '\nvar Za = ');
  const plaque = slice(source('ui/controls.kd.js'), '  fitPlaque(e2) {', '\n}, G = ');
  const shell = { panel: { x1: 600, y0: 40, paper: 200 }, closeX: 580, cut: { close: { cy: 10 } } };
  for (const density of [1, 2, 3]) for (const zoom of [0.85, 1.1]) {
    const context = { D: { touch: true, dev: 'phone' }, Ve: () => density, touchUnits, Zt: (_shell, height) => height / 160 };
    vm.runInNewContext(`${close}\nglobalThis.controller = { ${header} }; globalThis.offset = Xa;`, context);
    const root = { k: density * zoom * 0.9 };
    const controller = { root, headH: 34 };
    const size = touchUnits(root, 44, density);
    const row = context.controller.headerH.call(controller, size);
    const button = { lay: {} };
    context.offset(shell, controller.headH, size, button, row);
    const top = (row - size) / 2 + button.lay.dy;
    assert.ok(top >= -1e-8);
    assert.ok(top + size <= row + 1e-8);
    assert.ok(size * root.k / density >= 44 - 1e-8);
    assert.equal(controller.headH, 34, 'the natural shell art scale stays intact');
    Object.assign(context, { o: { touch: true, narrow: true }, v: () => density, Ie: () => 34, W: () => 0.25, Be: () => 150, Z: () => size });
    vm.runInNewContext(`globalThis.plaque = { ${plaque} };`, context);
    const title = { lay: {}, text: 'Title' };
    const bar = { root, lay: {}, plaque: { shell, close: 'sm', gap: { lay: {} } }, tl: title, fitKey: '150|Title' };
    context.plaque.fitPlaque.call(bar, 400);
    assert.equal(bar.lay.h / 2 + title.lay.dy, 17, 'title stays centered on the natural plaque');
    assert.ok(bar.lay.h * root.k / density >= 44 - 1e-8);
    context.D.touch = false;
    assert.equal(context.controller.headerH.call(controller, size), 34);
    context.offset(shell, 34, size, button, row);
    assert.ok(button.lay.dy < 0, 'mouse close positioning retains the decorative offset');
  }
});

test('KD mobile window centering keeps shell roof and close below the safe top', () => {
  const place = slice(source('ui/window.kd.js'), '  place() {\n    let e3 = this.k', '\n  homeX(');
  for (const [width, height] of [[390, 844], [740, 360], [844, 390]]) for (const topInset of [0, 20]) {
    const density = 2, scale = 0.9;
    const context = { D: profile(width, height), ie: 0.85, ne: () => scale, Ja: () => ({ t: topInset, b: 21, l: 0, r: 0 }), Vt: () => 70, Ht: () => 34, Mt: class {} };
    vm.runInNewContext(`globalThis.controller = { ${place} };`, context);
    let rectangle;
    const host = {
      k: density * scale, tz: 1, scene: { scale: { width: width * density, height: height * density } },
      o: {}, shell: {}, locked: false, moved: false, py: null, tabH: 0,
      body: { content: { kids: [] }, kids: [] }, hasTabs: () => false, fitShell() {}, apply() {},
      top: { lay: {}, measure() { this.mh = host.maxH; }, arrange(x, y, w, h) { rectangle = { x, y, w, h }; } },
    };
    context.controller.place.call(host);
    assert.ok((rectangle.y - 70) * scale >= topInset, 'roof is below the safe-area inset after centering');
    assert.ok((rectangle.y + rectangle.h) * scale <= height - 21 + 1e-8, 'the reserved roof room keeps the body above the home indicator');
  }
});

test('regular popup close buttons keep the same floor with explicit small dimensions', () => {
  const classes = slice(source('ui/pop.js'), 'Et = () => c.narrow', '\nfunction At(');
  for (const density of [1, 2, 3]) for (const zoom of [0.85, 1.1]) {
    const root = { k: density * zoom * 0.9 };
    const context = { c: { touch: true, narrow: true, short: true }, pe: () => density, touchUnits, D: LayoutNode, wt: {}, Tt: (_root, size) => ({ size }) };
    vm.runInNewContext(`var ${classes}\nglobalThis.close = { standard: Ot, sized: kt };`, context);
    for (const button of [new context.close.standard(root, { w: 12, h: 12 }, () => {}), new context.close.standard(root, { w: undefined, h: undefined }, () => {}), new context.close.sized(root, 12, () => {})]) {
      assert.ok(button.lay.w * root.k / density >= 44 - 1e-8);
      assert.ok(button.lay.h * root.k / density >= 44 - 1e-8);
    }
    context.c.touch = false;
    assert.equal(new context.close.sized(root, 12, () => {}).lay.w, 12, 'mouse explicit sizing stays intact');
  }
});

test('regular shell title rows preserve natural artwork and contain the full close button', () => {
  const code = source('ui/window.js');
  const header = slice(code, '  headerH(', '\n  closeSz = ');
  const close = slice(code, 'function $a(', '\nvar eo = ');
  const titleBar = slice(code, '  titleBar(e2, t2) {', '\n  set title(');
  const shell = { panel: { x1: 600, y0: 40, paper: 200 }, closeX: 580, cut: { close: { cy: 10 } } };
  class TextNode extends LayoutNode { setLetterSpacing() {} }
  for (const density of [1, 2, 3]) for (const zoom of [0.85, 1.1]) {
    const root = { k: density * zoom * 0.9, fs: () => 16 * density };
    const size = touchUnits(root, 44, density);
    const context = {
      D: { touch: true, narrow: true, short: true, dev: 'phone' }, nt: () => density, touchUnits, X: (_shell, height) => height / 160,
      Pn: () => 'character', de: {}, Tt: () => size, Bt: () => size, Bn: () => 'sm',
      F: LayoutNode, L: LayoutNode, I: TextNode, G: LayoutNode, N: {},
    };
    vm.runInNewContext(`${close}\nglobalThis.methods = { ${header},\n${titleBar} };`, context);
    const host = { root, shell, headH: 34, frame: new LayoutNode(root, {}), fitTitle() {}, headerH: context.methods.headerH };
    context.methods.titleBar.call(host, { id: 'character', title: 'Character' }, true);
    const row = host.frame.kids[0];
    const top = (row.lay.h - size) / 2 + host.closeBtn.lay.dy;
    assert.ok(top >= -1e-8);
    assert.ok(top + size <= row.lay.h + 1e-8);
    assert.ok(row.lay.h * root.k / density >= 44 - 1e-8);
    assert.equal(row.lay.h / 2 + host.titleL.lay.dy, 17, 'title remains on the natural plaque center');
    assert.equal(host.headH, 34, 'shell metrics retain their natural art height');
    context.D.touch = false;
    assert.equal(context.methods.headerH.call(host, size), 34);
  }
});

test('regular mobile centering preserves shell roof safe space after rotation', () => {
  const place = slice(source('ui/window.js'), '  place() {\n    let e2 = this.k', '\n  homeX(');
  for (const [width, height] of [[390, 844], [740, 360], [844, 390]]) for (const topInset of [0, 20]) {
    const density = 2, scale = 0.9;
    const context = { D: profile(width, height), re: 0.85, te: () => scale, Za: () => ({ t: topInset, b: 21, l: 0, r: 0 }), Vn: () => 70, Y: () => 34, Mt: class {} };
    vm.runInNewContext(`globalThis.controller = { ${place} };`, context);
    let rectangle;
    const host = {
      k: density * scale, tz: 1, scene: { scale: { width: width * density, height: height * density } },
      o: {}, shell: {}, locked: false, moved: false, py: null, tabH: 0,
      body: { content: { kids: [] }, kids: [] }, hasTabs: () => false, fitShell() {}, apply() {},
      top: { lay: {}, measure() { this.mh = host.maxH; }, arrange(x, y, w, h) { rectangle = { x, y, w, h }; } },
    };
    context.controller.place.call(host);
    assert.ok((rectangle.y - 70) * scale >= topInset);
    assert.ok((rectangle.y + rectangle.h) * scale <= height - 21 + 1e-8);
  }
});

test('regular and KD body height budgets subtract the complete header row', () => {
  for (const [file, padding] of [['ui/window.js', 'Un'], ['ui/window.kd.js', 'cn']]) {
    const method = slice(source(file), '  bodyMax(', '\n  roomBelow(');
    const context = { [padding]: () => [4, 4, 5] };
    vm.runInNewContext(`globalThis.methods = { ${method} };`, context);
    const host = { root: { maxH: 320 }, shell: {}, headH: 34, headerH: () => 60, frame: { kids: [{ lay: { h: 60 } }] }, body: { content: {} }, foot: { shown: true, mh: 48 }, nav: { mh: 44 }, pad: () => [8, 8, 10, 8] };
    assert.equal(context.methods.bodyMax.call(host), 145, file);
    host.frame.kids[0].lay.h = 80;
    assert.equal(context.methods.bodyMax.call(host), 125, 'changing row height reduces body room by the same amount');
  }
});

test('KD touch tab strips keep their camera and target heights when body room is tight', () => {
  const code = source('ui/controls.kd.js');
  const tabs = code.slice(code.indexOf('Mt = class extends N'));
  const constructor = slice(tabs, '  constructor(e2, t2, n2, r2) {', '\n  get value()');
  class ScrollNode extends LayoutNode { constructor(...args) { super(...args); this.content = {}; } }
  for (const touch of [true, false]) for (const short of [true, false]) for (const variant of ['folder', 'line', 'chip', 'ribbon', 'seg']) {
    const context = { o: { touch, narrow: true, short }, N: LayoutNode, D: LayoutNode, ge: ScrollNode, _e: ScrollNode, jt: 8, w: {} };
    vm.runInNewContext(`globalThis.Tabs = class extends N { ${constructor}\n build() {} };`, context);
    const tabs = new context.Tabs({}, { shrink: 1 }, { variant, items: [] });
    assert.equal(tabs.lay.shrink, touch ? 0 : 1);
    if (tabs.sc) assert.equal(tabs.sc.lay.shrink, touch || variant === 'ribbon' ? 0 : 1);
  }
});
