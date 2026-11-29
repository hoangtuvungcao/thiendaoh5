#!/usr/bin/env node
// One shared measurement clock for real native H5 + Pixel gameplay.
// Run only against capacity-final-lab.mjs with two fresh independent clusters.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';
import { createHash, randomBytes } from 'node:crypto';
import { Player as H5Player, freshMetrics as h5Metrics } from '../probe-h5-scale2.mjs';
import { Player as PixelPlayer, freshMetrics as pixelMetrics, prepareNativeCharacters } from '../../../tutienpixel/scripts/probe-pixel-scale2-safe-route.mjs';
import { nativeStagePrecondition, Histogram } from '../../../tutienpixel/scripts/probe-pixel-scale2-safe-route-lib.mjs';
import { buildFinalRouteGeometry, chooseFinalIntent, advanceFinalMove } from './capacity-final-route.mjs';
import { budgets, roles, admissionEnvironment, maximumAdmissionCeiling, docker, inspectLab, optionsFromEnvironment, publicManifest, readiness, sleep, sql } from './capacity-final-lab.mjs';

export async function readServerLog(containerId, execute = execFile) {
  // Docker retains up to two 10 MiB files. Leave room for both streams and
  // record metadata rather than failing on a legitimate large startup query.
  return new Promise((resolve, reject) => {
    execute('docker', ['logs', containerId], { encoding: 'utf8', timeout: 10000, maxBuffer: 32 * 1024 * 1024 }, (error, stdout, stderr) => error ? reject(error) : resolve(stdout + stderr));
  });
}

export function serverLogLevel(line) {
  const plain = line.replace(/\u001b\[[0-9;]*m/g, '').trimStart();
  // Read tracing's record level, never words inside SQL/catalog/message fields.
  const level = /^(?:\d{4}-\d{2}-\d{2}[T ]\S+\s+)?(TRACE|DEBUG|INFO|WARN|ERROR|FATAL)\b/.exec(plain)?.[1];
  if (level) return level === 'ERROR' || level === 'FATAL' ? 'error' : level === 'WARN' ? 'warning' : 'other';
  // Rust panics and fatal runtime failures can bypass the tracing subscriber.
  return /^(?:thread\s+['"].*['"](?:\s+\([^)]*\))?\s+panicked\b|panicked at\b|fatal runtime error:)/i.test(plain) ? 'error' : 'other';
}

export function assertRequestedAdmission(o) {
  for (const game of ['h5', 'pixel']) {
    const ceiling = Number(admissionEnvironment(game, o.admissionCeilings).slice('WS_MAX_CONNECTIONS='.length));
    assert(Number.isInteger(o[game]) && o[game] >= 1 && o[game] <= ceiling, `Requested ${game} population must be from 1 to this owned fixture's WS_MAX_CONNECTIONS admission ceiling (${ceiling}); set FINAL_${game.toUpperCase()}_WS_LIMIT explicitly before creating a fresh lab.`);
  }
  const rooms = o.rooms ?? 1;
  assert(Number.isInteger(rooms) && rooms >= 1 && rooms <= 5, 'Invalid --rooms; choose 1 through 5 native rooms/channels.');
  assert(o.h5 >= rooms && o.pixel >= rooms, 'Each game population must cover every requested native room/channel.');
  assert(o.layout === undefined || o.layout === (rooms === 1 ? 'hotspot' : 'distributed'), 'The workload layout must match its native room count.');
  return o;
}
function expectedRoom(game, index, rooms) {
  const line = index % rooms + 1;
  return game === 'h5' ? `room_vanKhe_${line}` : `thanh_truc_lam:${line}`;
}
export function nativeRoomAssignments(players, game, rooms = 1) {
  assert(['h5', 'pixel'].includes(game), 'Unknown native room game.');
  assert(Number.isInteger(rooms) && rooms >= 1 && rooms <= 5, 'Invalid native room count.');
  return players.map(p => ({ client: p.index, room: game === 'h5' ? p.roomId : `${p.mapId}:${p.khu}`, expectedRoom: expectedRoom(game, p.index, rooms) }));
}
export function nativeH5Precondition(players, rooms = 1) {
  return nativeRoomAssignments(players, 'h5', rooms).filter((p, i) => !players[i].ready || !(players[i].hp > 0) || p.room !== p.expectedRoom);
}
export function nativePixelAdmissionOrder(population, rooms = 1) {
  assert(Number.isInteger(population) && population >= 1 && population <= maximumAdmissionCeiling && Number.isInteger(rooms) && rooms >= 1 && rooms <= 5 && population >= rooms, 'Invalid native Pixel admission population or room count.');
  const indices = Array.from({ length: population }, (_, index) => index);
  // Native preparation saves everyone in channel 1. Transfer other targets
  // first so a full final channel 1 cannot block their initial native login.
  return [...indices.filter(index => index % rooms !== 0), ...indices.filter(index => index % rooms === 0)];
}
function roomDistribution(assignments) {
  const counts = {};
  for (const { room } of assignments) counts[room] = (counts[room] ?? 0) + 1;
  return counts;
}
export function parseOptions(args, environment = process.env) {
  const values = {};
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.match(/^--([a-z][a-z0-9-]*)$/)?.[1];
    assert(['h5', 'pixel', 'rooms', 'duration', 'warmup', 'out'].includes(key) && values[key] === undefined && args[i + 1] && !args[i + 1].startsWith('--'), 'Usage: node --experimental-websocket scripts/probe-dual-final-capacity.mjs --h5 5 --pixel 10 --rooms 1 --duration 180 --warmup 10 --out /absolute/report.json');
    values[key] = args[i + 1];
  }
  const number = (key, fallback, lo, hi) => { const value = values[key] ?? String(fallback), n = Number(value); assert(/^[1-9]\d*$/.test(value) && Number.isInteger(n) && n >= lo && n <= hi, `Invalid --${key}.`); return n; };
  assert(values.out, 'A sanitized report path is required.');
  const rooms = number('rooms', 1, 1, 5);
  return assertRequestedAdmission({ ...optionsFromEnvironment(environment), h5: number('h5', 5, 1, maximumAdmissionCeiling), pixel: number('pixel', 10, 1, maximumAdmissionCeiling), rooms, layout: rooms === 1 ? 'hotspot' : 'distributed', duration: number('duration', 180, 30, 1800), warmup: number('warmup', 10, 5, 120), out: values.out });
}
const fields = text => Object.fromEntries(text.trim().split('\n').map(line => { const [k, n] = line.split(/\s+/); return [k, Number(n)]; }));
async function cgroupPaths(lab) {
  const own = await readFile('/proc/self/cgroup', 'utf8');
  return Object.fromEntries(await Promise.all(roles.map(async role => {
    const pid = lab.containers[role].State.Pid;
    const entry = (await readFile(`/proc/${pid}/cgroup`, 'utf8')).split('\n').find(line => line.startsWith('0::'))?.slice(3);
    assert(entry && !own.includes(entry), 'Driver must run outside all four readable cgroup-v2 containers.');
    return [role, `/sys/fs/cgroup${entry}`];
  })));
}
async function sample(paths) {
  const entries = await Promise.all(roles.map(async role => {
    const names = ['cpu.stat', 'cpu.max', 'memory.current', 'memory.peak', 'memory.max', 'memory.swap.max', 'memory.events'];
    const values = await Promise.all(names.map(name => readFile(`${paths[role]}/${name}`, 'utf8')));
    const map = Object.fromEntries(names.map((name, i) => [name, values[i].trim()]));
    const b = budgets[role], [quota, period] = map['cpu.max'].split(/\s+/).map(Number);
    assert(quota / period === b.cpu && Number(map['memory.max']) === b.memoryMiB * 1048576 && Number(map['memory.swap.max']) === 0, `The ${role} cgroup budget changed.`);
    return [role, { cpu: fields(map['cpu.stat']), memoryBytes: Number(map['memory.current']), peakBytes: Number(map['memory.peak']), memoryEvents: fields(map['memory.events']) }];
  }));
  return { at: Date.now(), containers: Object.fromEntries(entries) };
}
export function summarizeResources(samples) {
  assert(samples.length >= 2, 'At least two complete resource samples are required.');
  const first = samples[0], last = samples.at(-1), seconds = (last.at - first.at) / 1000;
  const containers = Object.fromEntries(roles.map(role => {
    const a = first.containers[role], b = last.containers[role], delta = key => (b.cpu[key] ?? 0) - (a.cpu[key] ?? 0);
    return [role, { ...budgets[role], meanCpuCores: +(delta('usage_usec') / 1e6 / seconds).toFixed(4), throttledPeriods: delta('nr_throttled'), periods: delta('nr_periods'), throttledSeconds: delta('throttled_usec') / 1e6, peakSampledMemoryMiB: +(Math.max(...samples.map(s => s.containers[role].memoryBytes)) / 1048576).toFixed(2), lifetimePeakMemoryMiB: +(b.peakBytes / 1048576).toFixed(2), memoryEventsTotal: b.memoryEvents, memoryEventsDelta: Object.fromEntries(Object.keys(b.memoryEvents).map(key => [key, b.memoryEvents[key] - a.memoryEvents[key]])) }];
  }));
  return { samples: samples.length, seconds, maxSampleGapMs: Math.max(...samples.slice(1).map((s, i) => s.at - samples[i].at)), meanCpuCores: +Object.values(containers).reduce((n, c) => n + c.meanCpuCores, 0).toFixed(4), peakCombinedSampledMemoryMiB: +(Math.max(...samples.map(s => roles.reduce((n, role) => n + s.containers[role].memoryBytes, 0))) / 1048576).toFixed(2), containers };
}
async function population(lab, game) {
  const username = game === 'h5' ? 'username' : 'username';
  return JSON.parse(await sql(lab, game, `SELECT json_build_object('accounts',(SELECT count(*) FROM ${game}.accounts),'labAccounts',(SELECT count(*) FROM ${game}.accounts WHERE left(${username},4)='lab_'),'characters',(SELECT count(*) FROM ${game}.characters));`));
}
function assertPopulation(value, expected) {
  assert(value.accounts === expected && value.characters === expected && value.labAccounts === expected, 'Stored fixture account/character population changed.');
}
async function request(origin, route, body, token) {
  const response = await fetch(origin + route, { method: body === undefined ? 'GET' : 'POST', redirect: 'error', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }), signal: AbortSignal.timeout(30000) });
  assert(response.ok, `${route.split('?')[0]} returned HTTP ${response.status}.`);
  return response.json();
}
export class FinalPixelPlayer extends PixelPlayer {
  onMessage(raw) {
    const before = this.actionMetrics(this.getMetrics()).authoritativePositionChanges;
    const result = super.onMessage(raw);
    if (this.actionMetrics(this.getMetrics()).authoritativePositionChanges > before) this.authoritativeMotion?.observe(performance.now());
    return result;
  }
  step(now) {
    // Preserve the original native driver's ping/snapshot accounting and clocks.
    // Choose each movement waypoint through terrain-checked graph edges first.
    this.authoritativeMotion?.summary(now);
    const elapsed = this.lastStep === undefined ? 0 : Math.max(0, now - this.lastStep); this.lastStep = now;
    if (!this.ready || this.ws.readyState !== 1) return;
    const m = this.getMetrics(), progress = this.roomProgress(m);
    this.pingSummary(m, now); this.snapshotSummary(m, now);
    progress.readyClientMs += elapsed; m.readyClientMs += elapsed;
    const room = `${this.mapId}:${this.khu}`; m.mapResidenceClientMs[room] = (m.mapResidenceClientMs[room] ?? 0) + elapsed;
    if (this.mapId === this.initialMap) m.initialMapResidenceClientMs += elapsed;
    if (this.downed) { progress.downedClientMs += elapsed; m.downedClientMs += elapsed; }
    if (now >= this.nextPing) {
      this.pingSequence = (this.pingSequence ?? 0) + 1; const t = `${this.index}:${this.pingSequence}`;
      this.pendingPings.set(t, { at: now, metrics: m }); m.pingsSent++; this.pingMetrics(m).sent++;
      this.send({ op: 'ping', t }); this.nextPing = Math.max(this.nextPing + 1000 / this.options.pingHz, now);
      for (const [key, value] of this.pendingPings) if (now - value.at > 60000) this.pendingPings.delete(key);
    }
    if (this.downed) return; // A death invalidates this combat workload; never hide it with a revive.
    if (now < this.nextMove && now < this.nextAttack) return;
    let intent = this.finalIntent;
    const enemy = intent?.enemy && this.enemies.find(e => e.id === intent.enemy.id && !e.d && e.hp > 0);
    if (!intent || now - this.finalIntentAt >= 500 || intent.enemy && !enemy || Math.hypot(intent.waypoint.x - this.x, intent.waypoint.y - this.y) < 3) {
      intent = chooseFinalIntent(this.enemies, { x: this.x, y: this.y }, this.options.enemyTypes, this.options.routeGeometry, this.index, now);
      this.finalIntent = intent; this.finalIntentAt = now;
    } else if (enemy) intent = { ...intent, enemy, ...(intent.approachingEnemy ? { waypoint: enemy } : {}) };
    if (now >= this.nextMove) {
      const dx = intent.waypoint.x - this.x, dy = intent.waypoint.y - this.y;
      const moved = advanceFinalMove({ x: this.x, y: this.y }, intent.waypoint, 100 / this.options.moveHz, intent.approachingEnemy ? 24 : 0, this.options.routeGeometry, this.enemies, this.options.enemyTypes);
      this.x = moved.x; this.y = moved.y; if (moved.blocked) { m.routeBlockedMoves++; this.finalIntent = null; }
      this.send({ op: 'move', x: Math.round(this.x), y: Math.round(this.y), dir: Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 2 : 1 : dy > 0 ? 0 : 3, st: moved.step ? 'walk' : 'idle' });
      m.movesSent++; this.actionMetrics(m).movesSent++; progress.movesSent++;
      this.nextMove = Math.max(this.nextMove + 1000 / this.options.moveHz, now); if (intent.avoidingHazard) m.hazardAvoidanceMoves++;
    }
    if (now >= this.nextAttack) {
      if (intent.enemy) { this.send({ op: 'attack', targetId: intent.enemy.id, ep: this.ep }); m.attacksSent++; this.actionMetrics(m).attacksSent++; progress.attacksSent++; }
      this.nextAttack = Math.max(this.nextAttack + 1000 / this.options.attackHz, now);
    }
  }
}
function summarizeMetrics(metrics) {
  return Object.fromEntries(Object.entries(metrics).map(([key, value]) => [key, value && typeof value.summary === 'function' ? value.summary() : value]));
}
export class FinalH5Player extends H5Player {
  step(now) { this.authoritativeMotion?.summary(now); super.step(now); }
  onMessage(raw) {
    const before = { x: this.x, y: this.y }, result = super.onMessage(raw);
    if (result?._op === 'patch' && result.players?.[this.session] && Number.isFinite(before.x) && Number.isFinite(before.y) && Math.hypot(this.x - before.x, this.y - before.y) > .001) {
      this.authoritativePositionChanges = (this.authoritativePositionChanges ?? 0) + 1;
      this.authoritativeMotion?.observe(performance.now());
    }
    return result;
  }
}
export class AuthoritativeMotion {
  constructor(start) { this.lastAt = start; this.maxAgeMs = 0; this.changes = 0; }
  summary(now) {
    const currentAgeMs = Math.max(0, now - this.lastAt);
    this.maxAgeMs = Math.max(this.maxAgeMs, currentAgeMs);
    return { changes: this.changes, currentAgeMs, maxAgeMs: this.maxAgeMs };
  }
  observe(now) { this.summary(now); this.lastAt = now; this.changes++; }
}
export function verdict(report) {
  const reasons = [], stage = report.measurement;
  if (!stage || stage.seconds < report.options.duration || report.interrupted) reasons.push('incomplete_common_measurement');
  if (!stage) return { pass: false, reasons };
  const { h5, pixel, resources } = stage;
  for (const game of ['h5', 'pixel']) if (!Number.isInteger(stage.health?.[game]?.checks) || stage.health[game].checks < Math.floor(stage.seconds / 2) || stage.health[game].failures || !Number.isFinite(stage.health[game].latency.p95) || stage.health[game].latency.p95 > 500) reasons.push(`${game}_readiness_checks`);
  for (const [game, m] of [['h5', h5], ['pixel', pixel]]) {
    const target = report.options[game];
    if (m.ready !== target || m.alive !== target || m.invalidRooms.length) reasons.push(`${game}_inactive_or_wrong_room`);
    const rooms = report.options.rooms ?? 1;
    if (!Array.isArray(m.clientRooms) || m.clientRooms.length !== target || m.clientRooms.some((p, index) => p.client !== index || p.expectedRoom !== expectedRoom(game, index, rooms) || p.room !== p.expectedRoom)) reasons.push(`${game}_native_room_assignments`);
    if (!Array.isArray(m.roomWorkload) || m.roomWorkload.length !== rooms || m.roomWorkload.some((room, index) => room.room !== expectedRoom(game, index, rooms) || room.clients !== Math.floor(target / rooms) + (index < target % rooms ? 1 : 0) || !(room.ownHits > 0))) reasons.push(`${game}_room_gameplay_progress`);
    if (!Array.isArray(m.clientPings) || m.clientPings.length !== target || m.clientPings.some(p => !Number.isFinite(p.sent) || !p.sent || !Number.isFinite(p.completionFractionWithOneInFlight) || p.completionFractionWithOneInFlight < .95 || !Number.isFinite(p.maxPendingAgeMs) || p.maxPendingAgeMs > 2000 || !Number.isFinite(p.oldestPendingMs) || p.oldestPendingMs > 2000)) reasons.push(`${game}_ping_liveness`);
    const ping = game === 'h5' ? m.rtt : m.pingRtt;
    if (!ping.count || !Number.isFinite(ping.p95) || ping.p95 > 200) reasons.push(`${game}_ping_latency`);
    if (m.errors || m.serverErrors || m.parseErrors || m.drops || m.dropped) reasons.push(`${game}_protocol_or_disconnect`);
    if (m.ramp.errors || m.ramp.serverErrors || m.ramp.parseErrors || m.ramp.drops || m.ramp.dropped || m.ramp.snapshotApplyErrors) reasons.push(`${game}_ramp_errors`);
    if (!Array.isArray(m.clientMotion) || m.clientMotion.length !== target || m.clientMotion.some(p => !Number.isFinite(p.changes) || p.changes < 1 || !Number.isFinite(p.currentAgeMs) || p.currentAgeMs > 20000 || !Number.isFinite(p.maxAgeMs) || p.maxAgeMs > 20000)) reasons.push(`${game}_motion_liveness`);
  }
  if (!h5.ownHits || !Array.isArray(h5.clientMoves) || h5.clientMoves.length !== report.options.h5 || h5.clientMoves.some(n => !Number.isFinite(n) || n / stage.seconds < 4.5) || !Array.isArray(h5.clientAuthoritativeChanges) || h5.clientAuthoritativeChanges.length !== report.options.h5 || h5.clientAuthoritativeChanges.some(n => !Number.isFinite(n) || n < 1)) reasons.push('h5_gameplay_progress');
  if (pixel.clientSnapshots.length !== report.options.pixel || pixel.clientSnapshots.some(p => p.currentAgeMs > 2000 || p.maxAgeMs > 2000) || pixel.maxSnapshotAgeMs > 2000 || pixel.minClientSnapshotHz < 9 || !pixel.snapshotGap.count || pixel.snapshotGap.p95 > 150) reasons.push('pixel_snapshot_liveness');
  if (pixel.snapshotApplyErrors || pixel.snapshotWaitingForResync || pixel.resyncRequests || pixel.ramp.resyncRequests) reasons.push('pixel_snapshot_delta_errors');
  if (!pixel.ownEnemyHits || !pixel.selfPositionChanges || !Array.isArray(pixel.clientActions) || pixel.clientActions.length !== report.options.pixel || pixel.clientActions.some(p => !Number.isFinite(p.movesSent) || p.movesSent / stage.seconds < 9 || !p.authoritativePositionChanges) || pixel.deaths || pixel.revivesSent || pixel.mapTransfers || pixel.ramp.deaths || pixel.ramp.revivesSent) reasons.push('pixel_gameplay_progress');
  if (!resources || !Number.isFinite(resources.samples) || resources.samples < Math.floor(stage.seconds) || !Number.isFinite(resources.seconds) || resources.seconds < stage.seconds - .1 || !Number.isFinite(resources.maxSampleGapMs) || resources.maxSampleGapMs > 2000 || JSON.stringify(Object.keys(resources.containers ?? {}).sort()) !== JSON.stringify([...roles].sort()) || report.resourceErrors?.length) reasons.push('resource_coverage');
  if (Object.values(resources?.containers ?? {}).some(c => Object.entries(c.memoryEventsTotal).some(([k, n]) => ['oom', 'oom_kill', 'oom_group_kill'].includes(k) && n > 0))) reasons.push('oom');
  if (!Number.isFinite(stage.driverCpuCores) || stage.driverCpuCores > .9 || !Number.isFinite(stage.eventLoopLag.p95) || stage.eventLoopLag.p95 > 50) reasons.push('driver_limited');
  if (!report.durability?.pass || !report.durability?.actualRewardProgress || ['h5', 'pixel'].some(game => report.durability.nativeCharactersVerifiedAfterRestart?.[game] !== report.options[game])) reasons.push('durability_unverified');
  if (!report.logs || Object.values(report.logs).some(log => log.errorLines > 0)) reasons.push('server_error_logs');
  if (report.fatalError) reasons.push('fatal_error');
  return { pass: !reasons.length, reasons };
}
async function closePlayers(players) {
  await Promise.all(players.map(async player => {
    if (player.ws?.readyState < 2) await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Native socket did not close.')), 10000);
      player.ws.addEventListener('close', () => { clearTimeout(timer); resolve(); }, { once: true }); player.close();
    }); else player.close();
  }));
}
async function durableView(lab, game) {
  const query = game === 'h5'
    ? "SELECT json_agg(json_build_object('id',account_id,'name',name,'realm',realm,'layer',layer,'tuVi',payload->'tuVi','linhThach',payload->'linhThach','inventory',payload->'inventory','equipment',payload->'equipment') ORDER BY account_id) FROM h5.characters;"
    : "SELECT json_agg(json_build_object('id',user_id,'name',char_name,'realm',realm_id,'exp',exp,'stones',stones,'kills',kills,'bag',bag,'equipment',equipment) ORDER BY user_id) FROM pixel.characters;";
  const rows = JSON.parse(await sql(lab, game, query));
  return { rows, sha256: createHash('sha256').update(JSON.stringify(rows)).digest('hex') };
}
function progression(view, game) {
  const keys = game === 'h5' ? ['tuVi', 'linhThach'] : ['exp', 'stones', 'kills'];
  return Object.fromEntries(keys.map(key => [key, view.rows.reduce((n, row) => n + (Number(row[key]) || 0), 0)]));
}
export function earnedRewards(start, finish) {
  const rewards = Object.fromEntries(['h5', 'pixel'].map(game => {
    const initial = progression(start[game], game), saved = progression(finish[game], game);
    return [game, { initial, saved, delta: Object.fromEntries(Object.keys(saved).map(key => [key, saved[key] - initial[key]])) }];
  }));
  assert(Object.values(rewards.h5.delta).some(n => n > 0) && Object.values(rewards.pixel.delta).some(n => n > 0), 'Both games must persist rewards earned after the measurement baseline.');
  return rewards;
}
const reloadKeys = game => game === 'h5' ? ['id', 'name', 'realm', 'layer', 'tuVi', 'linhThach', 'inventory', 'equipment'] : ['id', 'name', 'realm', 'exp', 'stones', 'kills', 'bag', 'equipment'];
export function assertReloadedCharacter(game, saved, reloaded) {
  const expected = Object.fromEntries(reloadKeys(game).map(key => [key, key === 'id' && game === 'h5' ? `r-${saved.id}` : saved[key]]));
  assert.deepEqual(reloaded, expected, `The ${game} native character reload differs from its saved identity, progression or inventory.`);
}
export async function readNativeCharacter(game, origin, account, { timeoutMs = 30000, WebSocketImpl = globalThis.WebSocket } = {}) {
  assert(['h5', 'pixel'].includes(game), 'Unknown native character protocol.');
  const ws = new WebSocketImpl(origin.replace('http:', 'ws:') + (game === 'h5' ? '/ws/world' : '/'));
  const closed = new Promise(resolve => ws.addEventListener('close', resolve, { once: true }));
  let packetTimer, closeTimer;
  try {
    return await new Promise((resolve, reject) => {
      let welcome, state, map;
      packetTimer = setTimeout(() => reject(new Error(`The ${game} post-restart native character reload timed out.`)), timeoutMs);
      ws.addEventListener('error', () => reject(new Error(`The ${game} post-restart native socket failed.`)), { once: true });
      ws.addEventListener('close', () => reject(new Error(`The ${game} post-restart socket closed before character reload.`)), { once: true });
      ws.addEventListener('open', () => ws.send(JSON.stringify(game === 'h5' ? { _op: 'join', options: { token: account.token, mapId: 'vanKhe', line: 1 } } : { op: 'hello', token: account.token })), { once: true });
      ws.addEventListener('message', event => {
        try {
          const packet = JSON.parse(event.data);
          assert(packet && typeof packet === 'object' && !Array.isArray(packet), 'Invalid native reload packet.');
          assert(packet._op !== 'error' && packet.op !== 'err', `The ${game} server rejected post-restart native character reload.`);
          if (game === 'h5' && packet._op === 'welcome') {
            const save = packet.messages?.find(message => message.type === 'me')?.data;
            assert(save && typeof save === 'object' && packet.sessionId && packet.state?.players?.[packet.sessionId], 'H5 native reload omitted its character or room entity.');
            resolve(Object.fromEntries(reloadKeys(game).map(key => [key, save[key]])));
          }
          if (game === 'pixel') {
            if (packet.op === 'welcome') { assert(packet.hasChar === true && typeof packet.selfId === 'string', 'Pixel native reload lost its existing character.'); welcome = packet; }
            if (packet.op === 'state' && packet.reason === 'init') state = packet.save;
            if (packet.op === 'map') map = packet;
            if (welcome && state && map) {
              assert(typeof state === 'object' && !Array.isArray(state) && typeof map.mapId === 'string' && Number.isInteger(map.khu) && map.khu > 0, 'Pixel native reload omitted valid saved state or map.');
              const character = { ...state, id: welcome.selfId, name: welcome.appearance?.name };
              resolve(Object.fromEntries(reloadKeys(game).map(key => [key, character[key]])));
            }
          }
        } catch (error) { reject(error); }
      });
    });
  } finally {
    clearTimeout(packetTimer);
    if (ws.readyState < 2) ws.close(1000, 'post-restart character verified');
    try { await Promise.race([closed, new Promise((_, reject) => { closeTimer = setTimeout(() => reject(new Error(`The ${game} native reload socket did not close.`)), 5000); })]); }
    finally { clearTimeout(closeTimer); }
  }
}
export async function run(o) {
  assertRequestedAdmission(o); // Fail before Docker access, account creation or fixture restarts.
  const rooms = o.rooms ?? 1, layout = rooms === 1 ? 'hotspot' : 'distributed';
  assert.equal(process.env.FINAL_LAB_ACK, 'disposable', 'Set FINAL_LAB_ACK=disposable for native fixture accounts and controlled fixture game restarts.');
  assert(typeof WebSocket === 'function', 'Use Node 22+ or node --experimental-websocket.');
  const lab = await inspectLab(o), paths = await cgroupPaths(lab);
  const report = { version: 1, startedAt: new Date().toISOString(), options: o, lab: publicManifest(lab), setup: {}, resourceErrors: [], notes: ['Both games and both independent PostgreSQL 16 clusters run simultaneously with exact compose.vps-small.yaml per-service quotas, totaling 2 CPU and 1536 MiB, swap disabled.', 'One shared measurement window; preparation, password hashing, and post-run restarts are outside steady gameplay measurement.', 'Real registered/authenticated native characters, actual PvE, positional input, authoritative snapshots/patches and per-client application pings.', 'Synthetic localhost clients do not measure browser/mobile FPS, WAN latency, TLS/reverse-proxy overhead, event peak traffic, or long-term database growth.', 'The 512 MiB host allowance is nominal on a 2 GiB VPS; this shared development machine is not an actual 2 GiB VPS. A finite pass is an observed conservative workload, never an absolute safe production CCU maximum.'] };
  let hm = h5Metrics(), pm = pixelMetrics(), timer, sampleTimer, pendingSample, healthTimer, pendingHealth, interrupted = false;
  const hp = [], pp = [], resources = [], accounts = { h5: [], pixel: [] }, hOrigin = `http://127.0.0.1:${o.ports.h5}`, pOrigin = `http://127.0.0.1:${o.ports.pixel}`;
  const onSignal = () => { interrupted = true; }; process.on('SIGINT', onSignal); process.on('SIGTERM', onSignal);
  const sampleNow = async () => {
    if (pendingSample) return pendingSample;
    pendingSample = sample(paths).then(value => resources.push(value), error => report.resourceErrors.push({ at: Date.now(), message: error.message })).finally(() => { pendingSample = undefined; });
    return pendingSample;
  };
  const health = { h5: { checks: 0, failures: 0, latency: new Histogram() }, pixel: { checks: 0, failures: 0, latency: new Histogram() } };
  const healthNow = async () => {
    if (pendingHealth) return pendingHealth;
    pendingHealth = Promise.all(['h5', 'pixel'].map(async game => {
      const begin = performance.now(), value = health[game]; value.checks++;
      try { const response = await fetch(`${game === 'h5' ? hOrigin : pOrigin}${game === 'h5' ? '/readyz' : '/ready'}`, { redirect: 'error', signal: AbortSignal.timeout(2000) }); if (!response.ok) value.failures++; await response.arrayBuffer(); }
      catch { value.failures++; }
      finally { value.latency.add(performance.now() - begin); }
    })).finally(() => { pendingHealth = undefined; });
    return pendingHealth;
  };
  try {
    await readiness(o);
    report.lab.databases = {};
    for (const game of ['h5', 'pixel']) {
      const other = game === 'h5' ? 'pixel' : 'h5';
      const info = JSON.parse(await sql(lab, game, `SELECT json_build_object('database',current_database(),'role',current_user,'systemIdentifier',system_identifier::text,'otherGameSchemaAbsent',to_regnamespace('${other}') IS NULL) FROM pg_control_system();`));
      assert(info.database === `${game}_lab` && info.role === `${game}_lab` && info.otherGameSchemaAbsent, 'Standalone game database/role/schema isolation differs.');
      report.lab.databases[game] = info;
    }
    assert.notEqual(report.lab.databases.h5.systemIdentifier, report.lab.databases.pixel.systemIdentifier, 'The games must use distinct PostgreSQL clusters.');
    for (const game of ['h5', 'pixel']) {
      const before = await population(lab, game); assertPopulation(before, 0);
    }
    const runId = randomBytes(4).toString('hex'), password = `Capacity-${randomBytes(16).toString('hex')}`;
    for (const game of ['h5', 'pixel']) for (let i = 0; i < o[game]; i++) {
      if (interrupted) throw new Error('Interrupted during native account preparation.');
      const username = `lab_${runId}_${i}`, name = `Lab${runId}${i}`, origin = game === 'h5' ? hOrigin : pOrigin;
      const body = await request(origin, game === 'h5' ? '/api/register' : '/auth/v1/signup', game === 'h5' ? { username, password } : { email: `${username}@test.invalid`, password, data: { username, guest: false } });
      const token = game === 'h5' ? body.token : body.access_token; assert.equal(typeof token, 'string', 'Native registration must return a token.');
      accounts[game].push({ username, name, token, password });
      if (game === 'h5') await request(origin, '/api/character', { name, sect: 'thaiHu', appearance: { gender: 'nam', hair: 0, hairColor: 0, skin: 0 } }, token);
      await sleep(250);
    }
    const world = JSON.parse(await sql(lab, 'pixel', "SELECT json_build_object('MapData',(SELECT jsonb_object_agg(key,value) FROM jsonb_each(document_value->'MapData') WHERE value->>'id' IN ('thanh_truc_lam','tan_vien')),'ENEMY_DEFS',document_value->'ENEMY_DEFS') FROM pixel.runtime_documents WHERE document_key='world_data';"));
    const routeGeometry = buildFinalRouteGeometry(world);
    const po = { origin: pOrigin, timeout: 30, scenario: layout, rooms, expectedMap: 'thanh_truc_lam', routeGeometry, moveHz: 10, pingHz: 1, attackHz: 1, combat: true, enemyTypes: ['sau_truc', 'son_chuot'] };
    const ho = { origin: hOrigin, timeout: 30, rooms, combat: true, pingHz: 1, moveHz: 5 };
    report.setup.routeCatalogSha256 = routeGeometry.sourceHash;
    report.setup.workload = { layout, rooms, h5: { nativeRooms: Array.from({ length: rooms }, (_, index) => expectedRoom('h5', index, rooms)), expectedRoomDistribution: roomDistribution(Array.from({ length: o.h5 }, (_, index) => ({ room: expectedRoom('h5', index, rooms) }))), movementHz: 5, pingHz: 1, autoPve: true }, pixel: { nativeMap: po.expectedMap, channels: Array.from({ length: rooms }, (_, index) => index + 1), expectedRoomDistribution: roomDistribution(Array.from({ length: o.pixel }, (_, index) => ({ room: expectedRoom('pixel', index, rooms) }))), movementHz: 10, movementSpeedPixelsPerSecond: 100, roundedCoordinates: true, pingHz: 1, attackAttemptHz: 1, enemyTypes: po.enemyTypes } };
    report.setup.nativePixelPreparation = await prepareNativeCharacters(accounts.pixel, po, () => pm, () => interrupted);
    assert(!pm.serverErrors && !pm.parseErrors && !pm.snapshotApplyErrors, 'Native Pixel preparation had protocol errors.');
    for (const game of ['h5', 'pixel']) assertPopulation(await population(lab, game), o[game]);
    report.setup.preparedAt = new Date().toISOString();
    const loopLag = new Histogram(); let expected = performance.now() + 25;
    timer = setInterval(() => { const now = performance.now(); loopLag.add(Math.max(0, now - expected)); expected = now + 25; for (const player of hp) player.step(now); for (const player of pp) player.step(now); }, 25);
    // Admission and warmup are simultaneous, before the common timing barrier.
    const admissions = await Promise.allSettled([
      (async () => { for (let i = 0; i < accounts.h5.length; i++) { const player = new FinalH5Player(accounts.h5[i], i, ho, () => hm); hp.push(player); await player.connect(); await sleep(200); } })(),
      (async () => {
        // Keep evidence/client arrays in index order despite native login order.
        for (let i = 0; i < accounts.pixel.length; i++) pp.push(new FinalPixelPlayer(accounts.pixel[i], i, po, () => pm));
        for (const index of nativePixelAdmissionOrder(accounts.pixel.length, rooms)) { await pp[index].connect(); await sleep(200); }
      })(),
    ]);
    const failedAdmission = admissions.find(result => result.status === 'rejected');
    if (failedAdmission) throw failedAdmission.reason;
    await sleep(o.warmup * 1000);
    assert(!interrupted && !nativeH5Precondition(hp, rooms).length && !nativeStagePrecondition(pp, po).length, 'Native map/channel/alive precondition failed; no invalid timed stage was run.');
    // Exclude character creation, admission and warmup rewards from earned progress.
    const [h5Start, pixelStart] = await Promise.all(['h5', 'pixel'].map(game => durableView(lab, game)));
    const rewardBaselineFinished = performance.now();
    const nativeStart = { h5: h5Start, pixel: pixelStart };
    report.setup.rewardBaselineAt = new Date().toISOString();
    const ramp = { h5: summarizeMetrics(hm), pixel: summarizeMetrics(pm) };
    const baseline = { h5Moves: hp.map(p => p.positionsSent), h5AuthoritativeChanges: hp.map(p => p.authoritativePositionChanges ?? 0), h5Hits: hp.map(p => p.ownHits), pixelSnapshots: pp.map(p => p.snapshots) };
    hm = h5Metrics(); pm = pixelMetrics(); const measuredLag = new Histogram();
    const oldLagAdd = loopLag.add.bind(loopLag); loopLag.add = n => { oldLagAdd(n); measuredLag.add(n); };
    for (const player of pp) player.lastStep = performance.now();
    await sampleNow(); sampleTimer = setInterval(sampleNow, 1000);
    const start = performance.now(), cpuBefore = process.cpuUsage(), startedAt = new Date().toISOString();
    report.setup.rewardBaselineToMeasurementMs = start - rewardBaselineFinished;
    for (const player of [...hp, ...pp]) player.authoritativeMotion = new AuthoritativeMotion(start);
    healthNow(); healthTimer = setInterval(healthNow, 2000);
    process.stderr.write(`COMMON measurement: ${layout}, rooms=${rooms}, H5=${o.h5}, Pixel=${o.pixel}, ${o.duration}s, 2 CPU/1536 MiB total\n`);
    while (!interrupted && performance.now() - start < o.duration * 1000) await sleep(Math.min(500, o.duration * 1000 - (performance.now() - start)));
    const end = performance.now(), seconds = (end - start) / 1000, cpu = process.cpuUsage(cpuBefore), finishedAt = new Date().toISOString();
    const h5 = { ...summarizeMetrics(hm), ramp: ramp.h5, ready: hp.filter(p => p.ready).length, alive: hp.filter(p => p.ready && p.hp > 0).length, invalidRooms: nativeH5Precondition(hp, rooms), clientPings: hp.map(p => p.pingSummary(hm, end)), clientMoves: hp.map((p, i) => p.positionsSent - baseline.h5Moves[i]), clientAuthoritativeChanges: hp.map((p, i) => (p.authoritativePositionChanges ?? 0) - baseline.h5AuthoritativeChanges[i]) };
    const pixel = { ...summarizeMetrics(pm), ramp: ramp.pixel, ready: pp.filter(p => p.ready).length, alive: pp.filter(p => p.ready && !p.downed && p.hp > 0).length, invalidRooms: nativeStagePrecondition(pp, po), clientPings: pp.map(p => p.pingSummary(pm, end)), clientSnapshots: pp.map(p => p.snapshotSummary(pm, end)), clientActions: pp.map(p => { const { metrics, ...actions } = p.actionMetrics(pm); return { client: p.index, ...actions }; }), minClientSnapshotHz: Math.min(...pp.map((p, i) => (p.snapshots - baseline.pixelSnapshots[i]) / seconds)) };
    h5.clientMotion = hp.map(player => ({ client: player.index, ...player.authoritativeMotion.summary(end) }));
    pixel.clientMotion = pp.map(player => ({ client: player.index, ...player.authoritativeMotion.summary(end) }));
    h5.clientRooms = nativeRoomAssignments(hp, 'h5', rooms);
    pixel.clientRooms = nativeRoomAssignments(pp, 'pixel', rooms);
    h5.roomDistribution = roomDistribution(h5.clientRooms);
    pixel.roomDistribution = roomDistribution(pixel.clientRooms);
    h5.roomWorkload = Array.from({ length: rooms }, (_, index) => {
      const room = expectedRoom('h5', index, rooms);
      return { room, clients: h5.roomDistribution[room] ?? 0, ownHits: hp.reduce((n, p, i) => n + (p.roomId === room ? p.ownHits - baseline.h5Hits[i] : 0), 0) };
    });
    pixel.roomWorkload = Array.from({ length: rooms }, (_, index) => {
      const room = expectedRoom('pixel', index, rooms);
      return { room, clients: pixel.roomDistribution[room] ?? 0, ownHits: pm.roomProgress[room]?.ownEnemyHits ?? 0 };
    });
    // End gameplay counters at the common barrier before any SQL/restart work.
    clearInterval(timer); timer = undefined; clearInterval(sampleTimer); sampleTimer = undefined; clearInterval(healthTimer); healthTimer = undefined; await pendingSample; await pendingHealth; await sampleNow();
    report.interrupted = interrupted;
    report.measurement = { startedAt, finishedAt, seconds, driverCpuCores: (cpu.user + cpu.system) / 1e6 / seconds, driverRssMiB: process.memoryUsage().rss / 1048576, eventLoopLag: measuredLag.summary(), health: Object.fromEntries(['h5', 'pixel'].map(game => [game, { ...health[game], latency: health[game].latency.summary() }])), h5, pixel, resources: summarizeResources(resources), resourceSamples: resources };
    for (const game of ['h5', 'pixel']) assertPopulation(await population(lab, game), o[game]);
    await closePlayers([...hp, ...pp]);
    await Promise.all(['h5', 'pixel'].map(async game => {
      const id = lab.containers[game].Id;
      await docker(['stop', '--time', '30', id], { timeout: 40000 });
      const state = JSON.parse(await docker(['inspect', id]))[0].State;
      assert(!state.Running && !state.OOMKilled && state.ExitCode === 0, `The ${game} fixture did not stop cleanly.`);
    }));
    const before = { h5: await durableView(lab, 'h5'), pixel: await durableView(lab, 'pixel') };
    await Promise.all(['h5', 'pixel'].map(game => docker(['start', lab.containers[game].Id]))); await readiness(o);
    const after = { h5: await durableView(lab, 'h5'), pixel: await durableView(lab, 'pixel') };
    assert.equal(before.h5.sha256, after.h5.sha256, 'H5 durable character rewards/inventory changed across restart.');
    assert.equal(before.pixel.sha256, after.pixel.sha256, 'Pixel durable character rewards/inventory changed across restart.');
    const rewards = earnedRewards(nativeStart, before), reloadedCharacters = { h5: 0, pixel: 0 };
    for (const game of ['h5', 'pixel']) for (const account of accounts[game]) {
      const body = await request(game === 'h5' ? hOrigin : pOrigin, game === 'h5' ? '/api/login' : '/auth/v1/token?grant_type=password', game === 'h5' ? { username: account.username, password: account.password } : { email: `${account.username}@test.invalid`, password: account.password });
      account.restartToken = game === 'h5' ? body.token : body.access_token;
      assert.equal(typeof account.restartToken, 'string', 'Post-restart native password authentication failed.');
      const saved = before[game].rows.find(row => row.name === account.name);
      assert(saved, 'The expected saved native character is missing.');
      const native = await readNativeCharacter(game, game === 'h5' ? hOrigin : pOrigin, { token: account.restartToken });
      assertReloadedCharacter(game, saved, native); reloadedCharacters[game]++;
    }
    report.durability = { pass: true, actualRewardProgress: true, rewards, allAccountsAuthenticatedAfterRestart: { h5: o.h5, pixel: o.pixel }, nativeCharactersVerifiedAfterRestart: reloadedCharacters, characterRows: { h5: before.h5.rows.length, pixel: before.pixel.rows.length }, canonicalCharacterSha256: { h5: before.h5.sha256, pixel: before.pixel.sha256 }, comparison: 'Both games persist reward gains after the post-warmup measurement baseline. Character identity, progression, currency, kills (Pixel), inventory and equipment match both SQL and native character reload after graceful process restart; every account logs in again through the real password API.' };
    await inspectLab(o);
  } catch (error) { report.fatalError = error.message; }
  finally {
    clearInterval(timer); clearInterval(sampleTimer); clearInterval(healthTimer); await pendingSample; await pendingHealth;
    await closePlayers([...hp, ...pp]).catch(error => { report.cleanupError = error.message; report.fatalError ??= error.message; });
    try {
      // A cleanup/restart OOM also invalidates an earlier steady-state pass.
      const finalLab = await inspectLab(o), finalPaths = await cgroupPaths(finalLab), cleanup = await sample(finalPaths);
      report.cleanupMemoryEvents = Object.fromEntries(roles.map(role => [role, cleanup.containers[role].memoryEvents]));
      if (Object.values(report.cleanupMemoryEvents).some(events => events.oom || events.oom_kill || events.oom_group_kill)) report.fatalError ??= 'A lifetime OOM occurred during setup, load, restart or cleanup.';
    } catch (error) { report.fatalError ??= error.message; }
    try {
      report.logs = {};
      const secrets = Object.values(accounts).flat().flatMap(account => [account.token, account.restartToken, account.password]);
      for (const game of ['h5', 'pixel']) {
        const c = lab.containers[game];
        secrets.push(...c.Config.Env.filter(entry => /^(LAB_DB_PASSWORD|ADMIN_TOKEN|POSTGRES_PASSWORD)=/.test(entry)).map(entry => entry.slice(entry.indexOf('=') + 1)));
        // Docker logs may write the server stream to stderr; preserve both.
        const result = await readServerLog(c.Id);
        let sanitized = result;
        for (const secret of secrets) if (secret) sanitized = sanitized.replaceAll(secret, '[redacted]');
        sanitized = sanitized.replace(/postgres(?:ql)?:\/\/[^\s"']+/g, '[redacted-database-url]').replace(/\b(?:tok_[A-Za-z0-9_]+|sb_[A-Za-z0-9_-]{12,})\b/g, '[redacted-token]');
        const lines = sanitized.split('\n').filter(Boolean), logPath = `${o.out}.${game}.server.log`;
        await writeFile(logPath, sanitized, { mode: 0o644 });
        const levels = lines.map(serverLogLevel);
        report.logs[game] = { path: logPath, bytes: Buffer.byteLength(sanitized), sha256: createHash('sha256').update(sanitized).digest('hex'), lines: lines.length, errorLines: levels.filter(level => level === 'error').length, warningLines: levels.filter(level => level === 'warning').length, tail: lines.slice(-10).map(line => line.length > 2048 ? line.slice(0, 2048) + ' [truncated; full line in archived log]' : line) };
      }
    } catch (error) { report.fatalError ??= `Could not archive final server logs: ${error.message}`; }
    report.interrupted = interrupted; report.finishedAt = new Date().toISOString(); report.verdict = verdict(report);
    process.off('SIGINT', onSignal); process.off('SIGTERM', onSignal);
    await writeFile(o.out, JSON.stringify(report, null, 2) + '\n', { mode: 0o644 });
  }
  return report;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { const report = await run(parseOptions(process.argv.slice(2))); console.log(JSON.stringify({ verdict: report.verdict, layout: report.options.layout, rooms: report.options.rooms, h5: report.options.h5, pixel: report.options.pixel, seconds: report.measurement?.seconds ?? 0, fatalError: report.fatalError ?? null, out: report.options.out }, null, 2)); process.exitCode = report.verdict.pass ? 0 : 1; }
  catch (error) { console.error(error.message); process.exitCode = 2; }
}
