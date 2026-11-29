import assert from "node:assert/strict";
import test from "node:test";
import { composePortraitLayers } from "../src/game/engine/portraitLayersWorker.js";
import { createPortraitLayerRenderer, createPortraitLayers } from "../src/game/engine/portraitLayers.js";

const options = { width: 200, height: 300, padding: 36, glow: 22,
  offsetY: 5, accent: "#e09a18", shadow: "rgba(29,42,72,0.22)" };
const tick = () => new Promise((resolve) => setImmediate(resolve));
const bitmap = (name) => ({ name, closes: 0, close() { this.closes++; } });

function workerFixture(t, { clone, postError = false } = {}) {
  const workers = [], clones = [];
  class Worker {
    messages = [];
    terminated = 0;
    constructor(url, config) {
      assert.match(String(url), /portraitLayersWorker\.js$/);
      assert.equal(config.type, "module");
      workers.push(this);
    }
    postMessage(message, transfer) {
      if (postError) throw Error("transfer failed");
      this.messages.push({ message, transfer });
    }
    terminate() { this.terminated++; }
    complete(front = bitmap("front"), back = bitmap("back")) {
      this.onmessage({ data: { id: this.messages.at(-1).message.id, front, back } });
      return { front, back };
    }
  }
  for (const [name, value] of Object.entries({ Worker, OffscreenCanvas: class {},
    createImageBitmap: clone ?? (async (source, config) => {
      const result = bitmap("clone");
      clones.push({ source, config, result });
      return result;
    }) })) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    t.after(() => descriptor ? Object.defineProperty(globalThis, name, descriptor) : delete globalThis[name]);
  }
  return { workers, clones };
}

test("worker mirrors portrait fade, accent glow, base shadow and plain back", () => {
  const canvases = [], products = [];
  class Canvas {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.calls = [];
      const calls = this.calls;
      this.context = {
        drawImage(...args) { calls.push({ kind: "draw", args, shadow: this.shadowColor,
          blur: this.shadowBlur, offsetY: this.shadowOffsetY, operation: this.globalCompositeOperation }); },
        createLinearGradient(...args) {
          const gradient = { args, stops: [], addColorStop(...stop) { this.stops.push(stop); } };
          calls.push({ kind: "gradient", gradient });
          return gradient;
        },
        fillRect(...args) { calls.push({ kind: "fill", args, operation: this.globalCompositeOperation }); },
      };
      canvases.push(this);
    }
    getContext() { return this.context; }
    transferToImageBitmap() {
      const result = { ...bitmap("output"), width: this.width, height: this.height,
        calls: this.calls.splice(0) };
      products.push(result);
      return result;
    }
  }
  const source = bitmap("input"), layers = composePortraitLayers(source, options, Canvas);
  assert.equal(layers.front, products[0]);
  assert.equal(layers.back, products[1]);
  assert.deepEqual([layers.front.width, layers.front.height], [272, 372]);
  const [face, glowing] = canvases;
  assert.equal(face.context.imageSmoothingQuality, "high");
  assert.deepEqual(face.calls[0].args, [source, 0, 0, 200, 300]);
  assert.deepEqual(face.calls[1].gradient.stops, [[0.92, "#000"], [1, "rgba(0,0,0,0)"]]);
  assert.equal(face.calls[2].operation, "destination-in");
  assert.equal(glowing.calls[0].shadow, "rgba(224, 154, 24, 0.45)");
  assert.equal(glowing.calls[0].blur, 22);
  assert.deepEqual(glowing.calls[0].args, [face, 36, 36]);
  assert.equal(layers.front.calls[0].args[0], glowing);
  assert.equal(layers.front.calls[0].shadow, options.shadow);
  assert.equal(layers.front.calls[0].offsetY, 5);
  assert.deepEqual(layers.back.calls[0].args, [face, 36, 36]);
  assert.equal(layers.back.calls[0].shadow, options.shadow);
  assert.equal(source.closes, 1, "worker owns and closes only its transferred clone");
  assert.ok(canvases.every((canvas) => canvas.width === 0 && canvas.height === 0));
  assert.ok(products.every((product) => product.closes === 0), "successful outputs belong to caller");
});

test("renderer is lazy, clones inputs and transfers only that clone", async (t) => {
  const f = workerFixture(t), source = bitmap("original");
  const renderer = createPortraitLayerRenderer();
  t.after(() => renderer.destroy());
  assert.equal(f.workers.length, 0);
  const pending = renderer.render(source, options);
  await tick();
  assert.equal(f.workers.length, 1);
  assert.equal(f.clones[0].source, source);
  assert.deepEqual(f.clones[0].config, { resizeWidth: 200, resizeHeight: 300, resizeQuality: "high" });
  assert.deepEqual(f.workers[0].messages[0].transfer, [f.clones[0].result]);
  const expected = f.workers[0].complete();
  assert.deepEqual(await pending, expected);
  assert.equal(source.closes, 0);
});

test("partial composition failures close produced layers, input and scratch canvases", () => {
  const canvases = [], front = bitmap("partial front");
  let transfers = 0;
  class Canvas {
    constructor(width, height) {
      Object.assign(this, { width, height });
      canvases.push(this);
    }
    getContext() {
      return { drawImage() {}, fillRect() {}, createLinearGradient() { return { addColorStop() {} }; } };
    }
    transferToImageBitmap() {
      if (++transfers === 2) throw Error("back layer failed");
      return front;
    }
  }
  const source = bitmap("transferred input");
  assert.throws(() => composePortraitLayers(source, options, Canvas), /back layer failed/);
  assert.equal(front.closes, 1);
  assert.equal(source.closes, 1);
  assert.ok(canvases.every((canvas) => canvas.width === 0 && canvas.height === 0));
  const invalid = bitmap("invalid request");
  assert.throws(() => composePortraitLayers(invalid, null, Canvas));
  assert.equal(invalid.closes, 1, "even malformed requests release the transferred input");
});

test("late or unrelated worker results close both layers and cannot replace the active job", async (t) => {
  const f = workerFixture(t), renderer = createPortraitLayerRenderer();
  t.after(() => renderer.destroy());
  const pending = renderer.render({}, options);
  await tick();
  const stale = { front: bitmap("stale front"), back: bitmap("stale back") };
  f.workers[0].onmessage({ data: { id: -1, ...stale } });
  assert.equal(stale.front.closes, 1);
  assert.equal(stale.back.closes, 1);
  const outputs = f.workers[0].complete();
  assert.deepEqual(await pending, outputs);
});

test("queue bounds allocations and serializes expensive compositions", async (t) => {
  const f = workerFixture(t), renderer = createPortraitLayerRenderer({ maxQueue: 1 });
  t.after(() => renderer.destroy());
  const first = renderer.render(bitmap("one"), options);
  const second = renderer.render(bitmap("two"), options);
  assert.equal(await renderer.render(bitmap("excess"), options), null);
  await tick();
  assert.equal(f.clones.length, 1);
  const outputs = f.workers[0].complete();
  assert.deepEqual(await first, outputs);
  await tick();
  assert.equal(f.clones.length, 2);
  f.workers[0].complete();
  assert.ok(await second);
});

test("destroy resolves pending jobs and closes late clones without consuming input", async (t) => {
  let completeClone;
  const f = workerFixture(t, { clone: () => new Promise((resolve) => { completeClone = resolve; }) });
  const renderer = createPortraitLayerRenderer(), source = bitmap("original");
  const first = renderer.render(source, options), queued = renderer.render(source, options);
  await tick();
  renderer.destroy();
  assert.deepEqual(await Promise.all([first, queued]), [null, null]);
  assert.equal(f.workers[0].terminated, 1);
  const clone = bitmap("late clone");
  completeClone(clone);
  await tick();
  assert.equal(clone.closes, 1);
  assert.equal(source.closes, 0);
  assert.equal(await renderer.render(source, options), null);
});

test("unsupported APIs and oversized images return fallback without starting work", async (t) => {
  const f = workerFixture(t), renderer = createPortraitLayerRenderer();
  t.after(() => renderer.destroy());
  assert.equal(await renderer.render({}, { ...options, width: 4096 }), null);
  assert.equal(await renderer.render({}, { ...options, height: NaN }), null);
  assert.equal(await renderer.render({}, { ...options, width: 2200, height: 2200 }), null);
  globalThis.OffscreenCanvas = undefined;
  assert.equal(await renderer.render({}, options), null);
  assert.equal(f.workers.length, 0);
});

test("transfer failures close clones, terminate workers and leave original for fallback", async (t) => {
  const f = workerFixture(t, { postError: true }), renderer = createPortraitLayerRenderer();
  const source = bitmap("original");
  assert.equal(await renderer.render(source, options), null);
  assert.equal(f.clones[0].result.closes, 1);
  assert.equal(f.workers[0].terminated, 1);
  assert.equal(source.closes, 0);
  renderer.destroy();
});

test("worker errors settle every job and discard any malformed returned bitmaps", async (t) => {
  const f = workerFixture(t), renderer = createPortraitLayerRenderer();
  const first = renderer.render({}, options), second = renderer.render({}, options);
  await tick();
  const front = bitmap("partial");
  f.workers[0].onmessage({ data: { id: 1, front, error: true } });
  assert.deepEqual(await Promise.all([first, second]), [null, null]);
  assert.equal(front.closes, 1);
  assert.equal(f.workers[0].terminated, 1);
  renderer.destroy();
});

test("timed out workers settle queued work and one-shot helper always terminates", async (t) => {
  const f = workerFixture(t), renderer = createPortraitLayerRenderer({ timeoutMs: 10 });
  const first = renderer.render({}, options), second = renderer.render({}, options);
  assert.deepEqual(await Promise.all([first, second]), [null, null]);
  assert.equal(f.workers[0].terminated, 1);
  renderer.destroy();
  const oneShot = createPortraitLayers({}, options);
  await tick();
  const outputs = f.workers[1].complete();
  assert.deepEqual(await oneShot, outputs);
  assert.equal(f.workers[1].terminated, 1);
  assert.equal(outputs.front.closes, 0);
});
