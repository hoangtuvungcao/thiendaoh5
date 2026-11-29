import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import test from 'node:test';
import { adminOrigin, clearAdminToken, hasAdminToken, setAdminToken, requestAdminApi } from '../src/services/adminAuth.js';
import { fetchAdminPaymentConfig, saveAdminPaymentConfig } from '../src/services/adminService.js';

globalThis.window = { location: { origin: 'https://game.example', href: 'https://game.example/admin' } };
let nextToken = 'test-only-admin-token';
let prompts = 0;
globalThis.document = {
  body: { append() {} },
  createElement(tag) {
    const element = { tag, style: {}, children: [], value: '', append(...children) { this.children.push(...children); }, setAttribute() {}, focus() {}, remove() {}, close() { this.onclose?.(); } };
    if (tag === 'dialog') element.showModal = function () {
      prompts++;
      queueMicrotask(() => {
        if (nextToken === null) return this.close();
        const form = this.children[0];
        const input = form.children.find((child) => child.tag === 'input');
        assert.equal(input.type, 'password');
        input.value = nextToken;
        form.onsubmit({ preventDefault() {} });
        assert.equal(input.value, '');
      });
    };
    return element;
  },
};

test('admin rejects insecure or executable server URLs', () => {
  assert.equal(adminOrigin('http://127.0.0.1:3000'), 'http://127.0.0.1:3000');
  assert.equal(adminOrigin('https://game.example'), 'https://game.example');
  for (const url of ['http://game.example', 'javascript:alert(1)', 'file:///tmp/x', 'https://user:pass@game.example']) {
    assert.throws(() => adminOrigin(url));
  }
});

test('admin sends an explicit scoped Bearer key and rejects failed writes', async () => {
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return { ok: true, status: 200, json: async () => ({ ok: true }) };
  };
  clearAdminToken();
  await Promise.all([requestAdminApi('overview'), requestAdminApi('items')]);
  assert.equal(prompts, 1, 'concurrent dashboard loads share one credential prompt');
  assert.equal(calls[0].options.headers.Authorization, 'Bearer test-only-admin-token');
  assert.equal(calls[0].options.credentials, 'omit');
  assert.equal(calls[0].options.cache, 'no-store');
  assert.equal(calls[0].options.redirect, 'error');
  await requestAdminApi('rates', { tuVi: 2 });
  assert.equal(calls.at(-1).options.method, 'POST');
  assert.equal(calls.at(-1).options.body, '{"tuVi":2}');
  globalThis.fetch = async () => ({ ok: false, status: 403, json: async () => ({ error: 'Forbidden' }) });
  await assert.rejects(requestAdminApi('rates', { tuVi: 2 }), /Forbidden/);
  nextToken = null;
  globalThis.fetch = async () => { assert.fail('canceling authentication must not send any request'); };
  await assert.rejects(requestAdminApi('overview'), /Chưa nhập/);
  nextToken = 'test-second-server-key';
  globalThis.fetch = async (url, options) => {
    assert.equal(new URL(url).origin, 'https://other.example');
    assert.equal(options.headers.Authorization, 'Bearer test-second-server-key');
    return { ok: true, status: 200, json: async () => ({ ok: true }) };
  };
  await requestAdminApi('overview', undefined, 'https://other.example');
  await assert.rejects(requestAdminApi('../../login'), /không hợp lệ/);
});

test('stale admin responses cannot clear a newer key or return private data after logout', async () => {
  setAdminToken('old-key');
  let release;
  let signalStarted;
  const started = new Promise((resolve) => { signalStarted = resolve; });
  globalThis.fetch = async () => { signalStarted(); return new Promise((resolve) => { release = resolve; }); };
  const oldRequest = requestAdminApi('overview');
  await started;
  setAdminToken('new-key');
  release({ ok: false, status: 403, json: async () => ({ error: 'Old denied request' }) });
  await assert.rejects(oldRequest, { name: 'AbortError' });
  assert.equal(hasAdminToken(), true);
  globalThis.fetch = async (_url, options) => {
    assert.equal(options.headers.Authorization, 'Bearer new-key');
    clearAdminToken();
    return { ok: true, status: 200, json: async () => ({ private: 'do not return stale data' }) };
  };
  await assert.rejects(requestAdminApi('overview'), { name: 'AbortError' });
  assert.equal(hasAdminToken(), false);
});

test('SePay configuration uses authenticated JSON writes with no key in the URL', async () => {
  const calls = [];
  const secret = 'test-only-sepay-rotation-key';
  setAdminToken('test-only-admin-key');
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return { ok: true, status: 200, json: async () => ({ ok: true, enabled: true, bank: 'MBBank', account: 'VA123', hasSecret: true }) };
  };
  const saved = await saveAdminPaymentConfig({ enabled: true, bank: 'MBBank', account: 'VA123', secret });
  assert.equal(saved.hasSecret, true);
  assert.equal(Object.hasOwn(saved, 'secret'), false);
  const write = calls[0];
  assert.equal(write.url, 'https://game.example/api/admin/sepay');
  assert.ok(!write.url.includes(secret));
  assert.equal(write.options.method, 'POST');
  assert.equal(write.options.headers.Authorization, 'Bearer test-only-admin-key');
  assert.equal(write.options.headers['Content-Type'], 'application/json');
  assert.equal(JSON.parse(write.options.body).secret, secret);
  assert.equal(write.options.credentials, 'omit');
  assert.equal(write.options.cache, 'no-store');
  await fetchAdminPaymentConfig();
  assert.equal(calls[1].options.method, 'GET');
  assert.equal(calls[1].options.body, undefined);
  clearAdminToken();
});

test('desktop isolates game origin and never opens executable external protocols', () => {
  const require = createRequire(import.meta.url);
  let window;
  const opened = [];
  class BrowserWindow {
    constructor(options) {
      this.options = options;
      this.events = {};
      this.webContents = {
        setWindowOpenHandler: (handler) => { this.popup = handler; },
        on: (name, handler) => { this.events[name] = handler; },
        session: { setPermissionRequestHandler() {}, setPermissionCheckHandler() {} },
      };
      window = this;
    }
    loadURL(url) { this.url = url; return Promise.resolve(); }
    loadFile(file, options) { this.fallback = { file, options }; return Promise.resolve(); }
    static getAllWindows() { return []; }
  }
  const electron = { BrowserWindow, app: { whenReady: () => ({ then: (fn) => fn() }), on() {}, quit() {} }, shell: { openExternal: (url) => { opened.push(url); return Promise.resolve(); } } };
  vm.runInNewContext(readFileSync(new URL('../electron-main.cjs', import.meta.url), 'utf8'), {
    require: (name) => name === 'electron' ? electron : require(name),
    process: { env: { TKL_SERVER_URL: 'https://game.example' }, platform: 'linux' },
    __dirname: '/test', URL,
  });
  assert.equal(window.options.webPreferences.sandbox, true);
  assert.equal(window.options.icon, '/test/native-shell/icon-512.png');
  for (const url of ['javascript:alert(1)', 'file:///etc/passwd', 'data:text/html,x', 'https://game.example@evil.invalid/']) assert.equal(window.popup({ url }).action, 'deny');
  assert.deepEqual(opened, []);
  window.popup({ url: 'https://community.example/' });
  assert.deepEqual(opened, ['https://community.example/']);
  for (const name of ['will-navigate', 'will-redirect']) {
    for (const [url, blocked] of [['https://game.example/admin', false], ['https://game.example.evil.invalid/', true], ['file:///tmp/x', true], ['blob:https://game.example/untrusted', true], ['https://user:password@game.example/', true]]) {
      let prevented = false;
      window.events[name]({ preventDefault() { prevented = true; } }, url);
      assert.equal(prevented, blocked);
    }
  }
  window.events['did-fail-load']({}, -105, 'Name not resolved', 'https://game.example/', true);
  assert.equal(window.fallback.file, '/test/native-shell/index.html');
  assert.equal(window.fallback.options.query.server, 'https://game.example/');
  window.fallback = null;
  for (const [code, url, isMainFrame] of [[-3, 'https://game.example/', true], [-105, 'https://game.example/asset.png', false], [-105, 'file:///test/native-shell/index.html', true]]) {
    window.events['did-fail-load']({}, code, 'Failed', url, isMainFrame);
    assert.equal(window.fallback, null);
  }
});

test('password change uses server fields in every API variant and returns the rotated token', async () => {
  for (const file of ['api.js', 'api.v2.js', 'api.v3.js', 'api.kd.js']) {
    const calls = [];
    const values = new Map([['tkl_gate', 'gate-token'], ['tkl_token', 'player-token']]);
    const source = readFileSync(new URL(`../src/game/network/${file}`, import.meta.url), 'utf8')
      .replace(/^import .*;\n/gm, '')
      .replace(/^export .*;\s*$/m, 'globalThis.api = y;');
    const context = {
      e: (value) => value,
      t: { isNativePlatform: () => false },
      n: (value) => String(value), r: () => false,
      i: (key, value) => values.set(key, value), a: (key) => values.get(key), o: (key) => values.delete(key),
      AbortSignal, DOMException,
      fetch: async (url, options) => {
        calls.push({ url, options });
        return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true, token: 'rotated-token' }) };
      },
    };
    vm.runInNewContext(source, context);
    for (const method of ['gatePassword', 'changePassword']) {
      const result = await context.api[method]('old-secret', 'new-secret');
      assert.equal(result.token, 'rotated-token', file);
      const { url, options } = calls.at(-1);
      assert.equal(url, '/api/password', file);
      assert.deepEqual(JSON.parse(options.body), { oldPassword: 'old-secret', newPassword: 'new-secret' }, file);
      assert.equal(options.headers.authorization, method === 'gatePassword' ? 'Bearer gate-token' : 'Bearer player-token', file);
    }
  }
});

test('client error telemetry never includes a player session token', () => {
  for (const file of ['errReport.js', 'errReport.v2.js', 'errReport.kd.js']) {
    const source = readFileSync(new URL(`../src/game/network/${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /token\s*:\s*r\.get\(/, file);
    assert.match(source, /JSON\.stringify\(\{ list:/, file);
  }
});

test('disabled soul capability stops automatic polling and keeps authoritative status', () => {
  const intervals = new Map();
  let nextTimer = 0;
  const events = [];
  const source = readFileSync(new URL('../src/game/plugins/soulPkUi.js', import.meta.url), 'utf8')
    .replace('export function installSoulPkUi', 'function installSoulPkUi');
  const context = {
    window: { dispatchEvent: (event) => events.push(event.type) },
    Event: class { constructor(type) { this.type = type; } },
    setInterval: (callback) => { intervals.set(++nextTimer, callback); return nextTimer; },
    clearInterval: (id) => intervals.delete(id),
  };
  vm.runInNewContext(`${source}\nglobalThis.install = installSoulPkUi;`, context);
  const handlers = new Map();
  const sent = [];
  const room = { onMessage: (type, callback) => handlers.set(type, callback), onLeave() {}, send: (...args) => sent.push(args) };
  context.install(room);
  assert.deepEqual(sent, [['soulInfo']], 'joining requests the authoritative status immediately');
  assert.equal(intervals.size, 1);
  [...intervals.values()][0]();
  assert.deepEqual(sent, [['soulInfo'], ['soulInfo']]);

  const status = { enabled: false, at: 1234, karma: 7, markers: [] };
  handlers.get('soulInfo')(status);
  assert.equal(intervals.size, 0, 'an unavailable feature must not poll every two seconds');
  assert.equal(context.window.__tklSoulInfo, status);
  assert.deepEqual(events, ['tkl-soul-status']);
  context.window.__tklSoulCommand('soulCapture', { id: 'manual-action' });
  assert.equal(sent.at(-1)[0], 'soulCapture', 'explicit actions remain server validated');
});

test('disabled exchange capability cannot replay a saved transaction in any network variant', () => {
  for (const [file, fn, stateKey, ingest, retry] of [
    ['net.js', 'jp', 'H', 'Ap', 'Pp'],
    ['net.v2.js', 'Rh', 'K', 'Lh', 'Vh'],
    ['net.v5.js', 'Rh', 'K', 'Lh', 'Vh'],
  ]) {
    const source = readFileSync(new URL(`../src/game/network/${file}`, import.meta.url), 'utf8');
    const handler = source.match(new RegExp(`function ${fn}\\(e2\\) \\{\\n[\\s\\S]*?\\n\\}`))?.[0];
    assert.ok(handler, file);
    const pending = { requestId: 'saved-request', pay: 'ngoc' };
    const state = { view: { cap: 10 }, pending, pendingAt: 0 };
    let ingested = 0, retried = 0;
    const context = {
      [stateKey]: state,
      [ingest]: () => ingested++,
      [retry]: () => retried++,
    };
    vm.runInNewContext(`${handler}\nglobalThis.handle = ${fn};`, context);
    context.handle({ enabled: false });
    assert.equal(state.view, null, file);
    assert.equal(state.pending, pending, 'a disabled capability must retain the saved request for reconciliation');
    assert.equal(ingested, 0, file);
    assert.equal(retried, 0, file);
    context.handle({ enabled: true });
    assert.equal(ingested, 1, file);
    assert.equal(retried, 1, file);
  }
});

test('read-only activity catalogs hide unsupported management actions in both legacy admins', async () => {
  for (const file of ['gameAdminLatest.js', 'gameAdminNovember.js']) {
    const source = readFileSync(new URL(`../src/game/plugins/${file}`, import.meta.url), 'utf8');
    const start = source.indexOf('  async function activities() {');
    const end = source.indexOf('  async function history()', start);
    assert.ok(start >= 0 && end > start, file);
    const calls = [], labels = [], buttons = [], opened = [];
    const context = {
      dead: false,
      content: {},
      api: async (...args) => {
        calls.push(args);
        return { readOnly: true, activities: [{ id: 'event', name: 'Sự kiện', window: 'eventWindow', timed: false }], dungeons: [{ id: 'dungeon', name: 'Phụ bản', minLevel: 3 }] };
      },
      clear() {},
      text: (_content, label) => labels.push(label),
      button: (_content, label, callback) => buttons.push({ label, callback }),
      openWindow: (...args) => opened.push(args),
      message() {},
    };
    vm.runInNewContext(`${source.slice(start, end)}\nglobalThis.showActivities = activities;`, context);
    await context.showActivities();
    assert.deepEqual(calls, [['activities']], file);
    assert.match(labels.join('\n'), /Chỉ xem danh mục/, file);
    assert.match(labels.join('\n'), /Cấp yêu cầu 3/, file);
    assert.deepEqual(buttons.map(({ label }) => label), ['Mở giao diện Sự kiện'], file);
    await buttons[0].callback();
    assert.deepEqual(opened, [['eventWindow', true]], file);
    assert.equal(calls.length, 1, 'local navigation must not send an unsupported mutation');
  }
});

test('quick admin dock reacts to native checkout and dialog visibility and cleans up on unmount', async () => {
  const { $: state, G: createReactiveRoot, q: watchReactive, H: flushReactive } = await import('../src/game/core/client.js');
  const source = readFileSync(new URL('../src/components/ReactQuickAdminDock.jsx', import.meta.url), 'utf8');
  const start = source.indexOf('function canvasModalIsOpen()');
  const end = source.indexOf('export function ReactQuickAdminDock(');
  assert.ok(start >= 0 && end > start);
  const gameUi = state({ npc: null, dialog: null, windows: { inventory: false } });
  const changes = [];
  const context = { createReactiveRoot, watchReactive, gameUi };
  vm.runInNewContext(`${source.slice(start, end).replace(/^export /gm, '')}\nglobalThis.subscribe = subscribeToCanvasModal;`, context);
  const unmount = context.subscribe((open) => changes.push(open));
  await flushReactive();
  assert.equal(changes.at(-1), false);
  gameUi.windows.sepay = true;
  await flushReactive();
  assert.equal(changes.at(-1), true, 'checkout must hide the floating controls');
  gameUi.windows.sepay = false;
  await flushReactive();
  assert.equal(changes.at(-1), false, 'closing checkout restores the controls');
  for (const key of ['npc', 'dialog']) {
    gameUi[key] = { text: 'native modal' };
    await flushReactive();
    assert.equal(changes.at(-1), true, key);
    gameUi[key] = null;
    await flushReactive();
    assert.equal(changes.at(-1), false, key);
  }
  gameUi.windows.inventory = true;
  await flushReactive();
  assert.equal(changes.at(-1), true, 'other native windows receive the same protection');
  const count = changes.length;
  unmount();
  gameUi.windows.inventory = false;
  await flushReactive();
  assert.equal(changes.length, count, 'unmount removes the reactive subscription');
  assert.match(source, /if \(canvasModalOpen\) return null;/);
});
