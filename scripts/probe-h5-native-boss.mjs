#!/usr/bin/env node
// Original opt-in driver: no fixture lifecycle, grants, reset or SQL mutations.
import assert from 'node:assert/strict';
import path from 'node:path';
import { lstat, readFile, writeFile } from 'node:fs/promises';
import { createHash, randomBytes } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { H5_BOSS, H5BossBlocked, H5BossEncounterEvidence, parseH5BossSeed, prepareNativeH5Boss } from './probe-h5-boss-native-lib.mjs';
import { NativeH5BossClient, closeH5BossClients, h5BossTransportPolicy } from './probe-h5-native-boss-client.mjs';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const sha256 = value => createHash('sha256').update(value).digest('hex');
const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])])) : value;
const digest = value => sha256(JSON.stringify(canonical(value)));
const blocked = (code, message) => { throw new H5BossBlocked(code, message); };
export const usage = `Native H5 boss encounter evidence; NOT a production capacity certificate.
Import/--help/tests are offline. Requires an already running EMPTY owned fixture.
The snapshot verifier must attest mounts; BOTH binaries must equal declared immutable release hashes.
No fixture start/stop/restart, SQL writes, buffs, boss reset, revive or reconnect.

FINAL_LAB_ACK=disposable FINAL_LAB_NAME=game2-final-capacity-boss \\
  node thiendaoh5/scripts/probe-h5-native-boss.mjs --execute native-boss \\
  --lab-adapter /absolute/D/scripts/capacity-final-lab.mjs \\
  --seed /absolute/D/thiendaoh5/database.sql \\
  --h5-binary-sha256 EXPECTED_RELEASE_H5_SHA256 --pixel-binary-sha256 EXPECTED_RELEASE_PIXEL_SHA256 \\
  --players 5 --duration 30 --setup-timeout 1800 --engage-timeout 60 \\
  --out /absolute/new-report.json

--duration 30..300 seconds of one CONTINUOUS all-alive/recent-positive-hit interval.
--setup-timeout 30..1800 total seconds for signup/login, six quests and native portals.
--engage-timeout 5..120 seconds for every participant to acquire an actual boss hit.
Preserve FINAL_H5_WS_LIMIT and FINAL_PIXEL_WS_LIMIT used to create the verified lab.
Fresh characters can fail preparation or die. Such outcomes are reported honestly.
Native default auto-consumables may operate; their complete attribution is NOT verified.`;

export function validateH5BossOptions(options) {
  assert(options?.execute === 'native-boss' && options.disposableAck === 'disposable', 'Explicit disposable acknowledgement and native-boss execution are required.');
  assert(/^game2-final-capacity(?:-[a-z0-9][a-z0-9-]{0,47})?$/.test(options.name ?? ''), 'Use a dedicated owned lab name.');
  for (const game of ['h5', 'pixel']) {
    const port = String(options.ports?.[game]);
    assert(/^\d{4,5}$/.test(port) && +port >= 1024 && +port <= 65535 && ![3000, 3001, 3100, 3101, 5173, 5174].includes(+port), 'Use dedicated unreserved loopback game ports.');
    assert(Number.isInteger(options.admissionCeilings?.[game]) && options.admissionCeilings[game] > 0 && options.admissionCeilings[game] <= 10000, 'Explicit verified admission caps are required.');
    assert(/^[a-f0-9]{64}$/.test(options.expectedBinarySha256?.[game] ?? ''), 'Both expected immutable release backend SHA-256 values are required.');
  }
  assert.notEqual(String(options.ports.h5), String(options.ports.pixel));
  for (const [key, lo, hi] of [['players', 1, 100], ['duration', 30, 300], ['setupTimeout', 30, 1800], ['engageTimeout', 5, 120]]) assert(Number.isInteger(options[key]) && options[key] >= lo && options[key] <= hi, `Invalid ${key}.`);
  assert(options.players <= options.admissionCeilings.h5, 'Requested H5 participants exceed the verified WS cap.');
  for (const key of ['out', 'seed', 'labAdapter']) assert(typeof options[key] === 'string' && path.isAbsolute(options[key]), `${key} must be an explicit absolute path.`);
  return options;
}

export function parseH5BossOptions(args, env = process.env) {
  const values = {};
  const allowed = ['execute', 'players', 'duration', 'setup-timeout', 'engage-timeout', 'out', 'seed', 'lab-adapter', 'h5-binary-sha256', 'pixel-binary-sha256'];
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.match(/^--([a-z][a-z0-9-]*)$/)?.[1];
    assert(allowed.includes(key) && values[key] === undefined && typeof args[i + 1] === 'string' && !args[i + 1].startsWith('--'), usage);
    values[key] = args[i + 1];
  }
  const integer = (raw, fallback) => { const value = raw ?? String(fallback); assert(/^[1-9]\d*$/.test(value), 'Integers must be positive decimal values.'); return Number(value); };
  return validateH5BossOptions({ execute: values.execute, disposableAck: env.FINAL_LAB_ACK, name: env.FINAL_LAB_NAME ?? 'game2-final-capacity-boss',
    ports: { h5: env.FINAL_H5_PORT ?? '3190', pixel: env.FINAL_PIXEL_PORT ?? '3191' },
    admissionCeilings: { h5: integer(env.FINAL_H5_WS_LIMIT, 5), pixel: integer(env.FINAL_PIXEL_WS_LIMIT, 10) },
    expectedBinarySha256: { h5: values['h5-binary-sha256'], pixel: values['pixel-binary-sha256'] }, labAdapter: values['lab-adapter'], seed: values.seed,
    players: integer(values.players, 5), duration: integer(values.duration, 30), setupTimeout: integer(values['setup-timeout'], 1800), engageTimeout: integer(values['engage-timeout'], 60), out: values.out });
}

export async function boundedH5Io(operation, deadlineAt, label, timeoutMs = 30000) {
  const ms = Math.max(1, Math.min(timeoutMs, deadlineAt - performance.now()));
  assert(deadlineAt > performance.now(), `${label} deadline expired.`);
  let timer;
  try { return await Promise.race([Promise.resolve().then(operation), new Promise((_, reject) => { timer = setTimeout(() => reject(new H5BossBlocked('bounded_io_timeout', `${label} exceeded its I/O budget.`)), ms); })]); }
  finally { clearTimeout(timer); }
}

export function h5SeedAttestation(sqlText) {
  const catalogs = {};
  for (const match of sqlText.matchAll(/VALUES\s*\('([^']+)',\s*\$h5_doc\$([\s\S]*?)\$h5_doc\$::jsonb\)/g)) { assert(!Object.hasOwn(catalogs, match[1])); catalogs[match[1]] = JSON.parse(match[2]); }
  const match = sqlText.match(/INSERT INTO h5\.server_configuration \(singleton,payload\) VALUES \(1,'((?:[^']|'')*)'::jsonb\)/);
  assert(match && Object.keys(catalogs).length, 'Exact release seed configuration/catalogs are required.');
  return { catalogs, configuration: JSON.parse(match[1].replaceAll("''", "'")) };
}

const attestationQuery = "SELECT json_build_object('catalogs',(SELECT json_object_agg(catalog_name,payload) FROM h5.editable_catalogs),'configuration',(SELECT payload FROM h5.server_configuration WHERE singleton=1));";
const populationQuery = "SELECT json_build_object('accounts',(SELECT count(*) FROM h5.accounts),'labAccounts',(SELECT count(*) FROM h5.accounts WHERE left(username,4)='lab_'),'characters',(SELECT count(*) FROM h5.characters));";
export function assertH5BossFixtureIdentity(manifest, options) {
  for (const game of ['h5', 'pixel']) {
    assert.equal(manifest?.containers?.[game]?.binarySha256, options.expectedBinarySha256[game], `${game} fixture binary does not match the declared immutable release binary.`);
    assert.equal(manifest.containers[game].origin, `http://127.0.0.1:${options.ports[game]}`, 'Verified origin differs from the requested dedicated fixture.');
    assert.equal(manifest.containers[game].wsMaxConnections, options.admissionCeilings[game], 'Verified WS admission cap differs.');
  }
}

export function h5BossAcquisitionDrainStatus(evidence, now, lastBossEventAt) {
  assert(Number.isFinite(now) && Number.isFinite(lastBossEventAt) && now >= lastBossEventAt);
  const cycle = evidence.current();
  const fatal = evidence.issues.length > 0 || evidence.cycles.length !== 1 || cycle.deathObserved || !(cycle.hp > 0)
    || evidence.deaths > 0 || evidence.ignoredForeignDamageEvents > 0 || evidence.removedWithoutDeath > 0;
  return { fatal: Boolean(fatal), settled: !fatal && cycle.directDamage > 0 && cycle.directDamage === cycle.observedHpLoss && now - lastBossEventAt >= 1000,
    reportedDirectDamage: cycle.directDamage, observedHpLoss: cycle.observedHpLoss, quietMs: now - lastBossEventAt };
}

async function nativeHttp(origin, endpoint, body, token, deadlineAt, fetchImpl, secrets) {
  return boundedH5Io(async () => {
    const response = await fetchImpl(origin + endpoint, { method: body === undefined ? 'GET' : 'POST', redirect: 'error',
      headers: { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...(token ? { authorization: `Bearer ${token}` } : {}) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }), signal: AbortSignal.timeout(Math.max(1, Math.min(30000, Math.ceil(deadlineAt - performance.now())))) });
    assert(response.ok, `Native ${endpoint} failed HTTP ${response.status}.`);
    const reader = response.body?.getReader(); assert(reader, 'Native HTTP response body is required.');
    const chunks = []; let bytes = 0;
    try { for (;;) { const { done, value } = await reader.read(); if (done) break; bytes += value.byteLength; assert(bytes <= 1024 * 1024, 'Native HTTP response exceeds 1 MiB.'); chunks.push(Buffer.from(value)); } }
    finally { await reader.cancel().catch(() => {}); }
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (typeof data.token === 'string') secrets.push(data.token);
    return data;
  }, deadlineAt, `native ${endpoint}`);
}

export function redactH5BossReport(report, secrets) {
  let serialized = JSON.stringify(report, (key, value) => /^(password|token|authorization|access_token|refresh_token)$/i.test(key) ? '[REDACTED]' : value, 2);
  for (const secret of secrets.filter(value => typeof value === 'string' && value.length >= 6).sort((a, b) => b.length - a.length)) serialized = serialized.split(secret).join('[REDACTED]');
  return serialized + '\n';
}

// The injected D adapter provides only ownership inspection, public identity and
// SQL reads. This driver never calls fixture mutation exports on that module.
export async function runH5BossProbe(options, labAdapter, io = {}) {
  validateH5BossOptions(options);
  assert(['inspectLab', 'publicManifest', 'sql'].every(key => typeof labAdapter?.[key] === 'function'), 'Inject the owned D fixture verifier and read-only SQL adapter.');
  try { await lstat(options.out); throw new Error('Output already exists; choose a new path.'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const deadlineAt = performance.now() + options.setupTimeout * 1000, clients = [], secrets = [], acquisition = new Map();
  const report = { version: 1, kind: 'h5-native-boss-encounter', startedAt: new Date().toISOString(), options, candidate: H5_BOSS, policy: h5BossTransportPolicy,
    preparationComplete: false, preparation: [], nativeAccountsCreated: 0, nativeCharactersCreated: 0, capacityCertified: false, lootVerified: false, durableRewardsVerified: false,
    limitations: ['Offline-tested original driver; a successful encounter is not a production capacity certificate.', 'Default native automatic consumables remain enabled/configured by the server. Deltas do not completely attribute automatic use or purchase.',
      'One designated observer corroborates aggregate boss HP loss; all clients independently require live sockets and native ping replies.',
      'No cgroup, readiness, server log, restart, durable reward, mobile browser or WAN certification is collected. No fixture start/stop/restart, SQL write, grant, buff, revive or unexpected reconnect is performed.'] };
  let lab, expectedSeed, evidence, primingEvidence, observer, target, interval, interrupted = false, encounterFinishedAt, eventLoopLagMaximumMs = 0, lastAcquisitionBossEventAt = 0;
  const onSignal = () => { interrupted = true; };
  process.on('SIGINT', onSignal); process.on('SIGTERM', onSignal);
  const readSql = async query => {
    assert(/^SELECT\s/i.test(query) && !/;\s*\S/.test(query), 'Only one fixed SELECT is allowed.');
    return JSON.parse(await boundedH5Io(() => labAdapter.sql(lab, 'h5', query), performance.now() + 30000, 'read-only H5 SQL'));
  };
  const assertAll = () => { if (interrupted) blocked('interrupted', 'Native boss probe interrupted.'); for (const client of clients) client.assertUsable(); };
  try {
    assert(typeof (io.WebSocketImpl ?? globalThis.WebSocket) === 'function' && typeof (io.fetchImpl ?? globalThis.fetch) === 'function', 'Node 22+ native fetch/WebSocket is required.');
    report.dependencies = await Promise.all([new URL(import.meta.url), new URL('./probe-h5-native-boss-client.mjs', import.meta.url), new URL('./probe-h5-boss-native-lib.mjs', import.meta.url), options.labAdapter, options.seed]
      .map(async file => ({ file: file instanceof URL ? file.pathname : file, sha256: sha256(await readFile(file)) })));
    const sqlText = await readFile(options.seed, 'utf8'), catalogs = parseH5BossSeed(sqlText); expectedSeed = h5SeedAttestation(sqlText);
    lab = await boundedH5Io(() => labAdapter.inspectLab(options), deadlineAt, 'owned D fixture inspection');
    report.lab = labAdapter.publicManifest(lab); assertH5BossFixtureIdentity(report.lab, options);
    assert.equal(String(lab.ports?.h5), String(options.ports.h5));
    report.populationBefore = await readSql(populationQuery);
    assert.deepEqual(report.populationBefore, { accounts: 0, labAccounts: 0, characters: 0 }, 'Require a fresh empty owned H5 fixture.');
    const actual = await readSql(attestationQuery);
    assert.equal(digest(actual), digest(expectedSeed), 'D runtime catalogs/configuration differ from the exact reviewed seed.');
    report.catalog = { seedSha256: catalogs.seedSha256, runtimeSha256: digest(actual), catalogCount: Object.keys(actual.catalogs).length, roomCapacity: actual.configuration.max_players_per_line };
    assert(Number.isInteger(report.catalog.roomCapacity) && options.players <= report.catalog.roomCapacity, 'Boss participants exceed the native line capacity.');
    const origin = report.lab.containers.h5.origin, runId = randomBytes(5).toString('hex');
    let nextTick = performance.now() + 100;
    interval = setInterval(() => {
      const now = performance.now(); eventLoopLagMaximumMs = Math.max(eventLoopLagMaximumMs, Math.max(0, now - nextTick)); nextTick = now + 100;
      for (const client of clients) client.tick(now);
    }, 100);
    for (let index = 0; index < options.players; index++) {
      assertAll(); assert(performance.now() < deadlineAt, 'Native setup deadline expired.');
      const username = `lab_hb_${runId}_${index}`, password = randomBytes(24).toString('hex'); secrets.push(password);
      const signup = await nativeHttp(origin, '/api/register', { username, password }, null, deadlineAt, io.fetchImpl ?? fetch, secrets);
      assert(typeof signup.token === 'string' && signup.token.length, 'Native signup omitted its token.');
      report.nativeAccountsCreated++;
      const login = await nativeHttp(origin, '/api/login', { username, password }, null, deadlineAt, io.fetchImpl ?? fetch, secrets);
      assert(typeof login.token === 'string' && login.token.length, 'Password login omitted its token.');
      const before = await nativeHttp(origin, '/api/me', undefined, login.token, deadlineAt, io.fetchImpl ?? fetch, secrets);
      assert.equal(before.character, null, 'Native signup account already has a character.');
      const created = await nativeHttp(origin, '/api/character', { name: `Boss_${runId}_${index}`, sect: 'thaiHu', appearance: { gender: 'nam', hair: 0, hairColor: 0, skin: 0 } }, login.token, deadlineAt, io.fetchImpl ?? fetch, secrets);
      report.nativeCharactersCreated++;
      assert.equal(created.character?.map, 'vanKhe', 'Native character creation did not start at the durable village.');
      const client = new NativeH5BossClient({ index, origin, token: login.token, catalogs, WebSocketImpl: io.WebSocketImpl ?? globalThis.WebSocket, interrupted: () => interrupted,
        assertPeersHealthy: () => { const peer = clients.find(other => other.failure); if (peer) blocked('peer_native_failure', `Participant ${peer.index}: ${peer.failure}.`); },
        onPacket: ({ client: source, packet, at, roomId }) => {
          if (source !== observer || !target) return;
          if (evidence) evidence.observe({ roomId, packet, at });
          else if (primingEvidence) {
            const beforeHp = primingEvidence.current().hp; primingEvidence.observe({ roomId, packet, at });
            if (primingEvidence.current().hp !== beforeHp) lastAcquisitionBossEventAt = at;
            if (packet._op === 'msg' && packet.type === 'fx' && Array.isArray(packet.data)) for (const fx of packet.data) if (fx.k === 'hit' && fx.to === target.runtimeId && fx.dmg > 0 && !fx.dodged) {
              lastAcquisitionBossEventAt = at;
              if (clients.some(other => other.state.sessionId === fx.from)) acquisition.set(fx.from, at);
            }
          }
        } });
      clients.push(client);
      const preparation = { client: index, username, passwordAuthenticated: true, status: 'connecting' }; report.preparation.push(preparation);
      try {
        await client.connect({ deadlineAt: Math.min(deadlineAt, performance.now() + 30000) });
        preparation.initialNativeMap = client.state.mapId;
        assert.equal(client.state.mapId, 'vanKhe'); assert.equal(client.state.me.originPending, true); assert.deepEqual(client.state.me.quests?.done ?? [], []);
        assert(deadlineAt - performance.now() >= 1000, 'Native setup deadline expired before preparation.');
        Object.assign(preparation, await prepareNativeH5Boss(client, catalogs, { timeoutMs: Math.min(1800000, deadlineAt - performance.now()), actionTimeoutMs: 120000,
          clock: { now: () => performance.now(), sleep: async ms => { assertAll(); await sleep(ms); assertAll(); } } }));
      } catch (error) { Object.assign(preparation, error.evidence ?? { status: 'blocked', code: error.code ?? 'native_preparation_error', message: error.message }); throw error; }
    }
    assertAll(); observer = clients[0];
    const bosses = Object.entries(observer.state.monsters).filter(([, boss]) => boss.kind === H5_BOSS.kind && boss.hp > 0 && boss.maxHp === H5_BOSS.maxHp);
    assert.equal(bosses.length, 1, 'Expected exactly one live native boss for the acquisition barrier.');
    target = { roomId: observer.state.roomId, runtimeId: bosses[0][0] };
    for (const client of clients) {
      assert.equal(client.state.roomId, target.roomId, 'Every participant must share the exact boss room.');
      assert.equal(client.state.monsters[target.runtimeId]?.kind, H5_BOSS.kind);
      const approachStarted = performance.now(); let attempts = 0;
      for (;;) {
        assertAll(); const boss = client.state.monsters[target.runtimeId], actor = client.state.players[client.state.sessionId];
        assert(boss?.kind === H5_BOSS.kind && boss.hp > 0 && boss.maxHp === H5_BOSS.maxHp, 'Exact live native boss disappeared during approach.');
        if (Math.hypot(actor.x - boss.x, actor.y - boss.y) <= 9.5) break;
        assert(++attempts <= 8 && performance.now() < deadlineAt, 'Bounded native boss approach exceeded the setup budget.');
        await client.moveTo({ x: boss.x, y: boss.y }, 9, { deadlineAt: Math.min(deadlineAt, performance.now() + 120000) });
      }
      report.preparation[client.index].bossApproach = { seconds: (performance.now() - approachStarted) / 1000, roomId: client.state.roomId, runtimeId: target.runtimeId,
        x: client.state.players[client.state.sessionId].x, y: client.state.players[client.state.sessionId].y, observedBossX: client.state.monsters[target.runtimeId].x, observedBossY: client.state.monsters[target.runtimeId].y };
      client.onDisconnect = (sessionId, at) => evidence?.disconnected(sessionId, at);
    }
    const primingStartedAt = performance.now();
    primingEvidence = new H5BossEncounterEvidence({ ...target, boss: observer.state.monsters[target.runtimeId],
      participants: clients.map(client => ({ sessionId: client.state.sessionId, roomId: client.state.roomId, hp: client.state.players[client.state.sessionId].hp })),
      startedAt: primingStartedAt, durationMs: (options.engageTimeout + 15) * 1000, hitWindowMs: 5000, minimumCommonEngagementMs: 1 });
    // Everyone must still be within the native target retention radius after
    // staging the last participant; a moved boss cannot be accepted remotely.
    for (const client of clients) client.startBossCombat(target);
    report.preparationComplete = true;
    const acquireDeadline = performance.now() + options.engageTimeout * 1000;
    while (acquisition.size !== clients.length) {
      assertAll();
      if (!(observer.state.monsters[target.runtimeId]?.hp > 0)) blocked('boss_died_before_barrier', 'The exact boss died/disappeared before every participant contributed.');
      if (performance.now() >= acquireDeadline) blocked('missing_acquisition_contribution', 'Every participant did not acquire a positive exact-boss hit before the barrier deadline.');
      await sleep(25);
    }
    assertAll();
    report.acquisition = { completed: true, target, participants: clients.map(client => ({ client: client.index, sessionId: client.state.sessionId, ownPositiveHitObserved: acquisition.has(client.state.sessionId) })) };
    // Clear native inputs, then require that every pre-boundary direct FX is
    // matched by observed boss HP loss before taking the measured baseline.
    // Native pongs order commands but cannot fence already staged skill pulses.
    const barrierDeadline = performance.now() + 3000;
    report.acquisition.combatBarrier = await Promise.all(clients.map(client => client.stopBossCombat({ deadlineAt: barrierDeadline })));
    const drainDeadline = performance.now() + 5000;
    for (;;) {
      assertAll(); const drain = h5BossAcquisitionDrainStatus(primingEvidence, performance.now(), lastAcquisitionBossEventAt);
      if (drain.fatal) blocked('acquisition_lifecycle_invalid', 'Native acquisition observed death, foreign damage, lifecycle or identity errors.');
      if (drain.settled) break;
      if (performance.now() >= drainDeadline) blocked('acquisition_hp_not_settled', 'Pre-boundary native FX did not exactly reconcile with observed boss HP during the bounded drain.');
      await sleep(25);
    }
    report.acquisition.hpReconciliation = { reportedDirectDamage: primingEvidence.current().directDamage, observedHpLoss: primingEvidence.current().observedHpLoss,
      exactPreBoundaryMatch: true, observedQuietWindowMs: 1000, serverCastFenceVerified: false,
      note: 'Queued server casts cannot be fenced by this protocol. Any actual post-boundary FX is measured only with its own subsequent authoritative HP evidence.' };
    assert(observer.state.monsters[target.runtimeId]?.hp > 0, 'Exact native boss did not survive the acquisition barrier.');
    const startedAt = performance.now(), hardDeadline = startedAt + (options.duration + options.engageTimeout) * 1000;
    evidence = new H5BossEncounterEvidence({ ...target, boss: observer.state.monsters[target.runtimeId], participants: clients.map(client => ({ sessionId: client.state.sessionId, roomId: client.state.roomId, hp: client.state.players[client.state.sessionId].hp })),
      startedAt, durationMs: hardDeadline - startedAt, hitWindowMs: 5000, minimumCommonEngagementMs: options.duration * 1000, allowEarlyCompletion: true });
    for (const client of clients) client.startBossCombat(target);
    while (performance.now() < hardDeadline) {
      assertAll(); const current = evidence.summary(performance.now());
      if (current.longestCommonEngagementSeconds >= options.duration) break;
      if (current.reasons.some(reason => !['incomplete_measurement', 'missing_individual_boss_damage', 'insufficient_common_engagement', 'insufficient_continuous_common_engagement', 'damage_not_corroborated_by_authoritative_hp'].includes(reason))) blocked('native_encounter_failed', current.reasons.join(','));
      await sleep(25);
    }
    // Let ordered HP patches corroborate the last FX without restarting combat.
    const stopDeadline = performance.now() + 3000;
    report.finalCombatBarrier = await Promise.all(clients.map(client => client.stopBossCombat({ deadlineAt: stopDeadline })));
    await sleep(100); assertAll(); encounterFinishedAt = performance.now();
    report.encounter = evidence.summary(encounterFinishedAt);
  } catch (error) { report.failure = { phase: report.preparationComplete ? evidence ? 'measured-encounter' : 'acquisition' : 'preparation', code: error.code ?? 'probe_blocked', message: String(error.message).slice(0, 1000) }; }
  finally {
    if (interval) clearInterval(interval);
    if (evidence && !report.encounter) report.encounter = evidence.summary(encounterFinishedAt ?? performance.now());
    report.transport = clients.map(client => client.transportSummary()); report.eventLoopLagMaximumMs = eventLoopLagMaximumMs;
    report.nativeEconomicObservations = clients.map(client => ({ client: client.index, observations: structuredClone(client.state.nativeObservations),
      finalAutoConfiguration: structuredClone(client.state.me.autoCfg ?? null), automaticConsumableAttributionVerified: false,
      finalOwnedState: { inventory: structuredClone(client.state.me.inventory ?? []), equipment: structuredClone(client.state.me.equipment ?? {}),
        overflow: structuredClone(client.state.me.overflow ?? []), bankItems: structuredClone(client.state.me.bank?.items ?? []),
        linhThach: client.state.me.linhThach, tuVi: client.state.me.tuVi } }));
    report.cleanup = await closeH5BossClients(clients, { timeoutMs: 3000 });
    process.removeListener('SIGINT', onSignal); process.removeListener('SIGTERM', onSignal);
    if (lab) {
      try {
        report.populationAfter = await readSql(populationQuery);
        report.populationMatchesCreated = report.populationAfter.accounts === report.nativeAccountsCreated && report.populationAfter.characters === report.nativeCharactersCreated && report.populationAfter.labAccounts === report.nativeAccountsCreated;
        const after = await readSql(attestationQuery); report.catalogUnchanged = digest(after) === digest(expectedSeed);
        const finalLab = await boundedH5Io(() => labAdapter.inspectLab(options), performance.now() + 30000, 'final owned D fixture inspection');
        report.labAfter = labAdapter.publicManifest(finalLab); assertH5BossFixtureIdentity(report.labAfter, options); report.fixtureIdentityUnchanged = digest(report.labAfter) === digest(report.lab);
      } catch (error) { report.finalVerificationFailure = String(error.message).slice(0, 1000); }
    }
  }
  report.transportPass = report.transport.length === options.players && report.transport.every(client => !client.failure && client.open && client.activeConnectionPingsSent > 0 && client.activeConnectionPongs > 0 && client.activeConnectionPingsSent - client.activeConnectionPongs <= 1 && client.maximumPendingPingAgeMs <= h5BossTransportPolicy.pingTimeoutMs);
  try { report.dependenciesUnchanged = Array.isArray(report.dependencies) && (await Promise.all(report.dependencies.map(async file => sha256(await readFile(file.file)) === file.sha256))).every(Boolean); }
  catch { report.dependenciesUnchanged = false; }
  report.pass = !report.failure && report.preparationComplete && report.encounter?.pass === true && report.transportPass && report.cleanup.pass && report.catalogUnchanged === true && report.populationMatchesCreated === true && report.fixtureIdentityUnchanged === true && report.dependenciesUnchanged === true;
  report.finishedAt = new Date().toISOString();
  const serialized = redactH5BossReport(report, secrets);
  await writeFile(options.out, serialized, { flag: 'wx', mode: 0o600 });
  return JSON.parse(serialized);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  if (process.argv.includes('--help')) process.stdout.write(usage + '\n');
  else {
    try {
      const options = parseH5BossOptions(process.argv.slice(2));
      const adapter = await import(pathToFileURL(options.labAdapter).href);
      const report = await runH5BossProbe(options, adapter);
      process.stdout.write(JSON.stringify({ out: options.out, pass: report.pass, failure: report.failure, encounterReasons: report.encounter?.reasons }) + '\n');
      if (!report.pass) process.exitCode = 1;
    } catch (error) { process.stderr.write(String(error.message).slice(0, 1200) + '\n'); process.exitCode = 1; }
  }
}
