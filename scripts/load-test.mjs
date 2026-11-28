#!/usr/bin/env node
import { randomBytes } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { fetchLabRequest, Histogram, inspectLabContainer, parseOptions, sampleCgroup, sleep, stageVerdict, summarizeResources } from './load-test-lib.mjs';

const usage = `Disposable H5 idle WebSocket capacity lab (Node 22+, or Node 20 --experimental-websocket)
node --experimental-websocket scripts/load-test.mjs --url http://127.0.0.1:3180 --lab-ack disposable \\
  --scenario distributed --rooms 5 --stages 10,25,50,100,250,500 --duration 90 --out /tmp/h5-idle.json
Only the labelled, isolated Docker lab is accepted. Fresh synthetic accounts are created every run.
--scenario hotspot|distributed  Native line 1 or round-robin native lines (default 5).
--connect-rate 5 --signup-rate 2 --ping-hz 1 --max-rtt 200 --timeout 30 --warmup 5
--lab-budget shared --lab-container game2-dual-capacity-lab  Explicit shared two-game lab.
This measures idle sessions and application ping liveness; it does not simulate gameplay or browsers.`;

export function freshMetrics() {
  return { pingRtt: new Histogram(), eventLoopLag: new Histogram(), packets: 0, bytesReceived: 0, patches: 0, pings: 0, pongs: 0, errors: 0, parseErrors: 0, dropped: 0, timedOutPings: 0, errorExamples: [] };
}

export class IdlePlayer {
  constructor(account, index, options, getMetrics, Socket = globalThis.WebSocket) {
    Object.assign(this, { account, index, options, getMetrics, Socket, ready: false, closing: false, pongs: 0, lastPong: 0, sequence: 0 });
    this.pending = new Map(); this.waiters = new Set(); this.nextPing = performance.now() + index % 20 * 50;
  }
  send(packet) { if (this.socket?.readyState !== 1) return false; try { this.socket.send(JSON.stringify(packet)); return true; } catch { return false; } }
  waitFor(predicate, description) {
    return new Promise((resolve, reject) => {
      const waiter = { predicate, resolve, reject };
      waiter.timer = setTimeout(() => { this.waiters.delete(waiter); reject(new Error(`Client ${this.index}: timeout waiting for ${description}.`)); }, this.options.timeout * 1000);
      this.waiters.add(waiter);
    });
  }
  failWaiters(error) { for (const waiter of this.waiters) { clearTimeout(waiter.timer); waiter.reject(error); } this.waiters.clear(); }
  async connect() {
    const url = new URL('/ws/world', this.options.origin); url.protocol = 'ws:';
    this.socket = new this.Socket(url.href);
    this.socket.addEventListener('message', event => this.onMessage(event.data));
    this.socket.addEventListener('error', () => { this.getMetrics().errors++; this.failWaiters(new Error(`Client ${this.index}: WebSocket error.`)); });
    this.socket.addEventListener('close', event => {
      this.ready = false;
      if (!this.closing) { this.getMetrics().dropped++; this.failWaiters(new Error(`Client ${this.index}: closed ${event.code}.`)); }
    });
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Client ${this.index}: opening timeout.`)), this.options.timeout * 1000);
      this.socket.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
      this.socket.addEventListener('error', () => { clearTimeout(timer); reject(new Error(`Client ${this.index}: opening failed.`)); }, { once: true });
      this.socket.addEventListener('close', () => { clearTimeout(timer); reject(new Error(`Client ${this.index}: closed before opening.`)); }, { once: true });
    });
    const welcomePromise = this.waitFor(packet => packet._op === 'welcome', 'welcome');
    const line = this.options.scenario === 'hotspot' ? 1 : this.index % this.options.rooms + 1;
    this.send({ _op: 'join', options: { token: this.account.token, mapId: 'vanKhe', line } });
    const welcome = await welcomePromise;
    const lines = welcome.messages?.find(message => message.type === 'lines')?.data;
    if (!welcome.sessionId || !welcome.state?.players?.[welcome.sessionId] || lines?.line !== line || !Array.isArray(lines.list)) throw new Error(`Client ${this.index}: server did not admit the requested native line.`);
    if (this.options.scenario === 'distributed' && lines.list.length < this.options.rooms) throw new Error(`Client ${this.index}: requested more lines than the server provides.`);
    this.roomId = welcome.roomId; this.sessionId = welcome.sessionId;
    this.nativeLineCapacity = lines.list.find(entry => entry.line === line)?.cap ?? null;
    this.ready = true;
  }
  onMessage(raw) {
    const metrics = this.getMetrics(); metrics.packets++; metrics.bytesReceived += typeof raw === 'string' ? Buffer.byteLength(raw) : raw.byteLength ?? 0;
    let packet;
    try { packet = JSON.parse(raw); } catch { metrics.parseErrors++; return; }
    if (!packet || typeof packet !== 'object' || Array.isArray(packet)) { metrics.parseErrors++; return; }
    if (packet._op === 'patch') metrics.patches++;
    if (packet._op === 'error' || (packet._op === 'msg' && packet.type === 'toast' && packet.data?.kind === 'error')) {
      metrics.errors++;
      if (metrics.errorExamples.length < 8) metrics.errorExamples.push({ client: this.index, code: packet.code, message: packet.message ?? packet.data?.text });
      this.failWaiters(new Error(`Client ${this.index}: ${packet.message ?? packet.data?.text ?? 'server error'}`));
    }
    if (packet._op === 'msg' && packet.type === 'pong' && this.pending.has(packet.data?.id)) {
      const now = performance.now(); metrics.pingRtt.add(now - this.pending.get(packet.data.id)); this.pending.delete(packet.data.id);
      this.pongs++; this.lastPong = now; metrics.pongs++;
    }
    for (const waiter of this.waiters) if (waiter.predicate(packet)) { clearTimeout(waiter.timer); this.waiters.delete(waiter); waiter.resolve(packet); }
  }
  step(now) {
    if (!this.ready || this.socket.readyState !== 1) return;
    if (now >= this.nextPing) {
      const id = `${this.index}:${++this.sequence}`;
      this.pending.set(id, now);
      if (this.send({ _op: 'msg', type: 'ping', data: { id } })) this.getMetrics().pings++;
      this.nextPing = now + 1000 / this.options.pingHz;
    }
    for (const [id, started] of this.pending) if (now - started > Math.max(2000, 3000 / this.options.pingHz)) { this.pending.delete(id); this.getMetrics().timedOutPings++; }
  }
  close() {
    this.closing = true; this.ready = false; this.failWaiters(new Error('Lab complete.'));
    if (!this.socket || this.socket.readyState === 3) return Promise.resolve();
    return new Promise(resolve => {
      const timer = setTimeout(resolve, 3000);
      this.socket.addEventListener('close', () => { clearTimeout(timer); resolve(); }, { once: true });
      if (this.socket.readyState < 2) { try { this.socket.close(1000, 'lab complete'); } catch { clearTimeout(timer); resolve(); } }
    });
  }
}

export async function run(options, dependencies = {}) {
  const Socket = dependencies.Socket ?? globalThis.WebSocket;
  if (typeof Socket !== 'function') throw new Error('Use Node 22+, or Node 20 --experimental-websocket.');
  let metrics = freshMetrics(), interrupted = false, sampleBusy = false, resourceErrors = 0;
  const players = [], accounts = [], resources = [];
  const registrationRtt = new Histogram(), characterCreationRtt = new Histogram();
  const report = { version: 1, workload: 'idle_authenticated_sessions', startedAt: new Date().toISOString(), options, setup: { freshAccounts: 0 }, stages: [], resources, notes: ['Only idle authenticated sessions and native application ping are exercised; no movement, combat, PvP, browser/FPS or internet latency.', 'Signup and character setup are outside measured steady-state stages. Native channel admission caps remain in force.', 'The highest passing tested stage is a workload-specific lower bound, not an absolute maximum or a combined two-game VPS capacity.'] };
  const onSignal = () => { interrupted = true; };
  process.on('SIGINT', onSignal); process.on('SIGTERM', onSignal);
  let driverTimer, resourceTimer;
  const save = async () => { if (options.out) await writeFile(options.out, JSON.stringify(report, null, 2) + '\n', { mode: 0o600 }); };
  try {
    report.lab = await (dependencies.inspectLab ?? inspectLabContainer)(options.origin, options.labContainer, options.labBudget);
    if (options.labBudget === 'shared') report.notes[2] = 'The cgroup budget covers two game servers and separate PostgreSQL clusters. A simultaneous Pixel workload must be recorded separately; this H5 report alone does not establish combined capacity.';
    // Never include the transient host PID in a portable capacity result.
    const { cgroup } = report.lab; delete report.lab.pid;
    const sample = async () => {
      if (sampleBusy) return;
      sampleBusy = true;
      try { resources.push(await (dependencies.sample ?? sampleCgroup)(cgroup)); }
      catch { resourceErrors++; }
      finally { sampleBusy = false; }
    };
    await sample();
    if (!resources.length) throw new Error('Cannot sample the exact server + PostgreSQL cgroup.');
    const ready = await fetchLabRequest(options.origin, '/readyz', { signal: AbortSignal.timeout(options.timeout * 1000) });
    if (!ready.ok || (await ready.json()).storage !== 'postgresql') throw new Error('The lab server must be ready with PostgreSQL storage.');
    const runId = randomBytes(6).toString('hex'), password = `Lab-${randomBytes(24).toString('hex')}`;
    let expected = performance.now() + 50;
    driverTimer = setInterval(() => { const now = performance.now(); metrics.eventLoopLag.add(Math.max(0, now - expected)); expected = now + 50; for (const player of players) player.step(now); }, 50);
    resourceTimer = setInterval(sample, 1000);
    const post = async (pathname, body, token) => {
      const response = await fetchLabRequest(options.origin, pathname, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body), signal: AbortSignal.timeout(options.timeout * 1000) });
      if (!response.ok) throw new Error(`Lab ${pathname} failed HTTP ${response.status}.`);
      return response.json();
    };
    for (const target of options.stages) {
      const preparationAt = performance.now();
      while (accounts.length < target) {
        if (interrupted) throw new Error('Interrupted during fresh-account preparation.');
        const at = performance.now(), index = accounts.length, username = `lab_${runId}_${index.toString(36)}`;
        const account = await post('/api/register', { username, password });
        if (typeof account.token !== 'string' || !account.token.startsWith('tok_')) throw new Error('Lab signup did not return a token.');
        registrationRtt.add(performance.now() - at);
        const characterAt = performance.now();
        await post('/api/character', { name: `Lab${runId}${index.toString(36)}`, sect: 'thaiHu', root: 'kim', appearance: { gender: 'nam', hair: 0, hairColor: 0, skin: 0 } }, account.token);
        characterCreationRtt.add(performance.now() - characterAt);
        accounts.push({ token: account.token }); report.setup.freshAccounts++;
        await sleep(Math.max(0, 1000 / options.signupRate - (performance.now() - at)));
      }
      const preparationSeconds = (performance.now() - preparationAt) / 1000;
      report.setup.registrationRtt = registrationRtt.summary(); report.setup.characterCreationRtt = characterCreationRtt.summary();
      metrics = freshMetrics();
      const rampAt = performance.now(), admissionErrors = [];
      while (players.length < target) {
        if (interrupted) throw new Error('Interrupted during session admission.');
        const at = performance.now(), player = new IdlePlayer(accounts[players.length], players.length, options, () => metrics, Socket); players.push(player);
        try { await player.connect(); } catch (error) { admissionErrors.push(error.message); await player.close(); break; }
        await sleep(Math.max(0, 1000 / options.connectRate - (performance.now() - at)));
      }
      if (options.warmup) await sleep(options.warmup * 1000);
      const ramp = { seconds: +((performance.now() - rampAt) / 1000).toFixed(3), warmupSeconds: options.warmup, errors: metrics.errors, dropped: metrics.dropped, admissionErrors };
      const bases = players.map(player => player.pongs), resourceStart = Math.max(0, resources.length - 1), resourceErrorsBefore = resourceErrors;
      metrics = freshMetrics(); const measuredAt = new Date().toISOString(), started = performance.now(), cpuBefore = process.cpuUsage();
      process.stderr.write(`H5 idle ${options.scenario}: ${target} target, ${players.filter(player => player.ready).length} ready; ${options.duration}s\n`);
      for (let remaining = options.duration * 1000; remaining > 0 && !interrupted; remaining -= 1000) await sleep(Math.min(1000, remaining));
      const elapsed = (performance.now() - started) / 1000, cpu = process.cpuUsage(cpuBefore), now = performance.now();
      await sample();
      const rooms = {}; for (const player of players) if (player.ready) rooms[player.roomId] = (rooms[player.roomId] ?? 0) + 1;
      const pongs = players.map((player, index) => player.pongs - bases[index]);
      const stage = { target, measuredAt, finishedAt: new Date().toISOString(), totalRegisteredAccounts: accounts.length, ready: players.filter(player => player.ready).length, preparationSeconds: +preparationSeconds.toFixed(3), durationSeconds: +elapsed.toFixed(3), ramp, ...metrics,
        pingRtt: metrics.pingRtt.summary(), eventLoopLag: metrics.eventLoopLag.summary(),
        pingCoverageClients: pongs.filter(count => count >= Math.max(1, Math.floor(elapsed * options.pingHz * .8))).length,
        minClientPongs: Math.min(...pongs), stalledClients: players.filter(player => player.ready && now - player.lastPong > Math.max(2000, 3000 / options.pingHz)).length,
        roomDistribution: rooms, nativeLineCapacity: players.find(player => player.ready)?.nativeLineCapacity ?? null, driverCpuCores: +((cpu.user + cpu.system) / 1e6 / elapsed).toFixed(3), driverRssMiB: +(process.memoryUsage().rss / 1048576).toFixed(2), receiveMbps: +(metrics.bytesReceived * 8 / 1e6 / elapsed).toFixed(3),
        resourceErrors: resourceErrors - resourceErrorsBefore, resources: summarizeResources(resources.slice(resourceStart)), resourceStartIndex: resourceStart, resourceEndIndex: resources.length };
      stage.verdict = stageVerdict(stage, options); report.stages.push(stage); await save();
      process.stderr.write(`${target}: ${stage.verdict.pass ? 'PASS' : 'FAIL'}, ping p95 ${stage.pingRtt.p95}ms, CPU ${stage.resources?.meanCpuCores ?? '?'} cores, memory ${stage.resources?.peakSampledMemoryMiB ?? '?'} MiB, ${JSON.stringify(stage.verdict)}\n`);
      if (interrupted || (!stage.verdict.pass && options.stopOnFail)) break;
    }
    report.highestPassingPlayers = Math.max(0, ...report.stages.filter(stage => stage.verdict.pass).map(stage => stage.target));
    report.firstFailingPlayers = report.stages.find(stage => !stage.verdict.pass)?.target ?? null;
    report.status = interrupted ? 'interrupted' : report.firstFailingPlayers ? 'threshold_reached' : 'all_tested_stages_passed';
  } catch (error) { report.status = 'error'; report.error = error.message; }
  finally {
    clearInterval(driverTimer); clearInterval(resourceTimer);
    await Promise.all(players.map(player => player.close()));
    process.off('SIGINT', onSignal); process.off('SIGTERM', onSignal);
    report.setup.registrationRtt = registrationRtt.summary(); report.setup.characterCreationRtt = characterCreationRtt.summary();
    report.finishedAt = new Date().toISOString(); await save();
  }
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const options = parseOptions(process.argv.slice(2));
    if (options.help) process.stdout.write(usage + '\n');
    else {
      const report = await run(options);
      process.stdout.write(JSON.stringify(options.out ? { status: report.status, workload: report.workload, highestPassingPlayers: report.highestPassingPlayers, firstFailingPlayers: report.firstFailingPlayers, binarySha256: report.lab?.binarySha256, report: options.out, ...(report.error ? { error: report.error } : {}) } : report, null, 2) + '\n');
      process.exitCode = ['error', 'interrupted'].includes(report.status) ? 2 : report.firstFailingPlayers ? 1 : 0;
    }
  } catch (error) { process.stderr.write(`${error.message}\n\n${usage}\n`); process.exitCode = 2; }
}
