import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const race = read('windows/Race.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const scroll = read('ui/scroll.js');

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

function mount({ width = 740, ratio = 2, scale = 0.50625, touch = true, short = true, one = false, legacy = false } = {}) {
  class Node {
    constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = {}; }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    placeY(value) { this.c.y = value; }
    paint() {}
  }
  const root = { k: ratio * scale };
  const rewards = [];
  const actions = [];
  let room = 160;
  const context = {
    B: Node, Ht: class extends Node {}, s: Node,
    T: { touch, short }, j: { sec: 1 }, N: () => [{ id: 'rank-fixture' }],
    X: (_root, value) => value / scale,
    W: (_node, _key, run) => run(), G: () => {}, Z: () => ({ id: 'rank-fixture' }),
    pn: (_window, host) => host.add(new Node(root, { h: 320 / scale })),
    Gt: (_window, host) => host.add(new Node(root, { h: 76 / scale })),
    Ut: (_window, host) => host.add(new Node(root, { h: 44 / scale })),
    cn: (_window, host) => {
      const content = host.add(new Node(root, { dir: 'col', align: 'stretch', gap: 6 / scale }));
      content.add(new Node(root, { h: 25 / scale }));
      for (let tier = 0; tier < 5; tier++) {
        const reward = content.add(new Node(root, { h: 64 / scale, minH: 44 / scale }));
        reward.action = () => actions.push(tier);
        rewards.push(reward);
      }
    },
    pt: (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value,
    v: (value) => value < 1 ? 0 : value,
  };
  let method = block(race, 'function Ht(e2, t2, n2, r2, i2)');
  if (legacy) method = method.replace('c2 && !(T.touch && T.short)', 'c2');
  const scrollStart = scroll.indexOf('U = class e2 extends s {');
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.Be = class e2 extends s {
      static edgeOf = null;
      constructor(root, lay, spec = {}) {
        super(root, { shrink: 1, ...lay }); this.axis = spec.axis ?? 'y';
        this.content = new s(root, spec.content ?? { dir: 'col' });
        this.cap = spec.max; this.pins = []; this.lists = []; this.pos = 0; this.target = null;
      }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      place() {}
      cull() {}
    };
    ${method}
    globalThis.mountDetail = Ht;
  `, context);
  Object.assign(Node.prototype, context.flex);
  const body = new context.Be(root, {}, { max: () => room / scale, content: { dir: 'col', align: 'stretch' } });
  const host = body.content.add(new Node(root, { dir: 'col', align: 'stretch' }));
  context.mountDetail({ root, crash(error) { throw error; } }, host, { one, view: 'prize' }, 'race', () => room / scale);
  const arrange = (height = room) => {
    room = height; body.lay.w = (width - 34) / scale;
    for (let pass = 0; pass < 3; pass++) { body.measure(); body.arrange(0, 0, body.mw, body.mh); }
  };
  arrange();
  const detail = host.kids[0].kids.at(-1);
  const camera = detail.kids.find((node) => node instanceof context.Be);
  const offset = (node) => node.y + (node.parent ? offset(node.parent) : 0);
  return { body, detail, camera, rewards, actions, arrange, offset, scale };
}

test('the captured race detail camera cannot show a complete reward target', () => {
  const { camera, scale } = mount({ legacy: true });
  assert.ok(Math.abs(camera.h * scale - 40.5) < 0.01);
  assert.ok(camera.h * scale < 44);
});

test('short touch race rewards use the full native body scroll and every tier remains reachable', () => {
  for (const width of [568, 740, 915]) for (const ratio of [1, 2, 3]) for (const scale of [0.50625, 0.6, 0.81, 0.85, 1.1]) {
    const view = mount({ width, ratio, scale });
    assert.equal(view.camera, undefined, 'no undersized nested reward camera');
    for (const height of [160, 220, 160]) {
      view.arrange(height);
      assert.ok(view.body.max > 0, 'the existing body exposes overflow by native scrolling');
      for (const reward of view.rewards) {
        assert.ok(reward.h * scale >= 44);
        const y = view.offset(reward);
        const pos = Math.max(0, Math.min(y, view.body.max));
        assert.ok(y - pos >= -0.001 && y + reward.h - pos <= view.body.h + 0.001,
          'a native scroll position can show the complete reward card');
      }
    }
    for (const reward of view.rewards) reward.action();
    assert.deepEqual(view.actions, [0, 1, 2, 3, 4]);
  }
});

test('portrait and pointer race details retain their existing scroller structure', () => {
  assert.ok(mount({ touch: false }).camera);
  assert.ok(mount({ short: false }).camera);
  assert.equal(mount({ short: false, one: true }).camera, undefined);
});
