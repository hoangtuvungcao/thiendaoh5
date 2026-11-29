import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const dialogue = readFileSync(new URL('../src/game/windows/Dialogue.js', import.meta.url), 'utf8');
const scroll = readFileSync(new URL('../src/game/ui/scroll.js', import.meta.url), 'utf8');
const helpers = dialogue.slice(dialogue.indexOf('function dialogueMobileFrame('), dialogue.indexOf('\nfunction U('));
const pre = dialogue.slice(dialogue.indexOf('  l2.pre = (e3, t3) => {'), dialogue.indexOf('\n  let pt = '));
const choice = dialogue.slice(dialogue.indexOf('  function vt('), dialogue.indexOf('\n  function yt('));
const intrinsic = scroll.slice(scroll.indexOf('  intrinsic() {'), scroll.indexOf('\n  arrange(', scroll.indexOf('  intrinsic() {')));

function contextFor({ width, height, scale = 0.9, density = 2, safe = {} }) {
  const node = () => ({ lay: {} });
  const wrapped = () => ({ setWrap(value) { this.wrap = value; } });
  const context = {
    dialogueDensity: () => density,
    document: { documentElement: {} },
    getComputedStyle: () => ({ getPropertyValue: (name) => String(safe[name.replace('--safe-', '')] ?? 0) }),
    mobileDialogue: true, c2: { k: scale * density }, mobileFrame: null, narratorRoom: 0,
    f2: node(), p2: node(), y2: node(), b2: node(),
    Z: { lay: {}, shown: true, mh: 44 / scale, measure() {} },
    npcScroll: node(), narratorScroll: node(), S2: node(), C2: node(), T2: node(), U2: node(),
    ke2: node(), G: node(), R2: wrapped(), ut: wrapped(), lt: wrapped(),
    J: { size(value) { this.height = value; } },
    W2: 360, de2: 30, a2: width > height, l2: {},
  };
  vm.runInNewContext(helpers, context);
  vm.runInNewContext(pre, context);
  context.l2.pre(width / scale, height / scale);
  return context;
}

function cappedContent(context, panel, contentHeight) {
  const cap = panel === 'npc' ? context.mobileFrame.height : context.narratorRoom;
  const width = (panel === 'npc' ? context.npcScroll : context.narratorScroll).lay.w;
  const script = {};
  vm.runInNewContext(`globalThis.scroller = { ${intrinsic} };`, script);
  const node = { axis: 'y', lay: { w: width }, content: { lay: {}, mw: width, mh: contentHeight, measure() {} }, cap: () => cap };
  return script.scroller.intrinsic.call(node);
}

for (const [width, height, safe] of [[390, 844, { top: 47, bottom: 34 }], [740, 360, {}], [844, 390, { left: 44, right: 44, bottom: 21 }]]) {
  test(`mobile dialogue panels and footer stay inside safe bounds at ${width} × ${height}`, () => {
    for (const scale of [0.72, 0.9, 1.1]) {
      const c = contextFor({ width, height, scale, safe });
      const f = c.mobileFrame;
      assert.ok(c.R2.wrap * scale >= width - (safe.left ?? 0) - (safe.right ?? 0) - 50, 'the NPC bust and control column no longer consume the text width');
      for (const panel of ['npc', 'narrator']) {
        const root = panel === 'npc' ? c.npcScroll : c.narratorScroll;
        const [w, h] = cappedContent(c, panel, 2000 / scale);
        const left = root.lay.abs.x * scale;
        const bottom = height - root.lay.abs.b * scale;
        assert.ok(left >= (safe.left ?? 0) + 7.9);
        assert.ok(left + w * scale <= width - (safe.right ?? 0) - 7.9);
        assert.ok(bottom <= height - (safe.bottom ?? 0) - 7.9);
        assert.ok(bottom - h * scale >= (safe.top ?? 0) + 7.9, 'long dialogue and many choices cap their viewport instead of leaving the screen');
        assert.ok(h < 2000 / scale, 'the content remains scrollable at its original readable size');
      }
      const footerTop = height - c.Z.lay.abs.b * scale - c.Z.mh * scale;
      const narratorBottom = height - c.narratorScroll.lay.abs.b * scale;
      assert.ok(narratorBottom <= footerTop - 7.9, 'auto and skip have a separate visible row');
      assert.ok(c.J.height * scale <= (width > height ? 90 : 180) + 0.01, 'origin art stays compact');
      assert.ok(f.tap * scale >= 43.999);
    }
  });
}

test('dialogue safe geometry and touch slots are independent of device density', () => {
  const results = [1, 2, 3].map((density) => {
    const c = contextFor({ width: 844, height: 390, density, safe: { left: 44, bottom: 21 } });
    return JSON.parse(JSON.stringify(c.mobileFrame));
  });
  for (const result of results.slice(1)) {
    assert.deepEqual(Object.keys(result), Object.keys(results[0]));
    for (const [field, value] of Object.entries(result)) {
      assert.ok(Math.abs(value - results[0][field]) <= 1e-8, `${field} is independent of device density`);
    }
  }
});

test('hidden narrator controls return their space to readable story content', () => {
  const c = contextFor({ width: 740, height: 360 });
  const before = c.narratorRoom;
  c.Z.shown = false;
  c.l2.pre(740 / 0.9, 360 / 0.9);
  assert.ok(c.narratorRoom > before + 44 / 0.9);
  assert.equal(c.narratorRoom, c.mobileFrame.height);
});

function makeChoice({ label, kind = 'primary', origin = false, short = true, scale = 0.9, mobile = true }) {
  const c = contextFor({ width: short ? 740 : 390, height: short ? 360 : 844, scale });
  class Button {
    constructor(root, lay, options, run) {
      this.lay = { ...lay, ...options.dims, h: options.dims?.h ?? 28 };
      this.options = options;
      this.run = run;
      this.label = { shown: true };
      this.icon = { lay: { w: 20 } };
      this.kids = [];
    }
    add(node) { this.kids.push(node); return node; }
  }
  class Multiline {
    constructor(root, lay, style) { this.style = style; this.t = { setAlign() {} }; }
    setWrap(value) { this.wrap = value; }
  }
  let chosen;
  const action = () => {};
  Object.assign(c, {
    N: Button, _e: Multiline, i2: true, o2: true, K: !short, P2: short, u2: c.c2.k,
    mobileDialogue: mobile, mobileFrame: mobile ? c.mobileFrame : null,
    mobileChoice: undefined, ht: undefined,
    mobileFont: (size, floor = 14) => mobile ? Math.max(size, floor * 2) : size,
    Je: () => undefined, q: (a, b) => b, it: (a, b) => b * 2,
    Ce: (text, px) => text.length * px * 0.55, De: () => 28,
    A: { gold900: '#321', ink900: '#123' },
    Se: () => 'button bounds', t2: { choose: (...args) => { chosen = args; } },
  });
  c.c2.fs = () => 22;
  vm.runInNewContext(choice, c);
  const result = c.vt({ label, kind, run: action }, 0, 300 / scale, origin);
  result.run();
  assert.deepEqual(chosen, [action, 'button bounds'], 'layout changes preserve the choice callback and anchor');
  return { result, context: c };
}

test('short, wrapped and origin choices all reserve real 44 CSS pixel slots', () => {
  for (const short of [false, true]) for (const origin of [false, true]) for (const kind of ['primary', 'service']) for (const label of ['Tiếp tục', 'Nhận phần thưởng nhiệm vụ và tiếp tục hành trình tu luyện tại vùng đất mới '.repeat(3)]) {
    const { result } = makeChoice({ label, kind, origin, short });
    assert.ok(result.lay.minH * 0.9 >= 43.999);
    assert.ok(result.lay.minW * 0.9 >= 43.999);
    assert.equal(result.tapMin, 44);
    assert.ok(result.options.px / 2 >= 14);
    if (label.length > 100) {
      assert.equal(result.label.shown, false);
      assert.equal(result.lay.h, undefined, 'long labels can grow vertically');
      assert.ok(result.kids[0].wrap > 0);
      assert.ok(result.kids[0].style.px / 2 >= 14);
    }
  }
});

test('desktop choices retain their original size contract', () => {
  const { result } = makeChoice({ label: 'Tiếp tục', mobile: false });
  assert.equal(result.lay.h, 42);
  assert.equal(result.lay.minH, undefined);
  assert.equal(result.tapMin, undefined);
});
