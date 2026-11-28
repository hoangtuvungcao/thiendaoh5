import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { fetchLabRequest, Histogram, LAB_LABEL, parseOptions, stageVerdict, summarizeResources, validateDockerEndpoint, validateLabInspection, validateLabUrl } from './load-test-lib.mjs';
import { freshMetrics, IdlePlayer, run } from './load-test.mjs';

const base = ['--url', 'http://127.0.0.1:3180', '--lab-ack', 'disposable'];

test('capacity URL requires explicit loopback, dedicated port and disposable acknowledgement', () => {
  assert.equal(validateLabUrl('http://127.0.0.1:3180', 'disposable'), 'http://127.0.0.1:3180');
  assert.equal(validateLabUrl('http://[::1]:3182', 'disposable', 3182), 'http://[::1]:3182');
  for (const url of ['https://127.0.0.1:3180', 'http://localhost:3180', 'http://example.com:3180', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001', 'http://127.0.0.1:3100', 'http://127.0.0.1:3101', 'http://127.0.0.1:5173', 'http://127.0.0.1:3180/path', 'http://user@127.0.0.1:3180', 'http://127.0.0.1:3180/?token=secret']) assert.throws(() => validateLabUrl(url, 'disposable'));
  for (const port of [3000, 3001, 3100, 3101, 5173, 5174, 80, 65536, 'evil']) assert.throws(() => validateLabUrl(`http://127.0.0.1:${port}`, 'disposable', port));
  assert.throws(() => validateLabUrl('http://127.0.0.1:3180', 'yes'));
  assert.throws(() => validateLabUrl('http://127.0.0.1:3182', 'disposable'));
});

test('health and authenticated POST requests reject redirects before reaching another origin', async t => {
  let escaped = 0;
  const target = http.createServer((request, response) => { escaped++; request.resume(); response.end('{}'); });
  await new Promise(resolve => target.listen(0, '127.0.0.1', resolve));
  const source = http.createServer((request, response) => { request.resume(); response.writeHead(request.method === 'POST' ? 307 : 302, { Location: `http://127.0.0.1:${target.address().port}/trap` }).end(); });
  await new Promise(resolve => source.listen(0, '127.0.0.1', resolve));
  t.after(() => { for (const server of [source, target]) { server.closeAllConnections(); server.close(); } });
  const origin = `http://127.0.0.1:${source.address().port}`;
  await assert.rejects(fetchLabRequest(origin, '/readyz'), TypeError);
  await assert.rejects(fetchLabRequest(origin, '/api/register', { method: 'POST', body: JSON.stringify({ password: 'lab-only-password' }) }), TypeError);
  await assert.rejects(fetchLabRequest(origin, '/api/character', { method: 'POST', headers: { Authorization: 'Bearer lab-only-token' }, body: '{}' }), TypeError);
  await assert.rejects(fetchLabRequest(origin, `http://127.0.0.1:${target.address().port}/trap`));
  assert.equal(escaped, 0);
});

const fixtureInspection = () => ({
  Id: 'lab-id', State: { Running: true, Pid: 1234 },
  Config: { Labels: { [LAB_LABEL]: 'true' }, Env: ['POSTGRES_DB=h5_lab', 'POSTGRES_USER=h5_lab'] },
  HostConfig: { NanoCpus: 2e9, Memory: 1792 * 1048576, MemorySwap: 1792 * 1048576 },
  NetworkSettings: { Ports: { '3000/tcp': [{ HostIp: '127.0.0.1', HostPort: '3180' }], '5432/tcp': null } },
  Mounts: [{ Type: 'volume', Destination: '/var/lib/postgresql/data', Name: 'anonymous-test-volume' }],
});

test('only the exact marked container, resources, private PostgreSQL and loopback port are accepted', () => {
  assert.equal(validateLabInspection(fixtureInspection(), 'http://127.0.0.1:3180').memoryLimitMiB, 1792);
  const mutate = callback => { const info = fixtureInspection(); callback(info); assert.throws(() => validateLabInspection(info, 'http://127.0.0.1:3180')); };
  mutate(info => { delete info.Config.Labels[LAB_LABEL]; });
  mutate(info => { info.State.Running = false; });
  mutate(info => { info.HostConfig.NanoCpus = 4e9; });
  mutate(info => { info.HostConfig.MemorySwap = -1; });
  mutate(info => { info.Config.Env = ['POSTGRES_DB=existing']; });
  mutate(info => { info.NetworkSettings.Ports['3000/tcp'][0].HostPort = '3100'; });
  mutate(info => { info.NetworkSettings.Ports['3000/tcp'][0].HostIp = '0.0.0.0'; });
  mutate(info => { info.NetworkSettings.Ports['5432/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '5439' }]; });
  mutate(info => { info.Mounts[0].Type = 'bind'; });
});

test('remote Docker endpoints cannot be mistaken for the local capacity lab', () => {
  assert.equal(validateDockerEndpoint('unix:///var/run/docker.sock'), 'unix:///var/run/docker.sock');
  for (const endpoint of ['tcp://127.0.0.1:2375', 'tcp://example.com:2376', 'ssh://example.com', 'unix:///tmp/socket\nremote', '', undefined]) assert.throws(() => validateDockerEndpoint(endpoint));
});

test('shared two-game budget requires explicit mode and a dedicated dual-lab marker', () => {
  const info = fixtureInspection();
  info.NetworkSettings.Ports['3001/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '3181' }];
  assert.throws(() => validateLabInspection(info, 'http://127.0.0.1:3180'));
  assert.throws(() => validateLabInspection(info, 'http://127.0.0.1:3180', 'shared'));
  info.Config.Labels['vn.game2.disposable-dual-capacity-lab'] = 'true';
  assert.equal(validateLabInspection(info, 'http://127.0.0.1:3180', 'shared').budget, 'shared');
  info.NetworkSettings.Ports['5433/tcp'] = [{ HostIp: '127.0.0.1', HostPort: '5433' }];
  assert.throws(() => validateLabInspection(info, 'http://127.0.0.1:3180', 'shared'));
});

test('stage ramps and pacing are bounded and malformed/duplicate options fail closed', () => {
  assert.deepEqual(parseOptions(base).stages, [10, 25, 50, 100, 250, 500]);
  for (const args of [['--stages', '10,5'], ['--stages', '0,10'], ['--stages', '3001'], ['--stages', Array.from({ length: 13 }, (_, index) => index + 1).join(',')], ['--duration', 'Infinity'], ['--rooms', '2.5'], ['--scenario', 'combat'], ['--connect-rate', '100'], ['--stop-on-fail', 'yes'], ['--url', 'http://127.0.0.1:3180'], ['--unknown', '1']]) assert.throws(() => parseOptions([...base, ...args]));
  assert.throws(() => parseOptions(['--lab-ack', 'disposable']));
});

test('bounded histogram preserves latency outliers and nearest-rank percentiles', () => {
  const histogram = new Histogram();
  assert.equal(histogram.summary().p95, null);
  for (let value = 1; value <= 100; value++) histogram.add(value);
  assert.deepEqual([histogram.summary().p50, histogram.summary().p95, histogram.summary().p99], [50, 95, 99]);
  histogram.add(120000); histogram.add(-1); histogram.add(NaN);
  assert.equal(histogram.summary().max, 120000); assert.equal(histogram.summary().count, 101);
});

test('passing capacity requires every client, latency, resource evidence and no OOM/driver limit', () => {
  const good = { target: 50, ready: 50, pingRtt: { count: 50, p95: 50 }, pingCoverageClients: 50, stalledClients: 0, timedOutPings: 0, driverCpuCores: .1, eventLoopLag: { p95: 1 }, resources: { memoryEventsDelta: { oom: 0, oom_kill: 0 } } };
  const options = { maxRtt: 200 };
  assert.equal(stageVerdict(good, options).pass, true);
  for (const patch of [{ ready: 49 }, { dropped: 1 }, { errors: 1 }, { parseErrors: 1 }, { ramp: { admissionErrors: ['full'] } }, { pingRtt: { count: 50, p95: 201 } }, { pingCoverageClients: 49 }, { stalledClients: 1 }, { timedOutPings: 1 }, { resourceErrors: 1 }, { resources: null }, { resources: { memoryEventsDelta: { oom_kill: 1 } } }, { driverCpuCores: 1 }, { eventLoopLag: { p95: 51 } }]) assert.equal(stageVerdict({ ...good, ...patch }, options).pass, false);
  assert.equal(stageVerdict({ ...good, driverCpuCores: 1 }, options).generatorLimited, true);
});

test('resource summary reports the combined cgroup CPU, throttle, memory and OOM deltas', () => {
  const sample = { at: 1000, cpu: { usage_usec: 1000000, nr_throttled: 2, nr_periods: 10, throttled_usec: 1000 }, memoryBytes: 100 * 1048576, memoryPeakBytes: 120 * 1048576, memoryLimitBytes: 1792 * 1048576, memoryEvents: { oom: 0, oom_kill: 0 }, cpuMax: '200000 100000' };
  const summary = summarizeResources([sample, { ...sample, at: 11000, cpu: { usage_usec: 11000000, nr_throttled: 12, nr_periods: 110, throttled_usec: 201000 } }]);
  assert.equal(summary.meanCpuCores, 1); assert.equal(summary.cpuPercentOfQuota, 50); assert.equal(summary.throttledPeriods, 10); assert.equal(summary.throttledSeconds, .2); assert.equal(summary.peakSampledMemoryMiB, 100); assert.equal(summary.memoryLimitMiB, 1792);
});

test('idle clients match native H5 ping, ignore unsolicited pongs and account for timeouts', () => {
  const metrics = freshMetrics(), sent = [];
  const player = new IdlePlayer({}, 3, { pingHz: 1 }, () => metrics);
  player.socket = { readyState: 1, send: raw => sent.push(JSON.parse(raw)) }; player.ready = true; player.nextPing = 0;
  player.step(100);
  assert.deepEqual(sent, [{ _op: 'msg', type: 'ping', data: { id: '3:1' } }]);
  player.onMessage(JSON.stringify({ _op: 'msg', type: 'pong', data: { id: 'forged' } })); assert.equal(metrics.pongs, 0);
  player.onMessage(JSON.stringify({ _op: 'msg', type: 'pong', data: { id: '3:1' } })); assert.equal(metrics.pongs, 1);
  player.step(1200); player.step(5000); assert.equal(metrics.timedOutPings, 1);
  player.onMessage('null'); player.onMessage('[]'); player.onMessage('garbage'); assert.equal(metrics.parseErrors, 3);
  player.onMessage(JSON.stringify({ _op: 'msg', type: 'toast', data: { kind: 'error', text: 'Kênh đã đầy.' } })); assert.equal(metrics.errors, 1);
});

test('unproven lab fails before any health/signup request', async () => {
  const previousFetch = globalThis.fetch; let requests = 0;
  globalThis.fetch = async () => { requests++; throw new Error('unexpected network'); };
  try {
    const report = await run(parseOptions(base), { Socket: class {}, inspectLab: async () => { throw new Error('not disposable'); } });
    assert.equal(report.status, 'error'); assert.equal(requests, 0); assert.equal(report.setup.freshAccounts, 0);
  } finally { globalThis.fetch = previousFetch; }
});

test('real harness lifecycle uses fresh register/character/join/native pings and closes clients', async () => {
  const previousFetch = globalThis.fetch, sockets = [], paths = [];
  class FixtureSocket extends EventTarget {
    constructor() { super(); this.readyState = 0; sockets.push(this); queueMicrotask(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }); }
    emit(packet) { this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(packet) })); }
    send(raw) {
      const packet = JSON.parse(raw);
      if (packet._op === 'join') {
        assert.equal(packet.options.token, 'tok_test_only'); assert.equal(packet.options.line, 1);
        queueMicrotask(() => this.emit({ _op: 'welcome', sessionId: 'fixture', roomId: 'room_vanKhe_1', state: { players: { fixture: {} } }, messages: [{ type: 'lines', data: { line: 1, list: [1, 2, 3, 4, 5].map(line => ({ line, n: 1, cap: 100 })) } }] }));
      } else if (packet._op === 'msg' && packet.type === 'ping') this.emit({ _op: 'msg', type: 'pong', data: packet.data });
      else assert.fail('Idle harness must not issue movement/combat or admin commands.');
    }
    close() { this.readyState = 3; const event = new Event('close'); event.code = 1000; this.dispatchEvent(event); }
  }
  globalThis.fetch = async (url, init) => {
    paths.push(new URL(url).pathname); assert.equal(init.redirect, 'error');
    if (String(url).endsWith('/readyz')) return Response.json({ ok: true, storage: 'postgresql' });
    const body = JSON.parse(init.body);
    if (String(url).endsWith('/api/register')) { assert.match(body.username, /^lab_[0-9a-f]{12}_0$/); return Response.json({ token: 'tok_test_only' }); }
    assert.equal(init.headers.Authorization, 'Bearer tok_test_only'); assert.match(body.name, /^Lab[0-9a-f]{12}0$/); return Response.json({ character: { name: body.name } });
  };
  try {
    let cpu = 0;
    const report = await run(parseOptions([...base, '--stages', '1', '--duration', '2', '--warmup', '0']), {
      Socket: FixtureSocket, inspectLab: async () => ({ containerId: 'fixture', cgroup: '/test' }),
      sample: async () => ({ at: Date.now(), cpu: { usage_usec: cpu += 1000 }, memoryBytes: 100 * 1048576, memoryPeakBytes: 100 * 1048576, memoryLimitBytes: 1792 * 1048576, memoryEvents: { oom_kill: 0 } }),
    });
    assert.equal(report.status, 'all_tested_stages_passed'); assert.equal(report.highestPassingPlayers, 1);
    assert.equal(report.setup.freshAccounts, 1); assert.deepEqual(paths, ['/readyz', '/api/register', '/api/character']);
    assert.ok(report.stages[0].pongs > 0); assert.equal(report.stages[0].pingCoverageClients, 1); assert.equal(sockets.every(socket => socket.readyState === 3), true);
    assert.equal(report.stages[0].nativeLineCapacity, 100);
    assert.equal(JSON.stringify(report).includes('tok_test_only'), false, 'Portable reports must not expose authentication tokens.');
  } finally { for (const socket of sockets) socket.close(); globalThis.fetch = previousFetch; }
});
