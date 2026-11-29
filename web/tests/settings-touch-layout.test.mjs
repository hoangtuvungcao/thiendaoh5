import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { touchUnits } from '../src/game/ui/touchUiMetrics.js';

const source = path => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const settings = source('windows/SystemSettingsWindow.js');
const helper = settings.slice(settings.indexOf('function reservePortraitSettingsSwitch('), settings.indexOf('\nvar G = '));
const nodes = source('ui/canvasFlexLayoutNode.js');
const layout = nodes.slice(nodes.indexOf('  intrinsic() {'), nodes.indexOf('\n  onTap(', nodes.indexOf('  intrinsic() {')));
const hit = nodes.slice(nodes.indexOf('  syncHit() {'), nodes.indexOf('\n  destroy()', nodes.indexOf('  syncHit() {')));

function fixture({ density = 2, scale = 0.85, touch = true, narrow = true, short = false } = {}) {
  const root = { k: density * scale };
  const context = {
    p: { touch, narrow, short }, s: { touch, narrow, short }, settingsPixelRatio: density, touchUnits,
    Be: () => density, dt: {}, ft: {}, Ht: class {},
    pt: value => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? [value, value, value, value] : value.length === 2 ? [value[0], value[1], value[0], value[1]] : value,
    $e() { throw new Error('the scroll content must never shrink settings rows'); },
  };
  vm.runInNewContext(`globalThis.Methods = class { ${layout} ${hit} };`, context);
  class Node {
    constructor(lay = {}, interactive = false) {
      this.root = root; this.k = root.k; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.tapFloor = false; this.tapMin = 0; this.tapRound = 0;
      this.c = { x: 0, y: 0, getWorldTransformMatrix: () => ({ a: 1, b: 0, c: 0, d: 1 }) };
      if (interactive) this.c.input = { hitArea: { setTo: (...bounds) => this.hit = bounds } };
    }
    add(child) { child.parent = this; this.kids.push(child); return child; }
  }
  for (const name of ['intrinsic', 'measure', 'arrange', 'paint', 'placeY', 'syncHit']) Node.prototype[name] = context.Methods.prototype[name];
  context.Pe = class Switch extends Node {};
  vm.runInNewContext(`${helper}\nglobalThis.reserve = reservePortraitSettingsSwitch;`, context);
  return { Node, Switch: context.Pe, root, reserve: context.reserve, density, scale };
}

test('portrait settings reserve independent 44px switch slots without enlarging their visual rails', () => {
  for (const density of [1, 2, 3]) for (const scale of [0.6, 0.85, 0.9, 1.15]) {
    const { Node, Switch, reserve } = fixture({ density, scale });
    const body = new Node({ dir: 'col', align: 'stretch', w: 366 / scale });
    const switches = [];
    for (let index = 0; index < 7; index++) {
      const row = body.add(new Node({ dir: 'row', align: 'center', pad: [3 / scale, 8 / scale] }));
      row.add(new Node({ w: 200 / scale, h: 18 / scale }));
      const control = row.add(new Switch({ dir: 'row', align: 'center' }, true));
      const rail = control.add(new Node({ w: 46 / scale, h: 24 / scale }));
      const originalRail = { ...rail.lay };
      control.tapMin = 30;
      reserve(row, control);
      assert.deepEqual(rail.lay, originalRail, 'the visual switch size stays unchanged');
      switches.push(control);
    }
    body.measure(); body.arrange(0, 0, body.mw, body.mh);
    let previousBottom = -Infinity;
    for (const control of switches) {
      let top = control.hit[1] / density;
      for (let node = control; node; node = node.parent) top += node.c.y / density;
      const height = control.hit[3] / density;
      assert.ok(height >= 44 - 1e-8, 'the real hit area is at least 44 CSS px');
      assert.ok(control.h * scale >= 44 - 1e-8, 'the layout reserves the entire target');
      assert.ok(top >= previousBottom, 'adjacent switch hit areas never overlap');
      previousBottom = top + height;
    }
  }
});

test('the local settings switch rule preserves desktop, landscape and non-switch controls', () => {
  for (const device of [{ touch: false }, { short: true }, { narrow: false }]) {
    const { Node, Switch, reserve } = fixture(device);
    const row = new Node({ minH: 30 }), control = new Switch({ minH: 24 }, true);
    control.tapMin = 30;
    reserve(row, control);
    assert.deepEqual(row.lay, { minH: 30 });
    assert.deepEqual(control.lay, { minH: 24 });
    assert.equal(control.tapFloor, false);
    assert.equal(control.tapMin, 30);
  }
  const { Node, reserve } = fixture();
  const row = new Node({ minH: 30 }), slider = new Node({ minH: 24 });
  reserve(row, slider);
  assert.deepEqual(row.lay, { minH: 30 });
  assert.deepEqual(slider.lay, { minH: 24 });
});
