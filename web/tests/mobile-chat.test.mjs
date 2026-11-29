import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const sheetSource = source('windows/ChatSheet.js');
const tickerSource = source('hud/WorldChatBarHud.js');

function deviceScale(width, height) {
  const classifier = source('core/i18nTranslator.js');
  const begin = classifier.indexOf('var L = 760, R = 500, z = 560, B = 1280;');
  const end = classifier.indexOf('\nvar H = ', begin);
  const context = { width, height };
  vm.runInNewContext(`${classifier.slice(begin, end)}\nglobalThis.device = { ...V(width, height, true), touch: true };`, context);
  Object.assign(context, { e: { uiScale: 1 }, t: context.device, n: { w: width, h: height, max: height }, i: () => null, r() {} });
  const code = source('core/responsiveUiScaler.js').replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.scale = O();');
  vm.runInNewContext(code, context);
  return { device: context.device, scale: context.scale };
}

function layout(width, device, scale, insets) {
  const code = source('ui/layout.js');
  const begin = code.indexOf('var M = null, N = 600, P = ');
  const end = code.indexOf('\nvar G = 0,', begin);
  const context = {
    r: device, i: { w: width }, s: () => scale, l: () => 1, h: () => 12, g: () => scale,
    j: () => Object.fromEntries(Object.entries(insets).map(([key, value]) => [key, value / scale])),
  };
  vm.runInNewContext(`${code.slice(begin, end)}\nglobalThis.result = W();`, context);
  return context.result;
}

function chatSheetGeometry(width, height, {
  ratio = 3, insets = { t: 0, b: 0, l: 0, r: 0 }, focus = false,
  visibleHeight = height, viewportTop = 0, dockHeight = focus ? 60 : 0, tall = false,
} = {}) {
  const { device, scale } = deviceScale(width, height);
  const ui = layout(width, device, scale, insets);
  const logical = (css) => css / scale;
  const row = (cssHeight, shown = true) => ({ lay: {}, mh: logical(cssHeight), shown, measure() {} });
  const log = row(0);
  const children = [row(44), log, row(44, !focus), row(44, !focus)];
  const node = { scene: { scale: { width: width * ratio, height: height * ratio } }, k: ratio * scale, lay: { gap: 4 }, kids: children, log };
  const begin = sheetSource.indexOf('  fit() {\n', sheetSource.indexOf('}, tt = class'));
  const end = sheetSource.indexOf('\n  }\n};', begin) + 4;
  const context = {
    T: () => ui, d: () => scale, c: device, f: { focus, tall }, l: { h: height, vv: visibleHeight, max: height },
    N: () => dockHeight, ce: () => ratio, E: 256, ue: () => true, visualViewport: { offsetTop: viewportTop },
  };
  vm.runInNewContext(`globalThis.fit = { ${sheetSource.slice(begin, end)} };`, context);
  context.fit.fit.call(node);
  return {
    x: node.pos.x * scale, y: node.pos.y * scale, w: node.lay.w * scale, h: node.lay.h * scale,
    logHeight: (node.lay.h - node.lay.pad[0] - node.lay.pad[2] - 44 / scale * (focus ? 1 : 3) - 4 * (focus ? 1 : 3)) * scale,
    scale, device, ui,
  };
}

for (const [width, height] of [[915, 412], [740, 360], [390, 844]]) {
  test(`mobile chat fits the notch and home indicator at ${width} × ${height}`, () => {
    for (const ratio of [2, 3]) {
      for (const tall of [false, true]) {
        const insets = { t: width > height ? 0 : 34, b: 21, l: 0, r: 44 };
        const panel = chatSheetGeometry(width, height, { ratio, insets, tall });
        assert.ok(panel.x >= insets.l);
        assert.ok(panel.x + panel.w <= width - insets.r + 1e-8, 'the right notch is separate from the left edge');
        assert.ok(panel.y >= insets.t);
        assert.ok(panel.y + panel.h <= height - insets.b + 1e-8);
        assert.ok(panel.logHeight >= 59.99, '44px chat controls leave readable message space');
      }
    }
  });
  test(`chat stays above the keyboard and dock at ${width} × ${height}`, () => {
    for (const viewportTop of [0, 12]) {
      const visibleHeight = height > width ? 260 : 180;
      const dockHeight = 60;
      const panel = chatSheetGeometry(width, height, { focus: true, visibleHeight, viewportTop, dockHeight, tall: true });
      assert.ok(panel.h > 44, 'the close button and a message remain reachable');
      assert.ok(panel.y >= viewportTop + 6 - 1e-8, 'opening the keyboard cannot place the header above the visual viewport');
      assert.ok(panel.y + panel.h <= viewportTop + visibleHeight - dockHeight - 4 + 1e-8);
    }
  });
}

function chatControls({ touch = true, scale = 0.9, ratio = 3 } = {}) {
  const begin = sheetSource.indexOf('function chatControlBox(');
  const end = sheetSource.indexOf('\nfunction Qe(', begin);
  const context = { c: { touch }, ce: () => ratio };
  vm.runInNewContext(`${sheetSource.slice(begin, end)}\nglobalThis.box = chatControlBox;`, context);
  return { box: context.box, k: scale * ratio, scale, ratio };
}

test('chat close, more, send and accessory controls have separate 44px slots at every density', () => {
  for (const scale of [0.72, 0.9, 1.1]) {
    for (const ratio of [1, 2, 3]) {
      const controls = chatControls({ scale, ratio });
      const slot = controls.box({ k: controls.k }, true);
      assert.ok(Math.abs(slot.w * scale - 44) < 1e-8);
      assert.ok(Math.abs(slot.h * scale - 44) < 1e-8);
      assert.equal(slot.shrink, 0, 'narrow rows cannot compress adjacent touch slots');
      assert.ok((slot.w + 6 / scale) * scale >= 50 - 1e-8);
    }
  }
  assert.equal(Object.keys(chatControls({ touch: false }).box({ k: 1 }, true)).length, 0, 'mouse controls keep their original dimensions');
});

test('compact chat moves accessories out of the typing field without losing 44px controls', () => {
  const begin = sheetSource.indexOf('  let separateTools = ');
  const end = sheetSource.indexOf('\n  q.onTap(', begin);
  for (const width of [280, 378, 520]) {
    const { box, k, scale, ratio } = chatControls();
    const container = () => ({ kids: [], add(node) { this.kids.push(node); return node; } });
    const paper = { ...container(), lay: { w: width / scale } };
    const field = container();
    class Node {
      constructor(root, lay) { this.root = root; this.lay = lay; this.kids = []; }
      add(node) { this.kids.push(node); return node; }
    }
    const context = { d2: true, h2: paper, H: field, m2: { k }, ce: () => ratio, U: { lay: { h: 44 / scale } }, touchGap: 6 / scale, x: Node, M: Node, We: class {}, chatControlBox: box };
    vm.runInNewContext(`${sheetSource.slice(begin, end)}\nglobalThis.result = { separateTools, G, q };`, context);
    const { separateTools, G, q } = context.result;
    assert.equal(separateTools, width < 480);
    assert.equal((width < 480 ? paper : field).kids[0], G);
    assert.equal(!!G.lay.abs, width >= 480);
    assert.ok(Math.abs(q.lay.w * scale - 44) < 1e-8);
  }
});

function tickerLineBudget(width, height, { nudges = 0, requested = 10, ratio = 3, touch = true } = {}) {
  const { device, scale } = deviceScale(width, height);
  device.touch = touch;
  const ui = layout(width, device, scale, { t: 0, b: 21, l: 44, r: 0 });
  const root = { scene: { scale: { height: height * ratio } }, k: scale * ratio };
  const lineHeight = 12 * 1.35 / scale;
  const nudgeHeight = nudges ? 22 / scale : 0;
  const padTop = nudges ? nudgeHeight + 5 : 7;
  const begin = tickerSource.indexOf('function chatTickerLines(');
  const end = tickerSource.indexOf('\nfunction I(', begin);
  const context = { n: device, chatDensity: () => ratio, y: () => ui, F: 4 };
  vm.runInNewContext(`${tickerSource.slice(begin, end)}\nglobalThis.budget = chatTickerLines;`, context);
  const count = context.budget(root, requested, lineHeight, nudgeHeight, padTop, ui.chatBottom);
  const cssHeight = (padTop + 7 + count * lineHeight + (count - 1) * 4 + nudgeHeight) * scale;
  return { count, cssHeight, lineHeight, scale, nudgeHeight, ui };
}

test('expanded landscape ticker and reply chips leave the playfield and top HUD clear', () => {
  for (const [width, height] of [[915, 412], [740, 360]]) {
    for (const nudges of [0, 3]) {
      const budget = tickerLineBudget(width, height, { nudges });
      assert.ok(budget.count >= 1 && budget.count < 10);
      assert.ok(budget.cssHeight <= height * 0.42 + 1e-8);
      assert.ok(height - budget.ui.chatBottom * budget.scale - budget.cssHeight >= budget.ui.bandTop * budget.scale + 12);
    }
  }
  assert.equal(tickerLineBudget(740, 360, { touch: false }).count, 10, 'desktop ticker behavior is preserved');
});

test('a long latest message, horn and reward grid cannot bypass the mobile ticker height budget', () => {
  const { count, lineHeight, scale } = tickerLineBudget(740, 360, { nudges: 3, requested: 3 });
  const begin = tickerSource.indexOf('    let _2 = H * 1.35 / D2.k');
  const end = tickerSource.indexOf('\n    h2[0] && b2(', begin);
  const context = {
    H: 12 * 3, D2: { k: scale * 3 }, f2: count, d2: { length: 3 }, W: 44 / scale, F: 4,
    n: { touch: true }, V: 250,
    se: () => ({ mh: 300, shown: true, measure() {} }),
  };
  vm.runInNewContext(`${tickerSource.slice(begin, end)}\nglobalThis.result = { add: b2, selected: y2, remaining: () => v2, initial: v2 };`, context);
  const entry = () => ({
    box: { add(node) { return node; }, remove() {} }, grid: null, gid: -1,
    r: { limit: 99, style({ lines }) { this.limit = lines; }, set() {}, get lineCount() { return Math.min(1_000, this.limit); } },
  });
  const latest = entry(), horn = entry();
  const result = context.result;
  assert.equal(result.add(latest, { id: 1, gain: {} }, [], true, lineHeight + 4), true);
  assert.equal(result.add(horn, { id: 2 }, [], true), true);
  assert.equal(latest.grid.shown, false, 'oversized rewards remain available from the full chat instead of overflowing the ticker');
  assert.equal(result.selected.size, 2);
  assert.ok(latest.r.lineCount * lineHeight + horn.r.lineCount * lineHeight + 4 <= result.initial + 1e-8);
  assert.ok(result.remaining() >= -1e-8);
  assert.equal(result.add(entry(), { id: 3 }, [], true), false, 'even a forced entry cannot exceed the remaining space');
});
