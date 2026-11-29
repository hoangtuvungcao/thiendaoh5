import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/windows/Side.js', import.meta.url), 'utf8');
const helpers = source.slice(source.indexOf('const partyTouchSize = '), source.indexOf('\nfunction Gn('));

function partyContext(scale, dpr, touch = true) {
  class Node {
    constructor(root, lay = {}, style = {}) {
      Object.assign(this, { root, scene: root.scene, k: root.k, lay, styleValue: style, kids: [], c: { active: true } });
    }
    add(node) { node.parent = this; this.kids.push(node); return node; }
    detach(node) { this.kids = this.kids.filter((child) => child !== node); }
    clear() { this.kids = []; }
    onTap(run, hold) { this.tap = run; this.hold = hold; return this; }
    style(value) { Object.assign(this.styleValue, value); }
    setWrap(width) { this.wrap = width; }
    set() {}
    tick() {}
  }
  class Label extends Node {}
  class Wrapped extends Label {
    constructor(root, lay, style, lh, max) { super(root, lay, style); this.max = max; }
  }
  const root = { k: scale * dpr, fs: () => 9.5 * scale * dpr, dirty() {}, scene: { game: { canvas: { width: 740 * dpr, getBoundingClientRect: () => ({ left: 2, top: 4, width: 740 }) } } } };
  const context = {
    _: { touch, narrow: true, short: true, dev: 'land' }, density: () => dpr,
    P: Node, M: Node, N: Label, B: Wrapped, it: Node, st: Node, tt: Node, L: Node, yn: Node, ot: Node, ze: Node, pn: Node,
    G: (size) => size, nt: (root) => new Node(root), z: (size) => ({ w: size, h: size }),
    Y: () => false, X: () => ({}), Z: () => '', F: {}, j: {}, cn: () => 16,
    lt: (root, parent, style) => parent.add(new Label(root, {}, style)), ni: 1,
    $e: () => ({ x: 10 * dpr, y: 20 * dpr, w: 100 * dpr, h: 44 * dpr }),
    g: (key) => key, An: (member) => Math.round(member.hp / member.maxHp * 100), kn: (member) => member.away ?? '',
    On: (member) => member.line ?? 0, Pn: (name) => context.nearby?.[name], b: { mapId: 'town' },
    ae: (...args) => context.opened = args, H: (...args) => context.tooltip = args,
    Te: (target) => context.followed = target, we: (...args) => context.sent = args,
    t: (run) => run(), R: (run) => { run(); return () => {}; },
    Cn: () => context.members, C: { party: { leader: 'leader' } }, Nn: () => '|leader|',
    members: [{ name: 'leader', online: true, hp: 80, maxHp: 100 }],
  };
  vm.runInNewContext(helpers, context);
  const classStart = source.indexOf('ri = class extends it {');
  const start = source.indexOf('  constructor(e3, t2) {', classStart);
  const end = source.indexOf('\n  set(e3, t2) {', start);
  vm.runInNewContext(`class Row extends it { ${source.slice(start, end)} } globalThis.Row=Row; globalThis.touchSize=partyTouchSize; globalThis.bindRow=bindTouchPartyRow; globalThis.roster=addTouchPartyList;`, context);
  return { context, root, Node, Label, Wrapped };
}

test('party member rows reserve visible 44 CSS pixel controls and readable names', () => {
  for (const scale of [0.65, 0.85, 0.9, 1.1]) {
    for (const dpr of [1, 2, 3]) {
      const { context, root, Wrapped } = partyContext(scale, dpr);
      const row = new context.Row(root);
      assert.ok(row.lay.minH * scale >= 44 - 1e-8);
      assert.ok(row.act.lay.w * scale >= 44 - 1e-8);
      assert.ok(row.act.lay.h * scale >= 44 - 1e-8);
      assert.ok(row.nameL instanceof Wrapped);
      assert.equal(row.nameL.max, 1, 'long names wrap with one-row ellipsis');
      assert.ok(row.nameL.styleValue.px / dpr >= 14);
      assert.ok(row.pctL.styleValue.px / dpr >= 12);
      const interactive = [];
      const collect = (node) => { if (node.tap) interactive.push(node); node.kids.forEach(collect); };
      context.bindRow(row); collect(row);
      assert.deepEqual(interactive, [row, row.act], 'health, name, location and flag do not stack separate touch areas');
      row.m = { name: 'leader', hp: 80, maxHp: 100 };
      row.tap();
      assert.equal(context.opened[0], 'leader', 'the member menu remains available');
      context.nearby = { leader: { x: 7, y: 9 } };
      row.act.tap();
      assert.equal(context.followed.label, 'leader');
      row.m.line = 2; row.m.away = 'line2'; row.act.tap();
      assert.equal(context.sent[0], 'lineGo');
      assert.equal(context.sent[1].line, 2);
    }
  }
});

test('touch party popup lists every member with member and follow actions', () => {
  const { context, root, Node } = partyContext(0.9, 3);
  const rows = [];
  context.ri = class extends Node {
    constructor(root) { super(root); this.act = this.add(new Node(root)); rows.push(this); }
    set(member, opts) { this.m = member; this.options = opts; }
  };
  context.members = Array.from({ length: 4 }, (_, index) => ({ name: index ? `member${index}` : 'leader', online: true, hp: 80, maxHp: 100 }));
  const parent = new Node(root), cleanups = [];
  context.roster(parent, root, cleanups);
  assert.equal(rows.length, 4);
  assert.equal(rows[0].options.leader, true);
  for (const row of rows) assert.equal(typeof row.tap, 'function');
  assert.equal(cleanups.length, 1, 'popup reactivity is cleaned up with its existing owner');
});

test('mouse party row size and label remain unchanged', () => {
  const { context, root, Label, Wrapped } = partyContext(0.9, 2, false);
  const row = new context.Row(root);
  assert.equal(row.lay.minH, 39);
  assert.ok(row.nameL instanceof Label);
  assert.ok(!(row.nameL instanceof Wrapped));
  assert.equal(row.act.lay.w, undefined);
});

test('short touch party tracker respects the joystick even when no member card fits', () => {
  const start = source.indexOf('  function pt2() {'), end = source.indexOf('\n  function ht2()', start);
  for (const [width, height] of [[740, 360], [844, 390], [915, 412]]) {
    for (const inset of [0, 21]) {
      const scale = 0.9, cluster = 0.85, cards = [200, 58, 58, 70].map((mh) => ({ mh, measure() {} }));
      const context = {
        _: { touch: true, short: true }, T2: 'team', E2: true, D2: false, O2: 0, K2: false,
        r2: true, i2: true, s2: false, a2: cluster,
        e3: { scale: { width: width * 3, height: height * 3 } }, d2: { k: 3 * scale * cluster, dirty() {} },
        o2: { stickBottom: 8 + inset / scale }, u2: 142,
        $t: { landTop: 0 }, Ue: () => true,
        ge2: { mh: 44 / (scale * cluster), measure() {} }, A2: { lay: { gap: 8, pad: [1, 2, 3, 1] } }, Ne2: 44,
        G2: cards, I2: {}, ze2: () => 0, ke2: {}, Me2: {}, Ie2: {}, Fe2: {}, Le2() {},
      };
      vm.runInNewContext(`${helpers}\n${source.slice(start, end)}\npt2();`, context);
      assert.equal(cards[0].shown, false, 'an oversized first member is never forced into the stick');
      const shown = cards.filter((card) => card.shown), content = shown.reduce((sum, card, index) => sum + card.mh + (index ? 8 : 0), 4);
      const bottom = (142 + (context.ge2.mh + 4 + content) * cluster) * scale;
      const stickTop = height - (context.o2.stickBottom + 148) * scale;
      if (shown.length) assert.ok(bottom < stickTop);
      else assert.equal(context.ke2.shown, false);
      assert.equal(context.Me2.shown, false, 'navigation footer cannot grow into joystick');
    }
  }
});

test('short touch party header opens its full roster even when there are no tracker cards', () => {
  const start = source.indexOf('  function ht2() {'), end = source.indexOf('\n  let gt2 = ', start);
  for (const party of [null, { members: [{ name: 'self' }, { name: 'friend' }] }]) {
    const tab = () => ({ lay: {}, mw: 84, set() {}, measure() {}, fit() {} });
    const mini = () => ({ mw: 44 / 0.765, measure() {} });
    const context = {
      _: { touch: true, dev: 'land' }, C: { party }, T2: 'team', E2: true, r2: true, i2: true,
      y: { quests: { active: {} } }, xe: () => false,
      ve2: tab(), k2: tab(), be2: mini(), Se2: mini(), Ce2: mini(), De2: {},
      A2: { lay: {} }, v2: [1, 2, 3, 1], je2: 7, c2: 240 / 0.85,
      ge2: { lay: { gap: 4, pad: [0, 0, 0, 2] } }, ft2() {}, K2: false,
    };
    vm.runInNewContext(`${source.slice(start, end)}\nht2();`, context);
    assert.equal(context.be2.shown, true, 'member list or invite action uses the header slot');
    assert.equal(context.Se2.shown, false);
    assert.equal(context.Ce2.shown, false, 'the team tab already controls collapse');
  }
});

test('large buff stacks keep the visible 44px tracker header above the joystick', () => {
  const start = source.indexOf('  function pt2() {'), end = source.indexOf('\n  function ht2()', start);
  const place = source.match(/place: (\(\) => \[o2\.edge \/ a2, \(u2 \+ \(s2 \? 6 : 0\)\) \/ a2\])/)[1];
  const tickStart = source.indexOf('    let n2 = trackerHeaderTop('), tickEnd = source.indexOf('    let r3 = ', tickStart);
  for (const [width, height] of [[740, 360], [844, 390], [915, 412]]) {
    for (const scale of [0.65, 0.85, 0.9]) {
      for (const dpr of [2, 3]) {
        for (const inset of [0, 21]) {
          for (const requested of [204, 340, 1000]) {
            let dirties = 0;
            const cluster = 0.85, headerHeight = 44 / (scale * cluster);
            const context = {
              _: { touch: true, short: true }, T2: 'team', E2: true, D2: false, O2: 0, K2: false,
              r2: true, i2: true, s2: false, a2: cluster,
              e3: { scale: { width: width * dpr, height: height * dpr } }, d2: { k: dpr * scale * cluster, dirty() { dirties++; } },
              o2: { edge: 6, edgeTop: 20 / scale, sideTop: 142, stickBottom: 8 + inset / scale }, u2: requested,
              $t: { landTop: 0 }, Ue: () => true,
              ge2: { mh: headerHeight, shown: true, measure() {} }, A2: { lay: { gap: 8, pad: [1, 2, 3, 1] } }, Ne2: 44,
              G2: [], I2: {}, ze2: () => 0, ke2: {}, Me2: {}, Ie2: {}, Fe2: {}, Le2() {},
              We: () => 98, l2: () => requested - 104,
            };
            vm.runInNewContext(`${helpers}\n${source.slice(start, end)}\npt2(); globalThis.headerPlace=${place};`, context);
            const top = context.headerPlace()[1] * context.d2.k / dpr, bottom = top + 44;
            const stickTop = height - (context.o2.stickBottom + 148) * scale;
            assert.ok(top >= 20 - 1e-8, 'the safe viewport top is respected');
            assert.ok(bottom <= stickTop - 16 * scale + 1e-8, `${width}×${height} buff anchor ${requested} leaves joystick clearance`);
            assert.equal(context.ge2.shown, true, 'the header remains visible to open the full roster');
            assert.ok(Math.abs(context.ge2.mh * context.d2.k / dpr - 44) < 1e-8, 'clamping moves the header without shrinking it');
            const anchor = context.u2;
            context.K2 = false; dirties = 0;
            vm.runInNewContext(`{ ${source.slice(tickStart, tickEnd)} }`, context);
            assert.equal(context.u2, anchor, 'the next tick retains the bounded anchor');
            assert.equal(context.K2, false, 'a persistent buff stack does not trigger relayout every frame');
            assert.equal(dirties, 0);
          }
        }
      }
    }
  }
});

test('tracker anchor preserves desktop, portrait, and space freed by disabling the joystick', () => {
  const context = { _: { touch: true, short: true } };
  vm.runInNewContext(`${helpers}\nglobalThis.anchor=trackerHeaderTop;`, context);
  const root = { k: 0.9 * 2 * 0.85 }, layout = { edgeTop: 6, stickBottom: 8 }, header = 44 / (0.9 * 0.85);
  assert.equal(context.anchor(root, 720, 204, layout, header, 0.85, false, 0), 204);
  context._.touch = false;
  assert.equal(context.anchor(root, 720, 1000, layout, header, 0.85, true, 0), 1000);
  context._.touch = true; context._.short = false;
  assert.equal(context.anchor(root, 720, 1000, layout, header, 0.85, true, 0), 1000);
});
