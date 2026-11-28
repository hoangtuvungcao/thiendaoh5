import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOptions, parsePressure, Player, freshMetrics, validateGameplayLabInspection, verdict } from './capacity-load.mjs';

test('captures Linux I/O PSI without converting percentages or cumulative microseconds', () => {
  assert.deepEqual(parsePressure('some avg10=3.46 avg60=2.92 avg300=9.66 total=4223883702\nfull avg10=1.30 avg60=0.90 avg300=5.96 total=2369987636\n'), { some: { avg10: 3.46, avg60: 2.92, avg300: 9.66, total: 4223883702 }, full: { avg10: 1.30, avg60: .90, avg300: 5.96, total: 2369987636 } });
});

test('rejects live, nonloopback, credentialed and unacknowledged targets', () => {
  for (const url of ['http://localhost:3180', 'http://192.168.1.10:3180', 'http://127.0.0.1:3100', 'http://127.0.0.1:3101', 'https://127.0.0.1:3180', 'http://a:b@127.0.0.1:3180', 'http://127.0.0.1:3180/redirect']) assert.throws(() => parseOptions(['--url', url, '--lab-ack', 'disposable']));
  assert.throws(() => parseOptions(['--url', 'http://127.0.0.1:3180']));
  assert.equal(parseOptions(['--url', 'http://127.0.0.1:3180', '--lab-ack', 'disposable']).origin, 'http://127.0.0.1:3180');
  for (const args of [['--url', 'http://127.0.0.1:3182'], ['url', 'http://127.0.0.1:3182'], ['--stages', '1,1'], ['--stages', '0'], ['--rooms', '2.5']]) assert.throws(() => parseOptions(['--url', 'http://127.0.0.1:3180', '--lab-ack', 'disposable', ...args]));
});

const inspection = () => ({
  Id: 'a'.repeat(64), Name: '/thiendaoh5-capacity-lab', State: { Running: true, Pid: 1234 },
  Config: { Labels: { 'vn.thiendaoh5.disposable-capacity-lab': 'true', 'vn.thiendaoh5.capacity-run-id': 'b'.repeat(32), 'vn.thiendaoh5.lab-name': 'thiendaoh5-capacity-lab' }, Env: ['POSTGRES_DB=h5_lab', 'POSTGRES_USER=h5_lab'] },
  HostConfig: { NanoCpus: 2e9, Memory: 1792 * 1048576, MemorySwap: 1792 * 1048576 },
  NetworkSettings: { Ports: { '3000/tcp': [{ HostIp: '127.0.0.1', HostPort: '3182' }] } },
  Mounts: [{ Type: 'volume', Destination: '/var/lib/postgresql/data' }],
});

test('recognizes only marked release layouts and keeps PostgreSQL private', () => {
  const origin = 'http://127.0.0.1:3182', info = inspection();
  assert.equal(validateGameplayLabInspection(info, origin).binaryPath, '/opt/game/server');
  delete info.Config.Labels['vn.thiendaoh5.capacity-run-id'];
  assert.throws(() => validateGameplayLabInspection(info, origin));
  info.Config.Labels['vn.thiendaoh5.gameplay-lab'] = 'true';
  assert.equal(validateGameplayLabInspection(info, origin).binaryPath, '/opt/lab/server');
  info.NetworkSettings.Ports['5432/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '5439' }];
  assert.throws(() => validateGameplayLabInspection(info, origin));
});

test('dual gameplay proof requires explicit identity, both release hashes and dedicated loopback ports', () => {
  const info = inspection(), origin = 'http://127.0.0.1:3182';
  info.NetworkSettings.Ports['3001/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '3183' }];
  assert.throws(() => validateGameplayLabInspection(info, origin));
  Object.assign(info.Config.Labels, { 'vn.game2.disposable-dual-capacity-lab': 'true', 'vn.game2.dual': 'true', 'vn.tutienpixel.disposable-capacity-lab': 'true', 'vn.game2.dual-h5-sha256': 'c'.repeat(64), 'vn.game2.dual-pixel-sha256': 'd'.repeat(64) });
  assert.equal(validateGameplayLabInspection(info, origin).mixed, true);
  assert.equal(validateGameplayLabInspection(info, origin).binaryPath, '/opt/game/server');
  delete info.Config.Labels['vn.game2.dual-pixel-sha256'];
  assert.throws(() => validateGameplayLabInspection(info, origin));
  info.Config.Labels['vn.game2.dual-pixel-sha256'] = 'd'.repeat(64);
  info.NetworkSettings.Ports['3001/tcp'][0].HostIp = '0.0.0.0';
  assert.throws(() => validateGameplayLabInspection(info, origin));
});
test('prepares a fixed stored population independently from connected players', () => {
  const base = ['--url', 'http://127.0.0.1:3180', '--lab-ack', 'disposable', '--stages', '5'];
  assert.equal(parseOptions(base).storedCharacters, 5);
  const options = parseOptions([...base, '--stored-characters', '100', '--prepare-only', 'true']);
  assert.equal(options.storedCharacters, 100); assert.equal(options.prepareOnly, true);
  for (const n of ['4', '5.5', '10001']) assert.throws(() => parseOptions([...base, '--stored-characters', n]));
  assert.throws(() => parseOptions([...base, '--prepare-only', 'yes']));
});
test('merges movement deltas and counts only this player hitting actual monsters', () => {
  const m = freshMetrics(), p = new Player({}, 0, {}, () => m); p.session = 'self'; p.players.self = { x: 1, y: 2, hp: 249 }; p.monsters.wolf = { hp: 99 };
  p.onMessage(JSON.stringify({ _op: 'patch', players: { self: { x: 2, y: 3 } } }));
  assert.equal(p.hp, 249); assert.equal(p.x, 2);
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'fx', data: [{ k: 'hit', from: 'other', to: 'wolf', dmg: 10 }, { k: 'hit', from: 'self', to: 'wolf', dmg: 10 }, { k: 'hit', from: 'self', to: 'other', dmg: 10 }, { k: 'hit', from: 'self', to: 'wolf', dmg: 0, dodged: true }, { k: 'hit', from: 'self', to: 'wolf', dmg: 5, by: 'reflect' }] }));
  assert.equal(m.ownHits, 1);
  assert.equal(m.ownDamage, 10); assert.equal(m.ownHitAttempts, 3);
});
test('native monster damage accounts for shields without counting dodges or player hits', () => {
  const m = freshMetrics(), p = new Player({}, 0, {}, () => m); p.session = 'self'; p.monsters.wolf = { hp: 99 };
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'fx', data: [
    { k: 'hit', from: 'self', to: 'wolf', dmg: 0, absorbed: 10, dodged: true },
    { k: 'hit', from: 'self', to: 'wolf', dmg: 0, absorbed: 10 },
    { k: 'hit', from: 'self', to: 'wolf', dmg: 6, absorbed: 4 },
    { k: 'hit', from: 'self', to: 'other-player', dmg: 4 },
  ] }));
  assert.equal(m.ownHitAttempts, 3); assert.equal(m.ownHits, 1); assert.equal(m.ownDamage, 6);
});
test('gameplay client counts matched pongs per player and tolerates malformed native packets', () => {
  const m = freshMetrics(), p = new Player({}, 0, {}, () => m);
  for (const packet of ['null', '[]', 'bad']) p.onMessage(packet);
  assert.equal(m.parseErrors, 3);
  p.pending.set('self:1', performance.now());
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'pong', data: { id: 'other:1' } }));
  assert.equal(p.pongs, 0);
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'pong', data: { id: 'self:1' } }));
  assert.equal(p.pongs, 1); assert.equal(m.pongs, 1); assert.equal(p.pending.size, 0);
});
test('movement diagnostics count real native inputs and expose dead clients losing active input', () => {
  const m = freshMetrics(), sent = [], p = new Player({}, 0, { moveHz: 5, pingHz: 1 }, () => m);
  Object.assign(p, { ready: true, hp: 100, x: 1, y: 2, nextPing: 10000, nextMove: 0, ws: { readyState: 1, bufferedAmount: 0, send: raw => sent.push(JSON.parse(raw)) } });
  p.step(100);
  assert.equal(sent.length, 1); assert.equal(sent[0]._op, 'msg'); assert.equal(sent[0].type, 'pos');
  assert.equal(p.positionsSent, 1); assert.equal(m.positionsSent, 1);
  p.hp = 0; p.step(400);
  assert.equal(p.positionsSent, 1); assert.equal(sent.length, 1);
});
test('active soak resumes native auto-PvE only after the real server respawn', () => {
  const m = freshMetrics(), sent = [], p = new Player({}, 0, { combat: true }, () => m);
  Object.assign(p, { session: 'self', ready: true, hp: 100, ws: { readyState: 1, bufferedAmount: 0, send: raw => sent.push(JSON.parse(raw)) } });
  p.players.self = { x: 1, y: 2, hp: 100 };
  p.onMessage(JSON.stringify({ _op: 'patch', players: { self: { hp: 0 } } }));
  assert.equal(m.deaths, 1); assert.equal(sent.length, 0);
  p.onMessage(JSON.stringify({ _op: 'patch', players: { self: { x: 3, y: 4, hp: 100 } } }));
  assert.equal(m.autoResumes, 1); assert.deepEqual(sent, [{ _op: 'msg', type: 'auto', data: { on: true, hunt: 'near' } }]);
  p.onMessage(JSON.stringify({ _op: 'patch', players: { self: { hp: 110 } } }));
  assert.equal(sent.length, 1);
});
test('fast completed pings cannot hide blocked streams, OOM, or driver saturation', () => {
  const s = { target: 10, ready: 10, admissionErrors: [], drops: 0, errors: 0, parseErrors: 0, ramp: {}, rtt: { count: 100, p95: 10 }, pingsSent: 100, pongs: 100, pingCoverageClients: 10, overduePings: 0, ownHits: 10, driverCpuCores: .1, loop: { p95: 1 }, resources: { memoryEventsDelta: {} } }, o = { combat: true, maxRtt: 200 };
  assert.equal(verdict(s, o).pass, true);
  assert.equal(verdict({ ...s, overduePings: 1 }, o).pass, false);
  assert.equal(verdict({ ...s, pongs: 50 }, o).pass, false);
  assert.equal(verdict({ ...s, pingCoverageClients: 9 }, o).pass, false);
  assert.equal(verdict({ ...s, resources: { memoryEventsDelta: { oom_kill: 1 } } }, o).pass, false);
  assert.equal(verdict({ ...s, driverCpuCores: .95 }, o).driverLimited, true);
  assert.equal(verdict({ ...s, resources: null }, o).pass, false);
  assert.equal(verdict({ ...s, resourceError: 'permission denied' }, o).pass, false);
});
