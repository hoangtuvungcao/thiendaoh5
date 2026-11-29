// Native H5 boss preparation and evidence primitives. This module does not
// create a lab, grant rewards, edit SQL, spawn a boss or claim a capacity pass.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

export const H5_BOSS = Object.freeze({ kind: 'baoNhaTruVuong', mapId: 'bichThao', maxHp: 6975, respawnMs: 60000 });
export const H5_BOSS_QUESTS = Object.freeze(['p_tinhLai', 'p_huyetLang', 'p_suGia', 'c1_nhapMon', 'c1_hocVo', 'c1_thuLuyen']);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const level = me => Math.max(0, me.realm ?? 0) * 9 + Math.max(1, Math.min(9, me.layer ?? 1)) - 1;
const positive = object => Object.values(object ?? {}).some(value => Number.isFinite(value) && value > 0);
const done = (state, id) => state.me?.quests?.done?.includes(id) === true;
const progress = (state, id, index) => state.me?.quests?.active?.[id]?.[index] ?? 0;
const body = state => state.players?.[state.sessionId];
function ownedItemCounts(me) {
  const counts = {};
  for (const item of [...(me.inventory ?? []), ...Object.values(me.equipment ?? {}), ...(me.overflow ?? []), ...(me.bank?.items ?? [])]) {
    if (typeof item?.id === 'string') counts[item.id] = (counts[item.id] ?? 0) + Math.max(0, Number.isFinite(item.qty) ? item.qty : 1);
  }
  return counts;
}

export class H5BossBlocked extends Error {
  constructor(code, message) { super(message); this.name = 'H5BossBlocked'; this.code = code; }
}
const blocked = (code, message) => { throw new H5BossBlocked(code, message); };

// Read the seed belonging to the exact release under test. Runtime catalog
// attestation remains the caller's responsibility, just as with normal load.
export function parseH5BossSeed(sql) {
  assert.equal(typeof sql, 'string');
  const catalogs = {};
  for (const match of sql.matchAll(/VALUES\s*\('([^']+)',\s*\$h5_doc\$([\s\S]*?)\$h5_doc\$::jsonb\)/g)) {
    assert(!Object.hasOwn(catalogs, match[1]), 'Duplicate H5 seed catalog.');
    catalogs[match[1]] = JSON.parse(match[2]);
  }
  const result = {
    seedSha256: createHash('sha256').update(sql).digest('hex'),
    maps: catalogs.maps, monsters: catalogs.monsters,
    quests: Object.fromEntries((catalogs.quests ?? []).map(q => [q.id, q])),
    skills: Object.fromEntries((catalogs.skills ?? []).map(s => [s.id, s])),
    items: Object.fromEntries((catalogs.items ?? []).map(item => [item.id, item])),
    tamPhap: catalogs.progression_tam_phap_data,
  };
  for (const id of ['vanKhe', 'smThaiHu', 'lacPhong', H5_BOSS.mapId]) assert(result.maps?.[id], `Missing native map ${id}.`);
  for (const id of H5_BOSS_QUESTS) assert(result.quests[id], `Missing preparation quest ${id}.`);
  assert.equal(result.monsters?.[H5_BOSS.kind]?.hp, H5_BOSS.maxHp, 'Boss catalog changed; re-review this workload.');
  assert.equal(result.monsters[H5_BOSS.kind].respawnMs, H5_BOSS.respawnMs, 'Boss respawn changed; re-review this workload.');
  assert(result.maps.smThaiHu.portals.some(p => p.to === 'lacPhong' && p.requireQuest === 'c1_thuLuyen'), 'Sect exit gate changed.');
  assert(result.maps.bichThao.spawns.some(spawn => spawn.monster === H5_BOSS.kind && spawn.count === 1), 'Boss placement changed.');
  const trial = result.quests.c1_thuLuyen.objectives;
  assert.deepEqual(trial.map(o => [o.kind, o.monster ?? null, o.count ?? 1]), [['kill', 'linhTho', 8], ['kill', 'daTru', 5], ['attr', null, 1]], 'Native trial changed.');
  return result;
}

// Feed every packet in wire order. `me` is sometimes only {hp,mp} or {auto};
// merge it instead of losing the authoritative quest/inventory snapshot.
export class H5BossNativeState {
  constructor() {
    Object.assign(this, { me: {}, players: {}, monsters: {}, sessionId: null, roomId: null, mapId: null, line: null,
      revision: 0, meRevision: 0, ownCasts: 0, lastOwnCastAt: {}, errors: [], deaths: 0, pendingTravel: null, nativeObservations: [] });
  }
  apply(packet, at = performance.now()) {
    if (!packet || typeof packet !== 'object' || Array.isArray(packet)) blocked('malformed_packet', 'Invalid H5 native packet.');
    this.revision++;
    if (packet._op === 'welcome') {
      assert(typeof packet.sessionId === 'string' && typeof packet.roomId === 'string', 'Invalid native welcome identity.');
      this.sessionId = packet.sessionId; this.roomId = packet.roomId;
      this.players = structuredClone(packet.state?.players ?? {}); this.monsters = structuredClone(packet.state?.monsters ?? {});
      assert(this.players[this.sessionId], 'Native welcome omitted the controlled player.');
      for (const message of packet.messages ?? []) this.message(message.type, message.data, at);
      assert(typeof this.me.map === 'string', 'Native welcome omitted saved map.');
      this.mapId = this.me.map;
      assert.equal(this.roomId, `room_${this.mapId}_${this.line}`, 'Saved map, native line and room disagree.');
      this.pendingTravel = null;
    } else if (packet._op === 'patch') {
      for (const collection of ['players', 'monsters']) {
        for (const [id, value] of Object.entries(packet[collection] ?? {})) this[collection][id] = { ...this[collection][id], ...value };
        for (const id of packet[collection === 'players' ? 'removedPlayers' : 'removedMonsters'] ?? []) delete this[collection][id];
      }
    } else if (packet._op === 'msg') this.message(packet.type, packet.data, at);
    else if (packet._op === 'error') this.errors.push(String(packet.message ?? 'Native protocol error.').slice(0, 200));
    if (this.errors.length > 32) this.errors.splice(32);
    return packet;
  }
  observation(value) {
    if (this.nativeObservations.length >= 1024) blocked('native_observation_bound', 'Native preparation exceeded 1024 economic observation records.');
    this.nativeObservations.push(value);
  }
  message(type, data, at) {
    if (type === 'me' && data && typeof data === 'object' && !Array.isArray(data)) {
      const next = { ...this.me, ...structuredClone(data) };
      if (this.meRevision > 0) {
        const before = ownedItemCounts(this.me), after = ownedItemCounts(next), inventoryDelta = {};
        for (const id of new Set([...Object.keys(before), ...Object.keys(after)])) if ((after[id] ?? 0) !== (before[id] ?? 0)) inventoryDelta[id] = (after[id] ?? 0) - (before[id] ?? 0);
        const currencyDelta = {};
        for (const key of ['tuVi', 'linhThach']) if (Number.isFinite(this.me[key]) && Number.isFinite(next[key]) && next[key] !== this.me[key]) currencyDelta[key] = next[key] - this.me[key];
        if (Object.keys(inventoryDelta).length || Object.keys(currencyDelta).length) this.observation({ at, kind: 'native_owned_state_delta', inventoryDelta, currencyDelta });
      }
      this.me = next; this.meRevision++;
    }
    if (type === 'lines') this.line = data?.line;
    if (type === 'travel') this.pendingTravel = structuredClone(data);
    if (type === 'died') this.deaths++;
    if (type === 'toast' && data?.kind === 'loot' && typeof data.item === 'string' && Number.isFinite(data.qty)) this.observation({ at, kind: 'native_loot_toast', item: data.item, qty: data.qty });
    if (type === 'toast' && data?.kind === 'error') this.errors.push(String(data.text ?? data.message ?? 'Native action rejected.').slice(0, 200));
    if (type === 'fx' && Array.isArray(data)) for (const fx of data) if (fx.k === 'cast' && fx.from === this.sessionId) {
      this.ownCasts++; this.lastOwnCastAt[fx.skill] = at;
    }
  }
}

export function assertH5BossPreparationState(state) {
  if (state.errors?.length) blocked('native_rejection', state.errors[0]);
  if (!state.sessionId || !state.roomId || !body(state)) blocked('not_joined', 'A verified native room welcome is required.');
  if (!(body(state).hp > 0) || state.deaths > 0) blocked('preparation_death', 'Preparation stops on death; no automatic revive is allowed.');
  if (state.me.sect !== 'thaiHu') blocked('unsupported_sect', 'This bounded preparation route is reviewed for thaiHu only.');
  if (state.roomId !== `room_${state.mapId}_${state.line}`) blocked('wrong_room', 'Native room identity changed unexpectedly.');
}

function nearNpc(state, catalogs, rawId) {
  const npcId = rawId === 'master' ? `master_${state.me.sect}` : rawId;
  const npc = catalogs.maps[state.mapId]?.npcs?.find(n => n.id === npcId);
  if (!npc) blocked('npc_not_on_map', `NPC ${npcId} is not on the authoritative current map.`);
  return distance(body(state), npc) > 3.5 ? { kind: 'move', to: { x: npc.x, y: npc.y }, radius: 3.5, reason: `npc:${npcId}` } : null;
}

export function chooseH5StarterGear(state, catalogs) {
  const me = state.me, currentLevel = level(me), allowedSlots = ['weapon', ...(currentLevel >= 1 ? ['robe'] : [])];
  for (const slot of allowedSlots) {
    const old = me.equipment?.[slot], score = item => [item?.q ?? 0, item?.plus ?? 0];
    const candidates = (me.inventory ?? []).filter(item => {
      const def = catalogs.items[item.id];
      return typeof item.uid === 'string' && def?.kind === 'gear' && def.slot === slot
        && (def.reqLevel ?? 0) <= currentLevel && (!def.sect || def.sect === me.sect)
        && (item.qty === undefined || item.qty === 1);
    }).sort((a, b) => score(b)[0] - score(a)[0] || score(b)[1] - score(a)[1] || a.uid.localeCompare(b.uid));
    const candidate = candidates[0];
    if (candidate && (!old || score(candidate)[0] > score(old)[0] || score(candidate)[0] === score(old)[0] && score(candidate)[1] > score(old)[1])) {
      const owned = [...(me.inventory ?? []), ...Object.values(me.equipment ?? {}), ...(me.bank?.items ?? [])].filter(item => item?.uid === candidate.uid);
      if (owned.length !== 1) blocked('ambiguous_gear_uid', 'Starter equipment UID is not unique in authoritative ownership.');
      return { kind: 'send', type: 'equip', data: { uid: candidate.uid }, reason: `equip:${slot}` };
    }
  }
  return null;
}

function liveTarget(state, catalogs, kind) {
  return Object.entries(state.monsters).filter(([, m]) => m.hp > 0 && (m.kind === kind || catalogs.monsters[m.kind]?.base === kind))
    .sort((a, b) => distance(body(state), a[1]) - distance(body(state), b[1]) || a[0].localeCompare(b[0]))[0];
}

// A deterministic, state-driven planner: no command itself counts as progress.
// The executor always waits for a native me/FX/objective update before replanning.
export function nextH5BossPreparationAction(state, catalogs, now = performance.now()) {
  assertH5BossPreparationState(state);
  if (state.pendingTravel) return { kind: 'rejoin', travel: structuredClone(state.pendingTravel), reason: 'native_travel' };
  if (state.me.originPending === true) return { kind: 'send', type: 'originPick', data: { id: 'coNhi' }, reason: 'origin_choice' };
  const gear = chooseH5StarterGear(state, catalogs);
  if (gear) return gear;
  const questId = H5_BOSS_QUESTS.find(id => !done(state, id));
  if (questId) {
    const quest = catalogs.quests[questId], expectedMap = questId.startsWith('p_') ? 'vanKhe' : 'smThaiHu';
    if (state.mapId !== expectedMap) blocked('quest_map_mismatch', `Quest ${questId} requires ${expectedMap}; current map is ${state.mapId}.`);
    if ((quest.requires ?? []).some(id => !done(state, id))) blocked('quest_prerequisite_missing', `Missing prerequisite for ${questId}.`);
    if (!Array.isArray(state.me.quests?.active?.[questId])) return nearNpc(state, catalogs, quest.giver)
      ?? { kind: 'send', type: 'questAccept', data: { id: questId }, questId, reason: 'accept_quest' };
    for (const [index, objective] of quest.objectives.entries()) {
      if (progress(state, questId, index) >= (objective.count ?? 1)) continue;
      const context = { questId, objectiveIndex: index };
      if (objective.kind === 'talk') return nearNpc(state, catalogs, objective.npc)
        ?? { kind: 'send', type: 'talk', data: { npc: objective.npc }, ...context, reason: 'talk_objective' };
      if (objective.kind === 'equip') blocked('no_native_equipment', 'No eligible, uniquely owned starter equipment is available.');
      if (objective.kind === 'skill') {
        const skill = Object.values(catalogs.skills).filter(s => s.sect === state.me.sect && s.type === 'active' && (s.unlock ?? 0) <= level(state.me) && !(state.me.skills?.[s.id] > 0))
          .sort((a, b) => (a.unlock ?? 0) - (b.unlock ?? 0) || (a.mp ?? 0) - (b.mp ?? 0) || a.id.localeCompare(b.id))[0];
        if (!skill || (state.me.skillFree ?? 0) + (state.me.skillPoints ?? 0) < 1) blocked('no_native_skill_point', 'No eligible active skill and native skill point are available.');
        return { kind: 'send', type: 'learn', data: { id: skill.id, n: 1 }, ...context, reason: 'learn_native_skill' };
      }
      if (objective.kind === 'tamPhap') {
        const node = catalogs.tamPhap?.find(n => n.id === 'kimThan' && n.kind === 'minor' && n.ring === 1 && n.max >= 1 && n.req?.every(id => id === 'root'));
        const page = state.me.tamPhap?.pages?.[state.me.tamPhap?.cur ?? 0];
        if (!node || !page || positive(page)) blocked('tam_phap_not_reviewed', 'Native Tâm Pháp state differs from the reviewed first-point route.');
        return { kind: 'send', type: 'tpApply', data: { add: { [node.id]: 1 } }, ...context, reason: 'allocate_native_tam_phap' };
      }
      if (objective.kind === 'attr') {
        if ((state.me.attrFree ?? 0) + (state.me.attrPoints ?? 0) < 1) blocked('no_native_attribute_point', 'Native progression has not granted an attribute point.');
        return { kind: 'send', type: 'attr', data: { key: 'canCot', n: 1 }, ...context, reason: 'allocate_native_attribute' };
      }
      if (objective.kind === 'kill') {
        const target = liveTarget(state, catalogs, objective.monster);
        return target ? { kind: 'hunt', runtimeId: target[0], targetKind: target[1].kind, ...context, reason: `native_kill:${objective.monster}` }
          : { kind: 'wait', milliseconds: 250, ...context, reason: `waiting_native_spawn:${objective.monster}` };
      }
      if (objective.kind === 'cast') {
        const skill = Object.values(catalogs.skills).filter(s => s.sect === state.me.sect && s.type === 'active' && state.me.skills?.[s.id] > 0 && (s.mp ?? 0) <= (body(state).mp ?? state.me.mp ?? 0))
          .sort((a, b) => (a.mp ?? 0) - (b.mp ?? 0) || a.id.localeCompare(b.id))[0];
        if (!skill) blocked('no_castable_native_skill', 'No learned active skill has sufficient native MP.');
        const remaining = (state.lastOwnCastAt?.[skill.id] ?? -Infinity) + (skill.cooldownMs ?? 0) + 150 - now;
        if (remaining > 0) return { kind: 'wait', milliseconds: Math.min(remaining, 250), ...context, reason: 'native_skill_cooldown' };
        const target = Object.entries(state.monsters).filter(([, monster]) => monster.hp > 0 && monster.kind !== H5_BOSS.kind)
          .sort((a, b) => distance(body(state), a[1]) - distance(body(state), b[1]) || a[0].localeCompare(b[0]))[0];
        if (!target) return { kind: 'wait', milliseconds: 250, ...context, reason: 'waiting_native_cast_target' };
        const range = Math.max(.9, (skill.range ?? 1.9) - .4);
        if (distance(body(state), target[1]) > range) return { kind: 'move', to: { x: target[1].x, y: target[1].y }, radius: range, ...context, reason: 'approach_native_cast_target' };
        return { kind: 'cast', skillId: skill.id, runtimeId: target[0], ...context, reason: 'native_cast_objective' };
      }
      blocked('unreviewed_objective', `Unsupported native objective ${objective.kind}.`);
    }
    if (quest.autoComplete) return { kind: 'wait', milliseconds: 100, questId, reason: 'waiting_authoritative_autocomplete' };
    return nearNpc(state, catalogs, quest.turnIn) ?? { kind: 'send', type: 'questTurnIn', data: { id: questId }, questId, reason: 'turn_in_quest' };
  }
  if (state.mapId !== H5_BOSS.mapId) {
    const destination = state.mapId === 'smThaiHu' ? 'lacPhong' : state.mapId === 'lacPhong' ? H5_BOSS.mapId : null;
    if (!destination) blocked('unexpected_route_map', `Unexpected post-tutorial map ${state.mapId}.`);
    const index = catalogs.maps[state.mapId].portals.findIndex(p => p.to === destination);
    if (index < 0) blocked('native_portal_missing', 'The reviewed native destination portal is missing.');
    const portal = catalogs.maps[state.mapId].portals[index], to = { x: portal.x + (portal.w ?? 1) / 2, y: portal.y + (portal.h ?? 1) / 2 };
    if (portal.requireQuest && !done(state, portal.requireQuest)) blocked('portal_gate_incomplete', 'The authoritative portal quest gate is incomplete.');
    return distance(body(state), to) > 1 ? { kind: 'move', to, radius: 1, reason: `portal:${destination}` }
      : { kind: 'portal', index, destination, reason: 'native_portal' };
  }
  if (state.me.auto === true) return { kind: 'send', type: 'auto', data: { on: false }, reason: 'stop_unmeasured_auto_combat' };
  const bosses = Object.entries(state.monsters).filter(([, monster]) => monster.kind === H5_BOSS.kind && monster.hp > 0);
  if (!bosses.length) return { kind: 'wait', milliseconds: 250, reason: 'waiting_live_native_boss' };
  if (bosses.length !== 1 || bosses[0][1].maxHp !== H5_BOSS.maxHp) blocked('boss_identity_ambiguous', 'Expected exactly one live, reviewed boss runtime ID.');
  return { kind: 'ready', roomId: state.roomId, runtimeId: bosses[0][0], boss: structuredClone(bosses[0][1]), reason: 'native_preparation_complete' };
}

async function waitUntil(client, predicate, deadline, label, clock) {
  while (!predicate()) {
    assertH5BossPreparationState(client.state);
    if (clock.now() >= deadline) blocked('native_progress_timeout', `No authoritative progress: ${label}.`);
    await clock.sleep(Math.min(50, Math.max(1, deadline - clock.now())));
  }
}

function nativeSendConfirmed(state, action, before) {
  const me = state.me, data = action.data;
  if (action.type === 'originPick') return me.originPending === false && me.origin === data.id;
  if (action.type === 'equip') return Object.values(me.equipment ?? {}).some(item => item?.uid === data.uid);
  if (action.type === 'learn') return (me.skills?.[data.id] ?? 0) > (before.skills?.[data.id] ?? 0);
  if (action.type === 'tpApply') {
    const page = me.tamPhap?.pages?.[me.tamPhap?.cur ?? 0], previous = before.tamPhap?.pages?.[before.tamPhap?.cur ?? 0];
    return Object.entries(data.add).every(([id, amount]) => (page?.[id] ?? 0) >= (previous?.[id] ?? 0) + amount);
  }
  if (action.type === 'attr') return (me.attrs?.[data.key] ?? 0) >= (before.attrs?.[data.key] ?? 0) + data.n;
  if (action.type === 'questAccept') return Array.isArray(me.quests?.active?.[data.id]) || done(state, data.id);
  if (action.type === 'questTurnIn') return done(state, data.id);
  if (action.type === 'talk') return done(state, action.questId)
    || progress(state, action.questId, action.objectiveIndex) > (before.quests?.active?.[action.questId]?.[action.objectiveIndex] ?? 0);
  if (action.type === 'auto') return me.auto === data.on;
  blocked('unknown_native_acknowledgement', 'No authoritative confirmation rule exists for this native preparation command.');
}

// A transport adapter needs {state: H5BossNativeState, send(type,data),
// moveTo({x,y},radius,{deadlineAt}), rejoin(travel,{deadlineAt})}. Movement must
// await native position patches; this helper independently checks the result.
export async function prepareNativeH5Boss(client, catalogs, options = {}) {
  const clock = options.clock ?? { now: () => performance.now(), sleep }, started = clock.now();
  const timeoutMs = options.timeoutMs ?? 20 * 60 * 1000, actionTimeoutMs = options.actionTimeoutMs ?? 120000;
  assert(Number.isFinite(timeoutMs) && timeoutMs >= 1000 && timeoutMs <= 30 * 60 * 1000, 'Preparation must be bounded to at most 30 minutes.');
  assert(Number.isFinite(actionTimeoutMs) && actionTimeoutMs >= 100 && actionTimeoutMs <= 180000, 'Native action timeout is invalid.');
  assert(typeof client.send === 'function' && typeof client.moveTo === 'function' && typeof client.rejoin === 'function', 'Native transport adapter is incomplete.');
  const deadlineAt = started + timeoutMs, actions = [], completedAtStart = H5_BOSS_QUESTS.filter(id => done(client.state, id));
  const observationStart = client.state.nativeObservations?.length ?? 0;
  const initialAutoConfiguration = structuredClone(client.state.me.autoCfg ?? null);
  let acceptedCommands = 0;
  const send = (type, data) => {
    if (++acceptedCommands > 512) blocked('preparation_command_bound', 'Native preparation exceeded 512 bounded commands.');
    if (client.send(type, data) === false) blocked('native_send_failed', 'Native transport did not accept an input.');
  };
  try {
    while (clock.now() < deadlineAt) {
      const action = nextH5BossPreparationAction(client.state, catalogs, clock.now());
      if (action.kind === 'ready') return { status: 'prepared', seconds: (clock.now() - started) / 1000, seedSha256: catalogs.seedSha256,
        completedAtStart, completedQuests: H5_BOSS_QUESTS.filter(id => done(client.state, id)), actions, acceptedCommands,
        nativeEconomicObservations: structuredClone((client.state.nativeObservations ?? []).slice(observationStart)),
        initialAutoConfiguration, finalAutoConfiguration: structuredClone(client.state.me.autoCfg ?? null), automaticConsumableAttributionVerified: false,
        target: action, nativeCharacter: { realm: client.state.me.realm, layer: client.state.me.layer, hp: body(client.state).hp,
          tuVi: client.state.me.tuVi, linhThach: client.state.me.linhThach, inventory: structuredClone(client.state.me.inventory ?? []), equipment: structuredClone(client.state.me.equipment ?? {}) },
        certification: 'Preparation only; no measured boss encounter, kill, loot, respawn or durability pass.' };
      const actionDeadline = Math.min(deadlineAt, clock.now() + actionTimeoutMs);
      if (action.kind !== 'wait') {
        if (actions.length >= 256) blocked('preparation_action_bound', 'Native preparation exceeded 256 action records.');
        actions.push({ atSeconds: (clock.now() - started) / 1000, ...structuredClone(action) });
        options.onProgress?.(actions.at(-1));
      }
      if (action.kind === 'wait') await clock.sleep(Math.min(action.milliseconds, Math.max(1, deadlineAt - clock.now())));
      else if (action.kind === 'move') {
        await client.moveTo(action.to, action.radius, { deadlineAt: actionDeadline });
        assertH5BossPreparationState(client.state);
        if (distance(body(client.state), action.to) > action.radius + .05) blocked('unverified_native_movement', 'Movement adapter returned without the authoritative player reaching the requested range.');
      } else if (action.kind === 'rejoin') {
        if (!done(client.state, 'p_suGia') && action.travel.map !== client.state.mapId) blocked('unverified_native_travel', 'Travel was not backed by completed native quest progression.');
        await client.rejoin(action.travel, { deadlineAt: actionDeadline });
        assertH5BossPreparationState(client.state);
        if (client.state.mapId !== action.travel.map || client.state.line !== action.travel.line || client.state.pendingTravel) blocked('unverified_native_travel', 'Rejoined room does not match the server travel packet.');
      } else if (action.kind === 'send') {
        const before = structuredClone(client.state.me);
        send(action.type, action.data);
        await waitUntil(client, () => nativeSendConfirmed(client.state, action, before), actionDeadline, action.reason, clock);
      } else if (action.kind === 'portal') {
        send('portal', { index: action.index });
        await waitUntil(client, () => !!client.state.pendingTravel, actionDeadline, 'native portal travel', clock);
        if (client.state.pendingTravel.map !== action.destination) blocked('unexpected_native_travel', 'Portal returned an unexpected destination.');
      } else if (action.kind === 'cast') {
        const before = client.state.ownCasts, beforeProgress = progress(client.state, action.questId, action.objectiveIndex);
        send('target', { id: action.runtimeId }); send('cast', { id: action.skillId, target: action.runtimeId });
        await waitUntil(client, () => client.state.ownCasts > before && (done(client.state, action.questId) || progress(client.state, action.questId, action.objectiveIndex) > beforeProgress), actionDeadline, 'authoritative skill cast and quest progress', clock);
      } else if (action.kind === 'hunt') {
        const before = progress(client.state, action.questId, action.objectiveIndex);
        send('target', { id: action.runtimeId }); send('auto', { on: true, hunt: 'near' });
        await waitUntil(client, () => done(client.state, action.questId) || progress(client.state, action.questId, action.objectiveIndex) > before, actionDeadline, action.reason, clock);
        const meBefore = client.state.meRevision;
        send('auto', { on: false });
        await waitUntil(client, () => client.state.meRevision > meBefore && client.state.me.auto === false, actionDeadline, 'stop native auto combat', clock);
      } else blocked('unknown_preparation_action', 'Unrecognized preparation action.');
    }
    blocked('preparation_timeout', 'The native preparation budget expired before every gate was observed.');
  } catch (error) {
    // Retain reviewable partial evidence. A failed attempt cannot silently turn
    // into a measured workload, and no token/password enters this evidence.
    if (error instanceof H5BossBlocked) error.evidence = { status: 'blocked', code: error.code, message: error.message,
      seconds: (clock.now() - started) / 1000, seedSha256: catalogs.seedSha256, completedAtStart,
      completedQuests: H5_BOSS_QUESTS.filter(id => done(client.state, id)), actions, acceptedCommands,
      nativeEconomicObservations: structuredClone((client.state.nativeObservations ?? []).slice(observationStart)),
      initialAutoConfiguration, automaticConsumableAttributionVerified: false };
    throw error;
  }
}

function union(intervals) {
  const output = [];
  for (const [a, b] of intervals.filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0])) {
    if (output.length && a <= output.at(-1)[1]) output.at(-1)[1] = Math.max(output.at(-1)[1], b);
    else output.push([a, b]);
  }
  return output;
}
function intersect(a, b) {
  const result = []; let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    const start = Math.max(a[i][0], b[j][0]), end = Math.min(a[i][1], b[j][1]);
    if (end > start) result.push([start, end]);
    if (a[i][1] < b[j][1]) i++; else j++;
  }
  return result;
}
const seconds = intervals => intervals.reduce((n, [a, b]) => n + b - a, 0) / 1000;

// Observe ONE designated native socket's room broadcast, never the same FX on
// every socket. Known session IDs attribute damage to individual clients.
export class H5BossEncounterEvidence {
  constructor({ roomId, runtimeId, boss, participants, startedAt, durationMs, hitWindowMs = 5000, minimumCommonEngagementMs, allowEarlyCompletion = false }) {
    assert(/^room_bichThao_[1-9]\d*$/.test(roomId) && typeof runtimeId === 'string' && runtimeId.length > 0);
    assert(boss?.kind === H5_BOSS.kind && boss.maxHp === H5_BOSS.maxHp && boss.hp > 0 && boss.hp <= boss.maxHp, 'Expected a live native boss baseline.');
    assert(Array.isArray(participants) && participants.length >= 1 && participants.length <= 100 && participants.every(p => typeof p.sessionId === 'string' && p.sessionId.length && p.hp > 0 && p.roomId === roomId), 'Require 1..100 live participants in the exact native room.');
    assert(new Set(participants.map(p => p.sessionId)).size === participants.length, 'Duplicate participant session IDs.');
    assert(Number.isFinite(startedAt) && Number.isFinite(durationMs) && durationMs >= 1000 && durationMs <= 1800000);
    assert(Number.isFinite(hitWindowMs) && hitWindowMs >= 250 && hitWindowMs <= 10000);
    assert(Number.isFinite(minimumCommonEngagementMs) && minimumCommonEngagementMs > 0 && minimumCommonEngagementMs <= durationMs, 'Declare a positive common engagement target before measurement.');
    assert(typeof allowEarlyCompletion === 'boolean', 'Early completion must be explicitly enabled with a boolean.');
    Object.assign(this, { roomId, runtimeId, startedAt, durationMs, hitWindowMs, minimumCommonEngagementMs, allowEarlyCompletion, lastAt: startedAt,
      issues: [], deaths: 0, observedRespawns: 0, observedRespawnIntervals: [], removedWithoutDeath: 0, ignoredForeignDamageEvents: 0, hitEvents: 0 });
    this.clients = participants.map((p, index) => ({ client: index, sessionId: p.sessionId, hp: p.hp, connected: true, hits: [], damage: 0, deaths: 0, inactive: [] }));
    this.bySession = new Map(this.clients.map(client => [client.sessionId, client]));
    this.cycles = [{ cycle: 1, startedAt, initialHp: boss.hp, hp: boss.hp, observedHpLoss: 0, terminalHpLossFromDeathFx: 0, directDamage: 0, deathObserved: false }];
  }
  current() { return this.cycles.at(-1); }
  observe({ roomId, packet, at }) {
    assert(Number.isFinite(at), 'Evidence requires a finite observer clock.');
    if (at < this.startedAt) return;
    assert(at >= this.lastAt, 'Evidence must follow one observer clock in wire order.');
    this.lastAt = at;
    if (at < this.startedAt || at > this.startedAt + this.durationMs) return;
    if (roomId !== this.roomId) { this.issues.push('wrong_room_broadcast'); return; }
    if (!packet || typeof packet !== 'object') { this.issues.push('invalid_packet'); return; }
    if (packet._op === 'welcome') { this.issues.push('observer_reconnected_during_measurement'); return; }
    if (packet._op === 'patch') {
      for (const client of this.clients) {
        const next = packet.players?.[client.sessionId];
        if (next && Number.isFinite(next.hp)) {
          if (client.hp > 0 && next.hp <= 0) { client.deaths++; this.deaths++; client.inactive.push([at, Infinity]); }
          if (client.hp <= 0 && next.hp > 0) { this.issues.push('revive_observed'); if (client.inactive.at(-1)?.[1] === Infinity) client.inactive.at(-1)[1] = at; }
          client.hp = next.hp;
        }
        if (packet.removedPlayers?.includes(client.sessionId)) this.disconnected(client.sessionId, at);
      }
      const value = packet.monsters?.[this.runtimeId], current = this.current();
      if (value && Number.isFinite(value.hp)) {
        if (value.kind !== undefined && value.kind !== H5_BOSS.kind || value.maxHp !== undefined && value.maxHp !== H5_BOSS.maxHp) this.issues.push('boss_identity_changed');
        else if (current.endedAt !== undefined && value.hp > 0) {
          if (current.deathObserved) {
            this.observedRespawns++;
            this.observedRespawnIntervals.push({ observerIntervalMs: at - current.endedAt, expectedServerMinimumMs: H5_BOSS.respawnMs, serverTimestampsAvailable: false });
            // Delivery jitter can shorten arrival-time intervals. Fail closed
            // as uncertain evidence; do not claim a server-side early respawn.
            if (at - current.endedAt < H5_BOSS.respawnMs) this.issues.push('respawn_timing_uncertain_short_observer_interval');
          } else this.issues.push('reappearance_without_observed_death');
          this.cycles.push({ cycle: this.cycles.length + 1, startedAt: at, initialHp: value.hp, hp: value.hp, observedHpLoss: 0, terminalHpLossFromDeathFx: 0, directDamage: 0, deathObserved: false });
        } else if (current.endedAt === undefined) {
          current.observedHpLoss += Math.max(0, current.hp - value.hp);
          if (value.hp > current.hp) this.issues.push('boss_hp_increased_within_life');
          current.hp = value.hp;
          if (value.hp <= 0) { current.endedAt = at; current.deathObserved = true; }
        }
      }
      if (packet.removedMonsters?.includes(this.runtimeId) && this.current().endedAt === undefined) {
        this.current().endedAt = at; this.removedWithoutDeath++;
      }
    }
    if (packet._op === 'error' || packet._op === 'msg' && packet.type === 'toast' && packet.data?.kind === 'error') this.issues.push('native_protocol_error');
    if (packet._op === 'msg' && packet.type === 'fx' && Array.isArray(packet.data)) for (const fx of packet.data) {
      const current = this.current();
      if (fx.k === 'hit' && fx.to === this.runtimeId && Number.isFinite(fx.dmg) && fx.dmg > 0 && !fx.dodged) {
        const client = this.bySession.get(fx.from);
        if (!client) { this.ignoredForeignDamageEvents++; continue; }
        if (current.endedAt !== undefined || !client.connected || client.hp <= 0) { this.issues.push('hit_outside_live_participation'); continue; }
        if (++this.hitEvents > 200000) { this.issues.push('evidence_event_bound'); continue; }
        client.hits.push({ at, cycle: current.cycle, damage: fx.dmg }); client.damage += fx.dmg; current.directDamage += fx.dmg;
      }
      if (fx.k === 'death' && fx.id === this.runtimeId && current.endedAt === undefined) {
        current.terminalHpLossFromDeathFx = Math.max(0, current.hp); current.hp = 0; current.endedAt = at; current.deathObserved = true;
      }
    }
    if (this.issues.length > 64) this.issues.splice(64);
  }
  disconnected(sessionId, at) {
    const client = this.bySession.get(sessionId);
    if (client?.connected) { client.connected = false; client.inactive.push([at, Infinity]); this.issues.push('participant_disconnected'); }
  }
  summary(finishedAt) {
    assert(Number.isFinite(finishedAt) && finishedAt >= this.startedAt);
    const end = Math.min(finishedAt, this.startedAt + this.durationMs), lives = this.cycles.map(c => [c.startedAt, Math.min(c.endedAt ?? end, end)]);
    let common = lives;
    const clients = this.clients.map(client => {
      const hitWindows = union(client.hits.map(hit => {
        const life = this.cycles[hit.cycle - 1];
        return [hit.at, Math.min(end, hit.at + this.hitWindowMs, life.endedAt ?? end)];
      }));
      const inactive = union(client.inactive.map(([a, b]) => [a, Math.min(end, b)]));
      let active = [[this.startedAt, end]];
      for (const [a, b] of inactive) active = active.flatMap(([x, y]) => y <= a || x >= b ? [[x, y]] : [[x, Math.max(x, a)], [Math.min(y, b), y]].filter(([l, r]) => r > l));
      const engagement = intersect(intersect(hitWindows, lives), active);
      common = intersect(common, engagement);
      return { client: client.client, hits: client.hits.length, reportedDirectDamage: client.damage, deaths: client.deaths, connectedAtFinish: client.connected,
        engagedSeconds: seconds(engagement), firstHitSeconds: client.hits.length ? (client.hits[0].at - this.startedAt) / 1000 : null,
        lastHitSeconds: client.hits.length ? (client.hits.at(-1).at - this.startedAt) / 1000 : null };
    });
    // Touching recent-hit windows are continuous; positive gaps, including boss
    // respawn downtime, cannot be added together to satisfy the declared target.
    common = union(common);
    const longestCommonEngagementMs = common.reduce((longest, [a, b]) => Math.max(longest, b - a), 0);
    const continuousTargetReached = longestCommonEngagementMs >= this.minimumCommonEngagementMs;
    const reasons = [...new Set(this.issues)];
    if (finishedAt < this.startedAt + this.durationMs && !(this.allowEarlyCompletion && continuousTargetReached)) reasons.push('incomplete_measurement');
    if (clients.some(client => client.hits === 0)) reasons.push('missing_individual_boss_damage');
    if (this.deaths) reasons.push('continuous_survival_failed');
    if (!continuousTargetReached) reasons.push('insufficient_common_engagement');
    if (this.cycles.some(cycle => cycle.directDamage > cycle.observedHpLoss + cycle.terminalHpLossFromDeathFx || cycle.directDamage > 0 && cycle.observedHpLoss + cycle.terminalHpLossFromDeathFx <= 0)) reasons.push('damage_not_corroborated_by_authoritative_hp');
    if (this.removedWithoutDeath) reasons.push('boss_removed_without_observed_death');
    return { pass: reasons.length === 0, scope: 'Boss identity, direct FX contribution, aggregate authoritative HP corroboration, continuous common engagement, encounter timing and continuous survival only.', reasons: [...new Set(reasons)],
      roomId: this.roomId, runtimeId: this.runtimeId, kind: H5_BOSS.kind, seconds: (end - this.startedAt) / 1000,
      measurementHorizonSeconds: this.durationMs / 1000, allowEarlyCompletion: this.allowEarlyCompletion,
      hitWindowMs: this.hitWindowMs, requiredCommonEngagementSeconds: this.minimumCommonEngagementMs / 1000,
      commonEngagementSeconds: seconds(common), longestCommonEngagementSeconds: longestCommonEngagementMs / 1000,
      commonEngagementIntervals: common.map(([a, b]) => ({ startedAtSeconds: (a - this.startedAt) / 1000, endedAtSeconds: (b - this.startedAt) / 1000, seconds: (b - a) / 1000 })),
      bossAliveSeconds: seconds(lives), clients,
      cycles: this.cycles.map(c => ({ ...c, startedAtSeconds: (c.startedAt - this.startedAt) / 1000, endedAtSeconds: c.endedAt === undefined ? null : (c.endedAt - this.startedAt) / 1000 })),
      observedBossDeaths: this.cycles.filter(c => c.deathObserved).length, observedRespawns: this.observedRespawns,
      observedRespawnIntervals: structuredClone(this.observedRespawnIntervals),
      ignoredForeignDamageEvents: this.ignoredForeignDamageEvents, lootVerified: false, durableRewardsVerified: false,
      limitations: ['One designated observer; the owner must separately verify every client socket, ping, readiness, cgroups and logs.',
        'Engagement is an explicitly declared recent-positive-hit window, not attack attempts or literal continuous damage.',
        'The declared engagement target must fit one continuous common interval; the reported total may contain gaps and does not determine a pass.',
        'HP corroboration is aggregate per boss life; it is not a per-hit latency measurement.',
        'Respawn intervals use packet arrival times without a server clock; short intervals are uncertain evidence, not proof of an early server respawn.',
        'Boss kills/respawns count only observed lifecycle transitions. Loot, restart durability and production capacity require separate evidence.'] };
  }
}
