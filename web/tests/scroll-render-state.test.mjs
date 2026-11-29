import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { placeScrollBarSlice, placeScrollCamera } from "../src/game/ui/scrollRenderState.js";

function camera() {
  return {
    visible: true, x: 0, y: 0, width: 1, height: 1, zoomX: 1, zoomY: 1, scrollX: 0, scrollY: 0, calls: [],
    setVisible(value) { this.calls.push("visible"); this.visible = value; },
    setViewport(x, y, width, height) { this.calls.push("viewport"); Object.assign(this, { x, y, width, height }); },
    setZoom(value) { this.calls.push("zoom"); this.zoomX = this.zoomY = value; },
    setScroll(x, y) { this.calls.push("scroll"); this.scrollX = x; this.scrollY = y; }
  };
}

function slice() {
  return {
    visible: false, alpha: 1, x: 0, y: 0, width: 4, height: 6, angle: 0,
    leftWidth: 0, rightWidth: 0, topHeight: 2, bottomHeight: 2, is3Slice: false, calls: [],
    setVisible(value) { this.calls.push("visible"); this.visible = value; },
    setPosition(x, y) { this.calls.push("position"); Object.assign(this, { x, y }); },
    setAngle(value) { this.calls.push("angle"); this.angle = value; },
    setSize(width, height) { this.calls.push("size"); Object.assign(this, { width, height }); },
    setAlpha(value) { this.calls.push("alpha"); this.alpha = value; }
  };
}

function scroller() {
  return {
    k: 2, axis: "y", pos: 20, cam: camera(),
    content: { c: { alpha: 1, calls: [], setAlpha(value) { this.calls.push(value); this.alpha = value; } } }
  };
}

test("stable scroll cameras skip setters but parent movement, clipping and scale still propagate", () => {
  const state = scroller(), transform = { shown: true, alpha: 1, s: 1 };
  const area = { x: 10.25, y: 20.25 }, clip = { x: 10.25, y: 20.25, w: 200, h: 100 };
  placeScrollCamera(state, transform, clip, area);
  state.cam.calls.length = 0;
  placeScrollCamera(state, transform, clip, area);
  assert.deepEqual(state.cam.calls, []);
  area.x += 10;
  area.y += 5;
  clip.x += 10;
  clip.y += 5;
  placeScrollCamera(state, transform, clip, area);
  assert.deepEqual(state.cam.calls, ["viewport"]);
  assert.equal(state.cam.x, 20);
  assert.equal(state.cam.y, 25);
  state.cam.calls.length = 0;
  clip.y += 10;
  clip.h -= 10;
  transform.s = 0.5;
  transform.alpha = 0.6;
  placeScrollCamera(state, transform, clip, area);
  assert.deepEqual(state.cam.calls, ["viewport", "zoom", "scroll"]);
  assert.equal(state.cam.scrollY, 59.5, "nested clipping is translated through the current zoom");
  assert.equal(state.content.c.alpha, 0.6);
  state.cam.calls.length = 0;
  transform.shown = false;
  placeScrollCamera(state, transform, clip, area);
  assert.deepEqual(state.cam.calls, ["visible"]);
  assert.equal(state.cam.visible, false);
});

test("scroll position updates only the correct camera axis without resizing", () => {
  for (const axis of ["x", "y"]) {
    const state = scroller();
    state.axis = axis;
    const transform = { shown: true, alpha: 1, s: 1 }, rect = { x: 0, y: 0, w: 200, h: 100 };
    placeScrollCamera(state, transform, rect, rect);
    state.cam.calls.length = 0;
    state.pos += 10;
    placeScrollCamera(state, transform, rect, rect);
    assert.deepEqual(state.cam.calls, ["scroll"]);
    assert.equal(state.cam.scrollX, axis === "x" ? 60 : 0);
    assert.equal(state.cam.scrollY, axis === "y" ? 60 : 0);
  }
});

test("bar movement and hover preserve NineSlice geometry and honor clamped tiny sizes", () => {
  const bar = slice();
  placeScrollBarSlice(bar, 10, 20, 4, 1, 0, true);
  assert.equal(bar.height, 4);
  bar.calls.length = 0;
  placeScrollBarSlice(bar, 10, 20, 4, 1, 0, true);
  assert.deepEqual(bar.calls, []);
  placeScrollBarSlice(bar, 10, 30, 4, 1, 0, false);
  assert.deepEqual(bar.calls, ["visible", "position"]);
  bar.calls.length = 0;
  placeScrollBarSlice(bar, 10, 30, 8, 20, -90, true);
  assert.deepEqual(bar.calls, ["visible", "angle", "size"]);
  assert.equal(bar.width, 8);
  assert.equal(bar.height, 20);
});

// Exercise the actual three paintBar implementations without booting Phaser.
for (const [file, width, pad, floor] of [["scroll.js", "g", "_", "D"], ["scroll.kd.js", "g", "_", "D"], ["scroll.v2.js", "h", "g", "E"]]) {
  const source = readFileSync(new URL(`../src/game/ui/${file}`, import.meta.url), "utf8");
  const start = source.indexOf("  paintBar() {"), end = source.indexOf("  fadeSig =", start);
  assert.ok(start > 0 && end > start);
  const context = { placeScrollBarSlice, [width]: 4, [pad]: 2, [floor]: 0.85 };
  vm.runInNewContext(`globalThis.PaintBar = class { ${source.slice(start, end)} };`, context);
  test(`${file} idle bars and moving thumbs avoid redundant geometry rebuilds`, () => {
    const state = new context.PaintBar();
    Object.assign(state, { k: 2, axis: "y", w: 100, h: 100, max: 300, pos: 0, barA: 1, hot: false, holding: false,
      bar: slice(), barHot: slice(), track: slice(), paintFade() {}, barEnd: () => 0 });
    const bars = [state.bar, state.barHot, state.track];
    state.paintBar();
    for (const item of bars) item.calls.length = 0;
    state.paintBar();
    for (const item of bars) assert.deepEqual(item.calls, []);
    state.pos = 20;
    state.paintBar();
    for (const item of bars) assert.deepEqual(item.calls, ["position"]);
    for (const item of bars) item.calls.length = 0;
    state.hot = true;
    state.paintBar();
    assert.deepEqual(state.bar.calls, ["visible"]);
    assert.deepEqual(state.barHot.calls, ["visible"]);
    assert.deepEqual(state.track.calls, []);
    state.max = 0;
    state.paintBar();
    for (const item of bars) { assert.equal(item.visible, false); item.calls.length = 0; }
    state.paintBar();
    for (const item of bars) assert.deepEqual(item.calls, []);
  });
}
