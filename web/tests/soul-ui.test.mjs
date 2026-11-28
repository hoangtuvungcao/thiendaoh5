import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

function fixture() {
  const intervals = new Map(), events = [], opened = [];
  let next = 0;
  const context = {
    window: { dispatchEvent(event) { events.push(event.type); } },
    Event: class Event { constructor(type) { this.type = type; } },
    setInterval(fn) { intervals.set(++next, fn); return next; },
    clearInterval(id) { intervals.delete(id); },
    Promise,
    open(id, show) { opened.push([id, show]); },
  };
  const source = readFileSync(new URL('../src/game/plugins/soulPkUi.js', import.meta.url), 'utf8')
    .replace('export function installSoulPkUi', 'function installSoulPkUi')
    .replaceAll('import("../core/windowManagerStore.js")', 'Promise.resolve({ d: open })');
  vm.runInNewContext(`${source}; globalThis.install = installSoulPkUi;`, context);
  function room() {
    const messages = new Map(), sent = [];
    let leave;
    return {
      sent, onMessage(name, callback) { messages.set(name, callback); },
      onLeave(callback) { leave = callback; },
      send(...args) { sent.push(args); },
      receive(info) { messages.get('soulInfo')(info); },
      leave() { leave(); },
    };
  }
  return { context, intervals, opened, events, room, install: context.install };
}

test('Soul requests current state on join and opens each real hold transition once', async () => {
  const f = fixture(), room = f.room();
  f.install(room);
  assert.deepEqual(room.sent[0], ['soulInfo']);
  room.receive({ enabled: true, at: 1000, wait: { id: '2:marker', until: 31000 }, markers: [] });
  await Promise.resolve();
  assert.deepEqual(f.opened, [['soul', true]]);
  room.receive({ enabled: true, at: 2000, wait: { id: '2:marker', until: 31000 }, markers: [] });
  await Promise.resolve();
  assert.equal(f.opened.length, 1, 'polling cannot keep reopening a manually closed window');
  room.receive({ enabled: true, at: 6000, jail: { id: '2:marker', until: 126000 }, markers: [] });
  await Promise.resolve();
  assert.deepEqual(f.opened[1], ['soul', true]);
  [...f.intervals.values()][0]();
  assert.equal(room.sent.length, 2);
});

test('travel/leave clears polling and old room state cannot reopen or command the new room', async () => {
  const f = fixture(), old = f.room(), current = f.room();
  f.install(old);
  old.receive({ enabled: true, at: 1000, wait: { id: '2:old' }, markers: [] });
  f.install(current);
  old.receive({ enabled: true, at: 2000, jail: { id: '2:old' }, markers: [] });
  await Promise.resolve();
  assert.equal(f.opened.length, 0);
  old.leave();
  await Promise.resolve();
  f.context.window.__tklSoulCommand('soulCapture', { id: '3:new' });
  assert.equal(current.sent.at(-1)[0], 'soulCapture');
  current.leave();
  await Promise.resolve();
  assert.equal(f.intervals.size, 0);
  assert.deepEqual(f.opened.at(-1), ['soul', false]);
  assert.equal(f.context.window.__tklSoulInfo.karma, 0);
});
