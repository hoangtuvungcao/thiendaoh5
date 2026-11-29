import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import test from 'node:test';
import path from 'node:path';
import { root, budgets, marker, admissionCeilings, maximumAdmissionCeiling, admissionEnvironment, optionsFromEnvironment, validateContainer, publicManifest } from './capacity-final-lab.mjs';
import { parseOptions, assertRequestedAdmission, nativeRoomAssignments, nativeH5Precondition, nativePixelAdmissionOrder, run, verdict, AuthoritativeMotion, earnedRewards, readNativeCharacter, assertReloadedCharacter, readServerLog, serverLogLevel } from './probe-dual-final-capacity.mjs';
import { buildFinalRouteGeometry, advanceFinalMove } from './capacity-final-route.mjs';

function gameFixture(role, ceilings = admissionCeilings) {
  const name = 'game2-final-capacity-fixture', image = 'sha256:' + '1'.repeat(64), runId = '2'.repeat(32), binary = '/tmp/frozen-' + role + '-server';
  const o = { name, ports: { h5: '3190', pixel: '3191' }, admissionCeilings: ceilings }, b = budgets[role], port = role === 'h5' ? '3000/tcp' : '3001/tcp';
  const c = {
    Id: (role === 'h5' ? '4' : '5').repeat(64), Name: '/' + name + '-' + role, Image: image,
    Config: { Image: image, User: '999:999', Env: ['APP_ENV=production', admissionEnvironment(role, ceilings)], Labels: { [marker]: 'true', 'vn.game2.final-name': name, 'vn.game2.final-role': role, 'vn.game2.final-run': runId, 'vn.game2.final-image': image, 'vn.game2.final-binary-path': binary, 'vn.game2.final-binary-sha256': 'a'.repeat(64) } },
    HostConfig: { NanoCpus: b.cpu * 1e9, Memory: b.memoryMiB * 1048576, MemorySwap: b.memoryMiB * 1048576, PidsLimit: b.pids, NetworkMode: name + '-net', PortBindings: { [port]: [{ HostIp: '127.0.0.1', HostPort: o.ports[role] }] }, ReadonlyRootfs: true },
    Mounts: [{ Destination: '/opt/game/server', Type: 'bind', Source: binary, RW: false }, { Destination: '/opt/game/web', Type: 'bind', Source: path.join(root, role === 'h5' ? 'thiendaoh5' : 'tutienpixel', 'web'), RW: false }],
  };
  return { c, o, runId };
}
test('production game launch environments preserve historical defaults and allow bounded explicit ceilings', () => {
  assert.deepEqual(admissionCeilings, { h5: 5, pixel: 10 });
  assert.equal(admissionEnvironment('h5'), 'WS_MAX_CONNECTIONS=5');
  assert.equal(admissionEnvironment('pixel'), 'WS_MAX_CONNECTIONS=10');
  assert.equal(maximumAdmissionCeiling, 10000);
  assert.equal(admissionEnvironment('h5', { h5: 25, pixel: 50 }), 'WS_MAX_CONNECTIONS=25');
  assert.equal(admissionEnvironment('pixel', { h5: 1, pixel: 10000 }), 'WS_MAX_CONNECTIONS=10000');
  for (const ceiling of [undefined, null, '5', 0, -1, 1.5, 10001, NaN, Infinity]) {
    assert.throws(() => admissionEnvironment('h5', { h5: ceiling, pixel: 10 }), /Invalid h5 WS_MAX_CONNECTIONS/);
  }
  assert.throws(() => admissionEnvironment('h5', Object.create({ h5: 5 })), /Invalid h5 WS_MAX_CONNECTIONS/);
  assert.throws(() => admissionEnvironment('h5-db'), /Unknown game admission role/);
  assert.throws(() => admissionEnvironment('toString'), /Unknown game admission role/);
});
test('environment ceiling options are canonical bounded integers and defaults stay 5/10', () => {
  assert.deepEqual(optionsFromEnvironment({}).admissionCeilings, { h5: 5, pixel: 10 });
  assert.deepEqual(optionsFromEnvironment({ FINAL_H5_WS_LIMIT: '25', FINAL_PIXEL_WS_LIMIT: '50' }).admissionCeilings, { h5: 25, pixel: 50 });
  assert.deepEqual(optionsFromEnvironment({ FINAL_H5_WS_LIMIT: '1', FINAL_PIXEL_WS_LIMIT: '10000' }).admissionCeilings, { h5: 1, pixel: 10000 });
  for (const key of ['FINAL_H5_WS_LIMIT', 'FINAL_PIXEL_WS_LIMIT']) {
    for (const value of ['', '0', '-1', '10001', '0005', '5.0', '1e2', '+5', ' 5', '5 ', '5\n', '5,10', '5 5', 'NaN', 'Infinity', 5, null]) {
      assert.throws(() => optionsFromEnvironment({ [key]: value }), new RegExp(key), `${key}=${JSON.stringify(value)}`);
    }
  }
});
test('game inspection rejects missing, invalid, changed and duplicate admission ceilings', () => {
  for (const role of ['h5', 'pixel']) {
    const { c, o, runId } = gameFixture(role);
    assert.equal(validateContainer(c, role, o, runId), c);
    for (const value of [undefined, '', '0', '-1', 'not-a-number', role === 'h5' ? '10' : '5', String(admissionCeilings[role] + 1)]) {
      c.Config.Env = ['APP_ENV=production', ...(value === undefined ? [] : ['WS_MAX_CONNECTIONS=' + value])];
      assert.throws(() => validateContainer(c, role, o, runId), /WS_MAX_CONNECTIONS admission ceiling/);
    }
    for (const duplicate of [admissionEnvironment(role), 'WS_MAX_CONNECTIONS=100']) {
      c.Config.Env = ['APP_ENV=production', admissionEnvironment(role), duplicate];
      assert.throws(() => validateContainer(c, role, o, runId), /WS_MAX_CONNECTIONS admission ceiling/);
    }
    c.Config.Env = undefined;
    assert.throws(() => validateContainer(c, role, o, runId), /WS_MAX_CONNECTIONS admission ceiling/);
  }
});
test('owned fixture identity rejects changed options even when their values are individually valid', () => {
  for (const role of ['h5', 'pixel']) {
    const ceilings = { h5: 25, pixel: 50 };
    const { c, o, runId } = gameFixture(role, ceilings);
    assert.equal(validateContainer(c, role, o, runId), c);
    const changed = { ...o, admissionCeilings: { ...ceilings, [role]: ceilings[role] + 1 } };
    assert.throws(() => validateContainer(c, role, changed, runId), /preserve FINAL_H5_WS_LIMIT and FINAL_PIXEL_WS_LIMIT/);
    assert.throws(() => validateContainer(c, role, { ...o, admissionCeilings: undefined }, runId), /WS_MAX_CONNECTIONS admission ceiling/);
    c.Config.Env = ['APP_ENV=production', admissionEnvironment(role, changed.admissionCeilings)];
    assert.throws(() => validateContainer(c, role, o, runId), /WS_MAX_CONNECTIONS admission ceiling/);
  }
});
test('public lab evidence reports each configured game admission ceiling', () => {
  const h5 = gameFixture('h5'), pixel = gameFixture('pixel');
  const containers = { h5: h5.c, pixel: pixel.c, 'h5-db': { Id: '6'.repeat(64), Image: h5.c.Image }, 'pixel-db': { Id: '7'.repeat(64), Image: h5.c.Image } };
  const report = publicManifest({ ...h5.o, runId: h5.runId, containers });
  assert.equal(report.containers.h5.wsMaxConnections, 5);
  assert.equal(report.containers.pixel.wsMaxConnections, 10);
  assert.equal(report.containers['h5-db'].wsMaxConnections, undefined);
  assert.equal(report.containers['pixel-db'].wsMaxConnections, undefined);
  assert.equal(report.budget.cpu, 2);
  assert.equal(report.budget.memoryMiB, 1536);
});
test('public lab evidence reports inspected custom ceilings and refuses a mismatched manifest', () => {
  const ceilings = { h5: 25, pixel: 50 }, h5 = gameFixture('h5', ceilings), pixel = gameFixture('pixel', ceilings);
  const lab = { ...h5.o, runId: h5.runId, containers: { h5: h5.c, pixel: pixel.c, 'h5-db': { Id: '6'.repeat(64), Image: h5.c.Image }, 'pixel-db': { Id: '7'.repeat(64), Image: h5.c.Image } } };
  const report = publicManifest(lab);
  assert.equal(report.containers.h5.wsMaxConnections, 25);
  assert.equal(report.containers.pixel.wsMaxConnections, 50);
  assert.equal(report.budget.cpu, 2);
  assert.equal(report.budget.memoryMiB, 1536);
  assert.throws(() => publicManifest({ ...lab, admissionCeilings }), /WS_MAX_CONNECTIONS admission ceiling/);
  pixel.c.Config.Env.push('WS_MAX_CONNECTIONS=50');
  assert.throws(() => publicManifest(lab), /WS_MAX_CONNECTIONS admission ceiling/);
});


test('documented CLI accepts the H5 option with its digit and rejects malformed arguments', () => {
  const options = parseOptions(['--h5', '1', '--pixel', '1', '--duration', '30', '--warmup', '10', '--out', '/tmp/final-capacity-smoke.json']);
  assert.equal(options.h5, 1);
  assert.equal(options.pixel, 1);
  assert.equal(options.duration, 30);
  assert.equal(options.warmup, 10);
  for (const args of [['--h5', '0'], ['--h5', '1', '--h5', '2'], ['--h6', '1'], ['--5h', '1'], ['--h5']]) {
    assert.throws(() => parseOptions([...args, '--out', '/tmp/final-capacity-smoke.json']));
  }
});
test('runner accepts explicit ramp stages only within their matching fixture admission ceilings', () => {
  const out = ['--out', '/tmp/final-capacity-ramp.json'];
  assert.equal(parseOptions(out, {}).h5, 5);
  assert.equal(parseOptions(out, {}).pixel, 10);
  const ramp = parseOptions(['--h5', '25', '--pixel', '50', ...out], { FINAL_H5_WS_LIMIT: '25', FINAL_PIXEL_WS_LIMIT: '50' });
  assert.deepEqual(ramp.admissionCeilings, { h5: 25, pixel: 50 });
  assert.equal(ramp.h5, 25); assert.equal(ramp.pixel, 50);
  assert.equal(assertRequestedAdmission(ramp), ramp);
  assert.equal(parseOptions(['--h5', '10000', '--pixel', '10000', ...out], { FINAL_H5_WS_LIMIT: '10000', FINAL_PIXEL_WS_LIMIT: '10000' }).pixel, 10000);
  for (const args of [['--h5', '6'], ['--pixel', '11']]) {
    assert.throws(() => parseOptions([...args, ...out], {}), /owned fixture's WS_MAX_CONNECTIONS admission ceiling/);
  }
  for (const value of ['01', '1e1', '1.0', ' 1', '+1', '10001']) {
    assert.throws(() => parseOptions(['--h5', value, ...out], { FINAL_H5_WS_LIMIT: '10000' }), /Invalid --h5/);
  }
  assert.throws(() => parseOptions(['--h5', '26', '--pixel', '50', ...out], { FINAL_H5_WS_LIMIT: '25', FINAL_PIXEL_WS_LIMIT: '50' }), /admission ceiling \(25\)/);
});
test('direct runner rejects excess populations before Docker access or fixture mutation', async () => {
  // No Docker fixture, ack, tokens or output path is supplied: these calls must
  // fail at the population gate before reaching any external operation.
  await assert.rejects(run({ h5: 6, pixel: 10 }), /admission ceiling \(5\)/);
  await assert.rejects(run({ h5: 25, pixel: 51, admissionCeilings: { h5: 25, pixel: 50 } }), /admission ceiling \(50\)/);
  await assert.rejects(run({ h5: 1, pixel: 1, admissionCeilings: { h5: 0, pixel: 10 } }), /Invalid h5 WS_MAX_CONNECTIONS/);
  await assert.rejects(run({ h5: 5, pixel: 10, rooms: 6 }), /Invalid --rooms/);
  await assert.rejects(run({ h5: 2, pixel: 10, rooms: 5 }), /cover every requested native room/);
});
test('native room count selects hotspot or distributed layout with strict population coverage', () => {
  const out = ['--out', '/tmp/final-capacity-rooms.json'];
  assert.equal(parseOptions(out, {}).rooms, 1);
  assert.equal(parseOptions(out, {}).layout, 'hotspot');
  const distributed = parseOptions(['--h5', '5', '--pixel', '10', '--rooms', '5', ...out], {});
  assert.equal(distributed.rooms, 5);
  assert.equal(distributed.layout, 'distributed');
  for (const rooms of ['0', '6', '1.5', '05', '1e0', ' 2']) {
    assert.throws(() => parseOptions(['--rooms', rooms, ...out], {}), /Invalid --rooms/);
  }
  assert.throws(() => parseOptions(['--rooms', '2', '--rooms', '3', ...out], {}), /Usage/);
  assert.throws(() => parseOptions(['--h5', '4', '--rooms', '5', ...out], {}), /cover every requested native room/);
  assert.throws(() => assertRequestedAdmission({ h5: 5, pixel: 10, rooms: 2, layout: 'hotspot' }), /layout must match/);
});
test('native assignment checks require each exact H5 line and Pixel map/channel', () => {
  const h5 = Array.from({ length: 5 }, (_, index) => ({ index, roomId: `room_vanKhe_${index % 2 + 1}`, ready: true, hp: 100 }));
  const pixel = Array.from({ length: 5 }, (_, index) => ({ index, mapId: 'thanh_truc_lam', khu: index % 2 + 1 }));
  assert.deepEqual(nativeH5Precondition(h5, 2), []);
  assert.deepEqual(nativeRoomAssignments(pixel, 'pixel', 2).map(p => p.expectedRoom), ['thanh_truc_lam:1', 'thanh_truc_lam:2', 'thanh_truc_lam:1', 'thanh_truc_lam:2', 'thanh_truc_lam:1']);
  [h5[0].roomId, h5[1].roomId] = [h5[1].roomId, h5[0].roomId];
  assert.equal(nativeH5Precondition(h5, 2).length, 2, 'Correct aggregate room counts cannot hide swapped clients.');
  h5[2].hp = 0; h5[3].ready = false;
  assert.equal(nativeH5Precondition(h5, 2).length, 4);
  pixel[1].mapId = 'tan_vien'; pixel[2].khu = 2;
  const rooms = nativeRoomAssignments(pixel, 'pixel', 2);
  assert.equal(rooms.filter(p => p.room !== p.expectedRoom).length, 2);
  assert.throws(() => nativeRoomAssignments([], 'other', 2), /Unknown native room game/);
});
test('distributed Pixel native login preserves headroom in its saved starter channel', () => {
  function admit(order, rooms, limit) {
    const occupancy = Array(rooms).fill(0);
    for (const index of order) {
      assert(occupancy[0] < limit, 'Saved channel 1 is full before native login.');
      occupancy[0]++;
      const target = index % rooms;
      if (target !== 0) {
        assert(occupancy[target] < limit, 'Intended target channel is full.');
        occupancy[0]--; occupancy[target]++;
      }
    }
    return occupancy;
  }
  for (const rooms of [1, 2, 5]) {
    const limit = 20, population = rooms * limit, sequential = Array.from({ length: population }, (_, index) => index);
    if (rooms > 1) assert.throws(() => admit(sequential, rooms, limit), /Saved channel 1 is full/);
    const order = nativePixelAdmissionOrder(population, rooms);
    assert.deepEqual([...order].sort((a, b) => a - b), sequential, 'Every indexed client must be admitted exactly once.');
    assert.deepEqual(admit(order, rooms, limit), Array(rooms).fill(limit));
    const evidence = Array.from({ length: population }, (_, index) => ({ index, mapId: 'thanh_truc_lam', khu: index % rooms + 1 }));
    assert(nativeRoomAssignments(evidence, 'pixel', rooms).every((p, index) => p.client === index && p.room === p.expectedRoom));
  }
  for (const [population, rooms] of [[0, 1], [1, 2], [20, 0], [20, 6], [10001, 5]]) {
    assert.throws(() => nativePixelAdmissionOrder(population, rooms), /Invalid native Pixel admission/);
  }
});

test('final log capture preserves server output beyond the previous 8 MiB limit and propagates errors', async () => {
  const bytes = 9 * 1024 * 1024;
  const log = await readServerLog('fixture', (_command, _args, options, callback) => execFile(process.execPath, ['-e', `process.stdout.write('x'.repeat(${bytes})); process.stderr.write('stderr-tail');`], options, callback));
  assert.equal(log.length, bytes + 'stderr-tail'.length);
  assert(log.endsWith('stderr-tail'));
  await assert.rejects(readServerLog('fixture', (_command, _args, _options, callback) => callback(new Error('fixture log failure'), '', '')), /fixture log failure/);
});

test('log severity uses the tracing prefix rather than SQL catalog or message payloads', () => {
  const sql = 'x'.repeat(9 * 1024 * 1024) + '/equip.sfx/error.sfx/forge-fail.sfx/ ERROR thread panicked';
  assert.equal(serverLogLevel('\u001b[2m2026-11-28T21:59:17.928179Z\u001b[0m \u001b[33m WARN\u001b[0m sqlx::query: slow statement db.statement=' + sql), 'warning');
  assert.equal(serverLogLevel('2026-11-28T21:59:17Z INFO game: message="ERROR panicked"'), 'other');
  assert.equal(serverLogLevel('WARN game: SocketError and error.sfx'), 'warning');
});

test('real tracing errors, unstructured Rust panics and fatal runtime errors remain failures', () => {
  for (const line of ['2026-11-28T21:59:17Z ERROR game: persistence failed', '\u001b[31mERROR\u001b[0m game: failed', 'FATAL database unavailable', "thread 'tokio-runtime-worker' panicked at src/main.rs:1:1:", "thread 'main' (123) panicked at src/main.rs:1:1:", 'panicked at src/main.rs:1:1:', 'fatal runtime error: stack overflow, aborting']) assert.equal(serverLogLevel(line), 'error', line);
});

test('final fixture caps exactly match both small VPS configurations', () => {
  assert.equal(Object.values(budgets).reduce((n, b) => n + b.cpu, 0), 2);
  assert.equal(Object.values(budgets).reduce((n, b) => n + b.memoryMiB, 0), 1536);
  assert.deepEqual(budgets.h5, { cpu: .75, memoryMiB: 512, pids: 256 });
  assert.deepEqual(budgets['pixel-db'], { cpu: .25, memoryMiB: 256, pids: 128 });
});
test('database inspection rejects an extra host port or enlarged cap', () => {
  const name = 'game2-final-capacity-fixture', image = 'sha256:' + '1'.repeat(64), runId = '2'.repeat(32);
  const c = { Id: '3'.repeat(64), Name: `/${name}-h5-db`, Image: image, Config: { Image: image, Env: ['POSTGRES_USER=h5_lab', 'POSTGRES_DB=h5_lab'], Labels: { [marker]: 'true', 'vn.game2.final-name': name, 'vn.game2.final-role': 'h5-db', 'vn.game2.final-run': runId, 'vn.game2.final-image': image } }, HostConfig: { NanoCpus: .25e9, Memory: 256 * 1048576, MemorySwap: 256 * 1048576, PidsLimit: 128, NetworkMode: `${name}-net`, PortBindings: {} }, Mounts: [{ Destination: '/var/lib/postgresql/data', Type: 'volume', Name: `${name}-h5-db-data`, RW: true }] };
  assert.equal(validateContainer(c, 'h5-db', { name }, runId), c);
  c.HostConfig.Memory = 512 * 1048576;
  assert.throws(() => validateContainer(c, 'h5-db', { name }, runId), /CPU, RAM/);
  c.HostConfig.Memory = 256 * 1048576; c.HostConfig.PortBindings['5432/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '5432' }];
  assert.throws(() => validateContainer(c, 'h5-db', { name }, runId), /never publish/);
});
function passingReport() {
  const ping = { sent: 180, pongs: 180, pending: 0, completionFractionWithOneInFlight: 1, maxPendingAgeMs: 5, oldestPendingMs: 0 };
  const common = { ready: 1, alive: 1, invalidRooms: [], clientPings: [{ ...ping }], clientMotion: [{ changes: 20, currentAgeMs: 100, maxAgeMs: 10000 }], ramp: {} };
  return { options: { h5: 1, pixel: 1, duration: 180 }, durability: { pass: true }, logs: { h5: { errorLines: 0 }, pixel: { errorLines: 0 } }, resourceErrors: [], measurement: { seconds: 180, driverCpuCores: .1, eventLoopLag: { p95: 1 }, health: { h5: { checks: 90, failures: 0, latency: { p95: 2 } }, pixel: { checks: 90, failures: 0, latency: { p95: 2 } } }, resources: { samples: 181, seconds: 180, maxSampleGapMs: 1000, containers: { h5: { memoryEventsTotal: { oom: 0, oom_kill: 0 } } } }, h5: { ...structuredClone(common), clientRooms: [{ client: 0, room: 'room_vanKhe_1', expectedRoom: 'room_vanKhe_1' }], roomWorkload: [{ room: 'room_vanKhe_1', clients: 1, ownHits: 5 }], rtt: { count: 180, p95: 5 }, ownHits: 5, clientMoves: [900], authoritativeChanges: 1 }, pixel: { ...structuredClone(common), clientRooms: [{ client: 0, room: 'thanh_truc_lam:1', expectedRoom: 'thanh_truc_lam:1' }], roomWorkload: [{ room: 'thanh_truc_lam:1', clients: 1, ownHits: 5 }], pingRtt: { count: 180, p95: 5 }, clientSnapshots: [{ currentAgeMs: 5, maxAgeMs: 150 }], maxSnapshotAgeMs: 150, minClientSnapshotHz: 10, snapshotGap: { count: 1800, p95: 100 }, ownEnemyHits: 5, selfPositionChanges: 10, clientActions: [{ movesSent: 1800, authoritativePositionChanges: 10 }] } } };
}
test('combined verdict preserves recovered stalls, deaths and cleanup durability failures', () => {
  const report = passingReport(); report.durability.actualRewardProgress = true;
  report.durability.nativeCharactersVerifiedAfterRestart = { h5: 1, pixel: 1 };
  report.measurement.h5.clientAuthoritativeChanges = [20];
  report.measurement.resources.containers = Object.fromEntries(Object.keys(budgets).map(role => [role, { memoryEventsTotal: { oom: 0, oom_kill: 0 } }]));
  assert(verdict(report).pass);
  report.measurement.h5.clientAuthoritativeChanges = [0]; assert(verdict(report).reasons.includes('h5_gameplay_progress')); report.measurement.h5.clientAuthoritativeChanges = [20];
  report.measurement.pixel.clientPings[0].maxPendingAgeMs = 2100;
  assert(verdict(report).reasons.includes('pixel_ping_liveness'));
  report.measurement.pixel.clientPings[0].maxPendingAgeMs = 5;
  report.measurement.pixel.deaths = 1;
  assert(verdict(report).reasons.includes('pixel_gameplay_progress'));
  report.measurement.pixel.deaths = 0; report.durability.pass = false;
  assert(verdict(report).reasons.includes('durability_unverified'));
  report.durability.pass = true; report.measurement.resources.containers.h5.memoryEventsTotal.oom_kill = 1;
  assert(verdict(report).reasons.includes('oom'));
});
test('distributed verdict rejects swapped clients or missing measured PvE in any expected room', () => {
  const report = passingReport();
  report.options = { ...report.options, rooms: 2, layout: 'distributed', h5: 2, pixel: 2 };
  report.durability = { pass: true, actualRewardProgress: true, nativeCharactersVerifiedAfterRestart: { h5: 2, pixel: 2 } };
  report.measurement.resources.containers = Object.fromEntries(Object.keys(budgets).map(role => [role, { memoryEventsTotal: { oom: 0, oom_kill: 0 } }]));
  for (const game of ['h5', 'pixel']) {
    const m = report.measurement[game]; m.ready = 2; m.alive = 2;
    m.clientPings = [structuredClone(m.clientPings[0]), structuredClone(m.clientPings[0])];
    m.clientMotion = [structuredClone(m.clientMotion[0]), structuredClone(m.clientMotion[0])];
    m.clientRooms = [0, 1].map(client => { const room = game === 'h5' ? `room_vanKhe_${client + 1}` : `thanh_truc_lam:${client + 1}`; return { client, room, expectedRoom: room }; });
    m.roomWorkload = m.clientRooms.map(p => ({ room: p.room, clients: 1, ownHits: 5 }));
  }
  report.measurement.h5.clientMoves = [900, 900];
  report.measurement.h5.clientAuthoritativeChanges = [20, 20];
  report.measurement.pixel.clientSnapshots = [structuredClone(report.measurement.pixel.clientSnapshots[0]), structuredClone(report.measurement.pixel.clientSnapshots[0])];
  report.measurement.pixel.clientActions = [structuredClone(report.measurement.pixel.clientActions[0]), structuredClone(report.measurement.pixel.clientActions[0])];
  assert(verdict(report).pass);
  for (const game of ['h5', 'pixel']) {
    const m = report.measurement[game];
    [m.clientRooms[0].room, m.clientRooms[1].room] = [m.clientRooms[1].room, m.clientRooms[0].room];
    assert(verdict(report).reasons.includes(`${game}_native_room_assignments`));
    [m.clientRooms[0].room, m.clientRooms[1].room] = [m.clientRooms[1].room, m.clientRooms[0].room];
    m.roomWorkload[1].ownHits = 0;
    assert(verdict(report).reasons.includes(`${game}_room_gameplay_progress`));
    m.roomWorkload[1].ownHits = 5;
    m.roomWorkload[1].room = m.roomWorkload[0].room;
    assert(verdict(report).reasons.includes(`${game}_room_gameplay_progress`));
    m.roomWorkload[1].room = m.clientRooms[1].expectedRoom;
  }
  assert(verdict(report).pass);
});
test('terrain routing rejects crossing a blocked tile even with a free endpoint', () => {
  const map = { id: 'thanh_truc_lam', width: 5, height: 3, ground: ['.....', '..B..', '.....'], legend: { '.': { block: false }, B: { block: true } }, enemies: [], portals: [], props: [], decorations: [] };
  const world = { MapData: { map, village: { id: 'tan_vien', portals: [{ tx: 1, ty: 1, toMap: map.id }] } }, ENEMY_DEFS: {} };
  const geometry = buildFinalRouteGeometry(world);
  assert(geometry.walkable({ x: 48, y: 48 })); assert(geometry.walkable({ x: 112, y: 48 }));
  assert(!geometry.clearTerrain({ x: 48, y: 48 }, { x: 112, y: 48 }));
  assert(advanceFinalMove({ x: 48, y: 48 }, { x: 112, y: 48 }, 64, 0, geometry, [], []).blocked);
});
test('a single movement and a recovered motion freeze cannot pass the timed workload', () => {
  const report = passingReport(); report.durability.actualRewardProgress = true;
  report.durability.nativeCharactersVerifiedAfterRestart = { h5: 1, pixel: 1 };
  report.measurement.h5.clientAuthoritativeChanges = [20];
  report.measurement.resources.containers = Object.fromEntries(Object.keys(budgets).map(role => [role, { memoryEventsTotal: { oom: 0, oom_kill: 0 } }]));
  assert(verdict(report).pass);
  report.measurement.pixel.clientActions[0].movesSent = 1;
  assert(verdict(report).reasons.includes('pixel_gameplay_progress'));
  report.measurement.pixel.clientActions[0].movesSent = 1800;
  for (const game of ['h5', 'pixel']) {
    const motion = new AuthoritativeMotion(0); motion.observe(100);
    report.measurement[game].clientMotion = [motion.summary(180000)];
    assert(verdict(report).reasons.includes(`${game}_motion_liveness`));
    motion.observe(180001); report.measurement[game].clientMotion = [motion.summary(180002)];
    assert.equal(report.measurement[game].clientMotion[0].currentAgeMs, 1);
    assert(verdict(report).reasons.includes(`${game}_motion_liveness`));
    report.measurement[game].clientMotion = [{ changes: 20, currentAgeMs: 100, maxAgeMs: 10000 }];
  }
});
test('warmup gains cannot substitute for rewards after the timed baseline', () => {
  const baseline = { h5: { rows: [{ tuVi: 10, linhThach: 100 }] }, pixel: { rows: [{ exp: 20, stones: 100, kills: 1 }] } };
  const finish = structuredClone(baseline);
  assert.throws(() => earnedRewards(baseline, finish), /after the measurement baseline/);
  finish.h5.rows[0].tuVi++; finish.pixel.rows[0].kills++;
  assert.equal(earnedRewards(baseline, finish).h5.delta.tuVi, 1);
});
test('SQL stability and password login cannot replace native reload for every character', () => {
  const report = passingReport(); report.durability.actualRewardProgress = true;
  report.measurement.h5.clientAuthoritativeChanges = [20];
  report.measurement.resources.containers = Object.fromEntries(Object.keys(budgets).map(role => [role, { memoryEventsTotal: { oom: 0, oom_kill: 0 } }]));
  assert(verdict(report).reasons.includes('durability_unverified'));
  report.durability.nativeCharactersVerifiedAfterRestart = { h5: 1, pixel: 0 };
  assert(verdict(report).reasons.includes('durability_unverified'));
  report.durability.nativeCharactersVerifiedAfterRestart.pixel = 1;
  assert(verdict(report).pass);
});
function nativeSocket(packets) {
  return class extends EventTarget {
    static sent = [];
    constructor() { super(); this.readyState = 0; queueMicrotask(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }); }
    send(value) { this.constructor.sent.push(JSON.parse(value)); for (const packet of packets) queueMicrotask(() => this.dispatchEvent(Object.assign(new Event('message'), { data: JSON.stringify(packet) }))); }
    close() { this.readyState = 3; queueMicrotask(() => this.dispatchEvent(new Event('close'))); }
  };
}
test('post-restart native protocols reload existing characters using fresh tokens', async () => {
  const h5 = { id: 7, name: 'LabH5', realm: 0, layer: 1, tuVi: 10, linhThach: 100, inventory: [{ id: 'stone', qty: 1 }], equipment: {} };
  const h5Save = { ...h5, id: 'r-7' };
  const H5Socket = nativeSocket([{ _op: 'welcome', sessionId: 'sid', state: { players: { sid: {} } }, messages: [{ type: 'me', data: h5Save }] }]);
  const h5Reload = await readNativeCharacter('h5', 'http://127.0.0.1:3190', { token: 'fresh-h5' }, { WebSocketImpl: H5Socket });
  assert.equal(H5Socket.sent[0].options.token, 'fresh-h5'); assertReloadedCharacter('h5', h5, h5Reload);
  const pixel = { id: 'uid', name: 'LabPixel', realm: 'pham_nhan', exp: 20, stones: 100, kills: 1, bag: { bamboo: 1 }, equipment: { ao: 'starter' } };
  const PixelSocket = nativeSocket([{ op: 'welcome', selfId: 'uid', hasChar: true, appearance: { name: 'LabPixel' } }, { op: 'state', reason: 'init', save: pixel }, { op: 'map', mapId: 'thanh_truc_lam', khu: 1 }]);
  const pixelReload = await readNativeCharacter('pixel', 'http://127.0.0.1:3191', { token: 'fresh-pixel' }, { WebSocketImpl: PixelSocket });
  assert.equal(PixelSocket.sent[0].token, 'fresh-pixel'); assertReloadedCharacter('pixel', pixel, pixelReload);
  assert.throws(() => assertReloadedCharacter('pixel', pixel, { ...pixelReload, bag: {} }), /native character reload differs/);
  assert.throws(() => assertReloadedCharacter('h5', h5, { ...h5Reload, tuVi: 0 }), /native character reload differs/);
  const MissingSocket = nativeSocket([{ op: 'welcome', selfId: 'uid', hasChar: false }]);
  await assert.rejects(readNativeCharacter('pixel', 'http://127.0.0.1:3191', { token: 'fresh' }, { WebSocketImpl: MissingSocket }), /lost its existing character/);
  assert.equal(MissingSocket.sent.length, 1, 'Reload verification must never create a replacement character.');
});
test('measurement duration and output are explicit and bounded', () => {
  assert.throws(() => parseOptions(['--duration', '2', '--out', '/tmp/final-capacity.json']), /duration/);
  assert.throws(() => parseOptions(['--duration', '180']), /report path/);
  assert.equal(parseOptions(['--duration', '180', '--out', '/tmp/final-capacity.json']).duration, 180);
});
