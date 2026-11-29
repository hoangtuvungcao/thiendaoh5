#!/usr/bin/env node
// Four disposable containers reproduce BOTH compose.vps-small.yaml budgets.
// No image builds, image pulls, production volumes or published database ports.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { randomBytes, createHash } from 'node:crypto';
import { access, readFile, realpath } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const execute = promisify(execFile);
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const marker = 'vn.game2.final-capacity';
export const roles = ['h5-db', 'pixel-db', 'h5', 'pixel'];
export const admissionCeilings = Object.freeze({ h5: 5, pixel: 10 });
export const maximumAdmissionCeiling = 10000;
export function admissionEnvironment(game, ceilings = admissionCeilings) {
  assert(Object.hasOwn(admissionCeilings, game), 'Unknown game admission role.');
  const ceiling = ceilings?.[game];
  assert(Object.hasOwn(ceilings ?? {}, game) && Number.isInteger(ceiling) && ceiling >= 1 && ceiling <= maximumAdmissionCeiling, `Invalid ${game} WS_MAX_CONNECTIONS admission ceiling.`);
  return 'WS_MAX_CONNECTIONS=' + ceiling;
}
function verifiedAdmissionCeiling(c, game, o) {
  const expected = admissionEnvironment(game, o.admissionCeilings);
  const actual = Array.isArray(c?.Config?.Env) ? c.Config.Env.filter(entry => typeof entry === 'string' && entry.startsWith('WS_MAX_CONNECTIONS=')) : [];
  assert.deepEqual(actual, [expected], `Unexpected ${game} WS_MAX_CONNECTIONS admission ceiling; preserve FINAL_H5_WS_LIMIT and FINAL_PIXEL_WS_LIMIT for this owned fixture.`);
  return Number(expected.slice('WS_MAX_CONNECTIONS='.length));
}
export const budgets = Object.freeze({
  'h5-db': { cpu: .25, memoryMiB: 256, pids: 128 },
  'pixel-db': { cpu: .25, memoryMiB: 256, pids: 128 },
  h5: { cpu: .75, memoryMiB: 512, pids: 256 },
  pixel: { cpu: .75, memoryMiB: 512, pids: 256 },
});
export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
export const docker = async (args, options = {}) => (await execute('docker', args, { encoding: 'utf8', timeout: 30000, maxBuffer: 8 * 1024 * 1024, ...options })).stdout.trim();
async function dockerInput(args, input) {
  return new Promise((resolve, reject) => {
    const child = execFile('docker', args, { encoding: 'utf8', timeout: 60000, maxBuffer: 8 * 1024 * 1024 }, (error, stdout) => error ? reject(error) : resolve(stdout.trim()));
    child.stdin.on('error', reject); child.stdin.end(input);
  });
}
export const hashFile = async file => createHash('sha256').update(await readFile(file)).digest('hex');
export function optionsFromEnvironment(environment = process.env) {
  const name = environment.FINAL_LAB_NAME ?? 'game2-final-capacity';
  assert(/^game2-final-capacity(?:-[a-z0-9][a-z0-9-]{0,47})?$/.test(name), 'FINAL_LAB_NAME must be game2-final-capacity optionally followed by a short dedicated suffix.');
  const ports = { h5: environment.FINAL_H5_PORT ?? '3190', pixel: environment.FINAL_PIXEL_PORT ?? '3191' };
  for (const port of Object.values(ports)) assert(/^\d{4,5}$/.test(port) && Number(port) >= 1024 && Number(port) <= 65535 && !['3000', '3001', '3100', '3101', '5173', '5174'].includes(port), 'Use dedicated unreserved loopback game ports.');
  assert.notEqual(ports.h5, ports.pixel, 'The two game ports must differ.');
  const ceilings = Object.fromEntries(['h5', 'pixel'].map(game => {
    const key = game === 'h5' ? 'FINAL_H5_WS_LIMIT' : 'FINAL_PIXEL_WS_LIMIT';
    const value = environment[key] === undefined ? String(admissionCeilings[game]) : environment[key];
    assert(typeof value === 'string' && /^[1-9]\d{0,4}$/.test(value) && Number(value) <= maximumAdmissionCeiling, `${key} must be an integer from 1 to ${maximumAdmissionCeiling}, with no whitespace or leading zeros.`);
    return [game, Number(value)];
  }));
  return { name, ports, admissionCeilings: ceilings };
}
export async function requireLocalDocker() {
  let endpoint = process.env.DOCKER_HOST;
  if (process.env.DOCKER_CONTEXT || !endpoint) endpoint = await docker(['context', 'inspect', '--format', '{{.Endpoints.docker.Host}}', ...(process.env.DOCKER_CONTEXT ? [process.env.DOCKER_CONTEXT] : [])]);
  assert(/^unix:\/\/\/[^\s]+$/.test(endpoint), 'Capacity verification requires the local Docker Unix socket.');
}
export function validateContainer(c, role, o, expectedRun) {
  const labels = c?.Config?.Labels ?? {}, b = budgets[role], h = c?.HostConfig ?? {};
  assert(b && /^[a-f0-9]{64}$/.test(c?.Id ?? '') && c.Name === `/${o.name}-${role}`, 'Unexpected capacity container identity.');
  assert(labels[marker] === 'true' && labels['vn.game2.final-name'] === o.name && labels['vn.game2.final-role'] === role, 'Container is not an owned disposable final lab.');
  assert(/^[a-f0-9]{32}$/.test(labels['vn.game2.final-run'] ?? '') && (!expectedRun || labels['vn.game2.final-run'] === expectedRun), 'Capacity lab run identity differs.');
  assert(/^sha256:[a-f0-9]{64}$/.test(c.Image ?? '') && c.Config.Image === c.Image && labels['vn.game2.final-image'] === c.Image, 'Runtime image is not pinned.');
  assert(h.NanoCpus === b.cpu * 1e9 && h.Memory === b.memoryMiB * 1048576 && h.MemorySwap === h.Memory && h.PidsLimit === b.pids, `Unexpected ${role} CPU, RAM, swap or PID limit.`);
  assert(!h.Privileged && h.NetworkMode === `${o.name}-net` && !h.PidMode && !h.CapAdd?.length && !h.Devices?.length, 'Unexpected process/network isolation.');
  const bindings = h.PortBindings ?? {};
  if (role.endsWith('-db')) {
    assert.equal(Object.keys(bindings).length, 0, 'PostgreSQL must never publish host ports.');
    const mount = c.Mounts?.find(m => m.Destination === '/var/lib/postgresql/data');
    assert(c.Mounts.length === 1 && mount?.Type === 'volume' && mount.Name === `${o.name}-${role}-data` && mount.RW, 'PostgreSQL must use this exact fresh fixture volume.');
    assert(c.Config.Env.includes(`POSTGRES_USER=${role === 'h5-db' ? 'h5' : 'pixel'}_lab`) && c.Config.Env.includes(`POSTGRES_DB=${role === 'h5-db' ? 'h5' : 'pixel'}_lab`), 'Unexpected standalone database/role.');
  } else {
    const port = role === 'h5' ? '3000/tcp' : '3001/tcp', binding = bindings[port];
    assert(Object.keys(bindings).length === 1 && binding?.length === 1 && binding[0].HostIp === '127.0.0.1' && binding[0].HostPort === o.ports[role], 'Game origin differs from this owned fixture.');
    const binary = c.Mounts?.find(m => m.Destination === '/opt/game/server'), web = c.Mounts?.find(m => m.Destination === '/opt/game/web');
    assert(c.Mounts.length === 2 && binary?.Type === 'bind' && !binary.RW && binary.Source === labels['vn.game2.final-binary-path'] && /^[a-f0-9]{64}$/.test(labels['vn.game2.final-binary-sha256'] ?? ''), 'Unexpected or unfingerprinted executable mount.');
    assert(web?.Type === 'bind' && !web.RW && web.Source === path.join(root, role === 'h5' ? 'thiendaoh5' : 'tutienpixel', 'web'), 'Unexpected frontend mount.');
    assert(h.ReadonlyRootfs && c.Config.User === '999:999', 'Games must run as an unprivileged user with a read-only root.');
    verifiedAdmissionCeiling(c, role, o);
  }
  return c;
}
export async function inspectLab(o, { running = true, fingerprint = true } = {}) {
  await requireLocalDocker();
  const list = JSON.parse(await docker(['inspect', ...roles.map(role => `${o.name}-${role}`)]));
  assert.equal(list.length, roles.length, 'Expected exactly four capacity containers.');
  const runId = list[0]?.Config?.Labels?.['vn.game2.final-run'];
  const containers = Object.fromEntries(roles.map(role => {
    const c = list.find(candidate => candidate.Name === `/${o.name}-${role}`);
    validateContainer(c, role, o, runId);
    assert(!running || c.State.Running, `The ${role} fixture is not running.`);
    assert(!running || !c.State.OOMKilled, `The ${role} fixture was OOM killed.`);
    return [role, c];
  }));
  const network = JSON.parse(await docker(['network', 'inspect', `${o.name}-net`]))[0];
  assert(network?.Labels?.[marker] === 'true' && network.Labels['vn.game2.final-run'] === runId && network.Driver === 'bridge', 'Unexpected capacity network.');
  for (const role of ['h5', 'pixel']) if (fingerprint) {
    const c = containers[role], expected = c.Config.Labels['vn.game2.final-binary-sha256'];
    assert.equal(await hashFile(c.Config.Labels['vn.game2.final-binary-path']), expected, 'A frozen executable changed.');
    if (c.State.Running) assert.equal((await docker(['exec', c.Id, 'sha256sum', '/opt/game/server'])).split(/\s+/)[0], expected, 'Mounted executable differs from the frozen release.');
  }
  return { ...o, runId, containers };
}
export async function sql(lab, game, query) {
  assert(['h5', 'pixel'].includes(game), 'Unknown game database.');
  const c = lab.containers[`${game}-db`];
  // Local Unix authentication stays inside the fresh database container.
  return docker(['exec', '--user', 'postgres', c.Id, 'psql', '--no-psqlrc', '-U', `${game}_lab`, '-d', `${game}_lab`, '--tuples-only', '--no-align', '--set', 'ON_ERROR_STOP=1', '--command', query]);
}
export async function readiness(o, timeout = 90000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const results = await Promise.allSettled(['h5', 'pixel'].map(async game => {
      const response = await fetch(`http://127.0.0.1:${o.ports[game]}${game === 'h5' ? '/readyz' : '/ready'}`, { redirect: 'error', signal: AbortSignal.timeout(2000) });
      assert(response.ok, `${game} readiness HTTP ${response.status}`);
    }));
    if (results.every(result => result.status === 'fulfilled')) return;
    await sleep(250);
  }
  throw new Error('Both frozen games did not become ready.');
}
export async function startLab(o) {
  for (const game of ['h5', 'pixel']) admissionEnvironment(game, o.admissionCeilings);
  assert.equal(process.env.FINAL_LAB_ACK, 'disposable', 'Set FINAL_LAB_ACK=disposable for this isolated fixture.');
  await requireLocalDocker();
  const image = await docker(['image', 'inspect', '--format', '{{.Id}}', 'postgres:16-bookworm']);
  assert(/^sha256:[a-f0-9]{64}$/.test(image), 'Preload postgres:16-bookworm locally; this harness never pulls/builds images.');
  const binaries = {};
  for (const game of ['h5', 'pixel']) {
    const supplied = process.env[game === 'h5' ? 'H5_FINAL_BINARY' : 'PIXEL_FINAL_BINARY'];
    assert(supplied && path.isAbsolute(supplied), 'Explicit absolute H5_FINAL_BINARY and PIXEL_FINAL_BINARY paths are required.');
    const file = await realpath(supplied); await access(file, 5);
    assert(!/[,\n\r]/.test(file), 'Executable paths must not contain commas or line breaks.');
    binaries[game] = { file, sha256: await hashFile(file) };
  }
  for (const role of roles) {
    const exists = await docker(['container', 'inspect', '--format', '{{.Id}}', `${o.name}-${role}`]).catch(() => '');
    assert(!exists, 'This fixture name already exists; inspect and explicitly dispose that owned lab first.');
  }
  for (const type of ['network', 'volume']) for (const name of type === 'network' ? [`${o.name}-net`] : ['h5-db', 'pixel-db'].map(role => `${o.name}-${role}-data`)) {
    const exists = await docker([type, 'inspect', name]).catch(() => '');
    assert(!exists, 'Refusing to reuse an existing network or database volume.');
  }
  const runId = randomBytes(16).toString('hex'), passwords = { h5: randomBytes(24).toString('hex'), pixel: randomBytes(24).toString('hex') }, admin = randomBytes(32).toString('hex');
  const created = [], volumes = [], labels = ['--label', `${marker}=true`, '--label', `vn.game2.final-name=${o.name}`, '--label', `vn.game2.final-run=${runId}`];
  let networkCreated = false;
  try {
    await docker(['network', 'create', ...labels, `${o.name}-net`]); networkCreated = true;
    for (const role of ['h5-db', 'pixel-db']) {
      const game = role === 'h5-db' ? 'h5' : 'pixel', volume = `${o.name}-${role}-data`, b = budgets[role];
      await docker(['volume', 'create', ...labels, volume]); volumes.push(volume);
      const id = await docker(['create', '--name', `${o.name}-${role}`, ...labels, '--label', `vn.game2.final-role=${role}`, '--label', `vn.game2.final-image=${image}`, '--network', `${o.name}-net`, '--network-alias', role, '--cpus', String(b.cpu), '--memory', `${b.memoryMiB}m`, '--memory-swap', `${b.memoryMiB}m`, '--pids-limit', String(b.pids), '--log-opt', 'max-size=10m', '--log-opt', 'max-file=2', '--env', `POSTGRES_USER=${game}_lab`, '--env', `POSTGRES_DB=${game}_lab`, '--env', 'POSTGRES_PASSWORD', '--mount', `type=volume,source=${volume},target=/var/lib/postgresql/data`, image, 'postgres', '-c', 'shared_buffers=64MB', '-c', 'max_connections=32', '-c', 'work_mem=2MB', '-c', 'maintenance_work_mem=32MB', '-c', 'wal_buffers=4MB', '-c', 'max_wal_size=256MB'], { env: { ...process.env, POSTGRES_PASSWORD: passwords[game] } });
      created.push(id); await docker(['start', id]);
      let ready = false;
      for (let i = 0; i < 180; i++) {
        const query = await docker(['exec', '--user', 'postgres', id, '/bin/sh', '-ec', `export PGPASSWORD="$POSTGRES_PASSWORD"; exec psql --no-psqlrc --host=127.0.0.1 --username=${game}_lab --dbname=${game}_lab --tuples-only --no-align --command 'SELECT 1'`]).catch(() => '');
        if (query === '1') { ready = true; break; }
        await sleep(500);
      }
      assert(ready, 'A fresh standalone database did not become ready.');
    }
    // Pixel native starter combat fixture; only this new cluster is writable.
    const pixelDb = created[1];
    const schema = await readFile(path.join(root, 'tutienpixel', 'database.sql'), 'utf8');
    await dockerInput(['exec', '--interactive', '--user', 'postgres', pixelDb, 'psql', '--no-psqlrc', '-U', 'pixel_lab', '-d', 'pixel_lab', '--set', 'ON_ERROR_STOP=1', '--single-transaction'], schema);
    await docker(['exec', '--user', 'postgres', pixelDb, 'psql', '--no-psqlrc', '-U', 'pixel_lab', '-d', 'pixel_lab', '--set', 'ON_ERROR_STOP=1', '--command', `UPDATE pixel.runtime_documents SET document_value=jsonb_set(jsonb_set(jsonb_set(document_value,'{starter,map_id}','"thanh_truc_lam"'),'{starter,spawn_tx}','10'),'{starter,spawn_ty}','3') WHERE document_key='server_config';`]);
    for (const game of ['h5', 'pixel']) {
      const b = budgets[game], binary = binaries[game], gameDir = game === 'h5' ? 'thiendaoh5' : 'tutienpixel';
      const id = await docker(['create', '--name', `${o.name}-${game}`, ...labels, '--label', `vn.game2.final-role=${game}`, '--label', `vn.game2.final-image=${image}`, '--label', `vn.game2.final-binary-path=${binary.file}`, '--label', `vn.game2.final-binary-sha256=${binary.sha256}`, '--network', `${o.name}-net`, '--cpus', String(b.cpu), '--memory', `${b.memoryMiB}m`, '--memory-swap', `${b.memoryMiB}m`, '--pids-limit', String(b.pids), '--publish', `127.0.0.1:${o.ports[game]}:${game === 'h5' ? '3000' : '3001'}`, '--log-opt', 'max-size=10m', '--log-opt', 'max-file=2', '--read-only', '--user', '999:999', '--workdir', '/opt/game', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges:true', '--tmpfs', '/tmp:rw,nosuid,nodev,size=32m,mode=1777', '--tmpfs', '/opt/game/data:rw,nosuid,nodev,size=64m,uid=999,gid=999,mode=0700', '--tmpfs', '/var/lib/postgresql/data:rw,nosuid,nodev,size=1m,uid=999,gid=999,mode=0700', '--mount', `type=bind,source=${binary.file},target=/opt/game/server,readonly`, '--mount', `type=bind,source=${path.join(root, gameDir, 'web')},target=/opt/game/web,readonly`, '--env', 'APP_ENV=production', '--env', admissionEnvironment(game, o.admissionCeilings), '--env', 'GAME_BASE_DIR=/opt/game', '--env', 'BIND_ADDR=0.0.0.0', '--env', `PORT=${game === 'h5' ? '3000' : '3001'}`, '--env', 'TOKIO_WORKER_THREADS=2', '--env', 'RUST_LOG=warn', '--env', 'PUBLIC_ORIGIN=https://capacity.invalid', '--env', 'CORS_ALLOWED_ORIGINS=https://capacity.invalid', '--env', 'LAB_DB_PASSWORD', '--env', 'ADMIN_TOKEN', '--entrypoint', '/bin/sh', image, '-ec', `export DATABASE_URL="postgres://${game}_lab:$LAB_DB_PASSWORD@${game}-db:5432/${game}_lab"; exec /opt/game/server`], { env: { ...process.env, LAB_DB_PASSWORD: passwords[game], ADMIN_TOKEN: admin } });
      created.push(id); await docker(['start', id]);
    }
    await readiness(o);
    const lab = await inspectLab(o);
    const systems = await Promise.all(['h5', 'pixel'].map(game => sql(lab, game, 'SELECT system_identifier FROM pg_control_system();')));
    assert(systems.every(id => /^\d+$/.test(id)) && systems[0] !== systems[1], 'Expected two independent PostgreSQL clusters.');
    return lab;
  } catch (error) {
    // Only IDs/resources created by this invocation can be removed on rollback.
    for (const id of created.reverse()) await docker(['rm', '--force', id]).catch(() => {});
    for (const volume of volumes.reverse()) await docker(['volume', 'rm', volume]).catch(() => {});
    if (networkCreated) await docker(['network', 'rm', `${o.name}-net`]).catch(() => {});
    throw error;
  }
}

export async function stopLab(o) {
  assert.equal(process.env.FINAL_LAB_ACK, 'disposable', 'Set FINAL_LAB_ACK=disposable to dispose only this owned fixture.');
  const lab = await inspectLab(o, { running: false, fingerprint: false });
  // Exact immutable IDs, verified label ownership, and no recursive host deletion.
  for (const role of ['h5', 'pixel', 'h5-db', 'pixel-db']) {
    const c = lab.containers[role];
    await docker(['stop', '--time', '30', c.Id], { timeout: 40000 });
    const current = JSON.parse(await docker(['inspect', c.Id]))[0]; validateContainer(current, role, o, lab.runId);
    await docker(['rm', c.Id]);
  }
  for (const role of ['h5-db', 'pixel-db']) {
    const name = `${o.name}-${role}-data`, volume = JSON.parse(await docker(['volume', 'inspect', name]))[0];
    assert(volume.Labels?.[marker] === 'true' && volume.Labels['vn.game2.final-run'] === lab.runId, 'Database volume ownership differs; refusing removal.');
    await docker(['volume', 'rm', name]);
  }
  await docker(['network', 'rm', `${o.name}-net`]);
}
export function publicManifest(lab) {
  return { name: lab.name, runId: lab.runId, budget: { cpu: 2, memoryMiB: 1536, memorySwapMiB: 1536, postgresClusters: 2, nominalHostAllowanceMiB: 512 }, containers: Object.fromEntries(roles.map(role => {
    const c = lab.containers[role];
    return [role, { id: c.Id, image: c.Image, ...budgets[role], ...(role.endsWith('-db') ? {} : { origin: `http://127.0.0.1:${lab.ports[role]}`, binarySha256: c.Config.Labels['vn.game2.final-binary-sha256'], wsMaxConnections: verifiedAdmissionCeiling(c, role, lab) }) }];
  })) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const o = optionsFromEnvironment(), command = process.argv[2] ?? 'status';
    assert(process.argv.length <= 3 && ['start', 'status', 'stop'].includes(command), 'Usage: FINAL_LAB_NAME=game2-final-capacity[-suffix] node scripts/capacity-final-lab.mjs {start|status|stop}');
    if (command === 'stop') { await stopLab(o); console.log('Disposed only the four owned final-capacity containers, two synthetic database volumes and dedicated network.'); }
    else console.log(JSON.stringify(publicManifest(command === 'start' ? await startLab(o) : await inspectLab(o)), null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 2; }
}
