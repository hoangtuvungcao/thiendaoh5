import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { touchUnits } from '../src/game/ui/touchUiMetrics.js';

const read = (file) => readFileSync(new URL(`../src/game/${file}`, import.meta.url), 'utf8');
const quests = read('windows/Quests.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const controls = read('ui/canvasButtonsAndInputs.js');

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

function mount({ width = 740, ratio = 2, scale = 0.81, touch = true, short = true,
  long = false, main = false, legacy = false } = {}) {
  const root = { k: ratio * scale, fs: () => 18 * ratio, dirty() {} };
  const caption = long ? 'Tự tìm đường đến người giao nhiệm vụ tại bản đồ tiếp theo' : 'Tự tìm đường';
  const strings = {
    'ui.quest.abandon': long ? 'Bỏ nhiệm vụ đang được theo dõi' : 'Bỏ nhiệm vụ',
    'ui.quest.abandonConfirm': long ? 'Xác nhận bỏ nhiệm vụ đang được theo dõi và toàn bộ tiến trình' : 'Chạm lần nữa — tiến độ sẽ mất',
    'ui.quest.turnInTo': 'Trả nhiệm vụ cho',
  };
  class Node {
    constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = {}; }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    placeY(value) { this.c.y = value; }
    paint() {}
  }
  class Label extends Node {
    constructor(root, lay, style, text = '') { super(root, lay); this.st = style; this.text = text; }
    intrinsic() { return [this.text.length * 7.5 / scale, 19 / scale]; }
    style() {}
    fontCtx() { return { measureText: (text) => ({ width: text.length * 7.5 * ratio }) }; }
  }
  class BaseButton extends Node {
    constructor(root, lay, spec, action) {
      const floor = touch ? touchUnits(root, 44, ratio) : 30;
      super(root, { dir: 'row', align: 'center', justify: 'center', gap: 6,
        h: floor, minH: floor, minW: floor, pad: [0, 11], ...lay });
      this.o = spec; this.action = action; this.base = { ...spec }; this.confirm = spec.confirm;
      this.icon = this.add(new Node(root, { w: 26 / scale, h: 26 / scale }));
      this.icon.shown = !!spec.icon;
      this.label = this.add(new Label(root, { shrink: 1 }, {}, spec.text));
      this.wide = 0; this.wideLang = ''; this.square = false; this.styledH = floor;
    }
    alts() { return []; }
  }
  const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
  const context = {
    Ht: Label, pt: pads, v: (value) => value < 1 ? 0 : value,
    BaseButton, t: (run) => run(),
    A: Node, M: Label, U: Label, d: { touch, short, ctl: 'sm' },
    J: () => ({}), j: {}, T: {}, f: {}, w: () => '', i: Object.assign(() => '', { locale: 'vi' }),
    Qe: () => [0], Ge: () => 0, r: () => 1, W: () => 'Nói chuyện với Lưu Hà',
    V: (_node, run) => run(), z: (_node, _key, run) => run(),
    x: () => 'Lưu Hà', l: (key) => strings[key], Pe: () => [],
    Ke: () => ({ icon: 'footprint', label: caption }),
    Le: class extends Node { constructor(root, lay, _image, spec) { super(root, { w: spec.size, h: spec.h, ...lay }); } },
    Dt: class extends Node { constructor(root) { super(root); } },
  };
  const buttonStart = controls.indexOf('var Q = class extends k {');
  const confirmStart = controls.indexOf('}, Qe = class extends Q {');
  const detailStart = quests.indexOf('var wt = class extends Fe {');
  let detail = block(quests, '  detail() {', detailStart);
  if (legacy) detail = detail
    .replace('dir: d.touch && m2 ? `col` : `row`, align: d.touch && m2 ? `stretch` : `center`', 'dir: `row`, align: `center`')
    .replace('d.touch && m2 || b2.add', 'b2.add');
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.R = class extends BaseButton { ${block(controls, '  measure() {', buttonStart)} };
    globalThis.I = class extends R { ${block(controls, '  alts() {', confirmStart)} };
    globalThis.detail = { ${detail} }.detail;
  `, context);
  Object.assign(Node.prototype, context.flex);
  const quest = { id: 'side-fixture', type: main ? 'main' : 'side', objectives: [{}], turnIn: 'npc' };
  const actions = [];
  const card = new Node(root, { dir: 'col', align: 'stretch', pad: [4, 6, 5, 6] });
  const bodyWidth = (width - 34) / scale;
  const detailNode = card.add(context.detail.call({ root, q: quest, bw: bodyWidth,
    acts: { drop: { on: false }, abandon: (q) => actions.push(['abandon', q.id]), go: (q) => actions.push(['go', q.id]) } }));
  card.measure(); card.arrange(0, 0, bodyWidth, card.mh);
  const descendants = (node) => [node, ...node.kids.flatMap(descendants)];
  const buttons = descendants(card).filter((node) => node instanceof context.R);
  const globalX = (node) => node.x + (node.parent ? globalX(node.parent) : 0);
  const globalY = (node) => node.y + (node.parent ? globalY(node.parent) : 0);
  const hit = (node) => ({ x: globalX(node) * scale, y: globalY(node) * scale, w: node.w * scale, h: node.h * scale });
  return { buttons, detailNode, hit, width: width - 34, actions, strings };
}

test('the original quest action row reproduces the captured right camera clipping', () => {
  const { buttons, hit, width } = mount({ legacy: true });
  assert.equal(buttons.length, 2);
  assert.ok(hit(buttons[1]).x + hit(buttons[1]).w > width + 70,
    'the native confirmation alternative and go button exceed their shared right column');
});

test('short touch quest actions remain complete inside the production flex allocation', () => {
  for (const width of [740, 915]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    for (const long of [false, true]) for (const main of [false, true]) {
      const view = mount({ width, ratio, scale, long, main });
      assert.equal(view.buttons.length, main ? 1 : 2);
      for (const button of view.buttons) {
        const hit = view.hit(button);
        assert.ok(hit.w >= 44 && hit.h >= 44, `${width}/${ratio}/${scale}: complete physical touch area`);
        assert.ok(hit.x >= 0 && hit.x + hit.w <= view.width + 0.01,
          'both the armed confirmation allocation and go action remain inside the body camera');
      }
      if (!main) {
        const [abandon, go] = view.buttons.map(view.hit);
        assert.ok(go.y >= abandon.y + abandon.h, 'actions occupy separate reachable rows');
      }
    }
  }
});

test('quest actions preserve the native labels, confirmation and callbacks', () => {
  const view = mount();
  const [abandon, go] = view.buttons;
  assert.equal(abandon.label.text, 'Bỏ nhiệm vụ');
  assert.equal(abandon.confirm, view.strings['ui.quest.abandonConfirm']);
  assert.equal(go.label.text, 'Tự tìm đường');
  abandon.action(); go.action();
  assert.deepEqual(view.actions, [['abandon', 'side-fixture'], ['go', 'side-fixture']]);
});

test('portrait and pointer layouts retain the existing quest allocation', () => {
  for (const options of [{ width: 390, short: false }, { width: 915, touch: false }]) {
    const current = mount(options), previous = mount({ ...options, legacy: true });
    assert.deepEqual(current.buttons.map(current.hit), previous.buttons.map(previous.hit));
    assert.equal(current.buttons[0].parent.lay.dir, 'row');
  }
  assert.match(quests, /if \(N2 && be2\(\), m2\) \{\s*ke2\(t2\);\s*return;/,
    'phone portrait continues to use its separate detail and footer action');
});
