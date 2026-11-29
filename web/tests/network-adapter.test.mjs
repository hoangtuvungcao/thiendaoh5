import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { t as Client } from '../src/game/network/colyseus.js';

const sockets = [];
class FakeWebSocket {
  static OPEN = 1;
  static CONNECTING = 0;
  static welcomeCapabilities;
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
        capabilities: FakeWebSocket.welcomeCapabilities,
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

test('movement acknowledgement waiting requires explicit server support', async () => {
  globalThis.WebSocket = FakeWebSocket;
  try {
    for (const capabilities of [undefined, {}, { moveAck: false }, { moveAck: 'true' }, { moveAck: true }]) {
      FakeWebSocket.welcomeCapabilities = capabilities;
      const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
      assert.equal(room.capabilities.moveAck, capabilities?.moveAck === true);
      await room.leave();
    }
  } finally {
    FakeWebSocket.welcomeCapabilities = undefined;
  }
});

test('room messages update global handlers and clock only while their room is current', () => {
  const source = readFileSync(new URL('../src/game/network/net.js', import.meta.url), 'utf8');
  const start = source.indexOf('function Xx(e2) {');
  const end = source.indexOf('  e2.onError(', start);
  assert.ok(start > 0 && end > start);
  const calls = [], clock = [];
  const types = ['me', 'fx', 'correct'];
  const context = {
    Q: 1, Z: { room: null }, installSoulPkUi() {},
    Yx: Object.fromEntries(types.map((type) => [type, (packet) => calls.push([type, packet.id])])),
    ic: (packet) => clock.push(packet.id),
  };
  vm.runInNewContext(source.slice(start, end) + '}\nglobalThis.bindRoom = Xx;', context);
  const createRoom = () => {
    const handlers = new Map();
    return {
      onMessage(type, handler) { handlers.set(type, handler); },
      emit(id) { for (const type of types) handlers.get(type)({ id }); },
    };
  };
  const previous = createRoom(), current = createRoom();
  context.Z.room = previous;
  context.bindRoom(previous);
  previous.emit('before-travel');
  context.Z.room = current;
  context.bindRoom(current);
  previous.emit('stale-room');
  current.emit('current-room');
  context.Z.room = null;
  current.emit('during-travel');
  context.Z.room = current;
  context.Q++;
  current.emit('stale-session');
  assert.deepEqual(calls, [
    ['me', 'before-travel'], ['fx', 'before-travel'], ['correct', 'before-travel'],
    ['me', 'current-room'], ['fx', 'current-room'], ['correct', 'current-room'],
  ]);
  assert.deepEqual(clock, ['before-travel', 'current-room']);
});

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

test('player and monster effects survive movement patches and clear only when supplied', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const socket = sockets.at(-1);
  const patch = (collection, actor) => socket.emit('message', { data: JSON.stringify({
    _op: 'patch', [collection]: { moving: actor },
  }) });

  try {
    for (const collection of ['players', 'monsters']) {
      patch(collection, { x: 4, y: 5 });
      const actor = room.state[collection].get('moving');
      assert.equal(actor.effects.size, 0, `${collection} starts with an empty effect map`);

      patch(collection, { effects: [
        { id: 'slow', until: 2000, stacks: 2 },
        { id: 'stun', ends: 2500 },
      ] });
      const effects = actor.effects;
      patch(collection, { x: 6, y: 7 });
      assert.equal(room.state[collection].get('moving'), actor);
      assert.equal(actor.x, 6);
      assert.equal(actor.y, 7);
      assert.equal(actor.effects, effects, `${collection} position patches preserve active effects`);
      assert.deepEqual([...actor.effects], [
        ['slow', { id: 'slow', until: 2000, ends: 2000, stacks: 2 }],
        ['stun', { id: 'stun', until: 2500, ends: 2500, stacks: 1 }],
      ]);

      for (const clearedEffects of [[], {}, null]) {
        patch(collection, { effects: { slow: { ends: 3000, stacks: 3 } } });
        assert.equal(actor.effects.get('slow').stacks, 3);
        patch(collection, { effects: clearedEffects });
        assert.equal(actor.effects.size, 0, `${collection} explicitly supplied empty/null effects clear`);
        patch(collection, { x: 8 });
        assert.equal(actor.effects.size, 0, `${collection} movement does not restore cleared effects`);
      }
    }
  } finally {
    await room.leave();
  }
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

test('socket backpressure rejects only replaceable position samples without accumulating a replay queue', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const socket = sockets.at(-1);
  const before = socket.sent.length;
  socket.bufferedAmount = 65536;
  for (let x = 0; x < 1000; x++) assert.equal(room.send('pos', { x, y: 1, e: 1 }), false);
  assert.equal(socket.sent.length, before);
  assert.equal(room.transportStats.movementDeferred, 1000);
  assert.equal(room.transportStats.maxBufferedBytes, 65536);
  for (const type of ['buy', 'useItem', 'equip', 'chat', 'cast', 'auto', 'portal']) {
    assert.equal(room.send(type, { requestId: type }), true);
  }
  assert.equal(room.send('pos', { x: 1001, y: 1, e: 2 }, { reliable: true }), true);
  assert.deepEqual(socket.sent.at(-1), { _op: 'msg', type: 'pos', data: { x: 1001, y: 1, e: 2 } }, 'transport options stay off the wire');
  socket.bufferedAmount = 0;
  assert.equal(room.send('pos', { x: 1002, y: 1, e: 2 }), true);
  assert.deepEqual(socket.sent.filter(packet => packet.type === 'pos').map(packet => [packet.data.x, packet.data.e]), [[1001, 2], [1002, 2]]);
  await room.leave();
});

test('a socket send race reports failure for callers without reporting success or throwing', async () => {
  globalThis.WebSocket = FakeWebSocket;
  const room = await new Client('http://audit.invalid').joinOrCreate('map', { v: 154 });
  const socket = sockets.at(-1);
  socket.send = () => { throw new Error('socket closed during send'); };
  assert.equal(room.send('pos', { x: 2, y: 3, e: 1 }), false);
  assert.equal(room.send('buy', { requestId: 'buy-once' }), false);
  await room.leave();
});
