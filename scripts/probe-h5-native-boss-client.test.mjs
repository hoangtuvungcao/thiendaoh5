import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { mkdtemp, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { H5_BOSS, H5BossEncounterEvidence, parseH5BossSeed } from './probe-h5-boss-native-lib.mjs';
import { NativeH5BossClient, closeH5BossClients, closeH5BossSocket, h5NativeMovementStep } from './probe-h5-native-boss-client.mjs';
import { parseH5BossOptions, validateH5BossOptions, boundedH5Io, h5SeedAttestation, assertH5BossFixtureIdentity, h5BossAcquisitionDrainStatus, redactH5BossReport, runH5BossProbe } from './probe-h5-native-boss.mjs';

const seed = await readFile(new URL('../database.sql', import.meta.url), 'utf8'), catalogs = parseH5BossSeed(seed);
const seedFile = fileURLToPath(new URL('../database.sql', import.meta.url));
const adapterFile = fileURLToPath(new URL('./probe-h5-native-boss.mjs', import.meta.url));
const hash = 'a'.repeat(64);
const options = out => ({ execute: 'native-boss', disposableAck: 'disposable', name: 'game2-final-capacity-boss-test', ports: { h5: '3190', pixel: '3191' },
  admissionCeilings: { h5: 5, pixel: 10 }, expectedBinarySha256: { h5: hash, pixel: hash }, labAdapter: adapterFile, seed: seedFile,
  players: 1, duration: 30, setupTimeout: 30, engageTimeout: 5, out });
const manifest = () => ({ containers: { h5: { binarySha256: hash, origin: 'http://127.0.0.1:3190', wsMaxConnections: 5 }, pixel: { binarySha256: hash, origin: 'http://127.0.0.1:3191', wsMaxConnections: 10 } } });
const nativeMe = map => ({ map, instance: '', sect: 'thaiHu', originPending: true, hp: 249, mp: 90, auto: false, quests: { done: [], active: { p_tinhLai: [0] } }, inventory: [], equipment: {} });

function fakeSocketClass({ noOpen = false, noClose = false, noMovement = false, noPong = false, welcomeMap, alterMe } = {}) {
  return class FakeSocket extends EventTarget {
    static instances = [];
    constructor(url) {
      super(); this.url = url; this.readyState = 0; this.sent = []; this.id = `self_${this.constructor.instances.length}`; this.constructor.instances.push(this);
      if (!noOpen) queueMicrotask(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); });
    }
    packet(packet) { this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(packet) })); }
    send(raw) {
      const packet = JSON.parse(raw); this.sent.push(packet);
      if (packet._op === 'join') queueMicrotask(() => {
        const map = welcomeMap ?? packet.options.mapId, me = nativeMe(map); alterMe?.(me, this);
        this.packet({ _op: 'welcome', sessionId: this.id, roomId: `room_${map}_${packet.options.line}`, state: { players: { [this.id]: { x: 11.5, y: 16.5, hp: 249, mp: 90 } }, monsters: {} }, messages: [{ type: 'me', data: me }, { type: 'lines', data: { line: packet.options.line } }] });
      });
      if (packet.type === 'pos' && !noMovement) queueMicrotask(() => this.packet({ _op: 'patch', players: { [this.id]: packet.data } }));
      if (packet.type === 'auto') queueMicrotask(() => this.packet({ _op: 'msg', type: 'me', data: { auto: packet.data.on } }));
      if (packet.type === 'ping' && !noPong) queueMicrotask(() => this.packet({ _op: 'msg', type: 'pong', data: packet.data }));
    }
    close() { this.closeCalled = true; if (!noClose) queueMicrotask(() => this.forceClose()); }
    forceClose() { this.readyState = 3; const event = new Event('close'); Object.defineProperty(event, 'code', { value: 1000 }); this.dispatchEvent(event); }
  };
}
function fakeClient(Socket = fakeSocketClass()) {
  let now = 0;
  const clock = { now: () => now, sleep: async ms => { now += ms; await Promise.resolve(); } };
  return { client: new NativeH5BossClient({ index: 0, origin: 'http://127.0.0.1:3190', token: 'tok_offline_secret', catalogs, WebSocketImpl: Socket, clock }), clock, advance: ms => { now += ms; } };
}

test('CLI and programmatic execution both require explicit acknowledgement, exact release hashes, caps and bounded options', () => {
  const args = ['--execute', 'native-boss', '--lab-adapter', adapterFile, '--seed', seedFile, '--h5-binary-sha256', hash, '--pixel-binary-sha256', hash, '--out', '/tmp/new-h5-boss.json'];
  assert.throws(() => parseH5BossOptions(args, {}), /acknowledgement/);
  const parsed = parseH5BossOptions(args, { FINAL_LAB_ACK: 'disposable' }); assert.equal(parsed.players, 5);
  assert.throws(() => validateH5BossOptions({ ...parsed, execute: undefined }), /acknowledgement/);
  assert.throws(() => validateH5BossOptions({ ...parsed, expectedBinarySha256: { h5: hash } }), /Both expected/);
  assert.throws(() => validateH5BossOptions({ ...parsed, players: 6 }), /WS cap/);
  assert.throws(() => validateH5BossOptions({ ...parsed, duration: 301 }), /duration/);
  assert.throws(() => validateH5BossOptions({ ...parsed, out: 'relative.json' }), /absolute/);
});

test('fixture identity requires BOTH declared immutable release binaries, origins and WS caps', () => {
  const o = options('/tmp/new-h5-boss.json'); assertH5BossFixtureIdentity(manifest(), o);
  const changed = manifest(); changed.containers.pixel.binarySha256 = 'b'.repeat(64);
  assert.throws(() => assertH5BossFixtureIdentity(changed, o), /pixel fixture binary/);
  changed.containers.pixel.binarySha256 = hash; changed.containers.h5.origin = 'http://example.invalid';
  assert.throws(() => assertH5BossFixtureIdentity(changed, o), /origin/);
  assert.equal(h5SeedAttestation(seed).configuration.max_players_per_line, 100);
  assert.equal(h5SeedAttestation(seed).catalogs.monsters.baoNhaTruVuong.hp, 6975);
});

test('bounded I/O fails a hanging read without retrying', async () => {
  let calls = 0;
  await assert.rejects(boundedH5Io(() => { calls++; return new Promise(() => {}); }, performance.now() + 1000, 'offline read', 5), error => error.code === 'bounded_io_timeout');
  assert.equal(calls, 1);
});

test('native socket joins durable village, echoes bounded pings and closes with observed CLOSED state', async () => {
  const { client, clock } = fakeClient(); await client.connect({ deadlineAt: 500 });
  assert.equal(client.state.mapId, 'vanKhe'); assert.equal(client.state.roomId, 'room_vanKhe_1');
  assert.equal(client.current.socket.sent[0]._op, 'join'); assert.equal(client.current.socket.sent[0].options.mapId, 'vanKhe');
  assert(!JSON.stringify(client).includes('tok_offline_secret'));
  client.tick(clock.now()); await Promise.resolve(); assert.equal(client.metrics.pongs, 1);
  const result = await closeH5BossClients([client], { timeoutMs: 50 });
  assert.equal(result.pass, true); assert.equal(result.clients[0].connections[0].readyState, 3); assert.equal(result.clients[0].connections[0].closeEventObserved, true);
});

test('wrong durable map, duplicate welcome and unexpected close cannot reconnect or become usable', async () => {
  const wrong = fakeClient(fakeSocketClass({ welcomeMap: 'bichThao' }));
  await assert.rejects(wrong.client.connect({ deadlineAt: 500 }), /unverified_native_travel/); await closeH5BossClients([wrong.client], { timeoutMs: 50 });
  const { client } = fakeClient(); await client.connect({ deadlineAt: 500 }); client.current.socket.forceClose();
  assert.throws(() => client.assertUsable(), /native_unexpected_close/);
  await assert.rejects(client.connect({ deadlineAt: 500 }), /reconnect/);
  await closeH5BossClients([client], { timeoutMs: 50 });
  const duplicate = fakeClient(); await duplicate.client.connect({ deadlineAt: 500 }); duplicate.client.current.socket.packet({ _op: 'welcome' });
  assert.throws(() => duplicate.client.assertUsable(), /duplicate_native_welcome/); await closeH5BossClients([duplicate.client], { timeoutMs: 50 });
});

test('native server travel requires exact pending packet and completed gate, closes previous socket and verifies new room', async () => {
  const { client } = fakeClient(); await client.connect({ deadlineAt: 500 });
  await assert.rejects(client.rejoin({ map: 'smThaiHu', line: 1, instance: '' }, { deadlineAt: 500 }), error => error.code === 'unauthorized_native_rejoin');
  const travel = { map: 'smThaiHu', line: 1, instance: '' };
  client.current.socket.packet({ _op: 'msg', type: 'travel', data: travel });
  await assert.rejects(client.rejoin(travel, { deadlineAt: 500 }), error => error.code === 'native_travel_gate_missing');
  client.state.me.quests.done.push('p_suGia'); await client.rejoin(travel, { deadlineAt: 500 });
  assert.equal(client.connections.length, 2); assert.equal(client.connections[0].socket.readyState, 3); assert.equal(client.metrics.unexpectedCloses, 0);
  assert.equal(client.state.roomId, 'room_smThaiHu_1'); assert.equal(client.state.pendingTravel, null);
  await closeH5BossClients([client], { timeoutMs: 50 });
});

test('native movement waits for authoritative patches and cannot optimistically teleport on silent server', async () => {
  const { client } = fakeClient(); await client.connect({ deadlineAt: 500 });
  await client.moveTo({ x: 12.5, y: 16.5 }, .2, { deadlineAt: 5000 });
  assert(Math.hypot(client.state.players[client.state.sessionId].x - 12.5, client.state.players[client.state.sessionId].y - 16.5) <= .2);
  await closeH5BossClients([client], { timeoutMs: 50 });
  const silent = fakeClient(fakeSocketClass({ noMovement: true })); await silent.client.connect({ deadlineAt: 500 });
  const initial = { ...silent.client.state.players[silent.client.state.sessionId] };
  await assert.rejects(silent.client.moveTo({ x: 15, y: 16.5 }, .2, { deadlineAt: 10000 }), error => error.code === 'native_movement_unconfirmed');
  assert.deepEqual(silent.client.state.players[silent.client.state.sessionId], initial); await closeH5BossClients([silent.client], { timeoutMs: 50 });
});

test('boss combat cannot start remotely and stop barrier disables retargeting, clears target and awaits ordered native pong', async () => {
  const { client, clock } = fakeClient(); await client.connect({ deadlineAt: 500 });
  const target = { roomId: client.state.roomId, runtimeId: 'exactBoss' }, actor = client.state.players[client.state.sessionId];
  client.state.monsters.exactBoss = { kind: 'baoNhaTruVuong', maxHp: 6975, hp: 6975, x: actor.x + 30, y: actor.y };
  assert.throws(() => client.startBossCombat(target), error => error.code === 'boss_not_in_native_target_range');
  client.state.monsters.exactBoss.x = actor.x + 9; client.startBossCombat(target); await Promise.resolve();
  assert.equal(client.state.me.auto, true); const result = await client.stopBossCombat({ deadlineAt: 1000 });
  assert.equal(result.authoritativeRoundtrip, true); assert.equal(client.state.me.auto, false); assert.equal(client.targetingEnabled, false);
  assert.equal(result.serverCastFenceVerified, false);
  const sent = client.current.socket.sent;
  assert.deepEqual(sent.slice(-3).map(packet => packet.type), ['auto', 'target', 'ping']); assert.equal(sent.at(-2).data.id, null);
  const targetsBefore = sent.filter(packet => packet.type === 'target').length; client.tick(clock.now() + 2000);
  assert.equal(sent.filter(packet => packet.type === 'target').length, targetsBefore);
  await closeH5BossClients([client], { timeoutMs: 50 });
});

test('acquisition baseline cannot include unmatched earlier FX/HP or foreign damage, and late native FX must reconcile afresh', () => {
  const roomId = 'room_bichThao_1', runtimeId = 'exactBoss';
  const evidence = new H5BossEncounterEvidence({ roomId, runtimeId, boss: { kind: H5_BOSS.kind, hp: 6975, maxHp: 6975 }, participants: [{ sessionId: 'self', roomId, hp: 249 }], startedAt: 0, durationMs: 10000, minimumCommonEngagementMs: 1 });
  const observe = (packet, at) => evidence.observe({ roomId, packet, at });
  observe({ _op: 'msg', type: 'fx', data: [{ k: 'hit', from: 'self', to: runtimeId, dmg: 5 }] }, 100);
  assert.equal(h5BossAcquisitionDrainStatus(evidence, 2000, 100).settled, false);
  observe({ _op: 'patch', monsters: { [runtimeId]: { hp: 6970 } } }, 2000);
  assert.equal(h5BossAcquisitionDrainStatus(evidence, 2500, 2000).settled, false);
  assert.equal(h5BossAcquisitionDrainStatus(evidence, 3000, 2000).settled, true);
  // Already staged native casts may arrive after an ordered target-clear pong.
  observe({ _op: 'msg', type: 'fx', data: [{ k: 'hit', from: 'self', to: runtimeId, dmg: 3 }] }, 3100);
  assert.equal(h5BossAcquisitionDrainStatus(evidence, 4200, 3100).settled, false);
  observe({ _op: 'patch', monsters: { [runtimeId]: { hp: 6967 } } }, 4200);
  assert.equal(h5BossAcquisitionDrainStatus(evidence, 5200, 4200).settled, true);
  observe({ _op: 'msg', type: 'fx', data: [{ k: 'hit', from: 'outsider', to: runtimeId, dmg: 1 }] }, 5300);
  assert.equal(h5BossAcquisitionDrainStatus(evidence, 6400, 5300).fatal, true);
});

test('an in-flight ping on deliberate native travel is recorded separately from active-socket completion', async () => {
  const { client, clock } = fakeClient(fakeSocketClass({ noPong: true })); await client.connect({ deadlineAt: 500 });
  client.tick(clock.now()); assert.equal(client.pings.size, 1);
  const travel = { map: 'smThaiHu', line: 1, instance: '' }; client.state.me.quests.done.push('p_suGia'); client.current.socket.packet({ _op: 'msg', type: 'travel', data: travel });
  await client.rejoin(travel, { deadlineAt: 1000 });
  const summary = client.transportSummary(); assert.equal(summary.pingsAbandonedForNativeTravel, 1); assert.equal(summary.activeConnectionPingsSent, 0); assert.equal(summary.pendingPings, 0);
  await closeH5BossClients([client], { timeoutMs: 50 });
});

test('movement avoids live actor bodies and authoritative correction never counts as a successful optimistic move', async () => {
  const { client } = fakeClient(); await client.connect({ deadlineAt: 500 });
  const self = client.state.players[client.state.sessionId]; self.x = 10; self.y = 10;
  client.state.monsters.blocker = { kind: 'huyetLang', x: 10.8, y: 10, hp: 100 };
  const step = h5NativeMovementStep(client.state, catalogs, { x: 12, y: 10 }, .2);
  assert(step && Math.hypot(step.x - 10.8, step.y - 10) >= .615);
  client.current.socket.packet({ _op: 'msg', type: 'correct', data: { x: 9, y: 9, reason: 'speed' } });
  assert.equal(self.x, 9); assert.equal(client.metrics.corrections, 1);
  await closeH5BossClients([client], { timeoutMs: 50 });
});

test('missing pong, death and malformed/oversized packets fail closed', async () => {
  const missing = fakeClient(fakeSocketClass({ noPong: true })); await missing.client.connect({ deadlineAt: 500 });
  missing.client.tick(missing.clock.now()); missing.advance(11000); missing.client.tick(missing.clock.now());
  assert.throws(() => missing.client.assertUsable(), /native_ping_timeout/); await closeH5BossClients([missing.client], { timeoutMs: 50 });
  const dead = fakeClient(); await dead.client.connect({ deadlineAt: 500 }); dead.client.current.socket.packet({ _op: 'msg', type: 'died', data: {} });
  assert.throws(() => dead.client.assertUsable(), /native_character_died/); await closeH5BossClients([dead.client], { timeoutMs: 50 });
  const malformed = fakeClient(); await malformed.client.connect({ deadlineAt: 500 }); malformed.client.current.socket.dispatchEvent(new MessageEvent('message', { data: '{bad' }));
  assert.throws(() => malformed.client.assertUsable(), /native_packet_rejected/); await closeH5BossClients([malformed.client], { timeoutMs: 50 });
  const oversized = fakeClient(); await oversized.client.connect({ deadlineAt: 500 }); oversized.client.current.socket.dispatchEvent(new MessageEvent('message', { data: 'x'.repeat(2 * 1024 * 1024 + 1) }));
  assert.throws(() => oversized.client.assertUsable(), /invalid_native_packet_size/); await closeH5BossClients([oversized.client], { timeoutMs: 50 });
});

test('socket open deadline is bounded and calling close alone is not CLOSED cleanup proof', async () => {
  const stalled = fakeClient(fakeSocketClass({ noOpen: true })); await assert.rejects(stalled.client.connect({ deadlineAt: 100 }), /native socket open/);
  await closeH5BossClients([stalled.client], { timeoutMs: 50 });
  const hanging = fakeClient(fakeSocketClass({ noClose: true })); await hanging.client.connect({ deadlineAt: 500 });
  const result = await closeH5BossSocket(hanging.client.current, { timeoutMs: 5 });
  assert.equal(result.closed, false); assert.equal(result.timedOut, true); assert.equal(hanging.client.current.socket.closeCalled, true);
  hanging.client.current.socket.forceClose();
});

test('report redacts credential keys and credentials embedded in errors', () => {
  const serialized = redactH5BossReport({ token: 'unknown', nested: { password: 'p' }, error: 'failed tok_private_123 and password_private_456' }, ['tok_private_123', 'password_private_456']);
  assert(!serialized.includes('tok_private_123')); assert(!serialized.includes('password_private_456')); assert(!serialized.includes('unknown')); assert(serialized.includes('[REDACTED]'));
});

test('runner rejects acknowledgement and existing output before ownership SQL or network', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'h5-boss-offline-'));
  try {
    const out = path.join(directory, 'existing.json'); await writeFile(out, 'keep'); let calls = 0;
    const adapter = { inspectLab: async () => { calls++; throw Error('ownership'); }, publicManifest: manifest, sql: async () => { calls++; } };
    await assert.rejects(runH5BossProbe({ ...options(out), disposableAck: undefined }, adapter), /acknowledgement/);
    await assert.rejects(runH5BossProbe(options(out), adapter), /already exists/);
    assert.equal(calls, 0); assert.equal(await readFile(out, 'utf8'), 'keep');
    const newOut = path.join(directory, 'ownership-blocked.json'), report = await runH5BossProbe(options(newOut), adapter);
    assert.equal(calls, 1); assert.equal(report.pass, false); assert.equal(report.failure.phase, 'preparation'); assert.equal(report.capacityCertified, false);
    assert.equal((await stat(newOut)).mode & 0o777, 0o600);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('offline fake native account path records password auth and blocked preparation, redacts secrets and confirms cleanup', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'h5-boss-offline-native-'));
  try {
    let populationReads = 0, sqlCalls = 0, created = false; const routes = [], secretValues = [];
    const adapter = { inspectLab: async o => ({ ports: o.ports }), publicManifest: manifest, sql: async (_lab, game, query) => {
      sqlCalls++; assert.equal(game, 'h5'); assert.match(query, /^SELECT /); assert(!/INSERT|UPDATE|DELETE|TRUNCATE|ALTER|DROP/i.test(query));
      if (query.includes('json_object_agg')) return JSON.stringify(h5SeedAttestation(seed));
      populationReads++; return JSON.stringify(populationReads === 1 ? { accounts: 0, characters: 0, labAccounts: 0 } : { accounts: 1, characters: 1, labAccounts: 1 });
    } };
    const fetchImpl = async (url, init) => {
      const route = new URL(url).pathname; routes.push(route); assert.equal(new URL(url).hostname, '127.0.0.1'); assert.equal(init.redirect, 'error');
      let body;
      if (route === '/api/register' || route === '/api/login') { const auth = JSON.parse(init.body); secretValues.push(auth.password); body = { token: `tok_${route.endsWith('register') ? 'register' : 'password_login'}_offline` }; secretValues.push(body.token); }
      else if (route === '/api/me') { assert.match(init.headers.authorization, /password_login/); body = { character: null }; }
      else { assert.equal(route, '/api/character'); created = true; body = { character: { map: 'vanKhe' } }; }
      return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
    };
    // An already-chosen origin on a purported fresh native welcome must block,
    // never skip progression or substitute a synthetic prepared character.
    const WebSocketImpl = fakeSocketClass({ alterMe: me => { me.originPending = false; } });
    const out = path.join(directory, 'blocked.json'), report = await runH5BossProbe(options(out), adapter, { fetchImpl, WebSocketImpl });
    assert.equal(created, true); assert.deepEqual(routes, ['/api/register', '/api/login', '/api/me', '/api/character']);
    assert.equal(report.pass, false); assert.equal(report.preparationComplete, false); assert.equal(report.preparation[0].passwordAuthenticated, true); assert.equal(report.preparation[0].status, 'blocked');
    assert.equal(report.cleanup.pass, true); assert.equal(report.cleanup.clients[0].connections[0].readyState, 3); assert.equal(report.catalogUnchanged, true); assert.equal(report.dependenciesUnchanged, true);
    assert.equal(sqlCalls, 4); const written = await readFile(out, 'utf8'); for (const secret of secretValues) assert(!written.includes(secret));
  } finally { await rm(directory, { recursive: true, force: true }); }
});
