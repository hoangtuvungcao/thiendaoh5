import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const side = read('windows/Side.js');
const frame = read('windows/PlayerFrame.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const helpers = side.slice(side.indexOf('const partyTouchSize = '), side.indexOf('\nfunction Gn('));
const frameHelpers = frame.slice(frame.indexOf('const playerTouchSize = '), frame.indexOf('\nfunction C('));
const cardStart = side.indexOf('  function pt2() {'), cardEnd = side.indexOf('\n  function ht2()', cardStart);
const tabsStart = cardEnd + 1, tabsEnd = side.indexOf('\n  let gt2 = ', tabsStart);
const tickStart = side.indexOf('    let n2 = trackerHeaderTop('), tickEnd = side.indexOf('    let r3 = ', tickStart);

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  let depth = 0;
  for (let index = source.indexOf('{', start); index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;

function mount({ width = 568, height = 320, ratio = 2, scale = 568 / 780, inset = 0, chat = 116, team = false, cards = [70, 58] } = {}) {
  const cluster = 0.85, device = { touch: true, narrow: true, short: true, dev: 'land' };
  const root = { k: ratio * scale * cluster, tz: cluster, fs: () => 9 * ratio, dirty() {} };
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.x = this.y = this.w = this.h = this.mw = this.mh = 0;
      this.tapMin = this.tapRound = this.pressAt = 0; this.tapFloor = true;
      this.bg = { set() {} };
      this.c = { x: 0, y: 0, getWorldTransformMatrix: () => ({ a: 1, b: 0, c: 0, d: 1 }) };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(node) { node.parent = this; this.kids.push(node); return node; }
    paint() { this.syncHit(); }
    placeY(value) { this.restY = value; this.c.y = Math.round(value * this.k); }
    setSkin() {}
    onTap(action) {
      this.action = action;
      this.c.input = { hitArea: { setTo(x, y, width, height) { Object.assign(this, { x, y, width, height }); } } };
      return this;
    }
  }
  class Text extends Node {
    constructor(root, lay = {}, style = {}, text = '') { super(root, lay); this.st = { ...style }; this.text = text; }
    style(value) { Object.assign(this.st, value); }
    intrinsic() { return [String(this.text).length * this.st.px * 0.55 / this.k, this.st.px * 1.5 / this.k]; }
  }
  class Icon extends Node {
    constructor(root, size) { super(root, typeof size === 'object' ? size : { w: size, h: size }); }
  }
  const context = { Node, Text, Icon, pt: pads, Ht: Text, ratio, device, _e: () => ratio };
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex={${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')}};
    globalThis.hit=(()=>{const s=device, Be=()=>ratio, dt={}, ft={}; return {${block(layout, '  syncHit() {')}};})();
  `, context);
  Object.assign(Node.prototype, context.flex, context.hit);
  const player = new Node(root, { w: 320 / cluster, pad: [6, 0, 0, 0] });
  // Only the unrelated status/art block is represented by a fixed allocation;
  // production wallet constructors, flex and hit rectangles run below.
  player.add(new Node(root, { h: 76 }));
  Object.assign(context, {
    d: device, density: () => ratio, D: root, it: player, _: Node, Ce: Node, be: Icon, g: Text, Oe: Icon,
    j: [11, 16, 10, 4], N: 96, M: true, C2: true, w2: false, T: false,
    st: { lay: {} }, K: new Node(root), S: () => ({}), x: () => false, we: { pill: 100 }, Se: () => '', U: 0,
    je: (value) => value, Xe: {}, tt: { peace: 'lotus' }, h: {}, m2: {}, u: (key) => key, oe() {}, Ve() {},
  });
  const walletStart = frame.indexOf('  let J = '), walletEnd = frame.indexOf('\n  let Q = ', walletStart);
  vm.runInNewContext(`(()=>{${frameHelpers}\n${frame.slice(walletStart, walletEnd)}\nXt.shown=X.shown=false;tn.text='500';nn.text='5 N';on.text='Hòa bình';globalThis.wallet={Y,slots:[tn.parent,nn.parent,Z]};})();`, context);
  player.measure(); player.arrange(6 / cluster, 6 / cluster, player.mw, player.mh);
  // PlayerFrame publishes its measured bottom in unscaled HUD units.
  const publishedFrameBottom = (player.y + Math.max(context.wallet.Y.y + context.wallet.Y.h, 105) + 4) * cluster;
  Object.assign(context, {
    _: device, P: Node, M: Node, N: Text, B: Text, it: Node, density: () => ratio,
    Y: () => false, X: () => ({}), j: {}, F: {}, cn: () => 18, Z: () => '', rn: () => '', Jr: () => ({}),
  });
  vm.runInNewContext(`${helpers}\nvar ${block(side, 'Qr = class extends it {')};\n${block(side, 'function $r(e3, t2)')}\nglobalThis.Tab=Qr;globalThis.mini=$r;`, context);
  const top = new Node(root, { w: 240 / cluster, dir: 'col', gap: 4, align: 'stretch' });
  const ge2 = top.add(new Node(root, { dir: 'row', gap: 4, align: 'center', pad: [0, 0, 0, 2] }));
  const ve2 = ge2.add(new context.Tab(root, 'Nhiệm vụ', (size) => size)).onTap(() => 'quest');
  const k2 = ge2.add(new context.Tab(root, 'Tổ đội', (size) => size)).onTap(() => 'team');
  const mini = () => ge2.add(context.mini(root, (size) => size)).onTap(() => 'open');
  const be2 = mini(), Se2 = mini(), Ce2 = mini();
  const ke2 = top.add(new Node(root, { dir: 'col', align: 'stretch' }));
  const A2 = ke2.add(new Node(root, { dir: 'col', gap: 7, pad: [1, 2, 3, 1], align: 'stretch' }));
  const G2 = cards.map((cssHeight) => A2.add(new Node(root, { h: cssHeight / (scale * cluster) })));
  const Me2 = ke2.add(new Node(root, { h: 44 / (scale * cluster) }));
  const layoutState = { edge: 6, edgeTop: 6, sideTop: 142, stickBottom: 8 + inset / scale };
  Object.assign(context, {
    T2: team ? 'team' : 'quest', E2: true, D2: false, O2: 0, K2: false, r2: true, i2: true, s2: false, a2: cluster,
    e3: { scale: { width: width * ratio, height: height * ratio } }, d2: root, o2: layoutState,
    u2: Math.max(layoutState.sideTop, publishedFrameBottom + 14), $t: { landTop: chat }, Ue: () => true,
    We: () => publishedFrameBottom + 8, l2: () => 0,
    C: { party: team ? { members: [{ name: 'self' }, { name: 'friend' }] } : null }, y: { quests: { active: { one: {}, two: {} } } }, xe: () => false,
    ve2, k2, be2, Se2, Ce2, De2: {}, ge2, ke2, A2, G2, Me2, I2: {}, ze2: () => 0,
    Ne2: 44, Ie2: {}, Fe2: {}, Le2() {}, ft2() {}, v2: [1, 2, 3, 1], je2: 7, c2: 240 / cluster,
  });
  const arrange = () => {
    vm.runInNewContext(`${side.slice(tabsStart, tabsEnd)}\n${side.slice(cardStart, cardEnd)}\nht2();ge2.measure();{${side.slice(tickStart, tickEnd)}}pt2();`, context);
    top.measure(); top.arrange(layoutState.edge / cluster, context.u2 / cluster, top.mw, top.mh);
  };
  arrange();
  const bounds = (node) => {
    let x = 0, y = 0;
    for (let cursor = node; cursor; cursor = cursor.parent) { x += cursor.x; y += cursor.y; }
    return { x: x * scale * cluster, y: y * scale * cluster, w: node.w * scale * cluster, h: node.h * scale * cluster };
  };
  const hitBounds = (node) => {
    const box = bounds(node), hit = node.c.input.hitArea;
    return { x: box.x + hit.x / ratio, y: box.y + hit.y / ratio, w: hit.width / ratio, h: hit.height / ratio };
  };
  return { context, bounds, hitBounds, wallet: context.wallet, ge2, tabs: [ve2, k2], actions: [be2, Se2, Ce2], G2, top, arrange, player, scale, cluster, height, layoutState };
}

test('native short HUD keeps wallet, quest/party header, cards and joystick in separate allocations', () => {
  for (const [width, height] of [[568, 320], [740, 360], [844, 390], [915, 412]]) {
    // responsiveUiScaler caps landscape scale to its 780×370 allocation.
    for (const ratio of [1, 2, 3]) for (const scale of [0.65, Math.min(0.85, width / 780), Math.min(1, width / 780, height / 370)]) {
      for (const inset of [0, 21]) for (const team of [false, true]) {
        const state = mount({ width, height, ratio, scale, inset, team });
        const { bounds, hitBounds, wallet, ge2, tabs, actions, G2, layoutState } = state;
        const walletBottom = Math.max(...wallet.slots.map((node) => bounds(node).y + bounds(node).h));
        const header = bounds(ge2), stickTop = height - (layoutState.stickBottom + 148) * scale;
        assert.ok(header.y >= walletBottom + 2, `${width}×${height} wallet must end before the full native header: ${JSON.stringify({header,walletBottom,scale,inset})}`);
        assert.ok(header.y + header.h <= stickTop - 16 * scale + 0.02, 'the header keeps real joystick clearance');
        for (const tab of [...tabs, ...actions.filter((node) => node.shown)]) {
          const hit = hitBounds(tab);
          assert.ok(hit.w >= 44 - 1e-8 && hit.h >= 44 - 1e-8, 'native tab and extra action keep full finger targets');
          assert.ok(hit.y >= walletBottom + 2, 'no invisible touch target reaches into the wallet');
        }
        for (const card of G2.filter((node) => node.shown)) {
          const box = bounds(card);
          assert.ok(box.y >= header.y + header.h, 'cards follow the actual header');
          assert.ok(box.y + box.h <= stickTop - 16 * scale + 0.02, 'visible cards cannot enter the joystick');
        }
        const first = JSON.stringify(bounds(ge2));
        state.arrange();
        assert.equal(JSON.stringify(bounds(ge2)), first, 'native repeated measurement does not drift');
        assert.equal(actions.filter((node) => node.shown).length, 1, 'full quest book or party roster stays reachable');
      }
    }
  }
});

test('landscape chat and joystick reserve their maximum obstruction once', () => {
  const state = mount({ chat: 116 });
  const normal = state.bounds(state.ge2);
  state.context.$t.landTop = 140;
  state.arrange();
  assert.deepEqual(state.bounds(state.ge2), normal, 'chat within the joystick band cannot push tabs back under the wallet');
  state.context.$t.landTop = 220;
  state.arrange();
  const header = state.bounds(state.ge2);
  assert.ok(header.y + header.h <= state.height - 224 * state.scale - 16 * state.scale + 0.02, 'a genuinely taller chat still bounds the tracker');
  state.context.$t.landTop = 116;
  state.arrange();
  assert.deepEqual(state.bounds(state.ge2), normal, 'the native tick restores the frame clearance when the chat contracts');
});
