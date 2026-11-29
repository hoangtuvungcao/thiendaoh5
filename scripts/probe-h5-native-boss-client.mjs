// Bounded transport for the opt-in native boss probe. No fixture lifecycle,
// account grants, reconnect, revive, or database operations live in this file.
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { H5_BOSS, H5BossBlocked, H5BossNativeState, assertH5BossPreparationState } from './probe-h5-boss-native-lib.mjs';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const range = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const fail = (code, message) => { throw new H5BossBlocked(code, message); };
export const h5BossTransportPolicy = Object.freeze({ pingIntervalMs: 1000, pingTimeoutMs: 10000, maximumPacketBytes: 2 * 1024 * 1024,
  movementIntervalMs: 125, movementStep: .28, noMovementProgressMs: 5000, maximumTravelConnections: 4, cleanupTimeoutMs: 3000 });

function segmentDistance(from, to, point) {
  const dx = to.x - from.x, dy = to.y - from.y, length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((point.x - from.x) * dx + (point.y - from.y) * dy) / length)) : 0;
  return Math.hypot(from.x + dx * t - point.x, from.y + dy * t - point.y);
}

// Conservative native-map step against live actor circles. The server remains
// authoritative, including its speed credit and body collision resolution.
// This intentionally does not claim visual terrain/pathfinding coverage.
export function h5NativeMovementStep(state, catalogs, target, radius) {
  const from = state.players[state.sessionId], map = catalogs.maps[state.mapId];
  assert(from && map && [from.x, from.y, target.x, target.y, radius, map.w, map.h].every(Number.isFinite));
  const distance = range(from, target);
  if (distance <= radius) return null;
  const step = Math.min(h5BossTransportPolicy.movementStep, Math.max(.01, distance - radius));
  const bodies = [
    ...Object.entries(state.players).filter(([id, actor]) => id !== state.sessionId && actor.hp > 0).map(([, actor]) => ({ ...actor, radius: .3 })),
    ...Object.values(state.monsters).filter(actor => actor.hp > 0).map(actor => ({ ...actor, radius: catalogs.monsters[actor.kind]?.boss ? .6 : .3 })),
  ].filter(actor => Number.isFinite(actor.x) && Number.isFinite(actor.y));
  const angle = Math.atan2(target.y - from.y, target.x - from.x);
  return [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.5, -1.5].map(offset => ({ x: from.x + Math.cos(angle + offset) * step, y: from.y + Math.sin(angle + offset) * step }))
    .filter(to => to.x >= .3 && to.y >= .3 && to.x <= map.w - .3 && to.y <= map.h - .3)
    .filter(to => bodies.every(actor => {
      const reach = .3 + actor.radius + .015, before = range(from, actor), after = range(to, actor);
      return before < reach ? after >= before - 1e-6 : segmentDistance(from, to, actor) >= reach;
    })).sort((a, b) => range(a, target) - range(b, target))[0] ?? null;
}

export async function closeH5BossSocket(record, { timeoutMs = h5BossTransportPolicy.cleanupTimeoutMs } = {}) {
  assert(Number.isFinite(timeoutMs) && timeoutMs > 0 && timeoutMs <= 10000);
  record.expectedClose = true;
  const socket = record.socket;
  return new Promise(resolve => {
    let timer, finished = false, closeError;
    const finish = timedOut => {
      if (finished) return;
      finished = true; clearTimeout(timer); socket.removeEventListener('close', onClose);
      const closed = socket.readyState === 3;
      resolve({ connection: record.connection, purpose: record.purpose, readyState: socket.readyState, closeEventObserved: record.closeEvent === true,
        closed, timedOut: timedOut && !closed, ...(closeError ? { error: closeError } : {}) });
    };
    const onClose = () => finish(false);
    socket.addEventListener('close', onClose, { once: true });
    timer = setTimeout(() => finish(true), timeoutMs);
    try { if (socket.readyState !== 3) socket.close(1000, 'native-boss-probe-cleanup'); } catch { closeError = 'native_close_failed'; }
    if (socket.readyState === 3) finish(false);
  });
}

export async function closeH5BossClients(clients, options) {
  const results = await Promise.all(clients.map(async client => {
    client.closing = true; client.targetingEnabled = false;
    // Native auto off is best effort. CLOSED confirmation below is mandatory.
    client.send('auto', { on: false }); client.send('target', { id: null });
    const connections = await Promise.all(client.connections.map(record => closeH5BossSocket(record, options)));
    return { client: client.index, pass: connections.every(result => result.closed && !result.timedOut && !result.error), connections };
  }));
  return { pass: results.every(result => result.pass), clients: results };
}

export class NativeH5BossClient {
  constructor({ index, origin, token, catalogs, WebSocketImpl = globalThis.WebSocket, clock = { now: () => performance.now(), sleep }, interrupted = () => false, assertPeersHealthy, onPacket }) {
    assert(Number.isInteger(index) && index >= 0 && typeof token === 'string' && token.length);
    assert(/^http:\/\/127\.0\.0\.1:\d{4,5}$/.test(origin), 'Only an owned dedicated loopback origin is supported.');
    assert(typeof WebSocketImpl === 'function');
    Object.assign(this, { index, origin, catalogs, WebSocketImpl, clock, interrupted, assertPeersHealthy, onPacket, state: new H5BossNativeState(), connections: [], pings: new Map(), pingRtts: [],
      metrics: { received: 0, pingsSent: 0, pongs: 0, pingsAbandonedForNativeTravel: 0, movesSent: 0, corrections: 0, unexpectedCloses: 0, socketErrors: 0, parseErrors: 0 }, nextPing: 0, sequence: 0 });
    // Keep auth material out of object summaries and evidence.
    Object.defineProperty(this, 'token', { value: token });
  }
  setFailure(code) { this.failure ??= code; }
  assertHealthy() {
    if (this.interrupted()) fail('interrupted', 'Native boss probe interrupted.');
    if (this.failure) fail(this.failure, `Participant ${this.index}: ${this.failure}.`);
    this.assertPeersHealthy?.();
  }
  assertUsable() {
    this.assertHealthy();
    if (this.current?.socket.readyState !== 1 || !this.current?.welcomed) fail('inactive_native_socket', 'A verified open native socket is required.');
    assertH5BossPreparationState(this.state);
    if (this.encounter && this.state.pendingTravel) fail('travel_during_encounter', 'Native travel during the measured encounter is not permitted.');
  }
  async waitFor(predicate, deadlineAt, label) {
    assert(Number.isFinite(deadlineAt));
    while (!predicate()) {
      this.assertHealthy();
      if (this.clock.now() >= deadlineAt) fail('native_io_timeout', `Timed out waiting for ${label}.`);
      await this.clock.sleep(Math.min(25, Math.max(1, deadlineAt - this.clock.now())));
    }
    this.assertHealthy();
  }
  async connect({ deadlineAt }) {
    assert.equal(this.connections.length, 0, 'Unexpected reconnect is prohibited.');
    await this.openNative({ map: 'vanKhe', line: 1, instance: '' }, deadlineAt, 'initial');
  }
  async openNative(destination, deadlineAt, purpose) {
    this.assertHealthy();
    if (!Number.isFinite(deadlineAt) || this.clock.now() >= deadlineAt) fail('native_io_timeout', 'Native socket deadline expired before connection.');
    if (this.connections.length >= h5BossTransportPolicy.maximumTravelConnections) fail('native_travel_bound', 'Native travel connection bound exceeded.');
    const socket = new this.WebSocketImpl(this.origin.replace('http:', 'ws:') + '/ws/world');
    const record = { connection: this.connections.length, purpose, socket, expectedClose: false, closeEvent: false, welcomed: false, opened: false, pingsSent: 0, pongs: 0 };
    this.connections.push(record); this.current = record;
    socket.addEventListener('open', () => { record.opened = true; });
    socket.addEventListener('error', () => { if (!record.expectedClose) { this.metrics.socketErrors++; this.setFailure('native_websocket_error'); } });
    socket.addEventListener('close', event => {
      record.closeEvent = true; record.closeCode = event.code;
      if (!record.expectedClose) { this.metrics.unexpectedCloses++; this.setFailure('native_unexpected_close'); this.onDisconnect?.(this.state.sessionId, this.clock.now()); }
    });
    socket.addEventListener('message', event => {
      try {
        if (record !== this.current || record.expectedClose) return;
        if (typeof event.data !== 'string' || Buffer.byteLength(event.data) > h5BossTransportPolicy.maximumPacketBytes) fail('invalid_native_packet_size', 'Native packet is not bounded text.');
        const packet = JSON.parse(event.data), at = this.clock.now();
        if (packet._op === 'welcome' && record.welcomed) fail('duplicate_native_welcome', 'Unexpected second native welcome.');
        this.state.apply(packet, at); this.metrics.received++;
        if (packet._op === 'welcome') {
          if (this.state.mapId !== destination.map || this.state.line !== destination.line || this.state.me.instance && this.state.me.instance !== destination.instance) fail('unverified_native_travel', 'Welcome differs from the requested native destination.');
          record.welcomed = true;
        }
        if (packet._op === 'msg' && packet.type === 'correct') {
          this.metrics.corrections++;
          if (Number.isFinite(packet.data?.x) && Number.isFinite(packet.data?.y) && this.state.players[this.state.sessionId]) Object.assign(this.state.players[this.state.sessionId], { x: packet.data.x, y: packet.data.y });
        }
        if (packet._op === 'msg' && packet.type === 'pong') {
          const sent = this.pings.get(packet.data?.probe);
          if (sent !== undefined) { this.pings.delete(packet.data.probe); this.metrics.pongs++; record.pongs++; if (this.pingRtts.length < 4096) this.pingRtts.push(at - sent); }
        }
        if (this.state.deaths > 0 || this.state.players[this.state.sessionId]?.hp <= 0) this.setFailure('native_character_died');
        if (this.state.errors.length) this.setFailure('native_action_rejected');
        this.onPacket?.({ client: this, packet, at, roomId: this.state.roomId });
      } catch (error) { this.metrics.parseErrors++; this.setFailure(error.code ?? 'native_packet_rejected'); }
    });
    await this.waitFor(() => record.opened && socket.readyState === 1, deadlineAt, 'native socket open');
    socket.send(JSON.stringify({ _op: 'join', options: { token: this.token, mapId: destination.map, line: destination.line, instance: destination.instance } }));
    await this.waitFor(() => record.welcomed, deadlineAt, 'native room welcome');
    this.nextPing = this.clock.now(); this.assertUsable();
  }
  send(type, data) {
    if (this.current?.socket.readyState !== 1 || !this.current.welcomed) return false;
    try { this.current.socket.send(JSON.stringify({ _op: 'msg', type, data })); return true; } catch { this.setFailure('native_send_failed'); return false; }
  }
  tick(at = this.clock.now()) {
    if (this.closing || !this.current?.welcomed || this.current.socket.readyState !== 1) return;
    for (const sent of this.pings.values()) if (at - sent > h5BossTransportPolicy.pingTimeoutMs) this.setFailure('native_ping_timeout');
    if (at >= this.nextPing) {
      const probe = `h5boss:${this.index}:${++this.sequence}`;
      if (this.send('ping', { probe })) { this.pings.set(probe, at); this.metrics.pingsSent++; this.current.pingsSent++; }
      this.nextPing = at + h5BossTransportPolicy.pingIntervalMs;
    }
    if (this.encounter && this.targetingEnabled && at >= (this.nextTarget ?? 0)) {
      const boss = this.state.monsters[this.encounter.runtimeId];
      if (boss?.kind === H5_BOSS.kind && boss.hp > 0) this.send('target', { id: this.encounter.runtimeId });
      this.nextTarget = at + 1000;
    }
  }
  startBossCombat(target) {
    this.assertUsable();
    const boss = this.state.monsters[target.runtimeId], actor = this.state.players[this.state.sessionId];
    if (this.state.roomId !== target.roomId || boss?.kind !== H5_BOSS.kind || boss.maxHp !== H5_BOSS.maxHp || !(boss.hp > 0) || range(actor, boss) > 11) fail('boss_not_in_native_target_range', 'Exact native boss must be live in this room and within 11 units before starting combat.');
    this.encounter = target; this.targetingEnabled = true;
    if (!this.send('target', { id: target.runtimeId }) || !this.send('auto', { on: true, hunt: 'boss' })) fail('native_send_failed', 'Native boss combat inputs were not sent.');
  }
  async stopBossCombat({ deadlineAt }) {
    this.assertUsable(); this.targetingEnabled = false;
    if (!this.send('auto', { on: false }) || !this.send('target', { id: null })) fail('native_send_failed', 'Native auto-off/target-clear inputs were not sent.');
    // This is an input-order roundtrip, NOT a server cast fence. A world tick
    // can already have staged a cast or delayed skill pulse before target clear.
    // The runner separately drains/corroborates observed FX and HP at baseline.
    const probe = `h5barrier:${this.index}:${++this.sequence}`;
    this.pings.set(probe, this.clock.now());
    if (!this.send('ping', { probe })) { this.pings.delete(probe); fail('native_send_failed', 'Native combat barrier ping was not sent.'); }
    this.metrics.pingsSent++; this.current.pingsSent++;
    await this.waitFor(() => !this.pings.has(probe) && this.state.me.auto === false, deadlineAt, 'native target-clear barrier pong and auto-off acknowledgement');
    return { autoOffAcknowledged: true, targetClearInputOrderedBeforePong: true, authoritativeRoundtrip: true, serverCastFenceVerified: false };
  }
  async rejoin(travel, { deadlineAt }) {
    this.assertUsable();
    if (this.encounter || !this.state.pendingTravel || JSON.stringify(travel) !== JSON.stringify(this.state.pendingTravel)) fail('unauthorized_native_rejoin', 'Only the exact pending server travel can create a replacement socket.');
    const to = { vanKhe: 'smThaiHu', smThaiHu: 'lacPhong', lacPhong: H5_BOSS.mapId }[this.state.mapId];
    if (travel.map !== to || travel.line !== 1 || travel.instance) fail('unreviewed_native_travel', 'The server travel is outside the reviewed public native route.');
    const gate = this.state.mapId === 'vanKhe' ? 'p_suGia' : 'c1_thuLuyen';
    if (!this.state.me.quests?.done?.includes(gate)) fail('native_travel_gate_missing', 'Native quest completion was not observed before travel.');
    const previousMap = this.state.mapId, result = await closeH5BossSocket(this.current, { timeoutMs: Math.max(1, Math.min(3000, deadlineAt - this.clock.now())) });
    if (!result.closed || result.timedOut || result.error) fail('native_travel_close_failed', 'The previous native socket did not close before travel.');
    this.metrics.pingsAbandonedForNativeTravel += this.pings.size; this.pings.clear();
    await this.openNative(travel, deadlineAt, `native-travel:${previousMap}->${travel.map}`);
  }
  async moveTo(target, radius, { deadlineAt }) {
    assert(Number.isFinite(radius) && radius > 0 && Number.isFinite(deadlineAt));
    let previous = { ...this.state.players[this.state.sessionId] }, progressedAt = this.clock.now(), commands = 0;
    while (range(this.state.players[this.state.sessionId], target) > radius) {
      this.assertUsable();
      if (this.clock.now() >= deadlineAt || ++commands > 1500) fail('native_movement_timeout', 'Native movement deadline or command bound exceeded.');
      const step = h5NativeMovementStep(this.state, this.catalogs, target, radius);
      if (!step) fail('native_route_blocked', 'No reviewed body-safe native movement step is available.');
      if (!this.send('pos', { x: +step.x.toFixed(3), y: +step.y.toFixed(3) })) fail('native_send_failed', 'Native movement was not sent.');
      this.metrics.movesSent++;
      await this.clock.sleep(Math.min(h5BossTransportPolicy.movementIntervalMs, Math.max(1, deadlineAt - this.clock.now())));
      const actual = this.state.players[this.state.sessionId];
      if (range(previous, actual) >= .01) { progressedAt = this.clock.now(); previous = { ...actual }; }
      if (this.clock.now() - progressedAt >= h5BossTransportPolicy.noMovementProgressMs) fail('native_movement_unconfirmed', 'No authoritative position progress was observed.');
    }
    this.assertUsable();
  }
  transportSummary() {
    const now = this.clock.now(), sorted = [...this.pingRtts].sort((a, b) => a - b);
    return { client: this.index, ...this.metrics, failure: this.failure ?? null, open: this.current?.socket.readyState === 1,
      pendingPings: this.pings.size, maximumPendingPingAgeMs: Math.max(0, ...[...this.pings.values()].map(sent => now - sent)),
      pingRttCount: this.pingRtts.length, pingP95Ms: sorted.length ? sorted[Math.ceil(sorted.length * .95) - 1] : null,
      activeConnectionPingsSent: this.current?.pingsSent ?? 0, activeConnectionPongs: this.current?.pongs ?? 0,
      connectionPurposes: this.connections.map(record => record.purpose), mapId: this.state.mapId, roomId: this.state.roomId, deaths: this.state.deaths };
  }
  toJSON() { return this.transportSummary(); }
}
