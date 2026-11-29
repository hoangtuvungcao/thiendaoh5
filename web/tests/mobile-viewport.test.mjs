import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');

function profile(width, height, touch = true) {
  const classifier = source('core/i18nTranslator.js');
  const begin = classifier.indexOf('var L = 760, R = 500, z = 560, B = 1280;');
  const end = classifier.indexOf('\nvar H = ', begin);
  const context = { width, height, touch };
  vm.runInNewContext(`${classifier.slice(begin, end)}\nglobalThis.result = { ...V(width, height, touch), touch };`, context);
  return context.result;
}

function scaler(width, height, touch = true, uiScale = 1) {
  const settings = { uiScale };
  const context = { e: settings, t: profile(width, height, touch), n: { w: width, h: height, max: height }, i: () => null, r() {} };
  const script = source('core/responsiveUiScaler.js').replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, 'globalThis.result = { scale: O, user: v, range: g };');
  vm.runInNewContext(script, context);
  return { ...context.result, settings, device: context.t };
}

function mobileGeometry(short) {
  if (!short) {
    const context = {};
    const code = source('ui/layout.js');
    const start = code.indexOf('P = { c: ');
    const end = code.indexOf(' }, F = ', start);
    vm.runInNewContext(`globalThis.geometry = { ${code.slice(start + 6, end)} };`, context);
    return { skills: Array(7).fill(context.geometry.slot), main: context.geometry.big, tools: Array(2).fill(context.geometry.quick) };
  }
  const code = source('windows/Hotbar.js');
  const start = code.indexOf('Oe = [[');
  const end = code.indexOf(';\n', start);
  const context = {};
  vm.runInNewContext(`var ${code.slice(start, end)}; globalThis.geometry = { skills: Oe.slice(1).map((entry) => entry[2]), main: Oe[0][2], tools: [ke[2], Ae[2]] };`, context);
  return context.geometry;
}

for (const [width, height] of [[390, 844], [844, 390], [740, 360]]) {
  test(`phone combat controls remain readable at ${width} × ${height}`, () => {
    const f = scaler(width, height);
    const buttons = mobileGeometry(f.device.short);
    for (const size of [...buttons.skills, ...buttons.tools]) assert.ok(size * f.scale() >= 44, `${size} logical pixels must yield a 44px control`);
    assert.ok(buttons.main * f.scale() >= 60, 'the primary attack is larger than the surrounding skills');
    assert.ok(148 * f.scale() >= 120, 'the joystick stays large enough for a thumb');
    assert.ok(f.scale() <= Math.min(width / 440, height / 600) || f.device.short, 'portrait UI respects its width limit');
  });
}

test('saved UI scale stays intact and still controls the mobile HUD size', () => {
  const small = scaler(844, 390, true, 0.85);
  const normal = scaler(844, 390);
  const large = scaler(844, 390, true, 1.1);
  assert.ok(small.scale() < normal.scale());
  assert.ok(large.scale() > normal.scale());
  assert.equal(small.settings.uiScale, 0.85);
  assert.equal(large.settings.uiScale, 1.1, 'fitting a viewport never overwrites the saved preference');
});

test('desktop and laptop HUD scaling keeps its existing behavior', () => {
  assert.equal(scaler(1920, 1080, false).scale(), 1);
  assert.equal(scaler(1280, 800, false).scale(), 0.9 * (800 / 810));
  assert.equal(scaler(740, 360, false).scale(), 0.75 * 0.9 * 0.8);
});

function cameraZoom(width, height, { touch = true, uiScale = 1, camZoom = 0.9, ratio = 2 } = {}) {
  const code = source('core/gameWorldController.js');
  const begin = code.indexOf('  targetZoom() {');
  const end = code.indexOf('\n  fitCamera()', begin);
  assert.ok(begin > 0 && end > begin);
  const context = { Ur: ratio, Nt: { max: height }, jt: { touch }, Kt: () => uiScale, N: { camZoom }, ie: { x: 100, y: 100 } };
  vm.runInNewContext(`globalThis.controller = { ${code.slice(begin, end)} };`, context);
  return context.controller.targetZoom.call({ scale: { width: width * ratio }, def: { w: 100, h: 100 } }) / ratio;
}

test('mobile characters keep a readable camera scale across rotation and pixel density', () => {
  for (const [width, height] of [[390, 844], [844, 390], [740, 360]]) {
    const zoom = cameraZoom(width, height);
    assert.ok(zoom >= 1.17 && zoom <= 1.44);
    assert.equal(cameraZoom(width, height, { ratio: 3 }), zoom, 'device density must not shrink the character');
  }
  assert.equal(cameraZoom(390, 844), cameraZoom(844, 390), 'rotation keeps the world scale stable');
});

test('camera fitting continues to honor saved camera and interface scale choices', () => {
  const base = cameraZoom(844, 390, { camZoom: 1 });
  assert.equal(cameraZoom(844, 390, { camZoom: 0.8 }), base * 0.8);
  assert.equal(cameraZoom(844, 390, { camZoom: 1.25 }), base * 1.25);
  assert.equal(cameraZoom(844, 390, { uiScale: 1.1, camZoom: 1 }), base * 1.1);
  assert.equal(cameraZoom(1920, 1080, { touch: false }), 1.8);
  assert.equal(cameraZoom(1024, 768, { touch: false }), 1.35);
});

test('landscape layout preserves notch and home-indicator insets', () => {
  const code = source('ui/layout.js');
  const begin = code.indexOf('var M = null, N = 600, P = ');
  const end = code.indexOf('\nvar G = 0,', begin);
  const scale = scaler(740, 360).scale();
  const context = {
    r: profile(740, 360), i: { w: 740 }, s: () => scale, l: () => 1, h: () => 12, g: () => scale,
    j: () => ({ l: 44 / scale, r: 44 / scale, t: 0, b: 21 / scale }),
  };
  vm.runInNewContext(`${code.slice(begin, end)}\nglobalThis.layout = W();`, context);
  const layout = context.layout;
  assert.ok(layout.cornerL * scale >= 44 + 5);
  assert.ok(layout.cornerR * scale >= 44 + 5);
  assert.ok(layout.dockBottom * scale >= 21 + 5);
  assert.ok(layout.menuBottom * scale >= 21 + 5);
  assert.ok(layout.chatL > layout.stickLeft + 148, 'chat stays outside the joystick');
  assert.ok(layout.chatR < 740 / scale - layout.cornerR - 284, 'chat leaves room for combat controls');
  assert.ok(layout.chatW * scale >= 240, 'the notch-safe layout leaves room for the center chat');
});

test('touch hit areas have a 44 CSS pixel floor, including scaled containers', () => {
  const code = source('ui/canvasFlexLayoutNode.js');
  const begin = code.indexOf('  syncHit() {');
  const end = code.indexOf('\n  destroy()', begin);
  assert.ok(begin > 0 && end > begin);
  for (const parentScale of [1, 0.7]) {
    const context = { s: { touch: true, narrow: true, short: true }, Be: () => 2, dt: {}, ft: {} };
    vm.runInNewContext(`globalThis.node = { ${code.slice(begin, end)} };`, context);
    let hit;
    const node = {
      w: 24, h: 24, k: 1.8, tapMin: 0, tapFloor: true, tapRound: 0, pressAt: 0,
      c: { input: { hitArea: { setTo: (...values) => hit = values } }, getWorldTransformMatrix: () => ({ a: parentScale, b: 0, c: 0, d: parentScale }) },
    };
    context.node.syncHit.call(node);
    assert.ok(Math.abs(hit[2] * parentScale / 2 - 44) < 1e-8);
    assert.ok(Math.abs(hit[3] * parentScale / 2 - 44) < 1e-8);
  }
});

function shortQuestTracker(width, height, { expanded = false, heights = [38, 70, 50], buffs = 0, bottomInset = 0, joystick = true } = {}) {
  const scale = scaler(width, height).scale();
  const device = profile(width, height);
  const code = source('windows/Side.js');
  const begin = code.indexOf('  function pt2() {');
  const end = code.indexOf('\n  function ht2()', begin);
  const activity = { mh: 0, measure() {} };
  const cards = heights.map((mh) => ({ mh, measure() {} }));
  const context = {
    _: device, T2: 'quest', E2: true, D2: expanded, O2: 0, K2: false,
    r2: device.narrow, i2: device.short, s2: false, a2: 0.85,
    e3: { scale: { height: height * 2 } }, d2: { k: 2 * scale * 0.85, dirty() {} },
    o2: { stickBottom: 8 + bottomInset / scale }, u2: 142 + buffs / scale,
    $t: { landTop: 0 }, Ue: () => joystick,
    ge2: { mh: 26 / scale, measure() {} }, A2: { lay: { gap: 7, pad: [1, 2, 3, 1] } }, Ne2: 26.5 / scale,
    G2: [activity, ...cards], I2: activity, ze2: () => 0,
    ke2: {}, Me2: {}, Ie2: {}, Fe2: {}, Le2() {},
  };
  const headerTop = code.slice(code.indexOf('function trackerBottom('), code.indexOf('\nfunction Gn('));
  vm.runInNewContext(`${headerTop}\n${code.slice(begin, end)}\npt2();`, context);
  const visible = cards.filter((card) => card.shown);
  const contentHeight = visible.reduce((sum, card, index) => sum + card.mh + (index ? 7 : 0), 4);
  const bottom = (context.u2 + (context.ge2.mh + 4 + contentHeight) * 0.85) * scale;
  const stickTop = height - (context.o2.stickBottom + 148) * scale;
  return { context, cards, visible, bottom, stickTop };
}

for (const [width, height] of [[740, 360], [844, 390], [915, 412]]) {
  test(`short mobile quest cards stay above the joystick at ${width} × ${height}`, () => {
    for (const expanded of [false, true]) {
      for (const bottomInset of [0, 21]) {
        const tracker = shortQuestTracker(width, height, { expanded, bottomInset });
        if (!bottomInset) assert.ok(tracker.visible.length > 0, 'a quest that fits remains on screen');
        if (tracker.visible.length) assert.ok(tracker.bottom < tracker.stickTop, 'cards and their touch clearance stop above the joystick');
        else assert.equal(tracker.context.ke2.shown, false, 'insets can leave room for only the quest-book header');
        assert.equal(tracker.context.Me2.shown, false, 'the footer does not grow into the stick area');
      }
    }
  });
}

test('short mobile quest tracker can skip an oversized card or show no card when buffs use the space', () => {
  for (const expanded of [false, true]) {
    const oversized = shortQuestTracker(740, 360, { expanded, heights: [180, 38] });
    assert.equal(oversized.cards[0].shown, false, 'the first card is never forced to fit');
    assert.equal(oversized.cards[1].shown, true, 'a later quest can still use the remaining space');
    const noSpace = shortQuestTracker(740, 360, { expanded, buffs: 80 });
    assert.equal(noSpace.visible.length, 0);
    assert.equal(noSpace.context.ke2.shown, false);
    assert.equal(noSpace.context.Me2.shown, false);
  }
  const noStick = shortQuestTracker(740, 360, { expanded: true, joystick: false });
  assert.equal(noStick.visible.length, 3, 'disabling the stick restores the available tracker space');
});

test('short mobile header keeps the full quest book available when cards do not fit', () => {
  const code = source('windows/Side.js');
  const begin = code.indexOf('  function ht2() {');
  const end = code.indexOf('\n  let gt2 = ', begin);
  const tab = () => ({ lay: {}, mw: 84, set() {}, measure() {}, fit() {} });
  const mini = () => ({ mw: 26, measure() {} });
  let open;
  const context = {
    _: profile(740, 360), C: { party: null }, T2: 'quest', E2: true, r2: true, i2: true,
    y: { quests: { active: { main: {} } } }, xe: () => false,
    ve2: tab(), k2: tab(), be2: mini(), Se2: mini(), Ce2: mini(), De2: {},
    A2: { lay: {} }, v2: [1, 2, 3, 1], je2: 7, c2: 240 / 0.85,
    ge2: { lay: { gap: 4, pad: [0, 0, 0, 2] } }, ft2() {}, K2: false,
    re: (...args) => { open = args; },
  };
  vm.runInNewContext(`${code.slice(begin, end)}\nht2();`, context);
  assert.equal(context.Se2.shown, true);
  assert.equal(context.Ce2.shown, false, 'the book uses the existing header slot');
  context.Se2.onTap = (run) => run();
  const action = code.slice(code.indexOf('Se2.onTap(() => re(`quests`, true)'), code.indexOf(', Ce2.onTap(() => {'));
  vm.runInNewContext(action, context);
  assert.deepEqual(open, ['quests', true]);
});
