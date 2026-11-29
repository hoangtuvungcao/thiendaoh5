import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const menuSource = readFileSync(new URL('../src/game/hud/MainActionMenuBarHud.js', import.meta.url), 'utf8');

function menuContext(scale, density, touch = true) {
  const context = { a: { touch }, _e: () => density };
  vm.runInNewContext(menuSource.replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.touchSize = menuTouchSize;'), context);
  context.root = { k: scale * density };
  return context;
}

test('menu toggles reserve their entire 44 CSS pixel touch area at every density', () => {
  for (const density of [1, 2, 3]) {
    for (const scale of [0.65, 0.85, 0.9, 1.1]) {
      const context = menuContext(scale, density);
      const toggle = context.touchSize(context.root, 28);
      const icon = context.touchSize(context.root, 52);
      assert.ok(Math.abs(toggle * scale - 44) < 1e-8 || toggle * scale > 44);
      assert.ok((toggle + icon) / 2 * scale + 4 * scale >= 44, 'the first menu icon does not share the toggle hit area');
      assert.ok(context.touchSize(context.root, 46) * scale >= 44 - 1e-8, 'combat actions also keep their visible target size');
    }
  }
  const mouse = menuContext(0.85, 2, false);
  assert.equal(mouse.touchSize(mouse.root, 28), 28, 'mouse layouts retain their existing size');
});

test('landscape menus fit between the player frame and minimap at every touch scale', () => {
  const entries = ['topup', 'treasure', 'inventory', 'welfare', 'activity', 'character', 'skills', 'rank'].map((id) => [id]);
  for (const [width, height] of [[568, 320], [740, 360], [915, 412]]) {
    for (const scale of [0.65, 0.85, 0.9, 1.1].filter((scale) => scale <= Math.min(width / 780, height / 370))) {
      for (const density of [1, 2, 3]) {
        for (const notch of [0, 44]) {
          const context = menuContext(scale, density);
          context.root.scene = { scale: { width: width * density, height: height * density } };
          const ui = { cornerL: 6, cornerR: 6 + notch / scale, face: Math.round(Math.max(296, Math.min(320, width / scale * 0.37))), minimapW: 124 };
          context.O = () => ui;
          context.entries = entries;
          vm.runInNewContext('globalThis.frame = landscapeTouchMenu(root, entries);', context);
          const frame = context.frame;
          const rowWidth = frame.toggleSize + frame.visible.length * (frame.iconSize + frame.gap);
          assert.ok((frame.right - rowWidth) * scale >= (ui.cornerL + ui.face) * scale - 1e-8, 'the full row leaves the player frame clear');
          assert.ok(frame.right * scale <= width - notch - Math.max(124 * scale, 104 + 6 * scale), 'the row leaves the complete minimap clear');
          assert.ok(frame.iconSize * scale >= 44 - 1e-8 && frame.toggleSize * scale >= 44 - 1e-8);
          assert.ok(frame.gap * scale >= 6 - 1e-8);
          assert.ok(frame.visible.length <= 4, 'event shortcuts do not fill the entire header');
          assert.deepEqual([...frame.visible, ...frame.hidden].map((entry) => entry[0]).sort(), entries.map((entry) => entry[0]).sort(), 'all actions stay reachable');
          if (frame.visible.length) assert.equal(frame.visible[0][0], 'inventory');
        }
      }
    }
  }
});

function portraitMenu(width, scale, density, { open = false } = {}) {
  const context = menuContext(scale, density);
  const buttons = [];
  class Node {
    constructor(root, lay = {}) { this.lay = lay; this.kids = []; }
    add(node) { this.kids.push(node); return node; }
  }
  class Gem extends Node {
    constructor(root, size) { super(root, { w: size, h: size }); this.size = size; }
    on() { return this; }
    caption() { return this; }
  }
  const entries = ['inventory', 'character', 'skills', 'friends', 'mail', 'settings', 'rank'].map((id) => [id]);
  const root = { k: scale * density, top: new Node(), fs: () => 14 * density };
  const registry = new Map();
  Object.assign(context, {
    H: root, F2: { scale: { width: width * density } },
    O: () => ({ edge: 6, edgeR: 6 }), Ee: 226, Te: { quick: 52 },
    x: () => [...entries], b: () => [['party'], ['sect']], w: { selfOpen: open }, et: [],
    D: Node, Ue: Gem, E: Node, T: { navy900: '' }, i: (key) => key,
    X: (root, entry, size) => { const button = new Gem(root, size); button.id = entry[0]; buttons.push(button); registry.set(entry[0], button); return button; },
    W: registry,
    d2() {}, c2: 52, We: 20, J: null,
  });
  const begin = menuSource.indexOf('    if (R && H) {');
  const end = menuSource.indexOf('\n    if (L) {', begin);
  vm.runInNewContext(menuSource.slice(begin, end).replace('if (R && H)', 'if (true)'), context);
  return { row: root.top.kids[0], buttons, context };
}

test('portrait bottom menus budget visible icons and spacing in CSS pixels', () => {
  for (const density of [1, 2, 3]) {
    for (const scale of [0.65, 0.85, 1]) {
      const { row, context } = portraitMenu(390, scale, density);
      const sizes = row.kids.map((node) => node.size);
      const rowWidth = sizes.reduce((sum, size) => sum + size, 0) + (sizes.length - 1) * row.lay.gap;
      assert.ok(sizes.length >= 2, 'one important action and the more menu remain available');
      assert.ok(sizes.every((size) => size * scale >= 44 - 1e-8));
      assert.ok(row.lay.gap * scale >= 6 - 1e-8, 'neighboring finger targets have a visible gap');
      assert.ok(rowWidth <= 390 / scale - 12 - 226 - 26 + 1e-8, 'menu fitting leaves the combat sector available');
      assert.ok(context.et.length > 0, 'overflow actions remain in the more menu');
    }
  }
});
