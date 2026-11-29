import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = file => readFileSync(new URL(`../src/game/${file}`, import.meta.url), 'utf8');
const withoutModules = text => text.replace(/^import .*;\n/gm, '').replace(/^export \{.*\};\n?/gm, '');
const settle = () => new Promise(resolve => setImmediate(resolve));
const credentials = { userId: 'provider-user', verifyToken: 'provider-verify', accessToken: 'provider-access' };
const metadata = (extra = {}) => ({ username: 'local-user', gamota: true, gamotaReal: false, linkGift: false, ...extra });

function gateFixture({ on = false, account = 'local-user' } = {}) {
  const storage = new Map(), target = { sid: '', url: '' };
  const context = {
    e: value => value, t() {}, n: (key, value) => storage.set(key, value),
    r: key => storage.get(key) ?? null, i: key => storage.delete(key),
    a: target, o: { get: () => storage.get('tkl_gate'), clear: () => storage.delete('tkl_gate') },
    s: {}, c: { get: () => storage.get('tkl_token'), clear() {} }, l: Error, u() {},
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
  };
  vm.runInNewContext(withoutModules(source('screens/LoginAndServerGateScreen.js')) +
    '\nglobalThis.gate = { state: j, refresh: V, setAccountMetadata };', context);
  context.gate.state.on = on;
  context.gate.setAccountMetadata({ username: account });
  return context.gate;
}

function gamotaFixture({ gate = false, enabled = true, linkGift = false, linkResult, giftResult, sdkReady, preloadReady, bootReady, account = 'local-user' } = {}) {
  const gateState = gateFixture({ on: gate, account }), events = new Map(), documentEvents = new Map(), elements = new Map(), timers = [], calls = [], notices = [], tracking = [];
  const apiTarget = { sid: '', url: '' };
  let playerToken = `${Buffer.from(JSON.stringify({ aid: 7 })).toString('base64')}.signature`;
  let gateToken = 'gate-token', loggedIn = true, providerToken;
  const config = { enabled, pay: false, linkGift, servers: [], only: [], sdk: { publicId: 'fixture' } };
  const sdk = {
    accountLinkHelper: { handleLinkAccountLogic() {} }, handleQuickLogin() {},
    getUserInfo: () => ({ ...credentials, loginType: 'login_quick', userName: 'provider-name' }),
    isUserLoggedIn: () => loggedIn, setKeepLoginSession() {}, setAutoShowLoginDialog() {},
    init(value) { calls.push(['init', JSON.parse(value)]); }, logout() { calls.push(['sdk-logout']); loggedIn = false; },
    showLoginView() {
      calls.push(['login']);
      elements.set('gmogame-login', { style: { display: 'block' }, remove() { elements.delete('gmogame-login'); calls.push(['remove-login']); } });
    },
    autoShowLoginView() { calls.push(['auto-login']); },
    showUserInfoView() { calls.push(['profile']); }, showAccountLinkView() { calls.push(['provider-link']); },
    switchAccount() { calls.push(['switch']); }, loginQuick() { calls.push(['quick']); },
    setRoleWithRoleName(...args) { calls.push(['role', ...args]); },
  };
  const document = {
    querySelectorAll: selector => selector.includes('[id="gmogame-login"]') && elements.has('gmogame-login') ? [elements.get('gmogame-login')] : [],
    getElementById: id => elements.get(id) ?? null,
    addEventListener(name, callback) { documentEvents.set(name, [...documentEvents.get(name) ?? [], callback]); },
    createElement: () => ({ style: {}, after() {} }),
    head: { append(element) { if (element.onload) (sdkReady ?? Promise.resolve()).then(() => queueMicrotask(element.onload)); } },
  };
  const context = {
    e: value => value, t: { isNativePlatform: () => false }, n: (...args) => notices.push(args),
    r: () => 1, i: {}, a() {}, o: (...args) => tracking.push(args), s() {},
    ee: callback => (preloadReady ?? Promise.resolve()).then(callback),
    importBoot: async () => { calls.push(['boot-import']); await bootReady; return { switchAccount() { calls.push(['game-switch']); } }; },
    c: key => key, l: async () => 'US', u: { name: '' }, d: { screen: 'login' },
    apiTarget, f: { get: () => gateToken }, m: { get: () => playerToken }, h: class ApiError extends Error {},
    p: {
      gamotaConfig: async () => config,
      gamotaLink: async (...args) => { calls.push(['link', ...args]); return linkResult ?? { ok: true, account: metadata(), real: false }; },
      gamotaLinkGift: async (...args) => { calls.push(['gift', ...args]); return giftResult ?? { ok: true, khoa: 100 }; },
    },
    g: 'fixture-version', _: gateState.state, te(callback) { providerToken = callback; }, setAccountMetadata: gateState.setAccountMetadata,
    document, window: { GMOGameSDK: { getInstance: () => sdk }, addEventListener: (name, callback) => events.set(name, callback) },
    setTimeout: callback => timers.push(callback), MutationObserver: class { observe() {} }, getComputedStyle: () => ({ display: 'none' }),
    atob, console,
  };
  const moduleText = withoutModules(source('screens/gamota.js'));
  assert.equal((moduleText.match(/import\("\.\.\/shared\/boot\.v3\.js"\)/g) ?? []).length, 1, 'mock only the boot module import dependency');
  vm.runInNewContext(moduleText.replace('import("../shared/boot.v3.js")', 'importBoot()') +
    '\nglobalThis.gamota = { state: T, loadConfig: P, available: F, only: I, init: V, linked: K, identity: G, link: q, requestLink: J, quickLogin: U, setLoginCallback: W, profile: pe, claimGift: Y, role: Z, switchSdkAccount: ce, logoutSdk: le };', context);
  return { ...context.gamota, account: gateState.state, apiTarget, config, calls, notices, tracking, sdk,
    emit: (name, detail) => events.get(name)?.({ detail }),
    providerToken: () => providerToken(), flushTimers: () => { for (const callback of timers.splice(0)) callback(); },
    loginVisible: () => elements.has('gmogame-login'),
    clickFloat() {
      const event = { clientX: 0, clientY: 0, target: { closest: selector => selector === '#gmogame-float-btn-main' ? {} : null } };
      for (const name of ['pointerdown', 'click']) for (const callback of documentEvents.get(name) ?? []) callback(event);
    },
    setPlayerToken: value => { playerToken = value; }, setGateToken: value => { gateToken = value; },
    setLoggedIn: value => { loggedIn = value; },
  };
}

test('enabling Gamota preserves password and Google login unless the selected server explicitly requires it', async () => {
  const f = gamotaFixture();
  await f.loadConfig();
  const text = source('core/login.js');
  const start = text.indexOf('  get google() {'), end = text.indexOf('  async loginGamota()', start);
  assert(start >= 0 && end > start);
  const context = { Ie: f.only, Fe: f.available };
  vm.runInNewContext('globalThis.LoginChoices = class {' + text.slice(start, end) + '};', context);
  const login = Object.assign(new context.LoginChoices(), { quick: false, gId: 'google-client', gFail: false });
  assert.equal(login.gm, true);
  assert.equal(login.only, false);
  assert.equal(login.google, true);
  assert.equal(login.gmFirst, true);
  f.account.on = true;
  f.account.picked = 's1';
  f.account.list = [{ id: 's1', oldLogin: true }];
  assert.equal(login.only, false, 'gate servers retaining old login keep it');
  f.account.list[0].oldLogin = false;
  assert.equal(login.only, true, 'an explicit gate restriction is respected');
  delete f.account.list[0].oldLogin;
  assert.equal(login.only, false, 'missing metadata must not silently disable password login');
  f.state.only = ['s1'];
  assert.equal(login.only, true, 'the explicit only list is still supported');
});

test('disabled Gamota configuration stays disabled and never enables payments or gifts by default', async () => {
  const f = gamotaFixture({ enabled: false });
  await f.loadConfig();
  assert.equal(f.available(), false);
  assert.equal(f.state.pay, false);
  assert.equal(f.state.linkGift, false);
  assert.equal(await f.init(), null);
  assert.equal(f.calls.length, 0);
});

test('linking uses the current character bearer outside gate mode and the gate bearer only in gate mode', async () => {
  const storage = new Map([['tkl_gate', 'stale-gate'], ['tkl_token', 'player-token'], ['tkl_token:s1', 'selected-player']]);
  const requests = [], context = {
    e: value => value, t: { isNativePlatform: () => false }, n: value => String(value), r: () => false,
    i: (key, value) => storage.set(key, value), a: key => storage.get(key), o: key => storage.delete(key),
    AbortSignal, DOMException,
    fetch: async (url, options) => { requests.push({ url, options }); return { ok: true, status: 200, text: async () => '{}' }; },
  };
  vm.runInNewContext(withoutModules(source('network/api.js')) + '\nglobalThis.api = y; globalThis.target = c;', context);
  await context.api.gamotaLink(credentials);
  assert.equal(requests.at(-1).options.headers.authorization, 'Bearer player-token');
  context.target.sid = 's1';
  await context.api.gamotaLink(credentials, false);
  assert.equal(requests.at(-1).options.headers.authorization, 'Bearer selected-player');
  await context.api.gamotaLink(credentials, true);
  assert.equal(requests.at(-1).options.headers.authorization, 'Bearer stale-gate');
  assert.deepEqual(JSON.parse(requests.at(-1).options.body), credentials);
  await context.api.gamotaLinkGift('access', false);
  assert.equal(requests.at(-1).options.headers.authorization, 'Bearer selected-player');
  await context.api.gamota(credentials);
  assert.equal(requests.at(-1).options.headers.authorization, undefined, 'provider login remains public');
  assert.equal(requests.at(-1).url, '/api/gamota');
  storage.delete('tkl_token:s1');
  await context.api.gamotaLink(credentials, false);
  assert.equal(requests.at(-1).options.headers.authorization, undefined, 'a stale gate token cannot stand in for a missing player session');
});

test('gate refresh and standalone metadata hydration preserve linked identity separately from verified-real status', () => {
  const f = gateFixture();
  assert.equal(f.refresh({ gate: true, legacy: 's1', list: [{ id: 's1', url: 'https://s1.invalid', state: 'open', oldLogin: true }], account: metadata() }), true);
  assert.equal(f.state.on, true);
  assert.equal(f.state.account, 'local-user');
  assert.equal(f.state.picked, 's1');
  assert.equal(f.state.gamota, true);
  assert.equal(f.state.gamotaReal, false);
  assert.equal(f.state.linkGift, false);
  f.setAccountMetadata(null);
  assert.equal(f.state.account, '');
  assert.equal(f.state.gamota, false);
  assert.equal(f.state.gamotaReal, false);
});

test('login completion stores the returned token and hydrates account metadata in standalone and gate modes', async () => {
  const text = source('core/login.js'), start = text.indexOf('  async finish('), end = text.indexOf('  async submit()', start);
  assert(start >= 0 && end > start);
  for (const gate of [false, true]) {
    const f = gateFixture({ on: gate }), stored = [], returnedAccount = metadata();
    const context = {
      requestMobilePlayDisplay() {}, O: async () => {}, P: f.state,
      De: () => f.setAccountMetadata(null), ie: { set: token => stored.push(['gate', token]) },
      Ce: async () => f.refresh({ gate: true, legacy: 's1', list: [{ id: 's1', url: 'https://s1.invalid', state: 'open' }], account: returnedAccount }),
      Ee: () => '', Oe() {}, ae: { set: token => stored.push(['player', token]) },
      setAccountMetadata: f.setAccountMetadata, ne() {}, k: { error: '' }, qe: async () => {},
      oe: error => error.message, se: class ApiError extends Error {},
    };
    vm.runInNewContext('globalThis.Login = class {' + text.slice(start, end) + '};', context);
    const login = new context.Login();
    await login.finish(async () => ({ token: 'new-session', account: returnedAccount }));
    assert.deepEqual(stored, [[gate ? 'gate' : 'player', 'new-session']]);
    assert.equal(login.busy, false);
    assert.equal(login.error, '');
    assert.equal(f.state.account, 'local-user');
    assert.equal(f.state.gamota, true);
    assert.equal(f.state.gamotaReal, false);
  }
});

test('ordinary account refresh restores standalone linking state without replacing gate account metadata', async () => {
  const text = source('core/worldEntryBoot.js'), start = text.indexOf('async function O('), end = text.indexOf('\nasync function k()', start);
  assert(start >= 0 && end > start);
  for (const gate of [false, true]) {
    const f = gateFixture({ on: gate, account: gate ? 'gate-user' : '' });
    const context = {
      requestMobilePlayDisplay() {}, showOpeningNotice: async () => false,
      o: { geo: async () => {}, me: async () => ({ account: metadata(), character: null }) },
      s: { get: () => 'player-session' }, v() {}, g() {}, x: async () => false, y: f.state,
      a: {}, n: async () => ({}), t() {}, e() {}, r: async () => {},
      setAccountMetadata: f.setAccountMetadata,
    };
    vm.runInNewContext(text.slice(start, end) + '\nglobalThis.enter = O;', context);
    await context.enter({ enter: true });
    assert.equal(f.state.account, gate ? 'gate-user' : 'local-user');
    assert.equal(f.state.gamota, !gate);
    assert.equal(f.state.gamotaReal, false);
  }
});

test('link responses hydrate the linked account without inventing verified status or claiming rewards', async () => {
  for (const gate of [false, true]) {
    const f = gamotaFixture({ gate });
    await f.loadConfig();
    await f.link(credentials);
    assert.equal(f.calls.find(([type]) => type === 'link')[2], gate);
    assert.equal(f.account.gamota, true);
    assert.equal(f.account.gamotaReal, false);
    assert.equal(f.account.linkGift, false);
    assert.equal(f.linked(), true);
    assert.equal(f.identity(), true);
    await f.claimGift();
    await f.requestLink();
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'link').length, 1, 'linked accounts open their profile instead of linking again');
    assert(f.calls.some(([type]) => type === 'profile'));
    assert.equal(f.calls.filter(([type]) => type === 'gift').length, 0);
    assert(!f.notices.some(([message]) => message?.k === 'ui.gamota.giftSent'));
  }
});

test('a rejected link never claims linked or verified account state', async () => {
  const f = gamotaFixture({ linkResult: { ok: false } });
  await f.loadConfig();
  await f.link(credentials);
  assert.equal(f.account.gamota, false);
  assert.equal(f.account.gamotaReal, false);
  assert.equal(f.linked(), false);
  assert(f.notices.some(([, tone]) => tone === 'error'));
});

test('a late link response cannot overwrite another signed-in account', async () => {
  for (const gate of [false, true]) {
    let complete;
    const f = gamotaFixture({ gate, linkResult: new Promise(resolve => { complete = resolve; }) });
    await f.loadConfig();
    const pending = f.link(credentials);
    if (gate) f.setGateToken('another-gate-session');
    else f.setPlayerToken('another-player-session');
    complete({ ok: true, account: metadata(), real: false });
    assert.equal(await pending, false);
    assert.equal(f.account.gamota, false);
    assert.equal(f.notices.length, 0);
  }
});

const switchContext = [
  ['account', f => { f.account.account = 'another-user'; }],
  ['selected server', f => { f.account.picked = 'another-server'; }],
  ['API server', f => { f.apiTarget.sid = 'another-server'; }],
  ['API origin', f => { f.apiTarget.url = 'https://another.invalid'; }],
  ['login mode', f => { f.account.on = !f.account.on; }],
];

test('deferred SDK login initialization cannot reopen a stale prompt or send a link for another context', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) for (const action of ['requestLink', 'quickLogin']) {
    let ready;
    const f = gamotaFixture({ gate, sdkReady: new Promise(resolve => { ready = resolve; }) });
    const pending = f[action](() => assert.fail(`${label}: stale quick-login callback`));
    await settle();
    change(f);
    ready();
    await pending;
    await settle();
    assert(!f.calls.some(([type]) => ['login', 'switch', 'quick'].includes(type)), `${label}: no stale prompt`);
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'link').length, 0, `${label}: no wrong-account link`);
    assert.equal(f.notices.length, 0, `${label}: no stale notice`);
  }
});

test('an already-open SDK prompt cannot link a replacement account after its context changes', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) {
    const f = gamotaFixture({ gate });
    await f.requestLink();
    assert(f.calls.some(([type]) => type === 'switch'), `${label}: prompt started in the original session`);
    change(f);
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'link').length, 0, `${label}: no wrong-account link`);
    assert.equal(f.account.gamota, false, label);
    assert.equal(f.notices.length, 0, label);
  }
});

test('paired stale SDK events cannot bypass a cleared login callback and link a replacement context', async () => {
  for (const gate of [false, true]) for (const [label, change] of [...switchContext,
    ['current bearer', f => { if (gate) f.setGateToken('replacement-gate'); else f.setPlayerToken('replacement-player'); }],
  ]) for (const clearCallback of [false, true]) {
    const f = gamotaFixture({ gate });
    await f.requestLink();
    change(f);
    if (clearCallback) f.setLoginCallback(null);
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    f.emit('gmogame-sdk-ui-on-account-link-success');
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'link').length, 0, `${label}: no wrong-context link`);
    assert.equal(f.account.gamota, false, `${label}: no linked state mutation`);
    assert.equal(f.notices.length, 0, `${label}: no stale notice`);
    assert.equal(f.tracking.length, 0, `${label}: no stale tracking`);
    assert.equal(f.sdk.isUserLoggedIn(), true, `${label}: no stale SDK logout`);
  }
});

test('SDK account-link completion cannot reuse credentials captured before a context switch', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) {
    const f = gamotaFixture({ gate });
    await f.init();
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    change(f);
    f.emit('gmogame-sdk-ui-on-account-link-success');
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'link').length, 0, label);
    assert.equal(f.account.gamota, false, label);
    assert.equal(f.notices.length, 0, label);
  }
});

test('current SDK account-link events retain standalone and gate bearer selection', async () => {
  for (const gate of [false, true]) {
    const f = gamotaFixture({ gate });
    await f.init();
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    f.emit('gmogame-sdk-ui-on-account-link-success');
    await settle();
    const links = f.calls.filter(([type]) => type === 'link');
    assert.equal(links.length, 1);
    assert.equal(links[0][2], gate);
    assert.equal(f.account.gamota, true);
    assert.equal(f.account.gamotaReal, false);
    assert.equal(f.account.linkGift, false);
  }
});

test('explicit SDK login and profile actions work after changing the game account', async () => {
  for (const gate of [false, true]) for (const action of ['requestLink', 'quickLogin', 'profile', 'float', 'sdk-quick']) {
    const f = gamotaFixture({ gate, linkResult: { ok: true, account: metadata({ username: 'replacement-user' }) } });
    await f.init();
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    f.account.account = 'replacement-user';
    if (gate) f.setGateToken('replacement-gate');
    else f.setPlayerToken('replacement-player');
    let delivered;
    if (action === 'float') f.clickFloat();
    else if (action === 'sdk-quick') f.sdk.handleQuickLogin();
    else await f[action](value => { delivered = value; });
    await settle();
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    f.emit('gmogame-sdk-ui-on-account-link-success');
    await settle();
    assert(f.calls.some(([type]) => type === 'link'), `${action}: current account link`);
    assert.equal(f.calls.find(([type]) => type === 'link')[2], gate, action);
    assert.equal(f.account.account, 'replacement-user', action);
    assert.equal(f.account.gamota, true, action);
    if (action === 'quickLogin') assert.equal(delivered.userId, credentials.userId);
    if (action === 'profile' || action === 'float') assert(f.calls.some(([type]) => type === 'profile'), action);
    if (action === 'sdk-quick') assert(f.calls.some(([type]) => type === 'auto-login'), action);
  }
});

test('deferred SDK profiles cannot open for a replacement account or server', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) {
    let ready;
    const f = gamotaFixture({ gate, sdkReady: new Promise(resolve => { ready = resolve; }) });
    f.account.gamota = true;
    f.profile();
    await settle();
    change(f);
    ready();
    await settle();
    assert(!f.calls.some(([type]) => ['profile', 'login', 'switch'].includes(type)), `${label}: no stale profile`);
    assert.equal(f.notices.length, 0, label);
  }
});

test('current SDK quick-login callbacks still deliver verified provider credentials', async () => {
  const f = gamotaFixture();
  f.setLoggedIn(false);
  let delivered;
  assert.equal(await f.quickLogin(value => { delivered = value; }), '');
  assert(f.calls.some(([type]) => type === 'quick'));
  f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
  assert.equal(delivered.userId, credentials.userId);
  assert.equal(delivered.verifyToken, credentials.verifyToken);
  assert.equal(delivered.accessToken, credentials.accessToken);
});

test('queued guest logout prompts cannot reopen after their account context changes', async () => {
  for (const gate of [false, true]) for (const [label, change] of [...switchContext,
    ['current bearer', f => { if (gate) f.setGateToken('replacement-gate'); else f.setPlayerToken('replacement-player'); }],
  ]) {
    const f = gamotaFixture({ gate });
    await f.requestLink();
    assert(f.calls.some(([type]) => type === 'switch'), label);
    f.setLoggedIn(false);
    f.emit('gmogame-sdk-ui-on-user-logout');
    change(f);
    f.flushTimers();
    assert.equal(f.calls.filter(([type]) => type === 'login').length, 0, label);
  }
});

test('a queued guest logout cannot reopen over a newer login flow in the same account context', async () => {
  for (const gate of [false, true]) {
    const f = gamotaFixture({ gate });
    await f.requestLink();
    f.setLoggedIn(false);
    f.emit('gmogame-sdk-ui-on-user-logout');
    await f.requestLink();
    assert.equal(f.calls.filter(([type]) => type === 'login').length, 1);
    f.flushTimers();
    assert.equal(f.calls.filter(([type]) => type === 'login').length, 1);
    assert.equal(f.loginVisible(), true);
  }
});

test('provider logout stops before a delayed boot import when its context changes', async () => {
  for (const gate of [false, true]) for (const [label, change] of [...switchContext,
    ['current bearer', f => { if (gate) f.setGateToken('replacement-gate'); else f.setPlayerToken('replacement-player'); }],
  ]) {
    let ready;
    const f = gamotaFixture({ gate, account: 'gm_provider', preloadReady: new Promise(resolve => { ready = resolve; }) });
    await f.init();
    f.setLoggedIn(false);
    f.emit('gmogame-sdk-ui-on-user-logout');
    change(f);
    ready();
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'boot-import').length, 0, label);
    assert.equal(f.calls.filter(([type]) => type === 'game-switch').length, 0, label);
  }
});

test('provider logout stops after a delayed boot import when its context changes', async () => {
  for (const gate of [false, true]) for (const [label, change] of [...switchContext,
    ['current bearer', f => { if (gate) f.setGateToken('replacement-gate'); else f.setPlayerToken('replacement-player'); }],
  ]) {
    let ready;
    const f = gamotaFixture({ gate, account: 'gm_provider', bootReady: new Promise(resolve => { ready = resolve; }) });
    await f.init();
    f.setLoggedIn(false);
    f.emit('gmogame-sdk-ui-on-user-logout');
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'boot-import').length, 1, label);
    change(f);
    ready();
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'game-switch').length, 0, label);
  }
});

test('current guest logout prompts still complete a link in standalone and gate modes', async () => {
  for (const gate of [false, true]) {
    const f = gamotaFixture({ gate });
    await f.requestLink();
    f.setLoggedIn(false);
    f.emit('gmogame-sdk-ui-on-user-logout');
    f.flushTimers();
    assert.equal(f.loginVisible(), true);
    f.setLoggedIn(true);
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'link').length, 1);
    assert.equal(f.calls.find(([type]) => type === 'link')[2], gate);
    assert.equal(f.account.gamota, true);
    f.flushTimers();
    assert.equal(f.loginVisible(), false);
  }
});

test('provider logout uses the current session after login legitimately changes the game account and bearer', async () => {
  for (const gate of [false, true]) {
    const f = gamotaFixture({ gate, account: '' });
    await f.quickLogin(() => {
      f.account.account = 'gm_provider';
      if (gate) f.setGateToken('provider-gate');
      else f.setPlayerToken('provider-player');
    });
    assert.equal(f.loginVisible(), true);
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    assert.equal(f.account.account, 'gm_provider');
    f.flushTimers();
    assert.equal(f.loginVisible(), false, 'the successful login still closes its own prompt');
    f.setLoggedIn(false);
    f.emit('gmogame-sdk-ui-on-user-logout');
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'boot-import').length, 1);
    assert.equal(f.calls.filter(([type]) => type === 'game-switch').length, 1);
  }
});

test('deferred SDK account switching and logout cannot affect a replacement context', async () => {
  for (const gate of [false, true]) for (const [label, change] of [...switchContext,
    ['current bearer', f => { if (gate) f.setGateToken('replacement-gate'); else f.setPlayerToken('replacement-player'); }],
  ]) for (const action of ['switchSdkAccount', 'logoutSdk']) {
    let ready;
    const f = gamotaFixture({ gate, sdkReady: new Promise(resolve => { ready = resolve; }) });
    f.account.gamota = true;
    const initialized = f.init();
    await settle();
    const pending = f[action]();
    change(f);
    ready();
    await initialized;
    await pending;
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'switch' || type === 'sdk-logout').length, 0, `${action}: ${label}`);
  }
});

test('current deferred SDK account switching and logout still reach the provider', async () => {
  for (const gate of [false, true]) for (const action of ['switchSdkAccount', 'logoutSdk']) {
    let ready;
    const f = gamotaFixture({ gate, sdkReady: new Promise(resolve => { ready = resolve; }) });
    f.account.gamota = true;
    const initialized = f.init();
    await settle();
    const pending = f[action]();
    ready();
    await initialized;
    await pending;
    await settle();
    assert.equal(f.calls.filter(([type]) => type === (action === 'switchSdkAccount' ? 'switch' : 'sdk-logout')).length, 1, action);
  }
});

test('a deferred provider token getter cannot return credentials for a replacement context', async () => {
  for (const gate of [false, true]) for (const account of ['local-user', 'gm_provider']) for (const [label, change] of [...switchContext,
    ['current bearer', f => { if (gate) f.setGateToken('replacement-gate'); else f.setPlayerToken('replacement-player'); }],
  ]) {
    let ready;
    const f = gamotaFixture({ gate, account, sdkReady: new Promise(resolve => { ready = resolve; }) });
    const initialized = f.init();
    await settle();
    const pending = f.providerToken();
    change(f);
    ready();
    await initialized;
    assert.equal(await pending, undefined, `${account}: ${label}`);
  }
});

test('the current provider token getter still returns the initialized provider credential', async () => {
  for (const gate of [false, true]) for (const account of ['local-user', 'gm_provider']) {
    let ready;
    const f = gamotaFixture({ gate, account, sdkReady: new Promise(resolve => { ready = resolve; }) });
    const initialized = f.init();
    await settle();
    const pending = f.providerToken();
    ready();
    await initialized;
    assert.equal(await pending, credentials.accessToken, account);
  }
});

test('a queued login-success cleanup cannot remove a newer explicitly opened SDK prompt', async () => {
  for (const gate of [false, true]) for (const [label, change] of [['same account context', () => {}], ...switchContext]) {
    const f = gamotaFixture({ gate });
    await f.init();
    f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
    change(f);
    f.setLoggedIn(false);
    await f.requestLink();
    assert.equal(f.loginVisible(), true, label);
    f.flushTimers();
    assert.equal(f.loginVisible(), true, `${label}: the new prompt remains open`);
    assert.equal(f.state.dialog, true, label);
  }
});

test('late SDK initialization cannot hydrate provider metadata into a replacement context', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) {
    let ready;
    const f = gamotaFixture({ gate, sdkReady: new Promise(resolve => { ready = resolve; }) });
    const pending = f.init();
    await settle();
    change(f);
    ready();
    await pending;
    assert.equal(f.state.guest, false, label);
    assert.equal(f.state.name, '', label);
  }
});

test('late link success and failure ignore identity and server changes even with unchanged bearers', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) for (const ok of [false, true]) {
    let complete;
    const f = gamotaFixture({ gate, linkResult: new Promise(resolve => { complete = resolve; }) });
    await f.init();
    const pending = f.link(credentials);
    change(f);
    complete({ ok, account: metadata(), real: false });
    assert.equal(await pending, false, `${label}: stale link result`);
    await settle();
    assert.equal(f.account.gamota, false, `${label}: no linked state mutation`);
    assert.equal(f.notices.length, 0, `${label}: no stale notice`);
    assert.equal(f.tracking.length, 0, `${label}: no stale tracking`);
    assert.equal(f.sdk.isUserLoggedIn(), true, `${label}: no SDK logout`);
  }
});

test('a delayed SDK initialization cannot log out a replacement account after a failed link', async () => {
  let ready;
  const f = gamotaFixture({ sdkReady: new Promise(resolve => { ready = resolve; }), linkResult: { ok: false } });
  const initialized = f.init();
  await settle();
  assert.equal(await f.link(credentials), false);
  f.account.account = 'replacement-user';
  ready();
  await initialized;
  await settle();
  assert.equal(f.sdk.isUserLoggedIn(), true);
});

test('late gift results cannot mutate or notify a replacement account or server', async () => {
  for (const gate of [false, true]) for (const [label, change] of switchContext) for (const fail of [false, true]) {
    let complete, reject;
    const giftResult = new Promise((resolve, fail) => { complete = resolve; reject = fail; });
    const f = gamotaFixture({ gate, linkGift: true, giftResult });
    await f.init();
    const pending = f.claimGift();
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'gift').length, 1, label);
    change(f);
    if (fail) reject(new Error('late provider failure'));
    else complete({ ok: true, khoa: 100 });
    await pending;
    assert.equal(f.account.linkGift, false, `${label}: no stale gift state`);
    assert.equal(f.notices.length, 0, `${label}: no stale gift notice`);
  }
});

test('gift requests stop if their account changes while the SDK is initializing', async () => {
  let ready;
  const f = gamotaFixture({ gate: true, linkGift: true, sdkReady: new Promise(resolve => { ready = resolve; }) });
  const pending = f.claimGift();
  await settle();
  f.account.account = 'replacement-user';
  ready();
  await pending;
  assert.equal(f.calls.filter(([type]) => type === 'gift').length, 0);
  assert.equal(f.notices.length, 0);
});

test('deferred role setup ignores changed identities, servers, player sessions, and home state', async () => {
  const changes = [...switchContext,
    ['player session', f => { f.setPlayerToken(`${Buffer.from(JSON.stringify({ aid: 8 })).toString('base64')}.signature`); }],
    ['home state', f => { f.account.xinfo.home = true; }],
  ];
  for (const [label, change] of changes) {
    const f = gamotaFixture({ gate: true, linkGift: true });
    f.account.picked = 's1';
    f.account.list = [{ id: 's1', name: 'S1' }];
    f.account.gamotaReal = true;
    f.role('Role');
    change(f);
    await settle();
    assert.equal(f.calls.filter(([type]) => type === 'role').length, 0, label);
    assert.equal(f.calls.filter(([type]) => type === 'gift').length, 0, label);
    assert.equal(f.notices.length, 0, label);
  }
});

test('a linked account does not open a provider profile after failed reauthentication', async () => {
  const f = gamotaFixture({ linkResult: { ok: false } });
  f.account.gamota = true;
  await f.init();
  f.setLoggedIn(false);
  await f.requestLink();
  await settle();
  f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
  await settle();
  assert(f.calls.some(([type]) => type === 'link'));
  assert(!f.calls.some(([type]) => type === 'profile'));
});

test('gate account-link events work before character login and role setup never auto-claims a disabled gift', async () => {
  const f = gamotaFixture({ gate: true });
  f.account.picked = 's1';
  f.account.list = [{ id: 's1', name: 'S1', oldLogin: true }];
  f.setPlayerToken(null);
  await f.init();
  f.emit('gmogame-sdk-ui-on-user-login-success', credentials);
  f.emit('gmogame-sdk-ui-on-account-link-success');
  await settle();
  assert.equal(f.calls.filter(([type]) => type === 'link').length, 1);
  assert.equal(f.calls.find(([type]) => type === 'link')[2], true);
  assert.equal(f.account.gamota, true);
  assert.equal(f.account.gamotaReal, false);
  f.setPlayerToken(`${Buffer.from(JSON.stringify({ aid: 7 })).toString('base64')}.signature`);
  f.account.gamotaReal = true;
  f.role('Role');
  await settle();
  assert(f.calls.some(([type]) => type === 'role'));
  assert.equal(f.calls.filter(([type]) => type === 'gift').length, 0);
});

test('disabled gifts hide the reward entry and nudge even for eligible gate accounts', () => {
  const text = source('network/net.js'), start = text.indexOf('function Al(e2) {'), end = text.indexOf('\n  let t2 = Sl[e2];', start);
  assert(start >= 0 && end > start);
  const context = { kl: () => false, A: { on: true, account: 'local-user', linkGift: false }, fs: { linkGift: false }, ls: () => false };
  vm.runInNewContext(text.slice(start, end) + '\n}\nglobalThis.visible = Al;', context);
  assert.equal(context.visible('gamotaLink'), false);
  context.fs.linkGift = true;
  assert.equal(context.visible('gamotaLink'), true);
  const nudge = source('windows/GamotaNudge.js'), nudgeStart = nudge.indexOf('function k(e2) {'), nudgeEnd = nudge.indexOf('\nfunction A()', nudgeStart);
  const nudgeContext = { D: { open: false }, O: false, h: { linkGift: false } };
  vm.runInNewContext(nudge.slice(nudgeStart, nudgeEnd) + '\nglobalThis.nudge = k;', nudgeContext);
  nudgeContext.nudge(() => assert.fail('disabled gifts cannot schedule a nudge'));
  assert.equal(nudgeContext.D.open, false);
});

test('the link modal has a neutral action and no promised reward when linkGift is false', async () => {
  const nodes = [], calls = [];
  class Node {
    constructor(root, layout = {}, config = {}, value) { this.root = root; this.lay = layout; this.config = config; this.text = value; this.children = []; nodes.push(this); }
    add(node) { this.children.push(node); return node; }
    set(config) { Object.assign(this.config, config); }
    wrapTo() {}
  }
  class Button extends Node { constructor(root, layout, config, callback) { super(root, layout, config); this.callback = callback; } }
  class Modal {
    constructor(scene, config) { this.config = config; this.root = { fs: () => 14, dirty() {} }; this.body = { content: new Node(this.root) }; this.foot = new Node(this.root); this.panel = { lay: { w: 420 } }; }
    setTitle(value) { this.config.title = value; }
    show() {} destroy() {}
  }
  const context = {
    e: callback => callback(), t: key => key, n: { short: false }, r: { account: 'local-user' },
    i: async () => calls.push('link'), a: async () => calls.push('gift'), gamotaConfig: { linkGift: false },
    o() {}, s: { windows: { gamotaLink: true } }, c: () => true, l: Node, u: {},
    d: callback => { callback(); return () => {}; }, f: Button, p: Node, m() { assert.fail('no reward formatting'); },
    h: class { constructor() { assert.fail('no reward promise'); } }, g: Modal,
  };
  vm.runInNewContext(withoutModules(source('windows/GamotaLink.js')) + '\nglobalThis.make = _;', context);
  context.make({ scale: { on() {}, off() {} } });
  const button = nodes.find(node => node instanceof Button);
  assert.equal(button.config.text, 'ui.settings.gamotaLink');
  assert(nodes.some(node => node.text === 'ui.settings.gamotaLinkSub'));
  assert(!nodes.some(node => node.text === 'ui.gamota.linkBody'));
  button.callback();
  await settle();
  assert.deepEqual(calls, ['link']);
});
