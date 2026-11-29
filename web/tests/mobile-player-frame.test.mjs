import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/windows/PlayerFrame.js', import.meta.url), 'utf8');
const helpers = source.slice(source.indexOf('const playerTouchSize = '), source.indexOf('\nfunction C('));

function chips(scale, dpr, { touch = true, narrow = true, short = true } = {}) {
  class Node {
    constructor(root, lay = {}, style = {}, text = '') {
      Object.assign(this, { root, lay, styleValue: style, text, kids: [] });
    }
    add(node) { node.parent = this; this.kids.push(node); return node; }
    onTap(run, hold) { this.tap = run; this.hold = hold; return this; }
  }
  class Icon extends Node {
    constructor(root, size) { super(root, { w: size, h: size }); }
  }
  const root = { k: scale * dpr, fs: () => 12 * dpr };
  const context = {
    d: { touch, narrow, short }, density: () => dpr,
    D: root, it: new Node(root), _: Node, Ce: Node, be: Node, g: Node, Oe: Icon,
    j: [0, 0, 0, 0], N: 100, M: true, C2: narrow, w2: narrow && !short, T: false,
    st: { lay: {} }, K: new Node(root), S: () => ({}), x: () => false, we: { pill: 100 }, Se: () => '', U: 0,
    je: (value) => value, Xe: {}, tt: { peace: 'lotus' }, h: {}, m2: {},
    u: (key) => key, oe: (id) => { context.opened = id; }, Ne() {}, b: (node) => node,
    Ve: (...args) => { context.popover = args; },
  };
  vm.runInNewContext(helpers, context);
  const start = source.indexOf('  let J = '), end = source.indexOf('\n  let Q = ', start);
  vm.runInNewContext(source.slice(start, end), context);
  const handlers = source.indexOf('  let ln, un = '), handlersEnd = source.indexOf('\n  let pn = ', handlers);
  vm.runInNewContext(`${source.slice(handlers, handlersEnd)};globalThis.chips={Y,Xt,tn,nn,X,Z,chipGap};`, context);
  return { context, root, ...context.chips };
}

test('player wallet and PK chips reserve complete 44 CSS pixel slots', () => {
  for (const scale of [0.55, 0.65, 0.765, 0.85, 0.9, 1.1]) {
    for (const dpr of [1, 2, 3]) {
      for (const short of [false, true]) {
        const { Y, Xt, tn, nn, X, Z } = chips(scale, dpr, { short });
        const slots = [Xt, tn.parent, nn.parent, X, Z];
        for (const slot of slots) {
          assert.ok(slot.lay.h * scale >= 44 - 1e-8);
          assert.ok(slot.lay.minW * scale >= 44 - 1e-8);
          assert.equal(slot.lay.shrink, 0, 'flex fitting cannot shrink a finger slot');
        }
        assert.ok(Y.lay.gap * scale >= 6 - 1e-8);
        for (const slot of [tn.parent, nn.parent, X, Z]) {
          assert.equal(slot.tapMin, 44);
          assert.equal(typeof slot.tap, 'function');
        }
        let nextLeft = 0, lastRight = -Infinity;
        for (const slot of slots) {
          const width = slot.lay.minW * scale;
          const hitWidth = Math.max(width, slot.tapMin ?? 0);
          const hitLeft = nextLeft + (width - hitWidth) / 2;
          assert.ok(hitLeft >= lastRight - 1e-8, 'neighboring chip hit areas cannot overlap');
          lastRight = hitLeft + hitWidth;
          nextLeft += width + Y.lay.gap * scale;
        }
      }
    }
  }
});

test('chip wallet navigation remains attached to the original action', () => {
  const { context, tn, nn, Z } = chips(0.765, 3);
  tn.parent.tap();
  assert.equal(context.opened, 'topup');
  nn.parent.tap();
  assert.equal(context.popover[1], nn.parent);
  assert.equal(typeof Z.tap, 'function', 'PK selector remains interactive');
});

test('mouse chip dimensions retain their existing compact layout', () => {
  const { Y, tn, Z } = chips(0.765, 2, { touch: false, narrow: false, short: false });
  assert.equal(tn.parent.lay.h, 26);
  assert.equal(tn.parent.lay.minW, undefined);
  assert.equal(tn.parent.lay.shrink, undefined);
  assert.equal(tn.parent.tapMin, 26);
  assert.equal(Z.tapMin, 44);
  assert.equal(Y.lay.gap, 6);
});
