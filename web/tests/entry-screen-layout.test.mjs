import assert from 'node:assert/strict';
import test from 'node:test';
import { entryTouchUnits, entryTouchFont, fitEntryMenu } from '../src/game/core/entryScreenLayout.js';

const closeTo = (actual, expected, message) => assert.ok(Math.abs(actual - expected) < 1e-8, `${message}: ${actual} !== ${expected}`);

test('entry controls retain their CSS touch and font sizes across canvas DPR and layout scales', () => {
  for (const pixelRatio of [1, 2, 3]) {
    for (const layoutScale of [0.55, 1, 1.4, 2.4, 3.1]) {
      const toCss = value => value * layoutScale / pixelRatio;
      closeTo(toCss(entryTouchUnits(44, layoutScale, pixelRatio)), 44, 'touch height in CSS pixels');
      closeTo(entryTouchFont(14, pixelRatio) / pixelRatio, 14, 'font size in CSS pixels');
      const largerControl = 52 * pixelRatio / layoutScale;
      assert.equal(entryTouchUnits(44, layoutScale, pixelRatio, largerControl), largerControl, 'existing larger targets stay usable');
      assert.equal(entryTouchFont(14, pixelRatio, 18 * pixelRatio), 18 * pixelRatio, 'existing larger text is preserved');
    }
  }
});

test('default DPR and an uninitialized layout scale produce finite entry dimensions', () => {
  assert.equal(entryTouchUnits(44, 1), 44);
  assert.equal(entryTouchFont(14), 14);
  for (const layoutScale of [0, -1, 0.001]) {
    const result = entryTouchUnits(44, layoutScale, 3);
    assert.ok(Number.isFinite(result) && result > 0);
    closeTo(result * 0.01 / 3, 44, 'the minimum scale prevents division by zero');
  }
});

const phones = [
  { name: '915x412 DPR3 landscape', width: 915, height: 412, dpr: 3, scale: 2.4, safe: { l: 44, r: 44, b: 21 } },
  { name: '844x390 landscape', width: 844, height: 390, dpr: 3, scale: 2.4, safe: { l: 47, r: 47, b: 21 } },
  { name: '568x320 short landscape', width: 568, height: 320, dpr: 2, scale: 1.4, safe: {} },
  { name: '390x844 portrait with notch', width: 390, height: 844, dpr: 3, scale: 2.1, safe: { t: 47, b: 34 } },
];

for (const phone of phones) {
  test(`entry menu keeps its scroll viewport inside safe bounds on ${phone.name}`, () => {
    const units = css => entryTouchUnits(css, phone.scale, phone.dpr);
    const width = units(phone.width), height = units(phone.height), gap = units(8);
    const safe = Object.fromEntries(Object.entries(phone.safe).map(([edge, value]) => [edge, units(value)]));
    const contentHeight = units(18 * 44 + 17 * 6 + 16);
    for (const anchor of [
      { x: width - units(52), y: units(12), w: units(44), h: units(44) },
      { x: width, y: height, w: units(44), h: units(44) },
      { x: -units(300), y: -units(300), w: units(44), h: units(44) },
    ]) {
      const bounds = fitEntryMenu({ width, height, anchor, menuWidth: units(240), contentHeight, safe, gap });
      assert.ok(bounds.x >= (safe.l ?? 0) + gap - 1e-8, 'left controls avoid the notch');
      assert.ok(bounds.y >= (safe.t ?? 0) + gap - 1e-8, 'top controls avoid the notch');
      assert.ok(bounds.x + bounds.w <= width - (safe.r ?? 0) - gap + 1e-8, 'right edge stays on screen');
      assert.ok(bounds.y + bounds.h <= height - (safe.b ?? 0) - gap + 1e-8, 'last visible row avoids the home indicator');
      closeTo(bounds.w * phone.scale / phone.dpr, 240, 'menu width stays readable');
      closeTo(bounds.h * phone.scale / phone.dpr, phone.height - (phone.safe.t ?? 0) - (phone.safe.b ?? 0) - 16, 'long menu uses the available scroll viewport');
      assert.ok(contentHeight > bounds.h, 'long language content can overflow into its scroll container');
    }
  });
}

test('a short entry menu stays aligned below its anchor without expanding its content', () => {
  assert.deepEqual(fitEntryMenu({
    width: 844, height: 390,
    anchor: { x: 700, y: 20, w: 44, h: 44 },
    menuWidth: 240, contentHeight: 180,
    safe: { l: 47, r: 47, b: 21 },
  }), { x: 504, y: 72, w: 240, h: 180 });
});

test('an oversized entry menu shrinks to the safe width on a narrow phone', () => {
  assert.deepEqual(fitEntryMenu({
    width: 320, height: 568,
    anchor: { x: 300, y: 520, w: 44, h: 44 },
    menuWidth: 360, contentHeight: 900,
    safe: { l: 12, r: 12, t: 24, b: 20 },
  }), { x: 20, y: 32, w: 280, h: 508 });
});
