import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { build, transform } from 'esbuild';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { configureRealtimeTransport } from '../src/services/realtimeTransport.js';
import * as socketService from '../src/services/socketService.js';
import { useRealtimeSocket } from '../src/hooks/useRealtimeSocket.js';

const tick = () => new Promise((resolve) => setImmediate(resolve));
function deferred() {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

test('realtime wrappers retain synchronous values, payload identity and errors', () => {
  const payload = { marker: 'unchanged' };
  const calls = [];
  let result;
  configureRealtimeTransport((...args) => { calls.push(args); return result; });
  for (result of [true, false, undefined, { accepted: true }]) {
    assert.equal(socketService.sendRealtimePacket('probe', payload), result);
    assert.deepEqual(calls.at(-1), ['probe', payload]);
    assert.equal(calls.at(-1)[1], payload);
  }
  const error = Error('synchronous transport error');
  configureRealtimeTransport(() => { throw error; });
  assert.throws(() => socketService.castCharacterSkill('fire'), (value) => value === error);
  assert.throws(() => configureRealtimeTransport(null), TypeError);
});

test('the public realtime hook still wires every service family to the same synchronous sender', () => {
  const sent = [];
  const result = { accepted: true };
  configureRealtimeTransport((...args) => { sent.push(args); return result; }, () => ({
    character: { smithSerial: 7 },
    npc: 'smith',
    actor: { action: '' },
    controller: { moveTo: (x, y) => { sent.push(['nativeMoveTo', { x, y }]); return result; } },
  }));
  let actions;
  function Probe() { actions = useRealtimeSocket(); return null; }
  renderToStaticMarkup(React.createElement(Probe));
  const cases = [
    ['sendAction', ['probe', { id: 7 }], ['probe', { id: 7 }]],
    ['movePlayerToPosition', [12, 34], ['nativeMoveTo', { x: 12, y: 34 }]],
    ['castCharacterSkill', ['fire', 'enemy'], ['cast', { id: 'fire', target: 'enemy' }]],
    ['executeInGameGmCommand', ['admin'], ['chat', { ch: 'world', text: '/admin' }]],
    ['openMeridianAcupoint', [0, false, '3'], ['kmOpen', { k: 0, top: false, n: 3 }]],
    ['challengeLightningTribulation', [], ['lkStart', {}]],
    ['useInventoryItem', ['potion', '2'], ['useItem', { uid: 'potion', n: 2 }]],
    ['craftSmithRecipe', [{ slot: 'weapon', tier: 2 }, '3'], ['smithCraft', { npc: 'smith', slot: 'weapon', tier: 2, n: 3, at: 7 }]],
    ['socketGemIntoGear', ['gear', '1', 'gem'], ['gemSet', { uid: 'gear', at: 1, gem: 'gem' }]],
    ['deployActiveCompanionPet', ['pet'], ['petDeploy', { id: 'pet' }]],
    ['upgradeHomesteadBuilding', ['linhDien'], ['gvUp', { b: 'linhDien' }]],
    ['createPlayerSect', ['name'], ['guildCreate', { name: 'name', emblem: 'long' }]],
    ['buyShopCatalogItem', ['entry', '2', 'ngoc', 'retry-id'], ['shopBuy', { entry: 'entry', qty: 2, pay: 'ngoc', requestId: 'retry-id' }]],
    ['redeemGiftcodeReward', [' gift '], ['giftcode', { code: 'GIFT' }]],
  ];
  for (const [name, args, expected] of cases) {
    assert.equal(actions[name](...args), result, name);
    assert.deepEqual(sent.at(-1), expected, name);
  }
  assert.equal(actions.sendRealtimePacket, socketService.sendRealtimePacket);
});

test('entry waits for bootstrap and installs the sender before exposing the existing React API', async () => {
  const boot = deferred();
  const events = [], packets = [];
  const fixtures = {
    boot: boot.promise,
    events,
    sender: (...args) => { packets.push(args); return false; },
    context: () => ({ controller: { moveTo: (x, y) => { packets.push(['nativeMoveTo', { x, y }]); return false; } } }),
    createRoot: () => ({ render: () => events.push('mount') }),
  };
  const originalGlobals = new Map(['window', 'document', '__reactEntryFixture'].map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  globalThis.__reactEntryFixture = fixtures;
  globalThis.window = {};
  globalThis.document = {
    getElementById: () => null,
    createElement: () => ({}),
    head: { appendChild: () => events.push('styles') },
    body: { appendChild() {} },
  };
  try {
    const bundled = await build({
      entryPoints: [new URL('../src/main.jsx', import.meta.url).pathname],
      bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
      plugins: [{
        name: 'entry-test-boundaries',
        setup(plugin) {
          plugin.onResolve({ filter: /^(react|react-dom\/client)$|App\.jsx$|game\/plugins\/(bootstrapLatest|sepayCheckout|clientUpdate|reactServiceContext)\.js$|game\/network\/net\.js$/ }, ({ path }) => ({ path, namespace: 'fixture' }));
          plugin.onLoad({ filter: /.*/, namespace: 'fixture' }, ({ path }) => {
            let contents = 'export {};';
            if (path === 'react') contents = 'export const useCallback = (fn) => fn; export const useState = () => []; export const useEffect = () => {}; export default { version: "test", createElement() {} };';
            else if (path === 'react-dom/client') contents = 'export const createRoot = globalThis.__reactEntryFixture.createRoot;';
            else if (path.endsWith('App.jsx')) contents = 'export function ThienKiepLucReactApp() {}';
            else if (path.endsWith('bootstrapLatest.js')) contents = 'await globalThis.__reactEntryFixture.boot; globalThis.__reactEntryFixture.events.push("bootstrap");';
            else if (path.endsWith('/net.js')) contents = 'globalThis.__reactEntryFixture.events.push("sender"); export const o = globalThis.__reactEntryFixture.sender;';
            else if (path.endsWith('/reactServiceContext.js')) contents = 'export const getGameServiceContext = globalThis.__reactEntryFixture.context;';
            return { contents, loader: 'js' };
          });
        },
      }],
    });
    const loading = import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
    await tick();
    assert.equal(window.TKL_REACT, undefined);
    assert.deepEqual(events, []);
    boot.resolve();
    await loading;
    assert.deepEqual(events, ['bootstrap', 'sender', 'styles', 'mount']);
    assert.equal(window.TKL_REACT.services.socketService.movePlayerToPosition(1, 2), false);
    assert.deepEqual(packets, [['nativeMoveTo', { x: 1, y: 2 }]]);
    assert.equal(typeof window.TKL_REACT.hooks.useRealtimeSocket, 'function');
    assert.equal(typeof window.TKL_REACT.openReactAdminModal, 'function');
  } finally {
    for (const [key, descriptor] of originalGlobals) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});

// Exercise the real deferred component with hook lifecycle/state updates and a
// controlled chunk request; no browser or actual admin/backend is required.
async function adminFixture(loadAdminModal) {
  const slots = [], effects = [];
  let cursor = 0;
  const React = { createElement: (type, props, ...children) => ({ type, props: { ...props, children } }) };
  const fixture = {
    React, loadAdminModal,
    useState(initial) {
      const slot = cursor++;
      if (!(slot in slots)) slots[slot] = typeof initial === 'function' ? initial() : initial;
      return [slots[slot], (next) => { slots[slot] = typeof next === 'function' ? next(slots[slot]) : next; }];
    },
    useEffect(effect, deps) {
      const slot = cursor++;
      const previous = slots[slot];
      if (!previous || deps.some((value, index) => !Object.is(value, previous.deps[index]))) {
        effects.push(() => { previous?.cleanup?.(); slots[slot] = { deps, cleanup: effect() }; });
      }
    },
  };
  const source = readFileSync(new URL('../src/components/DeferredReactAdminModal.jsx', import.meta.url), 'utf8')
    .replace('import React, { useEffect, useState } from "react";', 'const { React, useEffect, useState } = fixture;')
    .replace('import("./ReactAdminModal.jsx")', 'fixture.loadAdminModal()');
  const compiled = await transform(source, { loader: 'jsx', format: 'cjs' });
  const context = { fixture, module: { exports: {} } };
  vm.runInNewContext(compiled.code, context);
  return (props) => {
    cursor = 0;
    const tree = context.module.exports.DeferredReactAdminModal(props);
    while (effects.length) effects.shift()();
    return tree;
  };
}

function findElement(tree, predicate) {
  if (!tree || typeof tree !== 'object') return null;
  if (predicate(tree)) return tree;
  for (const child of tree.props?.children || []) {
    const found = findElement(child, predicate);
    if (found) return found;
  }
  return null;
}

test('admin chunk loads only on open, ignores a late closed request and preserves the loaded editor', async () => {
  const chunk = deferred();
  let loads = 0;
  const render = await adminFixture(() => { loads++; return chunk.promise; });
  const props = { isOpen: false, onClose() {}, isStandalonePage: false };
  assert.equal(render(props), null);
  assert.equal(loads, 0);
  assert.equal(render({ ...props, isOpen: true }).props.role, 'dialog');
  assert.equal(loads, 1);
  assert.equal(render(props), null);
  function Editor() {}
  chunk.resolve({ ReactAdminModal: Editor });
  await tick();
  assert.equal(render(props), null, 'closing during a download must not mount an editor');
  render({ ...props, isOpen: true });
  await tick();
  assert.equal(loads, 1, 'reopening reuses the completed module request');
  const opened = render({ ...props, isOpen: true });
  assert.equal(opened.type, Editor);
  assert.equal(opened.props.onClose, props.onClose);
  const closed = render(props);
  assert.equal(closed.type, Editor, 'keep the editor mounted to retain drafts and tab state');
  assert.equal(closed.props.isOpen, false);
});

test('admin chunk failure stays local and supports close and retry', async () => {
  let loads = 0, closes = 0;
  const retry = deferred();
  const render = await adminFixture(() => ++loads === 1 ? Promise.reject(Error('offline')) : retry.promise);
  const props = { isOpen: true, onClose: () => closes++ };
  render(props);
  await tick();
  const failed = render(props);
  assert.ok(findElement(failed, ({ props }) => props?.role === 'alert'));
  findElement(failed, ({ type, props }) => type === 'button' && props.children.includes('Đóng')).props.onClick();
  assert.equal(closes, 1);
  findElement(failed, ({ type, props }) => type === 'button' && props.children.includes('Thử lại')).props.onClick();
  render(props);
  assert.equal(loads, 2);
  function Editor() {}
  retry.resolve({ ReactAdminModal: Editor });
  await tick();
  assert.equal(render(props).type, Editor);
});

async function playerAdminFixture(entry, environment) {
  const slots = [], effects = [], listeners = new Map();
  let cursor = 0;
  const fixture = {
    hookCalls: 0,
    subscriptions: 0,
    logs: 0,
    React: { Fragment: 'fragment', createElement: (type, props, ...children) => ({ type, props: { ...props, children } }) },
    useState(initial) {
      const slot = cursor++;
      if (!(slot in slots)) slots[slot] = typeof initial === 'function' ? initial() : initial;
      return [slots[slot], (next) => { slots[slot] = typeof next === 'function' ? next(slots[slot]) : next; }];
    },
    useEffect(effect, deps) {
      const slot = cursor++;
      const previous = slots[slot];
      if (!previous || deps.some((value, index) => !Object.is(value, previous.deps[index]))) {
        effects.push(() => { previous?.cleanup?.(); slots[slot] = { deps, cleanup: effect() }; });
      }
    },
  };
  const bundled = await build({
    entryPoints: [new URL(`../src/${entry}`, import.meta.url).pathname],
    bundle: true, write: false, format: 'cjs', platform: 'node', logLevel: 'silent',
    define: { 'import.meta.env': JSON.stringify(environment) },
    plugins: [{
      name: 'player-admin-boundaries',
      setup(plugin) {
        plugin.onResolve({ filter: /^react$|hooks\/use(GameSession|CharacterState)\.js$|core\/(client|windowManagerStore)\.js$|DeferredReactAdminModal\.jsx$/ }, ({ path }) => ({ path, namespace: 'fixture' }));
        plugin.onLoad({ filter: /.*/, namespace: 'fixture' }, ({ path }) => {
          let contents;
          if (path === 'react') contents = 'export const useState = fixture.useState; export const useEffect = fixture.useEffect; export default fixture.React;';
          else if (path.endsWith('useGameSession.js')) contents = 'export function useGameSession() { fixture.hookCalls++; return { screen: "game" }; }';
          else if (path.endsWith('useCharacterState.js')) contents = 'export function useCharacterState() { fixture.hookCalls++; return { name: "Player", power: 1 }; }';
          else if (path.endsWith('client.js')) contents = 'export function G(callback) { fixture.subscriptions++; callback(); return () => {}; } export const q = (callback) => callback();';
          else if (path.endsWith('windowManagerStore.js')) contents = 'export const f = { windows: {}, npc: null, dialog: null };';
          else contents = 'export function DeferredReactAdminModal() {}';
          return { contents, loader: 'js' };
        });
      },
    }],
  });
  const window = {
    location: { search: '?admin=true&gm=1&dev=true' },
    addEventListener(type, handler) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(handler);
    },
    removeEventListener: (type, handler) => listeners.get(type)?.delete(handler),
    dispatchEvent(event) { for (const handler of listeners.get(event.type) || []) handler(event); },
  };
  const context = { fixture, window, console: { info() { fixture.logs++; } }, module: { exports: {} }, Event: class { constructor(type) { this.type = type; } } };
  vm.runInNewContext(bundled.outputFiles[0].text, context);
  return {
    fixture, window, listeners, exports: context.module.exports,
    render(Component, props = {}) {
      cursor = 0;
      let tree = Component(props);
      while (typeof tree?.type === 'function') tree = tree.type(tree.props);
      while (effects.length) effects.shift()();
      return tree;
    },
    unmount() { for (const slot of slots) slot?.cleanup?.(); },
  };
}

test('player entry never mounts admin tools or handles admin shortcuts without explicit development opt-in', async () => {
  for (const environment of [
    {},
    { DEV: true },
    { DEV: false, VITE_IN_GAME_ADMIN_TOOLS: 'true' },
  ]) {
    const app = await playerAdminFixture('App.jsx', environment);
    const render = () => app.render(app.exports.ThienKiepLucReactApp);
    assert.equal(render(), null);
    let prevented = false;
    app.window.dispatchEvent({ type: 'keydown', key: 'F8', preventDefault() { prevented = true; } });
    app.window.dispatchEvent({ type: 'tkl-react-admin-open' });
    assert.equal(render(), null, 'admin events and query parameters must not enable player controls');
    assert.equal(prevented, false);
    assert.equal(app.listeners.size, 0);
    assert.equal(app.fixture.hookCalls, 0);
    assert.equal(app.fixture.subscriptions, 0);

    const hooks = await playerAdminFixture('game/plugins/customHooks.js', environment);
    const dispose = hooks.exports.initDeveloperHooks({});
    assert.equal(hooks.exports.developerToolsEnabled, false);
    assert.equal(hooks.listeners.size, 0, 'F9 must not be registered in the player game');
    assert.equal(hooks.fixture.logs, 0);
    dispose();
  }
});

test('quick admin dock stays absent without opting in and creates no player subscriptions', async () => {
  const app = await playerAdminFixture('components/ReactQuickAdminDock.jsx', {});
  assert.equal(app.render(app.exports.ReactQuickAdminDock), null);
  assert.equal(app.fixture.hookCalls, 0);
  assert.equal(app.fixture.subscriptions, 0);
  const dock = app.render(app.exports.ReactQuickAdminDock, { enabled: true });
  assert.equal(dock.props.id, 'tkl-react-quick-dock');
  assert.equal(app.fixture.hookCalls, 2);
  assert.equal(app.fixture.subscriptions, 1);
  app.unmount();
});

test('explicit local development opt-in preserves admin open/close shortcuts and cleans up handlers', async () => {
  const environment = { DEV: true, VITE_IN_GAME_ADMIN_TOOLS: 'true' };
  const app = await playerAdminFixture('App.jsx', environment);
  const render = () => app.render(app.exports.ThienKiepLucReactApp);
  const modal = (tree) => findElement(tree, ({ props }) => typeof props?.isOpen === 'boolean');
  assert.equal(modal(render()).props.isOpen, false);
  let prevented = false;
  app.window.dispatchEvent({ type: 'keydown', key: 'F8', preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(modal(render()).props.isOpen, true);
  app.window.dispatchEvent({ type: 'keydown', key: 'F8', preventDefault() {} });
  assert.equal(modal(render()).props.isOpen, false);
  app.window.dispatchEvent({ type: 'tkl-react-admin-open' });
  assert.equal(modal(render()).props.isOpen, true);
  app.unmount();
  assert.ok([...app.listeners.values()].every((handlers) => handlers.size === 0));

  const hooks = await playerAdminFixture('game/plugins/customHooks.js', environment);
  let opens = 0;
  hooks.window.addEventListener('tkl-admin-open', () => opens++);
  const dispose = hooks.exports.initDeveloperHooks({});
  hooks.window.dispatchEvent({ type: 'keydown', key: 'F9', preventDefault() {} });
  assert.equal(opens, 1);
  dispose();
  hooks.window.dispatchEvent({ type: 'keydown', key: 'F9', preventDefault() {} });
  assert.equal(opens, 1);
});
