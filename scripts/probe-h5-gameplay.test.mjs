import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOptions, parsePressure, Player, freshMetrics, validateGameplayLabInspection, verdict, recordLifetimeOom } from './probe-h5-gameplay.mjs';
const origin = 'http://127.0.0.1:3180';
const base = ['--url', origin, '--lab-ack', 'disposable'];
const inspection = () => ({ Id: 'a'.repeat(64), State: { Running: true }, Config: { Labels: { 'vn.thiendaoh5.disposable-capacity-lab': 'true', 'vn.thiendaoh5.gameplay-lab': 'true' }, Env: ['POSTGRES_DB=h5_lab', 'POSTGRES_USER=h5_lab'] }, HostConfig: { NanoCpus: 2e9, Memory: 1792 * 1048576, MemorySwap: 1792 * 1048576 }, NetworkSettings: { Ports: { '3000/tcp': [{ HostIp: '127.0.0.1', HostPort: '3180' }] } } });
const stage = () => ({ target: 2, ready: 2, seconds: 60, admissionErrors: [], drops: 0, errors: 0, parseErrors: 0, ramp: {}, rtt: { count: 120, p95: 10 }, pingsSent: 120, pongs: 120, pingCoverageClients: 2, overduePings: 0, maxPendingPingAgeMs: 100, clientPings: [0, 1].map(client => ({ client, sent: 60, pongs: 60, maxPendingAgeMs: 100, completionFractionWithOneInFlight: 1 })), ownHits: 10, driverCpuCores: .1, loop: { p95: 1 }, resources: { samples: 62, seconds: 60, maxSampleGapSeconds: 1, memoryEventsDelta: {}, memoryEventsTotal: {} } });
const thresholds = { combat: true, maxRtt: 200 };

test('parses Linux PSI percentages and cumulative microseconds', () => {
  assert.deepEqual(parsePressure('some avg10=3.46 avg60=2.92 avg300=9.66 total=4223883702\nfull avg10=1.30 avg60=0.90 avg300=5.96 total=2369987636\n'), { some: { avg10: 3.46, avg60: 2.92, avg300: 9.66, total: 4223883702 }, full: { avg10: 1.3, avg60: .9, avg300: 5.96, total: 2369987636 } });
});
test('requires acknowledged dedicated loopback origins and nonduplicate valid options', () => {
  for (const url of ['http://localhost:3180', 'http://192.168.1.1:3180', 'http://127.0.0.1:3100', 'http://127.0.0.1:3101', 'https://127.0.0.1:3180', 'http://a:b@127.0.0.1:3180', origin + '/redirect']) assert.throws(() => parseOptions(['--url', url, '--lab-ack', 'disposable']));
  assert.throws(() => parseOptions(['--url', origin]));
  assert.throws(() => parseOptions([...base, '--url', origin]));
  assert.throws(() => parseOptions([...base, '--stages', '10,5']));
  assert.equal(parseOptions(base).origin, origin);
});
test('fixed stored population and preparation-only create no capacity stage', () => {
  const options = parseOptions([...base, '--stages', '5', '--stored-characters', '100', '--prepare-only', 'true']);
  assert.equal(options.storedCharacters, 100); assert.equal(options.prepareOnly, true);
  for (const count of ['4', '5.5', '10001']) assert.throws(() => parseOptions([...base, '--stages', '5', '--stored-characters', count]));
});
test('accepts only our labelled exact resource envelope and loopback port', () => {
  const lab = inspection(); assert.equal(validateGameplayLabInspection(lab, origin).binaryPath, '/opt/lab/server');
  lab.HostConfig.MemorySwap++; assert.throws(() => validateGameplayLabInspection(lab, origin)); lab.HostConfig.MemorySwap--;
  delete lab.Config.Labels['vn.thiendaoh5.gameplay-lab']; assert.throws(() => validateGameplayLabInspection(lab, origin));
});
test('mixed uses our own label and one private PostgreSQL cluster', () => {
  const lab = inspection(); lab.NetworkSettings.Ports['3001/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '3189' }];
  assert.throws(() => validateGameplayLabInspection(lab, origin));
  Object.assign(lab.Config.Labels, { 'vn.thiendaoh5.mixed-lab': 'true', 'vn.tutienpixel.disposable-capacity-lab': 'true' });
  assert.equal(validateGameplayLabInspection(lab, origin).mixed, true);
  lab.NetworkSettings.Ports['5432/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '5439' }]; assert.throws(() => validateGameplayLabInspection(lab, origin));
});
test('merges native deltas and verifies own attacks against actual monsters', () => {
  const m = freshMetrics(), p = new Player({}, 0, {}, () => m); p.session = 'self'; p.players.self = { x: 1, y: 2, hp: 249 }; p.monsters.wolf = { hp: 99 };
  p.onMessage(JSON.stringify({ _op: 'patch', players: { self: { x: 2, y: 3 } } }));
  assert.equal(p.hp, 249); assert.equal(p.x, 2);
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'fx', data: [{ k: 'hit', from: 'other', to: 'wolf' }, { k: 'hit', from: 'self', to: 'wolf' }, { k: 'hit', from: 'self', to: 'other' }] })); assert.equal(m.ownHits, 1);
});
test('replies crossing the warmup boundary cannot inflate current completion', () => {
  const old = freshMetrics(); let m = old; const p = new Player({}, 0, {}, () => m), stats = p.pingMetrics(old); stats.sent = 1;
  p.pending.set('old', { at: performance.now() - 5, metrics: old, stats }); m = freshMetrics();
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'pong', data: { id: 'old' } }));
  assert.equal(old.pongs, 1); assert.equal(m.pongs, 0); assert.equal(p.pingSummary(m, performance.now()).sent, 0);
});
test('recovered stalls remain latched and only actual one inflight ping is allowed', () => {
  const m = freshMetrics(), p = new Player({}, 0, {}, () => m), stats = p.pingMetrics(m); stats.sent = 100; stats.pongs = 90;
  p.pending.set('late', { at: performance.now() - 3000, metrics: m, stats });
  assert.equal(p.pingSummary(m, performance.now()).completionFractionWithOneInFlight, .91);
  p.onMessage(JSON.stringify({ _op: 'msg', type: 'pong', data: { id: 'late' } }));
  assert.equal(p.pending.size, 0); assert.ok(p.pingSummary(m, performance.now()).maxPendingAgeMs >= 3000);
});
test('blocks global-average false passes, stale resource samples and lifetime OOM', () => {
  const s = stage(); assert.equal(verdict(s, thresholds).pass, true);
  assert.equal(verdict({ ...s, clientPings: [s.clientPings[0], { ...s.clientPings[1], completionFractionWithOneInFlight: .94 }] }, thresholds).pass, false);
  assert.equal(verdict({ ...s, maxPendingPingAgeMs: 2001 }, thresholds).pass, false);
  for (const resources of [null, { ...s.resources, seconds: 40 }, { ...s.resources, maxSampleGapSeconds: 2.1 }, { ...s.resources, memoryEventsTotal: { oom_kill: 1 } }]) assert.equal(verdict({ ...s, resources }, thresholds).pass, false);
  assert.equal(verdict({ ...s, driverCpuCores: .95 }, thresholds).driverLimited, true);
});
test('cleanup OOM invalidates previously passing stages', () => {
  const s = stage(); s.verdict = verdict(s, thresholds); const report = { stages: [s] };
  recordLifetimeOom(report, { oom: 0, oom_kill: 1 }); assert.equal(s.verdict.pass, false); assert.ok(s.verdict.reasons.includes('lifetime_oom'));
});
test('malformed native packets are counted instead of crashing the runner', () => {
  const m = freshMetrics(), p = new Player({}, 0, {}, () => m); for (const packet of ['null', '[]', 'bad']) p.onMessage(packet); assert.equal(m.parseErrors, 3);
});
