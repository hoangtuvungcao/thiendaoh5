import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

export const LAB_LABEL = 'vn.thiendaoh5.disposable-capacity-lab';
const RESERVED_PORTS = new Set([3000, 3001, 3100, 3101, 5173, 5174]);
export const sleep = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

export function validateLabUrl(input, acknowledgement, port = process.env.H5_LAB_PORT ?? '3180') {
  if (acknowledgement !== 'disposable') throw new Error('Pass --lab-ack disposable only for a disposable local lab.');
  if (!/^\d{1,5}$/.test(String(port)) || Number(port) < 1024 || Number(port) > 65535 || RESERVED_PORTS.has(Number(port))) throw new Error('H5_LAB_PORT must be a dedicated unreserved port between 1024 and 65535.');
  const url = new URL(input);
  if (url.protocol !== 'http:' || !['127.0.0.1', '[::1]'].includes(url.hostname) || !url.port || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('An explicit loopback HTTP origin and port are required.');
  if (RESERVED_PORTS.has(Number(url.port)) || Number(url.port) !== Number(port)) throw new Error(`Refusing game/development ports; use the dedicated H5 lab port ${Number(port)}.`);
  return url.origin;
}

export async function fetchLabRequest(origin, pathname, init = {}) {
  const target = new URL(pathname, origin);
  if (target.origin !== new URL(origin).origin) throw new Error('Lab requests must stay on the validated origin.');
  const response = await fetch(target, { ...init, redirect: 'error' });
  if (response.url && new URL(response.url).origin !== target.origin) throw new Error('Lab request escaped its validated origin.');
  return response;
}

export function parseOptions(argv) {
  const values = {};
  const known = ['url', 'lab-ack', 'lab-container', 'lab-budget', 'scenario', 'rooms', 'stages', 'duration', 'warmup', 'connect-rate', 'signup-rate', 'ping-hz', 'timeout', 'max-rtt', 'stop-on-fail', 'out'];
  for (let index = 0; index < argv.length; index++) {
    if (argv[index] === '--help') return { help: true };
    const key = argv[index].match(/^--([a-z-]+)$/)?.[1];
    if (!known.includes(key) || values[key] !== undefined || !argv[index + 1] || argv[index + 1].startsWith('--')) throw new Error(`Invalid or duplicate option ${argv[index]}`);
    values[key] = argv[++index];
  }
  const number = (key, fallback, minimum, maximum, integral = false) => {
    const result = Number(values[key] ?? fallback);
    if (!Number.isFinite(result) || result < minimum || result > maximum || (integral && !Number.isInteger(result))) throw new Error(`--${key} must be ${integral ? 'an integer ' : ''}between ${minimum} and ${maximum}.`);
    return result;
  };
  const stages = (values.stages ?? '10,25,50,100,250,500').split(',').map(Number);
  if (!stages.length || stages.length > 12 || stages.some((stage, index) => !Number.isInteger(stage) || stage < 1 || stage > 3000 || (index && stage <= stages[index - 1]))) throw new Error('--stages must contain at most 12 strictly increasing integers between 1 and 3000.');
  const scenario = values.scenario ?? 'distributed';
  if (!['hotspot', 'distributed'].includes(scenario)) throw new Error('--scenario must be hotspot or distributed.');
  const labContainer = values['lab-container'] ?? process.env.H5_LAB_NAME ?? 'thiendaoh5-capacity-lab';
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/.test(labContainer)) throw new Error('Invalid lab container name.');
  const stopOnFail = values['stop-on-fail'] ?? 'true';
  if (!['true', 'false'].includes(stopOnFail)) throw new Error('--stop-on-fail must be true or false.');
  const labBudget = values['lab-budget'] ?? 'single';
  if (!['single', 'shared'].includes(labBudget)) throw new Error('--lab-budget must be single or shared.');
  return {
    origin: validateLabUrl(values.url ?? '', values['lab-ack']), labContainer, labBudget, scenario,
    rooms: number('rooms', 5, 1, 100, true), stages,
    duration: number('duration', 90, 2, 1800), warmup: number('warmup', 5, 0, 120),
    connectRate: number('connect-rate', 5, 0.2, 30), signupRate: number('signup-rate', 2, 0.1, 10),
    pingHz: number('ping-hz', 1, 0.2, 5), timeout: number('timeout', 30, 1, 120),
    maxRtt: number('max-rtt', 200, 1, 10000), stopOnFail: stopOnFail === 'true', out: values.out,
  };
}

export function validateLabInspection(info, origin, budget = 'single') {
  const url = new URL(origin);
  const mapping = info?.NetworkSettings?.Ports?.['3000/tcp'];
  const env = info?.Config?.Env ?? [];
  if (info?.Config?.Labels?.[LAB_LABEL] !== 'true' || !info?.State?.Running || info?.State?.Pid < 1) throw new Error('Container must be a running, explicitly marked disposable H5 lab.');
  if (info.HostConfig?.NanoCpus !== 2e9 || info.HostConfig?.Memory !== 1792 * 1048576 || info.HostConfig?.MemorySwap !== 1792 * 1048576) throw new Error('Lab must share exactly 2 CPU and 1792 MiB with PostgreSQL, without swap.');
  if (!env.includes('POSTGRES_USER=h5_lab') || !env.includes('POSTGRES_DB=h5_lab')) throw new Error('Expected the isolated H5 PostgreSQL lab database.');
  const expectedHost = url.hostname === '[::1]' ? '::1' : '127.0.0.1';
  if (!Array.isArray(mapping) || !mapping.some(entry => entry.HostIp === expectedHost && entry.HostPort === url.port)) throw new Error('URL must point to this disposable container\'s explicit loopback port.');
  if (!['single', 'shared'].includes(budget)) throw new Error('Unknown lab budget.');
  if (budget === 'shared') {
    const pixel = info.NetworkSettings.Ports?.['3001/tcp'];
    if (info.Config.Labels['vn.game2.disposable-dual-capacity-lab'] !== 'true' || !pixel?.length || pixel.some(entry => !['127.0.0.1', '::1'].includes(entry.HostIp) || !/^\d+$/.test(entry.HostPort) || Number(entry.HostPort) < 1024 || Number(entry.HostPort) > 65535 || RESERVED_PORTS.has(Number(entry.HostPort)) || entry.HostPort === url.port)) throw new Error('Shared budget requires the explicitly marked two-game lab and a dedicated loopback Pixel port.');
  }
  for (const [port, entries] of Object.entries(info.NetworkSettings.Ports ?? {})) {
    if (port !== '3000/tcp' && !(budget === 'shared' && port === '3001/tcp') && entries?.length) throw new Error('The disposable database must not publish any additional host port.');
    if (entries?.some(entry => !['127.0.0.1', '::1'].includes(entry.HostIp))) throw new Error('Lab ports must be published on loopback only.');
  }
  const mounts = info.Mounts ?? [];
  if (mounts.some(mount => mount.Destination === '/var/lib/postgresql/data' && mount.Type === 'bind')) throw new Error('The database must use disposable container storage, never an existing host data directory.');
  return { containerId: info.Id, budget, cpuLimitCores: 2, memoryLimitMiB: 1792, swapMiB: 0, postgresDatabase: 'h5_lab', pid: info.State.Pid };
}

export function validateDockerEndpoint(endpoint) {
  if (!/^unix:\/\/\/[^\s]+$/.test(endpoint)) throw new Error('Capacity tests require a local Docker Unix-socket endpoint.');
  return endpoint;
}

export async function inspectLabContainer(origin, container, budget = 'single') {
  let endpoint = process.env.DOCKER_HOST;
  if (process.env.DOCKER_CONTEXT || !endpoint) {
    const context = spawnSync('docker', ['context', 'inspect', '--format', '{{.Endpoints.docker.Host}}', ...(process.env.DOCKER_CONTEXT ? [process.env.DOCKER_CONTEXT] : [])], { encoding: 'utf8', timeout: 10000 });
    if (context.error || context.status !== 0) throw new Error('Cannot resolve the local Docker endpoint.');
    endpoint = context.stdout.trim();
  }
  validateDockerEndpoint(endpoint);
  const result = spawnSync('docker', ['inspect', container], { encoding: 'utf8', timeout: 10000, maxBuffer: 1024 * 1024 });
  if (result.error || result.status !== 0) throw new Error('Cannot inspect the dedicated disposable Docker lab.');
  const inspected = JSON.parse(result.stdout);
  if (inspected.length !== 1) throw new Error('Expected exactly one disposable lab container.');
  const lab = validateLabInspection(inspected[0], origin, budget);
  const fingerprint = spawnSync('docker', ['exec', lab.containerId, 'sha256sum', '/opt/game/server'], { encoding: 'utf8', timeout: 10000 });
  const binarySha256 = fingerprint.stdout?.trim().split(/\s+/)[0];
  if (fingerprint.error || fingerprint.status !== 0 || !/^[a-f0-9]{64}$/.test(binarySha256)) throw new Error('Cannot fingerprint the disposable lab release binary.');
  const membership = await readFile(`/proc/${lab.pid}/cgroup`, 'utf8');
  const cgroup = membership.split('\n').find(line => line.startsWith('0::'))?.slice(3);
  if (!cgroup?.startsWith('/') || cgroup.split('/').includes('..')) throw new Error('A readable cgroup-v2 resource budget is required.');
  return { ...lab, imageId: inspected[0].Image, binarySha256, cgroup: `/sys/fs/cgroup${cgroup}` };
}

export class Histogram {
  constructor() { this.bins = new Uint32Array(60001); this.count = 0; this.sum = 0; this.max = 0; }
  add(value) { if (!Number.isFinite(value) || value < 0) return; this.bins[Math.min(60000, Math.round(value))]++; this.count++; this.sum += value; this.max = Math.max(this.max, value); }
  percentile(fraction) { const target = Math.max(1, Math.ceil(this.count * fraction)); let count = 0; for (let index = 0; index < this.bins.length; index++) if ((count += this.bins[index]) >= target) return index; return null; }
  summary() { return { count: this.count, p50: this.percentile(.5), p95: this.percentile(.95), p99: this.percentile(.99), mean: this.count ? +(this.sum / this.count).toFixed(2) : null, max: +this.max.toFixed(2), unit: 'ms', percentileResolutionMs: 1 }; }
}

export async function sampleCgroup(directory) {
  const read = file => readFile(`${directory}/${file}`, 'utf8').then(text => text.trim());
  const [cpu, memory, peak, limit, events, quota] = await Promise.all(['cpu.stat', 'memory.current', 'memory.peak', 'memory.max', 'memory.events', 'cpu.max'].map(read));
  const fields = text => Object.fromEntries(text.split('\n').map(line => { const [key, value] = line.split(/\s+/); return [key, Number(value)]; }));
  return { at: Date.now(), cpu: fields(cpu), memoryBytes: Number(memory), memoryPeakBytes: Number(peak), memoryLimitBytes: Number(limit), memoryEvents: fields(events), cpuMax: quota };
}

export function summarizeResources(samples) {
  if (samples.length < 2) return null;
  const first = samples[0], last = samples.at(-1), seconds = (last.at - first.at) / 1000;
  const delta = key => (last.cpu[key] ?? 0) - (first.cpu[key] ?? 0);
  return {
    samples: samples.length, sampledSeconds: +seconds.toFixed(3), cpuLimitCores: 2,
    meanCpuCores: seconds ? +(delta('usage_usec') / 1e6 / seconds).toFixed(3) : null,
    cpuPercentOfQuota: seconds ? +(delta('usage_usec') / 1e6 / seconds * 50).toFixed(2) : null,
    throttledPeriods: delta('nr_throttled'), totalPeriods: delta('nr_periods'), throttledSeconds: delta('throttled_usec') / 1e6,
    peakSampledMemoryMiB: +(Math.max(...samples.map(sample => sample.memoryBytes)) / 1048576).toFixed(2),
    lifetimePeakMemoryMiB: +(last.memoryPeakBytes / 1048576).toFixed(2), memoryLimitMiB: last.memoryLimitBytes / 1048576,
    memoryEventsDelta: Object.fromEntries(Object.keys(last.memoryEvents).map(key => [key, last.memoryEvents[key] - (first.memoryEvents[key] ?? 0)])),
  };
}

export function stageVerdict(stage, options) {
  const reasons = [];
  if (stage.ready !== stage.target) reasons.push('target_not_reached');
  if (stage.dropped || stage.ramp?.dropped) reasons.push('clients_disconnected');
  if (stage.errors || stage.parseErrors || stage.ramp?.errors || stage.ramp?.admissionErrors?.length) reasons.push('protocol_or_admission_errors');
  if (!stage.pingRtt.count || stage.pingRtt.p95 > options.maxRtt) reasons.push('ping_p95');
  if (stage.pingCoverageClients !== stage.target || stage.stalledClients || stage.timedOutPings) reasons.push('per_client_liveness');
  if (stage.resourceErrors || !stage.resources) reasons.push('resource_sampling_unavailable');
  if (stage.resources?.memoryEventsDelta?.oom_kill || stage.resources?.memoryEventsDelta?.oom) reasons.push('memory_pressure');
  const generatorLimited = stage.driverCpuCores > .9 || stage.eventLoopLag.p95 > 50;
  return { pass: !reasons.length && !generatorLimited, reasons, generatorLimited };
}
