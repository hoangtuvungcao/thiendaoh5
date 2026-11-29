import assert from "node:assert/strict";
import test from "node:test";
import { createMobilePlayDisplay, preferredMobileOrientation } from "../src/game/core/mobilePlayDisplay.js";

function displayFixture({ mobile = true, native = false, supported = true, rejected = false, legacy = false, standalone = false, orient = `land` } = {}) {
  const events = [];
  const doc = Object.assign(new EventTarget(), { fullscreenElement: null, activeElement: null, documentElement: {} });
  const orientation = Object.assign(new EventTarget(), {
    type: `portrait-primary`,
    lock(value) { events.push(`lock:${value}`); return Promise.resolve(); },
  });
  const host = Object.assign(new EventTarget(), {
    document: doc, screen: { width: 390, height: 844, orientation },
    innerWidth: 390, innerHeight: 844, navigator: {},
    matchMedia: () => ({ matches: standalone }),
  });
  if (supported) doc.documentElement[legacy ? `webkitRequestFullscreen` : `requestFullscreen`] = () => {
    events.push(`fullscreen`);
    if (rejected) return Promise.reject(new Error(`User activation required`));
    return Promise.resolve().then(() => {
      doc[legacy ? `webkitFullscreenElement` : `fullscreenElement`] = doc.documentElement;
      doc.dispatchEvent(new Event(legacy ? `webkitfullscreenchange` : `fullscreenchange`));
    });
  };
  doc.exitFullscreen = () => {
    doc.fullscreenElement = null;
    doc.dispatchEvent(new Event(`fullscreenchange`));
    return Promise.resolve();
  };
  const states = [];
  const fullStates = [];
  const controller = createMobilePlayDisplay({
    host, isMobile: () => mobile, isNative: () => native, getOrientation: () => orient,
    onChange: (state) => states.push(state), onFullscreenChange: (value) => fullStates.push(value),
  });
  const stop = controller.mount();
  return { controller, host, doc, orientation, events, states, fullStates, stop };
}

test(`mobile entry requests fullscreen during the gesture and locks only after it resolves`, async () => {
  const { controller, events, orientation } = displayFixture();
  const result = controller.requestPlay();
  assert.deepEqual(events, [`fullscreen`], `fullscreen runs synchronously; orientation waits for fullscreen`);
  assert.equal(controller.requestPlay(), result, `overlapping enter callbacks share one request`);
  assert.equal(await result, true);
  assert.ok(events.indexOf(`lock:landscape`) > events.indexOf(`fullscreen`));
  orientation.type = `landscape-primary`;
  controller.setActive(true);
  assert.equal(controller.getState().visible, false);
});

test(`fullscreen/orientation failures never reject entry and offer a dismissible recovery action`, async () => {
  const { controller, events, orientation, host } = displayFixture({ rejected: true });
  orientation.lock = () => Promise.reject(new Error(`Orientation not supported`));
  controller.setActive(true);
  assert.equal(await controller.requestPlay(), false);
  assert.equal(controller.getState().needsFullscreen, true);
  assert.equal(controller.getState().needsRotation, true);
  controller.dismiss();
  host.dispatchEvent(new Event(`resize`));
  assert.equal(controller.getState().visible, false);
  assert.deepEqual(events, [`fullscreen`], `resize does not repeat the failed fullscreen request`);
});

test(`synchronous browser API exceptions and disabled fullscreen do not interrupt entry`, async () => {
  const { controller, doc, orientation } = displayFixture();
  doc.documentElement.requestFullscreen = () => { throw new TypeError(`Fullscreen not allowed`); };
  orientation.lock = () => { throw new TypeError(`Orientation unavailable`); };
  assert.equal(await controller.requestPlay(), false);
  doc.fullscreenEnabled = false;
  controller.setActive(true);
  assert.equal(await controller.requestPlay(), false);
  assert.equal(controller.getState().needsFullscreen, false);
  assert.equal(controller.getState().needsRotation, true);
});

test(`deferred entry callbacks do not retry fullscreen without a fresh user gesture`, async () => {
  const { controller, events, host } = displayFixture({ rejected: true });
  host.navigator.userActivation = { isActive: true };
  const initial = controller.requestPlay();
  assert.deepEqual(events, [`fullscreen`], `the active gesture invokes fullscreen synchronously`);
  assert.equal(await initial, false);
  const afterInitial = [...events];
  host.navigator.userActivation.isActive = false;
  await Promise.resolve();
  assert.equal(await controller.requestPlay(), false);
  assert.deepEqual(events, afterInitial, `the deferred authentication callback does not request permission again`);
  host.navigator.userActivation.isActive = true;
  const retry = controller.requestPlay();
  assert.deepEqual(events, [...afterInitial, `fullscreen`], `a fresh explicit gesture can retry synchronously`);
  assert.equal(await retry, false);
});

test(`exiting fullscreen offers recovery without automatic permission retries`, async () => {
  const { controller, doc, events } = displayFixture();
  controller.setActive(true);
  await controller.requestPlay();
  await doc.exitFullscreen();
  assert.equal(controller.getState().needsFullscreen, true);
  assert.equal(events.filter((event) => event === `fullscreen`).length, 1);
  await controller.requestPlay();
  assert.equal(events.filter((event) => event === `fullscreen`).length, 2);
  assert.equal(controller.getState().needsFullscreen, false);
});

test(`typing never requests fullscreen and temporarily hides the play hint`, () => {
  const { controller, doc, host, events } = displayFixture();
  controller.setActive(true);
  doc.activeElement = { matches: () => true };
  doc.dispatchEvent(new Event(`focusin`));
  host.dispatchEvent(new Event(`resize`));
  assert.equal(controller.getState().visible, false);
  assert.deepEqual(events, []);
  doc.activeElement = null;
  doc.dispatchEvent(new Event(`focusout`));
  assert.equal(controller.getState().visible, true);
  assert.deepEqual(events, []);
});

test(`manual fullscreen opt-out stays respected until another explicit play action`, async () => {
  const { controller, host, orientation } = displayFixture();
  orientation.type = `landscape-primary`;
  controller.setActive(true);
  await controller.requestPlay();
  await controller.setFullscreen(false);
  host.dispatchEvent(new Event(`orientationchange`));
  assert.equal(controller.getState().visible, false);
  await controller.requestPlay();
  assert.equal(controller.getState().fullscreen, true);
});

test(`desktop is untouched, native relies on its activity, and standalone avoids fullscreen requests`, async () => {
  for (const options of [{ mobile: false }, { native: true }, { standalone: true }]) {
    const { controller, events, host } = displayFixture(options);
    host.navigator.userActivation = { isActive: false };
    controller.setActive(true);
    const entered = await controller.requestPlay();
    if (options.native) assert.equal(entered, true);
    assert.ok(!events.includes(`fullscreen`));
    if (options.mobile === false || options.native) assert.deepEqual(events, []);
    assert.equal(controller.getState().needsFullscreen, false);
  }
});

test(`native landscape policy ignores a saved browser portrait preference without an impossible hint`, async () => {
  const { controller, orientation, events } = displayFixture({ native: true, orient: `port` });
  orientation.type = `landscape-primary`;
  controller.setActive(true);
  assert.equal(await controller.requestPlay(), true);
  assert.equal(controller.getState().orientation, `land`);
  assert.equal(controller.getState().needsRotation, false);
  assert.equal(controller.getState().visible, false);
  assert.deepEqual(events, [], `the Android activity owns native orientation and fullscreen`);
});

test(`unsupported browsers still enter and guide physical rotation; Safari prefixed fullscreen works`, async () => {
  const unsupported = displayFixture({ supported: false });
  delete unsupported.orientation.lock;
  unsupported.controller.setActive(true);
  assert.equal(await unsupported.controller.requestPlay(), false);
  assert.equal(unsupported.controller.getState().needsRotation, true);
  assert.equal(unsupported.controller.getState().needsFullscreen, false);
  const safari = displayFixture({ legacy: true });
  assert.equal(await safari.controller.requestPlay(), true);
  assert.equal(safari.controller.getState().fullscreen, true);
});

test(`explicit portrait preferences and legacy portrait settings survive the new mobile default`, async () => {
  assert.equal(preferredMobileOrientation(void 0, { touch: true }), `land`);
  assert.equal(preferredMobileOrientation(`invalid`, { touch: true }), `land`);
  assert.equal(preferredMobileOrientation(void 0), void 0);
  assert.equal(preferredMobileOrientation(`port`, { touch: true }), `port`);
  assert.equal(preferredMobileOrientation(void 0, { touch: true, legacyPortrait: true }), `port`);
  assert.equal(preferredMobileOrientation(`land`, { touch: true, legacyPortrait: true }), `land`);
  const { controller, events } = displayFixture({ orient: `port` });
  await controller.requestPlay();
  assert.ok(events.includes(`lock:portrait`));
});

test(`unmount removes event handling`, async () => {
  const { controller, stop, events, doc, orientation } = displayFixture();
  await controller.requestPlay();
  controller.setActive(true);
  stop();
  const previous = events.length;
  doc.dispatchEvent(new Event(`fullscreenchange`));
  orientation.dispatchEvent(new Event(`change`));
  assert.equal(events.length, previous);
});
