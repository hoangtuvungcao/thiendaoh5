#!/usr/bin/env node
// Native H5 protocol. Node 22+, or Node 20 --experimental-websocket.
import { readFile, writeFile, rename } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
const fetchLabRequest = (origin, path, options) => fetch(origin + path, { ...options, redirect: 'error' });

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
export class Histogram {
  constructor() { this.bins = new Uint32Array(60001); this.count = 0; this.sum = 0; this.max = 0; }
  add(n) { if (!Number.isFinite(n) || n < 0) return; this.bins[Math.min(60000, Math.round(n))]++; this.count++; this.sum += n; this.max = Math.max(this.max, n); }
  summary() { const p = q => { if (!this.count) return null; let n = 0; for (let i = 0; i < this.bins.length; i++) { n += this.bins[i]; if (n >= Math.ceil(this.count * q)) return i; } return 60000; }; return { count: this.count, mean: this.count ? +(this.sum / this.count).toFixed(2) : null, p50: p(.5), p95: p(.95), p99: p(.99), max: +this.max.toFixed(2), unit: 'ms' }; }
}
export function parseOptions(argv) {
  const a = {};
  const known = ['url', 'lab-ack', 'lab-name', 'stages', 'duration', 'warmup', 'move-hz', 'ping-hz', 'rooms', 'accounts', 'out', 'max-rtt', 'connect-rate', 'combat', 'timeout', 'stored-characters', 'prepare-only'];
  for (let i = 0; i < argv.length; i += 2) { const key = argv[i]?.match(/^--([a-z-]+)$/)?.[1]; if (!known.includes(key) || a[key] !== undefined || argv[i + 1] === undefined || argv[i + 1].startsWith('--')) throw new Error(`Invalid or duplicate option ${argv[i]}`); a[key] = argv[i + 1]; }
  const u = new URL(a.url ?? '');
  if (a['lab-ack'] !== 'disposable' || u.protocol !== 'http:' || !['127.0.0.1', '[::1]'].includes(u.hostname) || !u.port || Number(u.port) < 1024 || u.username || u.password || u.pathname !== '/' || u.search || u.hash || ['3000', '3001', '3100', '3101', '5173', '5174'].includes(u.port)) throw new Error('Requires explicit loopback HTTP lab URL on an unused dedicated port and --lab-ack disposable.');
  const num = (k, d, lo, hi) => { const n = Number(a[k] ?? d); if (!Number.isFinite(n) || n < lo || n > hi) throw new Error(`Invalid --${k}`); return n; };
  const stages = (a.stages ?? '10,25,50,100').split(',').map(Number);
  if (stages.length > 12 || stages.some((n, i) => !Number.isInteger(n) || n < 1 || n > 1000 || i > 0 && n <= stages[i - 1])) throw new Error('Stages must contain at most 12 increasing integers 1..1000.');
  const labName = a['lab-name'] ?? process.env.H5_LAB_NAME ?? 'game2-h5-capacity-current';
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.-]+$/.test(labName)) throw new Error('Invalid lab name.');
  for (const key of ['combat', 'prepare-only']) if (!['true', 'false'].includes(a[key] ?? (key === 'combat' ? 'true' : 'false'))) throw new Error(`Invalid --${key}.`);
  const rooms = num('rooms', 1, 1, 10); if (!Number.isInteger(rooms)) throw new Error('Rooms must be integral.');
  const storedCharacters = num('stored-characters', Math.max(...stages), Math.max(...stages), 10000); if (!Number.isInteger(storedCharacters)) throw new Error('Stored character population must be integral.');
  return { origin: u.origin, labName, stages, storedCharacters, prepareOnly: (a['prepare-only'] ?? 'false') === 'true', duration: num('duration', 45, 2, 1800), warmup: num('warmup', 10, 0, 120), moveHz: num('move-hz', 5, .1, 10), pingHz: num('ping-hz', 1, .1, 5), rooms, accounts: a.accounts, out: a.out, maxRtt: num('max-rtt', 200, 1, 60000), connectRate: num('connect-rate', 5, .1, 20), combat: (a.combat ?? 'true') === 'true', timeout: num('timeout', 30, 1, 120) };
}
export function validateGameplayLabInspection(c, origin) {
  const labels = c?.Config?.Labels ?? {}, mixed = labels['vn.thiendaoh5.mixed-lab'] === 'true';
  if (!/^[a-f0-9]{64}$/.test(c?.Id ?? '') || !c.State?.Running || labels['vn.thiendaoh5.disposable-capacity-lab'] !== 'true' || labels['vn.thiendaoh5.gameplay-lab'] !== 'true') throw new Error('Expected this runner\'s labelled disposable H5 gameplay lab.');
  if (c.HostConfig?.NanoCpus !== 2e9 || c.HostConfig?.Memory !== 1792 * 1048576 || c.HostConfig?.MemorySwap !== c.HostConfig.Memory) throw new Error('Requires verified 2 CPU / 1792 MiB shared cgroup with no swap.');
  const ports = c.NetworkSettings?.Ports ?? {}, binding = ports['3000/tcp'];
  if (binding?.length !== 1 || binding[0].HostIp !== '127.0.0.1' || binding[0].HostPort !== new URL(origin).port) throw new Error('Origin must match this lab\'s loopback H5 port.');
  for (const [port, bindings] of Object.entries(ports)) if (bindings?.length && !(port === '3000/tcp' || mixed && port === '3001/tcp')) throw new Error('PostgreSQL and unrelated ports must remain private.');
  if (mixed) {
    const pixel = ports['3001/tcp'];
    if (labels['vn.tutienpixel.disposable-capacity-lab'] !== 'true' || pixel?.length !== 1 || pixel[0].HostIp !== '127.0.0.1' || ['3000', '3001', '3100', '3101', '5173', '5174'].includes(pixel[0].HostPort)) throw new Error('Mixed lab requires its own loopback Pixel endpoint.');
  }
  if (!['POSTGRES_DB=h5_lab', 'POSTGRES_USER=h5_lab'].every(value => c.Config.Env?.includes(value))) throw new Error('Expected isolated gameplay lab database.');
  return { binaryPath: '/opt/lab/server', mixed, labels };
}
function inspectLab(o) {
  let endpoint = process.env.DOCKER_HOST;
  if (process.env.DOCKER_CONTEXT || !endpoint) endpoint = execFileSync('docker', ['context', 'inspect', '--format', '{{.Endpoints.docker.Host}}', ...(process.env.DOCKER_CONTEXT ? [process.env.DOCKER_CONTEXT] : [])], { encoding: 'utf8', timeout: 10000 }).trim();
  if (!endpoint?.startsWith('unix:///')) throw new Error('Requires local Docker Unix socket.');
  const inspected = JSON.parse(execFileSync('docker', ['inspect', o.labName], { encoding: 'utf8', timeout: 10000 }));
  if (!Array.isArray(inspected) || inspected.length !== 1) throw new Error('Expected exactly one disposable lab container.');
  const c = inspected[0], { binaryPath, mixed } = validateGameplayLabInspection(c, o.origin);
  const fingerprint = path => execFileSync('docker', ['exec', c.Id, 'sha256sum', path], { encoding: 'utf8', timeout: 10000 }).trim().split(/\s+/)[0];
  const binarySha256 = fingerprint(binaryPath), pixelBinarySha256 = mixed ? fingerprint('/opt/lab/pixel-server') : undefined;
  if (!/^[a-f0-9]{64}$/.test(binarySha256) || mixed && !/^[a-f0-9]{64}$/.test(pixelBinarySha256)) throw new Error('Cannot fingerprint gameplay lab releases.');
  return { id: c.Id, pid: c.State.Pid, image: c.Image, binaryPath, binarySha256, mixed, postgresDatabase: 'h5_lab', postgresClusters: 1, ...(mixed ? { pixelBinarySha256 } : {}), cpu: c.HostConfig.NanoCpus / 1e9, memoryMiB: c.HostConfig.Memory / 1048576, memorySwap: c.HostConfig.MemorySwap };
}
export function freshMetrics() { return { rtt: new Histogram(), loop: new Histogram(), selfGap: new Histogram(), packets: 0, bytes: 0, patches: 0, positionsSent: 0, pingsSent: 0, pongs: 0, maxPendingPingAgeMs: 0, backpressureBytesMax: 0, errors: 0, parseErrors: 0, drops: 0, corrections: 0, ownHits: 0, ownCasts: 0, hpDecreases: 0, hpIncreases: 0, autoAcks: 0, fx: 0, examples: [] }; }
export class Player {
  constructor(account, index, o, getMetrics) { Object.assign(this, { account, index, o, getMetrics, ready: false, closing: false, players: {}, monsters: {}, pending: new Map(), ownHits: 0, ownCasts: 0, messages: 0, pongs: 0, positionsSent: 0 }); }
  pingMetrics(metrics) { if (this.measuredPings?.metrics !== metrics) this.measuredPings = { metrics, sent: 0, pongs: 0, maxPendingAgeMs: 0 }; return this.measuredPings; }
  observePending(now) {
    const metrics = this.getMetrics(), stats = this.pingMetrics(metrics);
    for (const request of this.pending.values()) { const age = Math.max(0, now - request.at); stats.maxPendingAgeMs = Math.max(stats.maxPendingAgeMs, age); metrics.maxPendingPingAgeMs = Math.max(metrics.maxPendingPingAgeMs, age); request.stats.maxPendingAgeMs = Math.max(request.stats.maxPendingAgeMs, age); }
  }
  pingSummary(metrics, now) {
    this.observePending(now); const stats = this.pingMetrics(metrics); let pending = 0, oldestPendingMs = 0;
    for (const request of this.pending.values()) { if (request.metrics === metrics) pending++; oldestPendingMs = Math.max(oldestPendingMs, now - request.at); }
    return { client: this.index, sent: stats.sent, pongs: stats.pongs, pending, oldestPendingMs, maxPendingAgeMs: stats.maxPendingAgeMs, completionFractionWithOneInFlight: stats.sent ? Math.min(1, (stats.pongs + Math.min(1, pending)) / stats.sent) : 0 };
  }
  send(type, data) { if (this.ws?.readyState !== 1) return false; const m = this.getMetrics(); m.backpressureBytesMax = Math.max(m.backpressureBytesMax, this.ws.bufferedAmount); try { this.ws.send(JSON.stringify({ _op: 'msg', type, data })); m.backpressureBytesMax = Math.max(m.backpressureBytesMax, this.ws.bufferedAmount); return true; } catch { return false; } }
  async connect() {
    this.ws = new WebSocket(this.o.origin.replace('http:', 'ws:') + '/ws/world');
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => { this.ws.close(); reject(new Error(`Client ${this.index}: welcome timeout`)); }, this.o.timeout * 1000);
      this.ws.addEventListener('open', () => this.ws.send(JSON.stringify({ _op: 'join', options: { token: this.account.token, mapId: 'vanKhe', line: this.index % this.o.rooms + 1 } })));
      this.ws.addEventListener('message', event => { const p = this.onMessage(event.data); if (p?._op === 'welcome') { clearTimeout(timeout); const lines = p.messages?.find(message => message.type === 'lines')?.data, requestedLine = this.index % this.o.rooms + 1; if (!p.sessionId || p.roomId !== `room_vanKhe_${requestedLine}` || !p.state?.players?.[p.sessionId] || lines?.line !== requestedLine || !Array.isArray(lines.list) || lines.list.length < this.o.rooms) { reject(new Error(`Client ${this.index}: native welcome or requested line was not verified`)); return; } this.session = p.sessionId; this.roomId = p.roomId; this.players = p.state.players ?? {}; this.monsters = p.state.monsters ?? {}; this.updateSelf(); this.ready = true; this.nextPing = performance.now() + this.index % 10 * 50; this.nextMove = performance.now() + this.index % 5 * 40; if (this.o.combat) this.send('auto', { on: true, hunt: 'near' }); resolve(); } else if (p?._op === 'error') { clearTimeout(timeout); reject(new Error(`Client ${this.index}: ${p.message}`)); } });
      this.ws.addEventListener('error', () => { clearTimeout(timeout); if (this.ready) this.getMetrics().errors++; reject(new Error(`Client ${this.index}: websocket error`)); });
      this.ws.addEventListener('close', event => { clearTimeout(timeout); if (!this.closing) { const m = this.getMetrics(); m.drops++; if (m.examples.length < 8) m.examples.push({ client: this.index, closeCode: event.code, reason: event.reason }); } this.ready = false; reject(new Error(`Client ${this.index}: closed ${event.code}`)); });
    });
  }
  updateSelf() { const p = this.players[this.session]; if (p) { this.x = p.x; this.y = p.y; this.hp = p.hp; } }
  onMessage(raw) {
    const m = this.getMetrics(); m.packets++; this.messages++; m.bytes += typeof raw === 'string' ? Buffer.byteLength(raw) : raw.byteLength;
    let p; try { p = JSON.parse(raw); if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('Invalid native packet.'); } catch { m.parseErrors++; return; }
    const now = performance.now();
    if (p._op === 'error' || p._op === 'msg' && p.type === 'toast' && p.data?.kind === 'error') { m.errors++; if (m.examples.length < 8) m.examples.push({ client: this.index, packet: p }); }
    if (p._op === 'patch') {
      m.patches++; for (const [id, value] of Object.entries(p.players ?? {})) this.players[id] = { ...this.players[id], ...value }; for (const [id, value] of Object.entries(p.monsters ?? {})) this.monsters[id] = { ...this.monsters[id], ...value };
      for (const id of p.removedPlayers ?? []) delete this.players[id]; for (const id of p.removedMonsters ?? []) delete this.monsters[id];
      if (p.players?.[this.session]) { if (this.lastSelf !== undefined) m.selfGap.add(now - this.lastSelf); this.lastSelf = now; const hp = this.hp; this.updateSelf(); if (hp > this.hp) m.hpDecreases++; if (hp < this.hp) m.hpIncreases++; }
    }
    if (p._op === 'msg') {
      if (p.type === 'pong' && this.pending.has(p.data?.id)) { this.observePending(now); const request = this.pending.get(p.data.id); request.metrics.rtt.add(now - request.at); request.metrics.pongs++; request.stats.pongs++; this.pending.delete(p.data.id); this.pongs++; }
      if (p.type === 'correct') { this.x = p.data.x; this.y = p.data.y; m.corrections++; }
      if (p.type === 'me' && p.data?.auto === true) m.autoAcks++;
      if (p.type === 'fx' && Array.isArray(p.data)) for (const fx of p.data) { m.fx++; if (fx.from === this.session && fx.k === 'hit' && this.monsters[fx.to]) { m.ownHits++; this.ownHits++; } if (fx.from === this.session && fx.k === 'cast') { m.ownCasts++; this.ownCasts++; } }
    }
    return p;
  }
  step(now) {
    if (!this.ready || this.ws.readyState !== 1) return;
    const m = this.getMetrics();
    this.observePending(now);
    if (now >= this.nextPing) { this.seq = (this.seq ?? 0) + 1; const id = `${this.index}:${this.seq}`; if (this.send('ping', { id })) { const stats = this.pingMetrics(m); stats.sent++; this.pending.set(id, { at: now, metrics: m, stats }); m.pingsSent++; } this.nextPing = now + 1000 / this.o.pingHz; }
    if (now >= this.nextMove && this.hp > 0 && Number.isFinite(this.x) && Number.isFinite(this.y)) {
      // Small legitimate positional inputs while server auto-PvE chases actual monsters.
      const angle = now / 2000 + this.index, x = Math.max(.2, Math.min(47.8, this.x + Math.cos(angle) * .08)), y = Math.max(.2, Math.min(35.8, this.y + Math.sin(angle) * .08));
      if (this.send('pos', { x, y })) { m.positionsSent++; this.positionsSent++; }
      this.nextMove = now + 1000 / this.o.moveHz;
    }
  }
  close() { this.closing = true; this.ready = false; if (this.ws?.readyState < 2) this.ws.close(1000, 'disposable lab complete'); }
}
export function verifyStoredCharacterPopulation(actual, cached, expected) {
  if (!Number.isSafeInteger(actual) || actual !== expected || cached !== expected) throw new Error(`Stored character population must exactly match the fixed requested population (${expected}); stored=${actual}, cached=${cached}.`);
  return actual;
}
export function verifyStoredPopulation(actual, cached, expected) {
  verifyStoredCharacterPopulation(actual?.characters, cached, expected);
  if (!Number.isSafeInteger(actual?.accounts) || actual.accounts !== expected || actual.labAccounts !== expected) throw new Error(`Stored accounts must exactly match the fixed native lab population (${expected}); accounts=${actual?.accounts}, labAccounts=${actual?.labAccounts}.`);
  return actual;
}
export function parsePressure(value) {
  return Object.fromEntries(value.trim().split('\n').map(line => { const [kind, ...fields] = line.split(/\s+/); return [kind, Object.fromEntries(fields.map(field => { const [name, number] = field.split('='); return [name, Number(number)]; }))]; }));
}
async function sample(cgroup) {
  const read = name => readFile(`${cgroup}/${name}`, 'utf8');
  const [cpu, memory, peak, events, hostIo, labIo] = await Promise.all([...['cpu.stat', 'memory.current', 'memory.peak', 'memory.events'].map(read), readFile('/proc/pressure/io', 'utf8'), read('io.pressure')]);
  const fields = s => Object.fromEntries(s.trim().split('\n').map(line => { const [k, n] = line.split(/\s+/); return [k, Number(n)]; }));
  return { at: Date.now(), cpu: fields(cpu), memoryBytes: Number(memory), peakBytes: Number(peak), memoryEvents: fields(events), hostIo: parsePressure(hostIo), labIo: parsePressure(labIo) };
}
function summarizeResources(s) {
  if (s.length < 2) return null; const first = s[0], last = s.at(-1), seconds = (last.at - first.at) / 1000, delta = key => (last.cpu[key] ?? 0) - (first.cpu[key] ?? 0);
  const pressure = key => ({ startedAt: new Date(first.at).toISOString(), finishedAt: new Date(last.at).toISOString(), before: first[key], after: last[key], maxSampledAvg10: Object.fromEntries(['some', 'full'].map(kind => [kind, Math.max(...s.map(x => x[key][kind]?.avg10 ?? 0))])), stalledPercent: Object.fromEntries(['some', 'full'].map(kind => [kind, +(((last[key][kind]?.total ?? 0) - (first[key][kind]?.total ?? 0)) / 1e6 / seconds * 100).toFixed(3)])) });
  return { samples: s.length, seconds, maxSampleGapSeconds: Math.max(...s.slice(1).map((x, i) => (x.at - s[i].at) / 1000)), meanCpuCores: +(delta('usage_usec') / 1e6 / seconds).toFixed(3), quotaPercent: +(delta('usage_usec') / 1e6 / seconds / 2 * 100).toFixed(2), throttledPeriods: delta('nr_throttled'), periods: delta('nr_periods'), throttledSeconds: delta('throttled_usec') / 1e6, peakSampledMemoryMiB: +(Math.max(...s.map(x => x.memoryBytes)) / 1048576).toFixed(2), lifetimePeakMemoryMiB: +(last.peakBytes / 1048576).toFixed(2), memoryEventsTotal: last.memoryEvents, memoryEventsDelta: Object.fromEntries(Object.keys(last.memoryEvents).map(k => [k, last.memoryEvents[k] - first.memoryEvents[k]])), ioPressure: { host: pressure('hostIo'), lab: pressure('labIo') } };
}
export function verdict(s, o) {
  const reasons = [];
  if (s.ready !== s.target || s.admissionErrors.length) reasons.push('admission'); if (s.drops || s.ramp.drops) reasons.push('disconnect'); if (s.errors || s.parseErrors || s.ramp.errors || s.ramp.parseErrors) reasons.push('protocol_error');
  if (!Number.isFinite(s.seconds) || s.seconds < (o.duration ?? s.seconds) || s.interrupted) reasons.push('incomplete_measurement');
  if (!s.rtt.count || s.rtt.p95 > o.maxRtt) reasons.push('ping_p95');
  if (s.pongs + s.target < s.pingsSent * .95 || s.overduePings) reasons.push('missing_or_overdue_pongs');
  if (s.pingCoverageClients !== s.target) reasons.push('per_client_liveness');
  if (!Array.isArray(s.clientPings) || s.clientPings.length !== s.target || s.clientPings.some(p => p.completionFractionWithOneInFlight < .95)) reasons.push('per_client_ping_completion');
  if (s.maxPendingPingAgeMs > 2000 || s.clientPings?.some(p => p.maxPendingAgeMs > 2000)) reasons.push('latched_overdue_ping');
  if (o.combat && !s.ownHits) reasons.push('combat_unverified');
  if (s.storedPopulationBefore?.accounts !== o.storedCharacters || s.storedPopulationBefore?.labAccounts !== o.storedCharacters || s.storedPopulationAfter?.accounts !== o.storedCharacters || s.storedPopulationAfter?.labAccounts !== o.storedCharacters) reasons.push('stored_account_population_changed');
  if (s.storedCharactersBefore !== o.storedCharacters || s.storedCharactersAfter !== o.storedCharacters || s.populationError) reasons.push('stored_population_changed');
  if (s.aliveClients !== s.target || s.movingClients !== s.target || !Number.isFinite(s.minClientPositionsPerSecond) || s.minClientPositionsPerSecond < (o.moveHz ?? 5) * .9) reasons.push('inactive_gameplay_client');
  if (!Array.isArray(s.roomWorkload) || s.roomWorkload.length !== (o.rooms ?? 1) || s.roomWorkload.reduce((n, room) => n + room.clients, 0) !== s.target || s.roomWorkload.some(room => !room.expectedRoom || room.alive !== room.clients || room.moving !== room.clients || o.combat && room.ownHits < 1)) reasons.push('room_gameplay_unverified');
  if (!s.resources || s.resourceError || s.resources.samples < 2 || !Number.isFinite(s.resources.seconds) || s.resources.seconds < s.seconds * .95 || !Number.isFinite(s.resources.maxSampleGapSeconds) || s.resources.maxSampleGapSeconds > 2) reasons.push('resource_measurement_failed');
  if ((s.resources?.memoryEventsDelta.oom ?? 0) || (s.resources?.memoryEventsDelta.oom_kill ?? 0)) reasons.push('oom');
  if ((s.resources?.memoryEventsTotal?.oom ?? 0) || (s.resources?.memoryEventsTotal?.oom_kill ?? 0)) reasons.push('lifetime_oom');
  const driverLimited = s.driverCpuCores > .9 || s.loop.p95 > 50;
  if (driverLimited) reasons.push('driver_limited');
  return { pass: !reasons.length, reasons, driverLimited };
}
export function recordLifetimeOom(report, events) {
  if (!(events.oom || events.oom_kill)) return;
  report.lifetimeOom = true;
  for (const stage of report.stages) { stage.verdict.pass = false; stage.verdict.reasons = [...new Set([...stage.verdict.reasons, 'lifetime_oom'])]; }
}
export async function run(o) {
  if (typeof WebSocket !== 'function') throw new Error('Run Node 20 with --experimental-websocket or use Node 22+.');
  const lab = inspectLab(o), cgEntry = (await readFile(`/proc/${lab.pid}/cgroup`, 'utf8')).trim().split('\n').find(s => s.startsWith('0::'))?.slice(3);
  if (!cgEntry) throw new Error('Requires host-readable cgroup v2.');
  const ownGroup = (await readFile('/proc/self/cgroup', 'utf8')).trim(); if (ownGroup.includes(cgEntry)) throw new Error('Driver must run outside the lab cgroup.');
  const cgroup = `/sys/fs/cgroup${cgEntry}`;
  const request = async (path, body, token) => { const response = await fetchLabRequest(o.origin, path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(o.timeout * 1000) }); const result = await response.json(); if (!response.ok) throw new Error(`${path}: HTTP ${response.status} ${JSON.stringify(result).slice(0, 200)}`); return result; };
  const readiness = await request('/readyz');
  if (readiness.storage !== 'postgresql') throw new Error('The gameplay lab must be ready with PostgreSQL storage.');
  let accounts = [], m = freshMetrics(); const players = [], report = { version: 3, phase: 'scale2', workload: o.combat ? 'active_auto_pve' : 'movement_without_combat', startedAt: new Date().toISOString(), options: o, lab, cgroup, stages: [], setup: { accountsCreated: 0 }, notes: [`Real registered/authenticated H5 characters, native welcome/patch/msg protocol; auto-PvE ${o.combat ? 'ON' : 'OFF'} plus positional input and ping.`, 'Event-driven patches have no fixed snapshot rate; ping completion/RTT measures application queue latency.', 'Scale2 version 3 retains stage-bound per-client ping, recovered-overdue, resource coverage, I/O PSI and lifetime OOM guards; additionally requires an exact fixed stored population, correct room assignments, alive moving clients and verified PvE progress in every requested room.', 'A finite local synthetic run does not establish an absolute CCU maximum, real network latency or browser/device FPS.', 'Host runs other workloads; 1792 MiB leaves 256 MiB nominal VPS OS allowance, but does not reproduce actual VPS hardware or storage.'] };
  const save = async () => { if (o.out) await writeFile(o.out, JSON.stringify(report, null, 2) + '\n'); };
  if (o.accounts) try { const cache = JSON.parse(await readFile(o.accounts, 'utf8')); if (cache.version !== 1 || cache.labId !== lab.id || !Array.isArray(cache.accounts) || cache.accounts.some(a => !/^lab_[a-z0-9_]+$/.test(a.username) || typeof a.token !== 'string' || !a.token.startsWith('tok_'))) throw new Error('Cache must belong to this exact disposable lab container.'); accounts = cache.accounts; } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const runId = Date.now().toString(36); let loop, resourceTimer, resourcePending = null, resources = [];
  try {
    const setupAt = performance.now();
    // Prepare all accounts outside gameplay stages to avoid Argon2/signup confounding steady load.
    for (let i = accounts.length; i < o.storedCharacters; i++) {
      const username = `lab_${runId}_${i}`, token = (await request('/api/register', { username, password: `Capacity-${runId}-password` })).token;
      if (typeof token !== 'string') throw new Error('Registration returned no token.');
      await request('/api/character', { name: `Lab${runId}${i}`, sect: 'thaiHu', appearance: { gender: 'nam', hair: 0, hairColor: 0, skin: 0 } }, token);
      accounts.push({ username, token }); report.setup.accountsCreated++;
      if (o.accounts) { await writeFile(o.accounts + '.tmp', JSON.stringify({ version: 1, labId: lab.id, accounts }), { mode: 0o600 }); await rename(o.accounts + '.tmp', o.accounts); }
    }
    report.setup.seconds = +((performance.now() - setupAt) / 1000).toFixed(2);
    report.setup.cachedAccounts = accounts.length;
    const readStoredPopulation = () => JSON.parse(execFileSync('docker', ['exec', '--user', 'postgres', lab.id, 'psql', '--no-psqlrc', '-U', 'h5_lab', '-d', 'h5_lab', '--tuples-only', '--no-align', '--set', 'ON_ERROR_STOP=1', '--command', `SELECT json_build_object('accounts',(SELECT count(*) FROM h5.accounts),'labAccounts',(SELECT count(*) FROM h5.accounts WHERE left(username,4)='lab_'),'characters',(SELECT count(*) FROM h5.characters));`], { encoding: 'utf8', timeout: 10000 }).trim());
    const storedPopulation = verifyStoredPopulation(readStoredPopulation(), accounts.length, o.storedCharacters);
    report.setup.storedPopulation = storedPopulation;
    report.setup.storedCharacters = storedPopulation.characters;
    report.setup.storedAccounts = storedPopulation.accounts;
    if (o.prepareOnly) { report.setupOnly = true; return report; }
    let expected = performance.now() + 25;
    loop = setInterval(() => { const now = performance.now(); m.loop.add(Math.max(0, now - expected)); expected = now + 25; for (const p of players) p.step(now); }, 25);
    const sampleNow = async () => { if (resourcePending) return resourcePending; resourcePending = (async () => { try { const value = await sample(cgroup); resources.push(value); recordLifetimeOom(report, value.memoryEvents); } catch (error) { report.resourceError = error.message; } finally { resourcePending = null; } })(); return resourcePending; };
    resourceTimer = setInterval(sampleNow, 1000);
    for (const target of o.stages) {
      const storedPopulationBefore = verifyStoredPopulation(readStoredPopulation(), accounts.length, o.storedCharacters);
      const storedCharactersBefore = storedPopulationBefore.characters;
      const admissionErrors = []; m = freshMetrics(); const rampAt = performance.now();
      while (players.length < target) { const at = performance.now(), p = new Player(accounts[players.length], players.length, o, () => m); players.push(p); try { await p.connect(); } catch (e) { admissionErrors.push(e.message); p.close(); break; } await sleep(Math.max(0, 1000 / o.connectRate - (performance.now() - at))); }
      const ramp = { seconds: +((performance.now() - rampAt) / 1000).toFixed(2), errors: m.errors, parseErrors: m.parseErrors, drops: m.drops, autoAcks: m.autoAcks, examples: m.examples };
      await sleep(o.warmup * 1000);
      Object.assign(ramp, { errors: m.errors, parseErrors: m.parseErrors, drops: m.drops, autoAcks: m.autoAcks, examples: m.examples });
      const initialHits = players.map(p => p.ownHits), initialCasts = players.map(p => p.ownCasts), initialMessages = players.map(p => p.messages), initialPositions = players.map(p => p.positionsSent);
      if (resourcePending) await resourcePending;
      m = freshMetrics(); resources = []; await sampleNow(); const start = performance.now(), measuredStartedAt = new Date().toISOString(), cpuBefore = process.cpuUsage();
      process.stderr.write(`H5 ${o.rooms} room(s): measure target=${target}, ready=${players.filter(p => p.ready).length} for ${o.duration}s\n`);
      await sleep(o.duration * 1000); if (resourcePending) await resourcePending; await sampleNow();
      const seconds = (performance.now() - start) / 1000, measuredFinishedAt = new Date().toISOString(), cpu = process.cpuUsage(cpuBefore), now = performance.now(), current = m;
      const clientPings = players.map(p => p.pingSummary(current, now)), clientPongs = clientPings.map(p => p.pongs), clientPositions = players.map((p, i) => p.positionsSent - initialPositions[i]);
      const s = { target, requestedSeconds: o.duration, ready: players.filter(p => p.ready).length, seconds: +seconds.toFixed(3), measuredStartedAt, measuredFinishedAt, admissionErrors, ramp, ...Object.fromEntries(Object.entries(current).filter(([k]) => !['rtt', 'loop', 'selfGap'].includes(k))), rtt: current.rtt.summary(), loop: current.loop.summary(), selfGap: current.selfGap.summary(), clientPings, pingCoverageClients: clientPings.filter(p => p.sent > 0 && p.completionFractionWithOneInFlight >= .95).length, minClientPongs: Math.min(...clientPongs), driverCpuCores: +((cpu.user + cpu.system) / 1e6 / seconds).toFixed(3), packetsPerSecond: +(current.packets / seconds).toFixed(2), receivedMiBPerSecond: +(current.bytes / 1048576 / seconds).toFixed(3), positionsPerSecond: +(current.positionsSent / seconds).toFixed(2), overduePings: players.reduce((n, p) => n + [...p.pending.values()].filter(request => now - request.at > 2000).length, 0), activeHitters: players.filter((p, i) => p.ownHits > initialHits[i]).length, activeCasters: players.filter((p, i) => p.ownCasts > initialCasts[i]).length, minClientPacketsPerSecond: +Math.min(...players.map((p, i) => (p.messages - initialMessages[i]) / seconds)).toFixed(2), roomsObserved: [...new Set(players.filter(p => p.ready).map(p => p.roomId))], resources: summarizeResources(resources) };
      s.aliveClients = players.filter(p => p.ready && p.hp > 0).length; s.movingClients = clientPositions.filter(n => n > 0).length; s.minClientPositionsPerSecond = +(Math.min(...clientPositions) / seconds).toFixed(2); s.minClientOwnHits = Math.min(...players.map((p, i) => p.ownHits - initialHits[i]));
      s.roomWorkload = [...new Set(players.filter(p => p.ready).map(p => p.roomId))].sort().map(roomId => { const indices = players.map((p, i) => p.ready && p.roomId === roomId ? i : -1).filter(i => i >= 0); return { roomId, expectedRoom: indices.every(i => roomId === `room_vanKhe_${i % o.rooms + 1}`), clients: indices.length, alive: indices.filter(i => players[i].hp > 0).length, moving: indices.filter(i => clientPositions[i] > 0).length, positionsSent: indices.reduce((n, i) => n + clientPositions[i], 0), ownHits: indices.reduce((n, i) => n + players[i].ownHits - initialHits[i], 0), activeHitters: indices.filter(i => players[i].ownHits > initialHits[i]).length }; });
      s.storedCharactersBefore = storedCharactersBefore; s.storedPopulationBefore = storedPopulationBefore;
      try { s.storedPopulationAfter = readStoredPopulation(); s.storedCharactersAfter = s.storedPopulationAfter.characters; verifyStoredPopulation(s.storedPopulationAfter, accounts.length, o.storedCharacters); } catch (error) { s.populationError = error.message; }
      s.resourceError = report.resourceError ?? null; s.verdict = verdict(s, o); report.stages.push(s); report.finishedAt = new Date().toISOString(); await save(); process.stderr.write(JSON.stringify(s) + '\n');
      if (!s.verdict.pass) break;
    }
  } catch (error) { report.fatalError = error.message; throw error; }
  finally {
    clearInterval(loop); clearInterval(resourceTimer); if (resourcePending) await resourcePending;
    for (const p of players) p.close();
    try { const cleanup = await sample(cgroup); report.cleanupMemoryEvents = cleanup.memoryEvents; recordLifetimeOom(report, cleanup.memoryEvents); } catch (error) { report.cleanupResourceError = error.message; for (const stage of report.stages) { stage.verdict.pass = false; stage.verdict.reasons = [...new Set([...stage.verdict.reasons, 'cleanup_resource_measurement_failed'])]; } }
    report.finishedAt = new Date().toISOString(); await save();
  }
  return report;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const report = await run(parseOptions(process.argv.slice(2)));
    process.exitCode = report.stages.some(stage => !stage.verdict.pass) ? 1 : 0;
    process.stdout.write(JSON.stringify({ workload: report.workload, setupOnly: report.setupOnly ?? false, highestPassingPlayers: Math.max(0, ...report.stages.filter(stage => stage.verdict.pass).map(stage => stage.target)), firstFailingPlayers: report.stages.find(stage => !stage.verdict.pass)?.target ?? null, binarySha256: report.lab.binarySha256, ...(report.options.out ? { report: report.options.out } : {}) }, null, 2) + '\n');
  } catch (error) { process.stderr.write(error.stack + '\n'); process.exitCode = 2; }
}
