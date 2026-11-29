import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { touchFont, touchRoleFont, touchUnits } from '../src/game/ui/touchUiMetrics.js';

const source = path => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const controls = source('ui/controls.js');
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} !== ${expected}`);

function scaler(path, { width = 844, height = 390, touch = true, narrow = true, short = true, uiScale = 1 } = {}) {
  const settings = { uiScale };
  const context = { e: settings, t: { touch, narrow, short, mid: width < 1280, dev: narrow ? short ? 'land' : 'phone' : 'desktop' }, n: { w: width, max: height }, i: () => null };
  const code = source(path).replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.scaler = { scale: C, user: v };');
  vm.runInNewContext(code, context);
  return { ...context.scaler, settings };
}

for (const path of ['core/uiScale.js', 'core/uiScale.v2.js']) {
  test(`${path} keeps touch dialogs readable without changing saved or desktop scales`, () => {
    near(scaler(path).scale(), 0.9);
    near(scaler(path, { width: 390, height: 844, short: false }).scale(), 0.85);
    const small = scaler(path, { uiScale: 0.85 }), large = scaler(path, { uiScale: 1.1 });
    assert.ok(small.scale() < scaler(path).scale() && large.scale() > scaler(path).scale());
    assert.equal(large.settings.uiScale, 1.1);
    near(scaler(path, { touch: false, width: 740, height: 360 }).scale(), 0.75 * 0.9 * 0.8);
    near(scaler(path, { touch: false, width: 1920, height: 1080, narrow: false, short: false }).scale(), 1);
  });
}

function buttonDimensions({ density = 2, scale = 0.9, touch = true, size = 'sm', square = false, free = false } = {}) {
  const root = { k: density * scale, tz: 1 };
  const context = { o: { touch, narrow: true, short: true }, C: () => density, c: () => 1, controlPixelRatio: density, touchFont, touchUnits };
  const helper = controls.slice(controls.indexOf('var G = '), controls.indexOf(';', controls.indexOf('var G = ')) + 1);
  const sizes = controls.slice(controls.indexOf('function Y('), controls.indexOf('\nvar Ke = '));
  const start = controls.indexOf('  restyle() {'), end = controls.indexOf('    let s2 = this.look()', start);
  vm.runInNewContext(`${helper}\n${sizes}\nglobalThis.dimensions = { ${controls.slice(start, end)} return this.lay; } };`, context);
  const button = { root, lay: { h: 18, w: square ? 18 : undefined }, o: { size, free }, square };
  return { root, lay: context.dimensions.restyle.call(button) };
}

test('legacy buttons reserve visible space for fingers even with explicit compact dimensions', () => {
  for (const density of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.3]) {
    for (const size of ['xs', 'sm', 'md', 'lg']) for (const square of [false, true]) {
      const { root, lay } = buttonDimensions({ density, scale, size, square });
      const target = size === 'lg' ? 48 : 44;
      assert.ok(lay.h * root.k / density >= target - 1e-8);
      assert.ok(lay.minW * root.k / density >= target - 1e-8);
      if (square) assert.ok(lay.w * root.k / density >= target - 1e-8);
    }
  }
  assert.equal(buttonDimensions({ free: true }).lay.h, 18, 'free art keeps its deliberate geometry');
  assert.equal(buttonDimensions({ touch: false }).lay.h, 18, 'desktop explicit dimensions are preserved');
});

test('legacy button labels stop shrinking at a readable touch font', () => {
  const begin = controls.indexOf('  fitRoom(e2) {'), end = controls.indexOf('\n  armTip()', begin);
  let shrinkFloor;
  const context = { o: { touch: true, narrow: true }, touchFont, controlPixelRatio: 3, se: (_label, _px, _room, floor) => shrinkFloor = floor };
  vm.runInNewContext(`globalThis.methods = { ${controls.slice(begin, end)} };`, context);
  const label = { text: 'Xác nhận giao dịch', t: { width: 300 }, k: 2.7, measure() {} };
  context.methods.fitRoom.call({ label, basePx: 54, lay: { dir: 'row', pad: 0 }, kids: [label] }, 50);
  near(shrinkFloor * 54 / 3, 14);
});

class Node {
  constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.c = { setAlpha() {} }; this.shown = true; }
  add(child) { this.kids.push(child); return child; }
  setSkin() {}
  onTap() { return this; }
}
class Text extends Node {
  constructor(root, lay, style, text) { super(root, lay); this.fontPx = style.px; this.text = text; }
  style(style) { if (style.px !== undefined) this.fontPx = style.px; }
}

test('legacy chips and close buttons keep actual 44px boxes across pixel densities', () => {
  for (const density of [1, 2, 3]) for (const scale of [0.6, 0.9, 1.3]) {
    const root = { k: density * scale, tz: 1, fs: () => 8 * density };
    const context = { j: Node, A: Text, k: Node, o: { touch: true, narrow: true }, controlPixelRatio: density, touchFont, touchUnits, T: {}, h: {}, m: {}, it: {}, at: {}, G: () => 20, p: value => value };
    const begin = controls.indexOf('var it = '), end = controls.indexOf('\n}, st = ', begin);
    vm.runInNewContext(`${controls.slice(begin, end + 2)}; globalThis.Chip = ot;`, context);
    const chip = new context.Chip(root, { h: 18 }, { size: 'sm', text: 'Lọc', look: 'line' });
    assert.ok(chip.lay.h * scale >= 44 - 1e-8);
    assert.ok(chip.tx.fontPx / density >= 14);

    const popup = source('ui/pop.v2.js');
    const closeStart = popup.indexOf('wt = class extends E'), closeEnd = popup.indexOf('\nfunction Et(', closeStart);
    const closeContext = { E: Node, u: { touch: true, narrow: true }, T: () => density, popupPixelRatio: density, touchUnits, St: {}, Ct: () => new Node(root) };
    vm.runInNewContext(`var ${popup.slice(closeStart, closeEnd)}\nglobalThis.Close = wt;`, closeContext);
    const close = new closeContext.Close(root, { w: 16, h: 16 }, () => {});
    assert.ok(close.lay.w * scale >= 44 - 1e-8 && close.lay.h * scale >= 44 - 1e-8);
  }
});

test('legacy root role fonts retain their visible CSS floor after root zoom', () => {
  const code = source('ui/layout.v2.js'), begin = code.indexOf('  fs(e2) {'), end = code.indexOf('\n  get shown()', begin);
  for (const density of [1, 2, 3]) {
    const context = { i: { touch: true, narrow: true }, p: density, g: () => 8 * density, touchRoleFont };
    vm.runInNewContext(`globalThis.methods = { ${code.slice(begin, end)} };`, context);
    for (const [role, floor] of [['xs', 12], ['sm', 13], ['md', 14], ['xl', 16]]) near(context.methods.fs.call({ tz: 0.7 }, role) / density, floor);
    context.i.touch = false;
    near(context.methods.fs.call({ tz: 0.7 }, 'md') / density, 5.6);
  }
});

test('legacy scrims retain notch and home-indicator insets in CSS pixels', () => {
  for (const density of [1, 2, 3]) for (const scale of [0.6, 0.9, 1.3]) {
    const context = { e: () => ({}), n: () => ({}), r: Node, viewport: { touch: true, narrow: true }, scrimPixelRatio: density, document: { documentElement: {} }, getComputedStyle: () => ({ getPropertyValue: key => ({ '--safe-left': 44, '--safe-right': 44, '--safe-bottom': 21 }[key] ?? 0) }) };
    const code = source('ui/scrim.v2.js').replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.Scrim = u;');
    vm.runInNewContext(code, context);
    const scrim = Object.create(context.Scrim.prototype);
    scrim.k = density * scale; scrim.scene = { scale: { width: 844 * density, height: 390 * density } };
    near(scrim.inner.w * scale, 844 - 88);
    near(scrim.inner.h * scale, 390 - 12 - 21);
  }
});

test('legacy modal scroll limits reserve the measured header and dismiss footer on first layout', () => {
  const code = source('ui/modal.v2.js'), begin = code.indexOf('  bodyMax() {'), end = code.indexOf('\n  bottom = ', begin);
  const context = { t: { touch: true, narrow: true } };
  vm.runInNewContext(`globalThis.methods = { ${code.slice(begin, end)} };`, context);
  const modal = { cap: 250, bottom: 0, title: { mh: 0, measure() { this.mh = 70; } }, foot: { shown: true, mh: 0, measure() { this.mh = 68; } } };
  assert.equal(context.methods.bodyMax.call(modal), 110);
  modal.cap = 100;
  assert.equal(context.methods.bodyMax.call(modal), 0, 'small mobile screens never force the content past the footer');
});

test('long ban reasons stay in scroll content while the dismiss action remains reachable', () => {
  const listeners = {}, root = { fs: () => 14 };
  class Modal {
    constructor() { this.root = root; this.panel = { lay: { w: 520 } }; this.body = new Node(root); this.body.content = new Node(root); this.foot = new Node(root); }
    show() {} destroy() {}
  }
  const scene = { events: { on() {}, once() {} } };
  const context = { Modal, Text, Button: Node, ink: {}, window: { addEventListener: (event, fn) => listeners[event] = fn, dispatchEvent() {} }, Event: class {} };
  const code = source('plugins/banNotice.js').replace(/^import .*;\n/gm, '').replace('export function', 'function');
  vm.runInNewContext(`${code}\nglobalThis.install = installBanNotice;`, context);
  context.install(scene);
  const reason = 'Lý do khóa tài khoản rất dài. '.repeat(80);
  listeners['tkl-account-banned']({ detail: reason });
  assert.equal(scene.__banNotice.body.shown, true);
  assert.equal(scene.__banNotice.body.content.kids.at(-1).text, reason);
  assert.equal(scene.__banNotice.foot.kids.length, 1, 'the fixed footer contains only the dismiss action');
});
