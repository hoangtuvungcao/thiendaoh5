import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const guild = read('windows/GuildEvents.js');
const activity = read('windows/ActivityWindow.js');
const windowSource = read('ui/window.js');
const scroll = read('ui/scroll.js');
const layout = read('ui/canvasFlexLayoutNode.js');

function block(source, marker, from = 0) {
  const start = source.indexOf(marker, from);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function fixture({ ratio = 2, scale = 0.81, touch = true, short = true, narrow = true } = {}) {
  class Node {
    constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = {}; }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    placeY(value) { this.c.y = value; }
    paint() {}
    setSkin() {}
    onTap(action) { this.action = action; return this; }
  }
  class Label extends Node {
    constructor(root, lay, style, text = '') { super(root, lay); this.text = text; }
    intrinsic() { return [this.text.length * 7 / scale, 15.6 / scale]; }
    style() {}
  }
  const responsive = { touch, short, narrow };
  const root = { k: ratio * scale, fs: () => 13 * ratio };
  const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
  const context = {
    F: Node, Ht: Label, I: Label, s: Node, D: responsive, j: responsive,
    nt: () => ratio, uiDensity: () => ratio, ue: () => ratio, kt: () => narrow && !short,
    pt: pads, v: (value) => value < 1 ? 0 : value,
    Wt: () => 26 / scale, fi: { gold: { on: {}, off: {}, ink: ['#000', '#111'] } },
    R: { pill: 99 }, N: {},
  };
  const scrollStart = scroll.indexOf('U = class e2 extends s {');
  assert.ok(scrollStart >= 0);
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.Mt = class e2 extends s {
      static edgeOf = null;
      constructor(root, lay, spec) {
        super(root, lay); this.axis = spec.axis; this.content = new s(root, spec.content);
        this.pins = []; this.lists = []; this.pos = 0; this.target = null;
      }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      place() {}
      cull() {}
    };
    ${block(windowSource, 'function mi(e2, t2)')}
    globalThis.Gt = ${block(windowSource, 'var hi = class extends F {').replace('var hi = ', '')};
    ${block(guild, 'function guildRewardTabs(e2, t2, n2, r2, i2)')}
    ${block(activity, 'function activityResetInset(e3, t2, n2)')}
    globalThis.mountTabs = guildRewardTabs;
    globalThis.resetInset = activityResetInset;
  `, context);
  Object.assign(Node.prototype, context.flex);
  return { Node, root, context, ratio, scale };
}

function mountRewardTabs(options = {}, reserve = true) {
  const base = fixture(options);
  const { root, context, scale } = base;
  const tiers = ['Hạng 1', 'Hạng 2', 'Hạng 3', 'Hạng 4–10', 'Các tông còn lại'].map((text, index) => [String(index), text]);
  const actions = [];
  const args = [root, tiers, '0', (value) => actions.push(value), { size: 'sm', scroll: true }];
  const tabs = reserve ? context.mountTabs(...args) : new context.Gt(root, {}, ...args.slice(1));
  const camera = tabs.kids[0];
  const width = (options.width ?? 344.5) / scale;
  tabs.lay.w = width;
  tabs.measure();
  tabs.arrange(0, 0, width, tabs.mh);
  const hits = camera.content.kids.map((pill) => {
    const height = Math.max(44, pill.h * scale);
    return { y: pill.y * scale + (pill.h * scale - height) / 2, h: height };
  });
  return { ...base, tabs, camera, hits, actions };
}

test('guild reward camera reserves the full native touch area for all five tiers', () => {
  const original = mountRewardTabs({}, false);
  assert.ok(original.camera.h * original.scale < 44, 'fixture reproduces the captured 36px camera');
  assert.ok(original.hits.some((hit) => hit.y < 0), 'the old camera cuts the hit area at the top');
  for (const width of [260, 344.5, 440]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    const { camera, hits } = mountRewardTabs({ width, ratio, scale });
    assert.equal(hits.length, 5);
    for (const hit of hits) {
      assert.ok(hit.y >= 0, `hit top remains inside camera at ${width}/${ratio}/${scale}`);
      assert.ok(hit.y + hit.h <= camera.h * scale, 'hit bottom remains inside camera');
    }
    const last = camera.content.kids.at(-1);
    assert.equal(camera.axis, 'x');
    assert.ok(last.x + last.w - camera.max <= camera.w, 'the final translated tier remains reachable by native scrolling');
  }
});

test('guild reward selections remain functional and other layouts keep their original allocations', () => {
  const { tabs, actions } = mountRewardTabs();
  for (const [, pill] of tabs.pills) pill.action();
  assert.deepEqual(actions, ['1', '2', '3', '4']);
  assert.equal(tabs.value, '4');
  assert.match(guild, /r3\.add\(guildRewardTabs\(i2, a3\.map/);
  for (const options of [{ touch: false }, { short: false }]) {
    const { camera, scale } = mountRewardTabs(options);
    assert.equal(camera.lay.minH, undefined);
    assert.ok(camera.h * scale < 44);
  }
});

function mountResetRow({ ratio = 2, scale = 0.81, glyphWidth = 28, inset = 5, touch = true, short = true } = {}) {
  const { Node, root, context } = fixture({ ratio, scale, touch, short });
  const cameraWidth = 760.5;
  const padding = 12 / scale;
  const host = new Node(root);
  const row = host.add(new Node(root, { dir: 'row', align: 'center', gap: 4.5 / scale }));
  const caption = row.add(new Node(root, { w: 117.5 / scale, h: 19.5 / scale }));
  const help = row.add(new Node(root, { w: glyphWidth / scale, h: glyphWidth / scale }));
  row.measure();
  row.lay.abs = { r: context.resetInset(root, help.mw, inset / scale) - padding, y: 11 / scale };
  host.arrange(0, 0, cameraWidth / scale - padding, 100 / scale);
  const right = (row.x + help.x + help.w) * scale + Math.max(0, 44 - glyphWidth) / 2;
  return { cameraWidth, row, caption, help, right, scale, inset: context.resetInset(root, help.mw, inset / scale) * scale };
}

test('activity reset help keeps the complete native hit area inside its body camera', () => {
  // The real capture had a 28px icon, a 5px right inset and a 44px hit: 3px were clipped.
  assert.equal(5 - (44 - 28) / 2, -3);
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) for (const glyphWidth of [20, 26, 28, 44, 52]) {
    const { cameraWidth, caption, help, right, scale: mountedScale } = mountResetRow({ ratio, scale, glyphWidth });
    assert.ok(right <= cameraWidth - 0.99, 'full 44px help hit and rounding clearance fit the camera');
    assert.ok(Math.abs(caption.w * mountedScale - 117.5) < 0.001, 'the complete reset caption retains its measured width');
    assert.ok(Math.abs(help.w * mountedScale - glyphWidth) < 0.001, 'help icon size is preserved');
  }
  assert.match(activity, /activityResetInset\(r2, activityHelp\.mw, d2\(l2\.nr\)\) - m2/);
  assert.match(activity, /activityHelp\.tapFloor = !c2/);
});

test('activity portrait, pointer controls and already sufficient insets remain unchanged', () => {
  for (const options of [{ short: false }, { touch: false }, { inset: 16 }]) {
    const { inset } = mountResetRow(options);
    assert.ok(Math.abs(inset - (options.inset ?? 5)) < 0.001);
  }
});
