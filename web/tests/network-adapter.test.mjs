import assert from 'node:assert/strict';
import test from 'node:test';
import { t as Client } from '../src/game/network/colyseus.js';

const sockets = [];
class FakeWebSocket {
  static OPEN = 1;
  static CONNECTING = 0;
  constructor(url) {
    this.url = url;
    this.readyState = FakeWebSocket.CONNECTING;
    this.listeners = new Map();
    this.sent = [];
    sockets.push(this);
    queueMicrotask(() => {
      this.readyState = FakeWebSocket.OPEN;
      this.emit('open', {});
      this.emit('message', { data: JSON.stringify({
        _op: 'welcome', sessionId: 'audit-session', roomId: 'audit-room',
        state: { players: {}, monsters: {}, zones: {} },
      }) });
    });
  }
  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) ?? [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }
  emit(type, event) {
    for (const listener of this.listeners.get(type) ?? []) listener(event);
  }
  send(payload) { this.sent.push(JSON.parse(payload)); }
  close(code = 1000, reason = '') {
    this.readyState = 3;
    this.emit('close', { code, reason });
  }
}

test('battlefield side and military rank survive sparse patches and clear on departure', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const socket = sockets.at(-1);
  const patch = (player) => socket.emit('message', { data: JSON.stringify({
    _op: 'patch', players: { soldier: player },
  }) });
  patch({ name: 'Chiến sĩ', ws: 1, side: 1, wr: 3, x: 45, y: 28 });
  const soldier = room.state.players.get('soldier');
  assert.equal(soldier.side, 1);
  assert.equal(soldier.ws, 1);
  assert.equal(soldier.wr, 3);
  patch({ x: 46 });
  assert.equal(room.state.players.get('soldier'), soldier);
  assert.equal(soldier.side, 1);
  assert.equal(soldier.ws, 1);
  assert.equal(soldier.wr, 3);
  patch({ ws: 2, side: 2, wr: 4 });
  assert.equal(soldier.side, 2);
  assert.equal(soldier.ws, 2);
  assert.equal(soldier.wr, 4);
  patch({ ws: 0, side: null, wr: null });
  assert.equal(soldier.side, 0);
  assert.equal(soldier.ws, 0);
  assert.equal(soldier.wr, 0);
  await room.leave();
});

test('ping waits for the server pong and reports measured elapsed time', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const socket = sockets.at(-1);
  let measured;
  room.ping((ms) => { measured = ms; });
  const ping = socket.sent.at(-1);
  assert.deepEqual(ping, { _op: 'msg', type: 'ping', data: { localPing: ping.data.localPing, seq: 1 } });
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(measured, undefined, 'a local timer must not fabricate pong');
  await new Promise((resolve) => setTimeout(resolve, 8));
  socket.emit('message', { data: JSON.stringify({ _op: 'msg', type: 'pong', data: ping.data }) });
  assert.ok(Number.isFinite(measured));
  assert.ok(measured >= 8, `expected measured delay, got ${measured}`);
});

test('abnormal socket close signals drop for outer rejoin and then leave once', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const events = [];
  room.onDrop(() => events.push('drop'));
  room.onLeave(() => events.push('leave'));
  sockets.at(-1).close(1006, 'silent server');
  assert.deepEqual(events, ['drop', 'leave']);
});

test('consented leave does not signal a transport drop', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const events = [];
  room.onDrop(() => events.push('drop'));
  room.onLeave(() => events.push('leave'));
  await room.leave();
  assert.deepEqual(events, ['leave']);
});

test('a ping expires without invoking its callback, even if a late pong arrives', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const socket = sockets.at(-1);
  let callbacks = 0;
  room.ping(() => { callbacks++; });
  const ping = socket.sent.at(-1);

  await new Promise((resolve) => setTimeout(resolve, 3_010));
  socket.emit('message', { data: JSON.stringify({ _op: 'msg', type: 'pong', data: ping.data }) });
  assert.equal(callbacks, 0, 'an expired ping is not revived by a late server packet');
});
