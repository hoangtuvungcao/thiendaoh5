import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import test from 'node:test';
import path from 'node:path';
import { root, budgets, marker, admissionCeilings, admissionEnvironment, validateContainer, publicManifest } from './capacity-final-lab.mjs';
import { parseOptions, verdict, AuthoritativeMotion, earnedRewards, readNativeCharacter, assertReloadedCharacter, readServerLog, serverLogLevel } from './probe-dual-final-capacity.mjs';
import { buildFinalRouteGeometry, advanceFinalMove } from './capacity-final-route.mjs';

function gameFixture(role) {
  const name = 'game2-final-capacity-fixture', image = 'sha256:' + '1'.repeat(64), runId = '2'.repeat(32), binary = '/tmp/frozen-' + role + '-server';
  const o = { name, ports: { h5: '3190', pixel: '3191' } }, b = budgets[role], port = role === 'h5' ? '3000/tcp' : '3001/tcp';
  const c = {
    Id: (role === 'h5' ? '4' : '5').repeat(64), Name: '/' + name + '-' + role, Image: image,
    Config: { Image: image, User: '999:999', Env: ['APP_ENV=production', admissionEnvironment(role)], Labels: { [marker]: 'true', 'vn.game2.final-name': name, 'vn.game2.final-role': role, 'vn.game2.final-run': runId, 'vn.game2.final-image': image, 'vn.game2.final-binary-path': binary, 'vn.game2.final-binary-sha256': 'a'.repeat(64) } },
    HostConfig: { NanoCpus: b.cpu * 1e9, Memory: b.memoryMiB * 1048576, MemorySwap: b.memoryMiB * 1048576, PidsLimit: b.pids, NetworkMode: name + '-net', PortBindings: { [port]: [{ HostIp: '127.0.0.1', HostPort: o.ports[role] }] }, ReadonlyRootfs: true },
    Mounts: [{ Destination: '/opt/game/server', Type: 'bind', Source: binary, RW: false }, { Destination: '/opt/game/web', Type: 'bind', Source: path.join(root, role === 'h5' ? 'thiendaoh5' : 'tutienpixel', 'web'), RW: false }],
  };
  return { c, o, runId };
}
test('production game launch environments set explicit measured admission ceilings', () => {
  assert.deepEqual(admissionCeilings, { h5: 5, pixel: 10 });
  assert.equal(admissionEnvironment('h5'), 'WS_MAX_CONNECTIONS=5');
  assert.equal(admissionEnvironment('pixel'), 'WS_MAX_CONNECTIONS=10');
  assert.throws(() => admissionEnvironment('h5-db'), /Unknown game admission role/);
  assert.throws(() => admissionEnvironment('toString'), /Unknown game admission role/);
});
test('game inspection rejects missing, invalid, changed and duplicate admission ceilings', () => {
  for (const role of ['h5', 'pixel']) {
    const { c, o, runId } = gameFixture(role);
    assert.equal(validateContainer(c, role, o, runId), c);
    for (const value of [undefined, '', '0', '-1', 'not-a-number', role === 'h5' ? '10' : '5', String(admissionCeilings[role] + 1)]) {
      c.Config.Env = ['APP_ENV=production', ...(value === undefined ? [] : ['WS_MAX_CONNECTIONS=' + value])];
      assert.throws(() => validateContainer(c, role, o, runId), /WS_MAX_CONNECTIONS admission ceiling/);
    }
    c.Config.Env = ['APP_ENV=production', admissionEnvironment(role), admissionEnvironment(role)];
    assert.throws(() => validateContainer(c, role, o, runId), /WS_MAX_CONNECTIONS admission ceiling/);
    c.Config.Env = undefined;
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
  return { options: { h5: 1, pixel: 1, duration: 180 }, durability: { pass: true }, logs: { h5: { errorLines: 0 }, pixel: { errorLines: 0 } }, resourceErrors: [], measurement: { seconds: 180, driverCpuCores: .1, eventLoopLag: { p95: 1 }, health: { h5: { checks: 90, failures: 0, latency: { p95: 2 } }, pixel: { checks: 90, failures: 0, latency: { p95: 2 } } }, resources: { samples: 181, seconds: 180, maxSampleGapMs: 1000, containers: { h5: { memoryEventsTotal: { oom: 0, oom_kill: 0 } } } }, h5: { ...structuredClone(common), rtt: { count: 180, p95: 5 }, ownHits: 5, clientMoves: [900], authoritativeChanges: 1 }, pixel: { ...structuredClone(common), pingRtt: { count: 180, p95: 5 }, clientSnapshots: [{ currentAgeMs: 5, maxAgeMs: 150 }], maxSnapshotAgeMs: 150, minClientSnapshotHz: 10, snapshotGap: { count: 1800, p95: 100 }, ownEnemyHits: 5, selfPositionChanges: 10, clientActions: [{ movesSent: 1800, authoritativePositionChanges: 10 }] } } };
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
