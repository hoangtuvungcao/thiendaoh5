import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/plugins/testCalendar.js', import.meta.url), 'utf8')
  .replace('export async function', 'async function')
  .replaceAll('import(', 'importModule(')
  .replace('await refreshTestCalendar();', 'globalThis.refreshTestCalendar = refreshTestCalendar;\nawait refreshTestCalendar();');
const flush = () => new Promise(resolve => setImmediate(resolve));

function fixture(fetch) {
  const timeouts = new Map(), intervals = [], listeners = new Map(), requests = [], events = [], imports = [];
  const profession = { id: 'profession', from: 'old', to: 'old' };
  const rewardEvent = { id: 'festival', prize: { coins: 1 } };
  const activity = { id: 'activity', prize: { coins: 2 } };
  const opening = { upTo: 0 }, legacyOpening = { upTo: 0 };
  const modules = {
    '../network/api.v2.js': { a: { url: 'https://calendar.invalid' } },
    '../data/tongVan.js': { ao: [profession] },
    '../data/maps.v3.js': { Qi: opening },
    '../data/maps.v4.js': { Xi: legacyOpening },
    '../data/tongVan.v4.js': { $a: [rewardEvent] },
    '../data/liveContent.v4.js': { G: () => ({ events: [activity] }) },
  };
  let nextTimer = 0;
  const context = {
    AbortController, structuredClone, Event, document: { hidden: false },
    fetch: (url, options) => {
      requests.push({ url, options });
      return fetch(url, options);
    },
    importModule: async path => {
      imports.push(path);
      assert.ok(Object.hasOwn(modules, path), `unexpected import: ${path}`);
      return modules[path];
    },
    setTimeout(callback, delay) {
      const id = ++nextTimer;
      timeouts.set(id, { callback, delay });
      return id;
    },
    clearTimeout(id) { timeouts.delete(id); },
    setInterval(callback, delay) { intervals.push({ callback, delay }); },
    window: {
      addEventListener(type, callback) { listeners.set(type, callback); },
      dispatchEvent(event) { events.push(event.type); },
    },
  };
  const boot = vm.runInNewContext(`(async () => { ${source}\n })()`, context);
  return {
    context, boot, requests, timeouts, intervals, listeners, events, imports,
    profession, rewardEvent, activity, opening, legacyOpening,
    refresh: () => context.refreshTestCalendar(),
    expire() {
      assert.equal(timeouts.size, 1);
      const [id, timer] = timeouts.entries().next().value;
      assert.equal(timer.delay, 3000);
      timeouts.delete(id);
      timer.callback();
    },
  };
}

function calendar(overrides = {}) {
  return {
    professionCalendar: [{ id: 'profession', from: 'new', to: 'later' }],
    windows: { festival: { from: 100, to: 200 } },
    realmOpening: { full: true },
    rewards: { 'event:festival/prize.coins': 9, 'activity:activity/prize.coins': 7 },
    ...overrides,
  };
}
const response = data => ({ ok: true, json: async () => data });

test('a never-settling fetch releases initial boot at the deadline, aborts, and permits a retry', async () => {
  const f = fixture(() => new Promise(() => {}));
  let booted = false;
  f.boot.then(() => { booted = true; });
  await flush();
  const concurrent = f.refresh();
  await flush();
  assert.equal(f.requests.length, 1, 'concurrent refreshes share the active request');
  assert.equal(booted, false);
  assert.equal(f.requests[0].url, 'https://calendar.invalid/api/test-calendar');
  assert.equal(f.requests[0].options.cache, 'no-store');
  assert.equal(f.requests[0].options.signal.aborted, false);
  f.expire();
  await Promise.all([f.boot, concurrent]);
  assert.equal(booted, true);
  assert.equal(f.requests[0].options.signal.aborted, true);
  assert.equal(f.timeouts.size, 0);
  assert.deepEqual(f.events, []);
  const retry = f.refresh();
  await flush();
  assert.equal(f.requests.length, 2);
  assert.equal(f.requests[1].options.signal.aborted, false, 'a retry uses a fresh controller');
  f.expire();
  await retry;
});

test('a successful calendar preserves updates, restores removed rewards, and clears every deadline', async () => {
  let data = calendar();
  const f = fixture(async () => response(data));
  await f.boot;
  assert.equal(f.timeouts.size, 0);
  assert.equal(f.requests[0].options.signal.aborted, false);
  assert.deepEqual(f.profession, { id: 'profession', from: 'new', to: 'later' });
  assert.equal(f.opening.upTo, 10);
  assert.equal(f.legacyOpening.upTo, 10);
  assert.equal(f.context.__tklFullTest, true);
  assert.equal(JSON.stringify(f.context.__tklTestActivityWindows), JSON.stringify(data.windows));
  assert.equal(f.rewardEvent.prize.coins, 9);
  assert.equal(f.activity.prize.coins, 7);
  assert.deepEqual(f.events, ['tkl-test-calendar-updated']);
  await f.refresh();
  assert.deepEqual(f.events, ['tkl-test-calendar-updated'], 'an unchanged snapshot does not emit twice');
  data = calendar({ rewards: {}, realmOpening: { full: false } });
  await f.refresh();
  assert.equal(f.rewardEvent.prize.coins, 1);
  assert.equal(f.activity.prize.coins, 2);
  assert.equal(f.opening.upTo, 0);
  assert.equal(f.legacyOpening.upTo, 0);
  assert.equal(f.context.__tklFullTest, false);
  assert.equal(f.timeouts.size, 0);
});

test('a stalled response body also expires and cannot apply a late calendar', async () => {
  let resolveBody;
  const f = fixture(async () => ({ ok: true, json: () => new Promise(resolve => { resolveBody = resolve; }) }));
  await flush();
  f.expire();
  await f.boot;
  assert.equal(f.requests[0].options.signal.aborted, true);
  assert.equal(f.timeouts.size, 0);
  resolveBody(calendar());
  await flush();
  assert.equal(f.profession.from, 'old');
  assert.deepEqual(f.events, []);
});

test('non-OK responses preserve the existing early return and clear the abort deadline', async () => {
  let parsed = false;
  const f = fixture(async () => ({ ok: false, json() { parsed = true; } }));
  await f.boot;
  assert.equal(parsed, false);
  assert.equal(f.timeouts.size, 0);
  assert.equal(f.requests[0].options.signal.aborted, false);
  assert.deepEqual(f.imports, ['../network/api.v2.js']);
  assert.deepEqual(f.events, []);
});

test('fetch and body failures clear the active request and deadline before a successful retry', async () => {
  let attempt = 0;
  const f = fixture(async () => {
    attempt++;
    if (attempt === 1) throw new Error('offline');
    if (attempt === 2) return { ok: true, json: async () => { throw new Error('invalid JSON'); } };
    return response(calendar());
  });
  await f.boot;
  assert.equal(f.timeouts.size, 0);
  await f.refresh();
  assert.equal(f.timeouts.size, 0);
  await f.refresh();
  assert.equal(f.timeouts.size, 0);
  assert.equal(f.requests.length, 3);
  assert.deepEqual(f.events, ['tkl-test-calendar-updated']);
  assert.ok(f.requests.every(request => !request.options.signal.aborted));
});

test('the 15-second visible-tab retry and focus refresh keep their existing behavior', async () => {
  const f = fixture(async () => ({ ok: false }));
  await f.boot;
  assert.equal(f.intervals.length, 1);
  assert.equal(f.intervals[0].delay, 15000);
  f.context.document.hidden = true;
  f.intervals[0].callback();
  await flush();
  assert.equal(f.requests.length, 1, 'hidden tabs do not perform periodic refreshes');
  f.context.document.hidden = false;
  f.intervals[0].callback();
  await flush();
  assert.equal(f.requests.length, 2);
  f.context.document.hidden = true;
  await f.listeners.get('focus')();
  assert.equal(f.requests.length, 3, 'focus still requests a refresh independently of the periodic visibility guard');
  assert.equal(f.timeouts.size, 0);
});
