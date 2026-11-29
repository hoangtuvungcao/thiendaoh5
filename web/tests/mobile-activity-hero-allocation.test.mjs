import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { touchUnits } from '../src/game/ui/touchUiMetrics.js';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const activity = read('windows/ActivityWindow.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const buttons = read('ui/canvasButtonsAndInputs.js');
const scroll = read('ui/scroll.js');
const windowSource = read('ui/window.js');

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

const offset = (node, axis) => node[axis] + (node.parent ? offset(node.parent, axis) : 0);

function mountActivity({ width = 390, ratio = 2, scale = 0.765, touch = true, short = false, narrow = true, legacy = false, helpHeight = 28 } = {}) {
  const device = { touch, short, narrow, dev: narrow ? 'phone' : 'desktop', ctl: 'sm' };
  const root = { k: ratio * scale, fs: () => 14 * ratio, dirty() { this.bad = true; } };
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.x = this.y = this.w = this.h = this.mw = this.mh = 0;
      this.c = { x: 0, y: 0, active: true, bringToTop() {}, once() {}, setAlpha() {} };
    }
    get k() { return this.root.k; }
    get scene() { return this.root.scene; }
    get shown() { return this.shownV; }
    set shown(value) { if (this.shownV !== value) { this.shownV = value; this.root.dirty(); } }
    add(child) { child.parent = this; this.kids.push(child); this.root.dirty(); return child; }
    clear() { this.kids = []; this.root.dirty(); }
    placeY(value) { this.c.y = Math.round(value * this.k); }
    paint() {}
    setSkin() {}
    onTap(action) { this.action = action; return this; }
    update() {}
    src(value) { this.source = value; return this; }
  }
  class Label extends Node {
    constructor(root, lay, style, ...values) { super(root, lay); this.st = style; this.text = values.at(-1); }
    get fontPx() { return this.st.px; }
    intrinsic() {
      const metrics = { 'Năng động hôm nay': [135.5, 20], 'Đếm lại lúc 0 giờ': [117.5, 19.5], '0': [14, 22.5] };
      const [w, h] = metrics[this.text] ?? [String(this.text).length * 7, 19.5];
      return [w / scale, h / scale];
    }
    style(value) { if (Object.entries(value).some(([key, item]) => this.st[key] !== item)) { Object.assign(this.st, value); this.root.dirty(); } }
    setWrap() { return this; }
  }
  class Glyph extends Node {
    constructor(root, size) { super(root, { w: size, h: size }); this.img = { setAngle() {} }; }
    name() {}
  }
  class Help extends Node {
    constructor(root, lay) { super(root, { ...lay, w: 28 / scale, h: helpHeight / scale }); }
  }
  class Chest extends Node { constructor(root, art, size) { super(root, { w: size, h: size }); this.art = art; } }
  const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
  const dim = (_root, value) => value * 0.85 / scale;
  const text = (key) => ({ 'ui.activity.pointsToday': 'Năng động hôm nay:', 'ui.activity.resetAt': 'Đếm lại lúc 0 giờ', 'ui.activity.tab.daily': 'Năng động', 'ui.activity.tab.cal': 'Lịch hoạt động', 'ui.road.title': 'Lộ trình', 'ui.activity.tab.lfg': 'Tìm đội' }[key] ?? key);
  const context = { Node, Label, Glyph, Help, Chest, device, root, scale, ratio, touchUnits, dim, text, F: Node, Ht: Label, pt: pads, v: (value) => value < 1 ? 0 : value };
  const scrollStart = scroll.indexOf('U = class e2 extends s {');
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.NativeScroll = (() => {
      const s = Node, v = (value) => value < 1 ? 0 : value;
      const F = (node) => ({ x: 0, y: 0, s: 1, clip: null }), I = (rect) => rect, placeScrollCamera = () => {};
      return class e2 extends s {
        static edgeOf = null;
        constructor(root, lay, spec = {}) {
          super(root, lay); this.axis = spec.axis ?? 'y'; this.content = new s(root, spec.content ?? { dir: this.axis === 'y' ? 'col' : 'row' });
          this.content.parent = this; this.pins = []; this.pinTop = new Map(); this.covers = new Map(); this.lists = [];
          this.pos = 0; this.target = null; this.bleed = [0, 0, 0]; this.pinPad = 0;
        }
        ${['  intrinsic() {', '  arrange(t2, n2, r2, i2) {', '  pin(e3, t2) {', '  colH(e3) {', '  offsetOf(e3) {', '  seen(e3) {', '  place() {'].map((marker) => block(scroll, marker, scrollStart)).join('\n')}
        holds = new WeakSet();
        paintCover() {} paintBar() {} cull() {} snapReveal() {} reveal() {}
      };
    })();
    globalThis.NativeTabs = (() => {
      const k = Node, E = Node, F = Glyph, D = Label, L = Label, re = Node, V = NativeScroll, fe = NativeScroll;
      const o = device, P = () => ratio, I = (_root, value) => value, q = dim, tt = () => ({});
      const y = { ink700: '#111', ink900: '#111', navy950: '#111', sky300: '#aaa' }, A = { lg: 9, md: 6, pill: 999 }, $ = { icon: 25, pad: 10, ig: 6.5, min: 1 }, it = 8;
      const ${block(buttons, 'rt = class extends k {')};
      const ${block(buttons, 'at = class extends k {')};
      return at;
    })();
    globalThis.nativeRoot = { ${block(windowSource, '  layout() {')} };
  `, context);
  Object.assign(Node.prototype, context.flex);
  const metricsStart = activity.indexOf('var Ot = '), metricsEnd = activity.indexOf('\nfunction Nt(', metricsStart);
  let foreground = block(activity, 'function activityForegroundTop(top, titleY, resetY, resetRow)');
  if (legacy) foreground = foreground.replace('if (!D.touch || !kt())', 'if (true)');
  Object.assign(context, {
    D: device, H: Node, V: Label, K: Node, ge: Node, ze: Help, Ye: Chest, de: Glyph,
    Q: dim, $: (_root, value) => value * ratio, ee: 0.85, ue: () => ratio,
    Ge: () => narrow ? [8, 8, 10, 8] : [12, 14, 14, 14],
    z: { navy900: '#111', gold800: '#aa0' }, W: {}, S: text, C: String, k: {},
    ut: () => ({ got: [] }), mt: () => 0, Ze: () => ({ timed: [], allDay: [] }), X: (value) => value,
    i: [20, 50, 90, 140, 190].map((need) => ({ need })), yt: ({ i }) => String(i), xt: () => false, _: () => ({}),
    b: () => true, y: (value) => value, ie: () => true,
    e: (run) => run(), St: () => ({ tab: 'daily' }), j: {}, r: () => '', at() {}, pe: () => () => {},
    Le: (node, key, build) => build(node, key()), Pe: (_node, _key, build) => build(), x: { locale: 'vi' },
    De: context.NativeTabs,
    En: () => [['daily', 'Năng động', { icon: 'checklist' }], ['cal', 'Lịch hoạt động', { icon: 'calendar' }], ['roadmap', 'Lộ trình', { icon: 'lightning-helix' }], ['lfg', 'Tìm đội', { icon: 'three-friends' }]],
  });
  vm.runInNewContext(`
    ${activity.slice(metricsStart, metricsEnd)}
    ${block(activity, 'var Ft = class extends H {')};
    ${block(activity, 'function activityResetInset(e3, t2, n2)')}
    ${foreground}
    ${block(activity, 'function reserveMobileActivityTask(row, action)')}
    ${block(activity, 'function Nt(e3, t2, n2, r2, i2, a2)')}
    ${block(activity, 'function It(e3, t2, n2)')}
    ${block(activity, 'function Dn(t2)')}
    globalThis.mount = Dn;
    globalThis.mountHero = It;
    globalThis.reserveTask = reserveMobileActivityTask;
  `, context);
  root.scene = { events: { once(_event, run) { run(); } } };
  const body = root.body = new context.NativeScroll(root, {}, { content: { dir: 'col', align: 'stretch', pad: context.Ge() } });
  const tasks = [];
  const state = { r: root, sec: () => 0, can: () => false, bind: (run) => run(), eventAction: { at: () => false }, w: { scene: root.scene } };
  Object.assign(context, {
    Ct: () => ({ c: state, own: (_node, run) => run() }),
    Tn: { daily: { key: () => '', build(scene, host) {
      context.mountHero(scene, host, 1);
      const list = host.add(new Node(root, { dir: 'col', align: 'stretch', gap: 4 / scale }));
      for (let index = 0; index < 10; index++) tasks.push(context.reserveTask(list.add(new Node(root, { h: 25 / scale })), () => index));
    } } },
  });
  const win = { root, body, scene: root.scene, foot: new Node(root), watch: (run) => run(), onOpen() {}, onDispose() {}, crash(error) { throw error; } };
  context.mount(win);
  root.place = () => { body.measure(); body.arrange(0, 0, (width - 24) / scale, 480 / scale); };
  root.onFail = (error) => { throw error; };
  root.bad = true; context.nativeRoot.layout.call(root);
  assert.equal(root.bad, false, 'the production root dirty/layout lifecycle settles');
  const all = (node) => [node, ...node.kids.flatMap(all), ...(node.content ? all(node.content) : [])];
  const nodes = all(body), tabs = nodes.find((node) => node instanceof context.NativeTabs), hero = nodes.find((node) => node instanceof context.Ft);
  return { root, body, tabs, hero, tasks, title: nodes.find((node) => node.text?.startsWith('Năng động hôm nay')), reset: nodes.find((node) => node.text === 'Đếm lại lúc 0 giờ'), help: nodes.find((node) => node instanceof Help), art: hero.kids[0], scale, state };
}

test('Activity production pin/tab/hero lifecycle reproduces the captured portrait title and help overlap', () => {
  const { tabs, title, help } = mountActivity({ legacy: true });
  const tabBottom = Math.max(...tabs.btns.map((node) => offset(node, 'y') + node.h));
  assert.ok(offset(title, 'y') < tabBottom, 'the original title enters the native 44px tab band');
  assert.ok(offset(help, 'y') < tabBottom, 'the original help enters the native 44px tab band');
});

test('Activity portrait foreground clears pinned tabs and reserves its native scrolling allocation', () => {
  for (const width of [320, 390, 430]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.765, 0.85, 1.1]) for (const helpHeight of [28, 44]) {
    const { root, body, tabs, hero, title, reset, help, art, tasks, state } = mountActivity({ width, ratio, scale, helpHeight });
    const tabBottom = Math.max(...tabs.btns.map((node) => offset(node, 'y') + node.h));
    for (const node of [title, reset, help]) assert.ok(offset(node, 'y') >= tabBottom, `${width}/${ratio}/${scale}: complete foreground follows pinned tabs`);
    for (const tab of tabs.btns) assert.ok(tab.h * scale >= 44 - 1e-8, 'native tabs retain their full 44px allocation');
    for (const row of tasks) assert.ok(row.h * scale >= 44 - 1e-8, 'task rows retain their full 44px allocation');
    assert.equal(art.lay.abs.y, -state.top(), 'the artwork keeps its original bleed behind the pinned strip');
    assert.ok(Math.abs(art.y + art.h - hero.h) < 1e-7, 'the artwork still covers the complete allocated hero');
    assert.equal(art.source, 'art/act-hero-tam-m');
    assert.ok(offset(tasks[0], 'y') >= offset(hero, 'y') + hero.h, 'tasks begin after the allocated hero');
    assert.ok(body.max > 0, 'the native body remains scrollable');
    assert.ok(body.offsetOf(tasks.at(-1)) + tasks.at(-1).h - body.max <= body.h + 1e-7, 'the final native task remains reachable');
    body.pos = body.max; body.place();
    assert.ok(body.pins[0].c.y / root.k >= body.pos - 0.5 / root.k, 'native pinning keeps the tab strip at the scrolled top after pixel rounding');
  }
});

test('Activity pointer and landscape retain their original foreground and art allocations', () => {
  for (const options of [{ touch: false }, { width: 740, short: true }, { width: 915, short: true, narrow: false }]) {
    const current = mountActivity(options), original = mountActivity({ ...options, legacy: true });
    for (const key of ['title', 'reset', 'help', 'art', 'hero']) for (const axis of ['x', 'y', 'w', 'h']) assert.equal(current[key][axis], original[key][axis], `${key}.${axis} is preserved`);
  }
});
