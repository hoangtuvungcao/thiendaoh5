import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { H5_BOSS, H5_BOSS_QUESTS, H5BossBlocked, H5BossNativeState, parseH5BossSeed,
  chooseH5StarterGear, nextH5BossPreparationAction, prepareNativeH5Boss, H5BossEncounterEvidence } from './probe-h5-boss-native-lib.mjs';

const sql = await readFile(new URL('../database.sql', import.meta.url), 'utf8');
const catalogs = parseH5BossSeed(sql);
const meFixture = () => ({ sect: 'thaiHu', map: 'vanKhe', realm: 0, layer: 1, hp: 249, mp: 90, auto: false, originPending: false,
  inventory: [], equipment: {}, skillFree: 1, skillPoints: 0, attrFree: 1, attrPoints: 0, attrs: {}, skills: { th_kiemPhap: 1 },
  tamPhap: { cur: 0, pages: [{}] }, quests: { done: [], active: { p_tinhLai: [0] } }, tuVi: 0, linhThach: 0 });
function welcome(state, me, map = me.map) {
  me.map = map;
  state.apply({ _op: 'welcome', sessionId: 'self', roomId: `room_${map}_1`, state: {
    players: { self: { x: catalogs.maps[map].spawn[0], y: catalogs.maps[map].spawn[1], hp: me.hp, mp: me.mp } },
    monsters: map === 'vanKhe' ? { wolf: { kind: 'huyetLang', x: 30, y: 8, hp: 300, maxHp: 300 } }
      : map === 'smThaiHu' ? { rabbit: { kind: 'linhTho', x: 10, y: 8, hp: 600, maxHp: 600 }, goat: { kind: 'smThaiHuB', x: 35, y: 8, hp: 1319, maxHp: 1319 } }
        : map === 'bichThao' ? { nativeBoss17: { ...H5_BOSS, kind: H5_BOSS.kind, x: 20, y: 16, hp: H5_BOSS.maxHp, maxHp: H5_BOSS.maxHp } } : {},
  }, messages: [{ type: 'me', data: me }, { type: 'lines', data: { line: 1 } }] }, 0);
}
function stateFixture() { const state = new H5BossNativeState(); welcome(state, meFixture()); return state; }
const position = (state, point) => state.apply({ _op: 'patch', players: { self: point } }, 0);
const publishMe = state => state.apply({ _op: 'msg', type: 'me', data: structuredClone(state.me) }, 0);
const allDone = state => { state.me.quests = { done: [...H5_BOSS_QUESTS], active: {} }; };

test('reads exact native seed, verifies boss, gates, eighteen kills and sect base alias', () => {
  assert.match(catalogs.seedSha256, /^[a-f0-9]{64}$/);
  assert.equal(catalogs.monsters.smThaiHuB.base, 'daTru');
  assert.equal(H5_BOSS_QUESTS.reduce((n, id) => n + catalogs.quests[id].objectives.filter(o => o.kind === 'kill').reduce((sum, o) => sum + o.count, 0), 0), 18);
  assert.equal(catalogs.maps.bichThao.spawns.filter(s => s.monster === H5_BOSS.kind).length, 1);
  assert.throws(() => parseH5BossSeed(sql.replaceAll('"hp":6975', '"hp":6976')), /Boss catalog changed/);
  assert.throws(() => parseH5BossSeed(sql.replaceAll('"requireQuest":"c1_thuLuyen"', '"requireQuest":"c1_hocVo"')), /Sect exit gate changed/);
});

test('native partial me messages retain quests and inventory while welcome verifies durable map', () => {
  const state = stateFixture();
  state.apply({ _op: 'msg', type: 'me', data: { hp: 200, auto: false } });
  assert.deepEqual(state.me.quests.active.p_tinhLai, [0]);
  assert.equal(state.me.hp, 200);
  const invalid = new H5BossNativeState();
  assert.throws(() => invalid.apply({ _op: 'welcome', sessionId: 's', roomId: 'room_bichThao_1', state: { players: { s: { hp: 249 } } }, messages: [
    { type: 'me', data: { map: 'vanKhe' } }, { type: 'lines', data: { line: 1 } },
  ] }), /Saved map, native line and room disagree/);
});

test('native economic observations distinguish equipped moves from owned-item decreases and do not claim durable loot', () => {
  const state = stateFixture();
  state.apply({ _op: 'msg', type: 'me', data: { inventory: [{ id: 'wp_thaiHu_1', uid: 'piece', qty: 1 }, { id: 'hoiKhiDan', qty: 10 }] } }, 100);
  const afterGrant = state.nativeObservations.length;
  state.apply({ _op: 'msg', type: 'me', data: { inventory: [{ id: 'hoiKhiDan', qty: 10 }], equipment: { weapon: { id: 'wp_thaiHu_1', uid: 'piece', qty: 1 } } } }, 200);
  assert.equal(state.nativeObservations.length, afterGrant, 'Moving the same owned gear into equipment is not consumption.');
  state.apply({ _op: 'msg', type: 'me', data: { inventory: [{ id: 'hoiKhiDan', qty: 9 }], linhThach: 5 } }, 300);
  assert.deepEqual(state.nativeObservations.at(-1), { at: 300, kind: 'native_owned_state_delta', inventoryDelta: { hoiKhiDan: -1 }, currencyDelta: { linhThach: 5 } });
  state.apply({ _op: 'msg', type: 'toast', data: { kind: 'loot', item: 'hoiKhiDan', qty: 3 } }, 400);
  assert.deepEqual(state.nativeObservations.at(-1), { at: 400, kind: 'native_loot_toast', item: 'hoiKhiDan', qty: 3 });
});

test('planner uses real NPC proximity and never skips tutorial by requesting boss map', () => {
  const state = stateFixture();
  assert.equal(nextH5BossPreparationAction(state, catalogs).type, 'talk');
  position(state, { x: 40, y: 18 });
  assert.deepEqual(nextH5BossPreparationAction(state, catalogs).to, { x: 8.5, y: 15.5 });
  state.mapId = 'bichThao'; state.roomId = 'room_bichThao_1';
  assert.throws(() => nextH5BossPreparationAction(state, catalogs), error => error.code === 'quest_map_mismatch');
});

test('equipment selection preserves actual UIDs, eligibility and upgrade ordering', () => {
  const state = stateFixture();
  state.me.inventory = [
    { id: 'wp_thaiHu_1', uid: 'starter-real', q: 1 },
    { id: 'wp_thaiHu_1', uid: 'starter-low', q: 0 },
    { id: 'hoiKhiDan', uid: 'not-a-weapon', qty: 10 },
  ];
  assert.deepEqual(chooseH5StarterGear(state, catalogs).data, { uid: 'starter-real' });
  state.me.equipment.weapon = state.me.inventory.shift();
  assert.equal(chooseH5StarterGear(state, catalogs), null, 'No repeated swap back to lower-quality inventory.');
  state.me.inventory.push({ id: 'wp_thaiHu_1', uid: 'duplicate', q: 2 }, { id: 'wp_thaiHu_1', uid: 'duplicate', q: 2 });
  assert.throws(() => chooseH5StarterGear(state, catalogs), error => error.code === 'ambiguous_gear_uid');
});

function schoolState(id, values) {
  const state = stateFixture();
  const index = H5_BOSS_QUESTS.indexOf(id), me = meFixture();
  me.quests = { done: H5_BOSS_QUESTS.slice(0, index), active: { [id]: values } };
  welcome(state, me, 'smThaiHu');
  return state;
}

test('skill, Tâm Pháp, attributes and cast objectives require native state', () => {
  const state = schoolState('c1_hocVo', [1, 0, 0, 0]);
  assert.equal(nextH5BossPreparationAction(state, catalogs).type, 'learn');
  state.me.skillFree = 0;
  assert.throws(() => nextH5BossPreparationAction(state, catalogs), error => error.code === 'no_native_skill_point');
  state.me.quests.active.c1_hocVo = [1, 1, 0, 0];
  assert.deepEqual(nextH5BossPreparationAction(state, catalogs).data, { add: { kimThan: 1 } });
  state.me.quests.active.c1_hocVo = [1, 1, 1, 0]; state.me.skills.th_kiemKhi = 1;
  position(state, { x: 10, y: 8 });
  assert.equal(nextH5BossPreparationAction(state, catalogs, 1000).kind, 'cast');
  state.lastOwnCastAt.th_kiemKhi = 1000;
  assert.equal(nextH5BossPreparationAction(state, catalogs, 1100).reason, 'native_skill_cooldown');
  assert.equal(nextH5BossPreparationAction(state, catalogs, 4200).kind, 'cast');
  state.me.skills = { th_kiemPhap: 1 }; state.me.quests = { done: H5_BOSS_QUESTS.slice(0, 5), active: { c1_thuLuyen: [8, 5, 0] } };
  state.me.attrFree = 0;
  assert.throws(() => nextH5BossPreparationAction(state, catalogs), error => error.code === 'no_native_attribute_point');
});

test('trial chooses exact alive base alias, not unrelated nearby enemies', () => {
  const state = schoolState('c1_thuLuyen', [8, 0, 0]);
  const action = nextH5BossPreparationAction(state, catalogs);
  assert.equal(action.runtimeId, 'goat'); assert.equal(action.targetKind, 'smThaiHuB');
  state.monsters.goat.hp = 0;
  assert.match(nextH5BossPreparationAction(state, catalogs).reason, /^waiting_native_spawn/);
});

test('post-tutorial route uses native portals and requires observed live runtime boss identity', () => {
  const state = stateFixture(); allDone(state); welcome(state, state.me, 'smThaiHu');
  let action = nextH5BossPreparationAction(state, catalogs);
  assert.equal(action.reason, 'portal:lacPhong'); position(state, action.to);
  action = nextH5BossPreparationAction(state, catalogs);
  assert.deepEqual([action.kind, action.index, action.destination], ['portal', 0, 'lacPhong']);
  welcome(state, state.me, 'bichThao');
  assert.equal(nextH5BossPreparationAction(state, catalogs).runtimeId, 'nativeBoss17');
  state.me.auto = true;
  assert.equal(nextH5BossPreparationAction(state, catalogs).reason, 'stop_unmeasured_auto_combat');
  state.me.auto = false; state.monsters.nativeBoss17.maxHp++;
  assert.throws(() => nextH5BossPreparationAction(state, catalogs), error => error.code === 'boss_identity_ambiguous');
});

// A deterministic protocol peer tests orchestration and assertions only. It is
// intentionally not a combat simulator or proof that a new character survives.
class FixturePeer {
  constructor() {
    this.state = stateFixture(); this.transcript = []; this.now = 10000;
    this.clock = { now: () => this.now, sleep: async milliseconds => { this.now += milliseconds; } };
  }
  advanceQuest(id) {
    const me = this.state.me, quest = catalogs.quests[id];
    assert(quest.objectives.every((o, index) => progressFixture(me, id, index) >= (o.count ?? 1)), 'Fixture rejected premature turn-in.');
    me.quests.done.push(id); delete me.quests.active[id];
    const next = H5_BOSS_QUESTS[H5_BOSS_QUESTS.indexOf(id) + 1];
    if (catalogs.quests[next]?.autoAccept) me.quests.active[next] = catalogs.quests[next].objectives.map(() => 0);
    if (id === 'p_tinhLai') me.inventory.push({ id: 'wp_thaiHu_1', uid: 'native-intro-weapon', q: 0 });
    if (id === 'c1_nhapMon') { me.layer = 2; me.inventory.push({ id: 'wp_thaiHu_1', uid: 'native-school-weapon', q: 1 }, { id: 'robe_1', uid: 'native-school-robe', q: 1 }); }
    if (id === 'p_suGia') { me.map = 'smThaiHu'; this.state.apply({ _op: 'msg', type: 'travel', data: { map: 'smThaiHu', line: 1, instance: '' } }, this.now); }
    publishMe(this.state);
  }
  send(type, data) {
    this.transcript.push({ type, data }); const state = this.state, me = state.me;
    if (type === 'target') { this.target = data.id; return true; }
    if (type === 'originPick') { me.originPending = false; me.origin = data.id; }
    else if (type === 'equip') {
      const index = me.inventory.findIndex(item => item.uid === data.uid); assert(index >= 0);
      const item = me.inventory.splice(index, 1)[0], slot = catalogs.items[item.id].slot, old = me.equipment[slot];
      me.equipment[slot] = item; if (old) me.inventory.push(old);
      if (me.quests.active.c1_hocVo) me.quests.active.c1_hocVo[0] = 1;
    } else if (type === 'questAccept') {
      const quest = catalogs.quests[data.id], resolvedNpc = quest.giver === 'master' ? 'master_thaiHu' : quest.giver;
      assert(distanceFixture(state.players.self, catalogs.maps[state.mapId].npcs.find(n => n.id === resolvedNpc)) <= 5);
      assert((quest.requires ?? []).every(id => me.quests.done.includes(id)));
      me.quests.active[data.id] = quest.objectives.map(o => o.kind === 'equip' && Object.keys(me.equipment).length ? 1 : 0);
    } else if (type === 'talk') {
      const npc = data.npc === 'master' ? 'master_thaiHu' : data.npc;
      assert(distanceFixture(state.players.self, catalogs.maps[state.mapId].npcs.find(n => n.id === npc)) <= 5);
      for (const [id, values] of Object.entries(me.quests.active)) catalogs.quests[id].objectives.forEach((o, index) => { if (o.kind === 'talk' && o.npc === data.npc) values[index] = 1; });
    } else if (type === 'questTurnIn') { this.advanceQuest(data.id); return true; }
    else if (type === 'learn') { assert(me.skillFree > 0); me.skillFree--; me.skills[data.id] = 1; me.quests.active.c1_hocVo[1] = 1; }
    else if (type === 'tpApply') { me.tamPhap.pages[0] = { ...data.add }; me.quests.active.c1_hocVo[2] = 1; }
    else if (type === 'cast') {
      assert(me.skills[data.id] > 0 && this.target === data.target && state.monsters[this.target].hp > 0);
      assert(distanceFixture(state.players.self, state.monsters[this.target]) <= catalogs.skills[data.id].range);
      me.quests.active.c1_hocVo[3]++;
      state.apply({ _op: 'msg', type: 'fx', data: [{ k: 'cast', from: 'self', to: data.target, skill: data.id }] }, this.now);
    } else if (type === 'auto') {
      me.auto = data.on;
      if (data.on) {
        const monster = state.monsters[this.target]; assert(monster?.hp > 0);
        const id = H5_BOSS_QUESTS.find(q => me.quests.active[q]);
        const index = catalogs.quests[id].objectives.findIndex(o => o.kind === 'kill' && (o.monster === monster.kind || catalogs.monsters[monster.kind]?.base === o.monster));
        assert(index >= 0, 'Fixture only credits the selected native monster kind.'); me.quests.active[id][index]++;
        if (catalogs.quests[id].autoComplete && catalogs.quests[id].objectives.every((o, i) => me.quests.active[id][i] >= (o.count ?? 1))) this.advanceQuest(id);
      }
    } else if (type === 'attr') { assert(me.attrFree > 0); me.attrFree--; me.attrs[data.key] = 1; me.quests.active.c1_thuLuyen[2] = 1; }
    else if (type === 'portal') {
      const portal = catalogs.maps[state.mapId].portals[data.index];
      assert(!portal.requireQuest || me.quests.done.includes(portal.requireQuest));
      assert(distanceFixture(state.players.self, { x: portal.x + portal.w / 2, y: portal.y + portal.h / 2 }) <= 1.05);
      me.map = portal.to; state.apply({ _op: 'msg', type: 'travel', data: { map: portal.to, line: 1, instance: '' } }, this.now);
    } else assert.fail(`Unexpected fixture command ${type}.`);
    publishMe(state); return true;
  }
  async moveTo(point, radius) { this.transcript.push({ move: point, radius }); position(this.state, point); }
  async rejoin(travel) { this.transcript.push({ rejoin: travel.map }); welcome(this.state, this.state.me, travel.map); }
}
const progressFixture = (me, id, index) => me.quests.active[id]?.[index] ?? 0;
const distanceFixture = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('bounded native orchestration covers all six quests, exact kill kinds, real UIDs, cooldown and both portals', async () => {
  const peer = new FixturePeer(); peer.state.me.originPending = true;
  const result = await prepareNativeH5Boss(peer, catalogs, { clock: peer.clock, timeoutMs: 60000 });
  assert.equal(result.status, 'prepared'); assert.deepEqual(result.completedQuests, H5_BOSS_QUESTS);
  assert.equal(result.target.runtimeId, 'nativeBoss17'); assert.equal(result.target.roomId, 'room_bichThao_1');
  assert.equal(peer.transcript.filter(entry => entry.type === 'auto' && entry.data.on === true).length, 18);
  assert.equal(peer.transcript.filter(entry => entry.type === 'cast').length, 2);
  assert.equal(peer.transcript.filter(entry => entry.type === 'originPick').length, 1);
  assert.deepEqual(peer.transcript.filter(entry => entry.rejoin).map(entry => entry.rejoin), ['smThaiHu', 'lacPhong', 'bichThao']);
  assert(result.seconds >= 3.15, 'Both quest casts respect the authoritative catalog cooldown.');
  assert(!peer.transcript.some(entry => /revive|admin|spawn|reward|breakthrough/i.test(entry.type ?? '')));
  assert.match(result.certification, /Preparation only/);
  assert.equal(result.automaticConsumableAttributionVerified, false);
});

test('failed native send preserves partial evidence and makes no fake boss pass', async () => {
  const peer = new FixturePeer(); peer.send = () => false;
  await assert.rejects(prepareNativeH5Boss(peer, catalogs, { clock: peer.clock, timeoutMs: 1000 }), error => {
    assert(error instanceof H5BossBlocked); assert.equal(error.code, 'native_send_failed');
    assert.equal(error.evidence.status, 'blocked'); assert.equal(error.evidence.acceptedCommands, 1);
    assert.deepEqual(error.evidence.completedQuests, []); return true;
  });
});

test('executor rejects optimistic movement and repeated commands without native acknowledgement', async () => {
  const peer = new FixturePeer(); position(peer.state, { x: 40, y: 18 }); peer.moveTo = async () => {};
  await assert.rejects(prepareNativeH5Boss(peer, catalogs, { clock: peer.clock, timeoutMs: 1000 }), error => error.code === 'unverified_native_movement');
  const silent = new FixturePeer(); let sends = 0; silent.send = () => { sends++; return true; };
  await assert.rejects(prepareNativeH5Boss(silent, catalogs, { clock: silent.clock, timeoutMs: 1000, actionTimeoutMs: 100 }), error => error.code === 'native_progress_timeout');
  assert.equal(sends, 1, 'No retry flood while waiting for one native acknowledgement.');
});

test('an unrelated combat HP me update cannot acknowledge and repeat a pending quest mutation', async () => {
  const peer = new FixturePeer(); let sends = 0;
  peer.send = () => { sends++; peer.state.apply({ _op: 'msg', type: 'me', data: { hp: 248, mp: 80 } }, peer.now); return true; };
  await assert.rejects(prepareNativeH5Boss(peer, catalogs, { clock: peer.clock, timeoutMs: 1000, actionTimeoutMs: 100 }), error => error.code === 'native_progress_timeout');
  assert.equal(sends, 1, 'Only objective-specific authoritative progress can acknowledge the talk action.');
  assert.deepEqual(peer.state.me.quests.active.p_tinhLai, [0]);
});

test('executor blocks death and bounded spawn absence without reviving or spawning a boss', async () => {
  const dead = new FixturePeer(); dead.state.players.self.hp = 0;
  await assert.rejects(prepareNativeH5Boss(dead, catalogs, { clock: dead.clock, timeoutMs: 1000 }), error => error.code === 'preparation_death');
  assert.deepEqual(dead.transcript, []);
  const absent = new FixturePeer(); allDone(absent.state); welcome(absent.state, absent.state.me, 'bichThao'); absent.state.monsters = {};
  await assert.rejects(prepareNativeH5Boss(absent, catalogs, { clock: absent.clock, timeoutMs: 1000 }), error => error.code === 'preparation_timeout' && error.evidence.seconds === 1);
  assert.deepEqual(absent.transcript, []);
});

const roomId = 'room_bichThao_1', runtimeId = 'native-boss-42';
const baseline = () => ({ kind: H5_BOSS.kind, hp: H5_BOSS.maxHp, maxHp: H5_BOSS.maxHp });
const participants = () => ['a', 'b'].map(sessionId => ({ sessionId, hp: 249, roomId }));
function evidence(overrides = {}) { return new H5BossEncounterEvidence({ roomId, runtimeId, boss: baseline(), participants: participants(), startedAt: 0, durationMs: 20000, hitWindowMs: 4000, minimumCommonEngagementMs: 5000, ...overrides }); }
const observe = (ledger, at, packet, room = roomId) => ledger.observe({ roomId: room, packet, at });
const fx = events => ({ _op: 'msg', type: 'fx', data: events });
const hit = (from, dmg = 10, to = runtimeId) => ({ k: 'hit', from, to, dmg });
const hp = (value, extras = {}) => ({ _op: 'patch', monsters: { [runtimeId]: { hp: value, ...extras } } });

test('boss evidence filters exact runtime ID, known participants, positive actual hits and warmup', () => {
  const ledger = evidence({ startedAt: 1000 });
  observe(ledger, 0, fx([hit('a', 999)]));
  observe(ledger, 1100, fx([hit('a', 1, 'ordinary-wolf'), { k: 'cast', from: 'a', to: runtimeId }, hit('a', 0), { ...hit('a', 10), dodged: true }, hit('unknown', 5)]));
  observe(ledger, 1200, fx([hit('a'), hit('b')])); observe(ledger, 1201, hp(H5_BOSS.maxHp - 20));
  const result = ledger.summary(21000);
  assert.deepEqual(result.clients.map(c => c.hits), [1, 1]); assert.equal(result.ignoredForeignDamageEvents, 1);
  assert(!result.reasons.includes('damage_not_corroborated_by_authoritative_hp'));
  assert(!result.pass, 'One recent-hit window cannot meet five seconds of common engagement.');
  assert.equal(result.lootVerified, false); assert.equal(result.durableRewardsVerified, false);
});

test('engagement uses the intersection of individual hit windows with live boss time', () => {
  const ledger = evidence(); let damage = 0;
  for (const [at, from] of [[1000, 'a'], [3000, 'b'], [5000, 'a'], [7000, 'b'], [9000, 'a'], [11000, 'b']]) {
    observe(ledger, at, fx([hit(from)])); damage += 10; observe(ledger, at + 1, hp(H5_BOSS.maxHp - damage));
  }
  const result = ledger.summary(20000);
  assert.equal(result.pass, true); assert.equal(result.commonEngagementSeconds, 10);
  assert.equal(result.longestCommonEngagementSeconds, 10);
  assert.deepEqual(result.commonEngagementIntervals, [{ startedAtSeconds: 3, endedAtSeconds: 13, seconds: 10 }]);
  assert.deepEqual(result.clients.map(c => c.engagedSeconds), [12, 12]);
  assert.deepEqual(result.clients.map(c => c.reportedDirectDamage), [30, 30]);
  assert.equal(result.observedBossDeaths, 0); assert.equal(result.observedRespawns, 0);
});

test('separate common engagement intervals cannot be summed to meet the continuous target', () => {
  const ledger = evidence(); let damage = 0;
  for (const at of [1000, 10000]) {
    observe(ledger, at, fx([hit('a'), hit('b')])); damage += 20;
    observe(ledger, at + 1, hp(H5_BOSS.maxHp - damage));
  }
  const result = ledger.summary(20000);
  assert.equal(result.commonEngagementSeconds, 8);
  assert.equal(result.longestCommonEngagementSeconds, 4);
  assert.deepEqual(result.commonEngagementIntervals, [
    { startedAtSeconds: 1, endedAtSeconds: 5, seconds: 4 },
    { startedAtSeconds: 10, endedAtSeconds: 14, seconds: 4 },
  ]);
  assert.deepEqual(result.reasons, ['insufficient_common_engagement']);
  assert.equal(result.pass, false);
});

test('touching common hit windows satisfy an exact continuous target relative to measurement start', () => {
  const ledger = evidence({ startedAt: 1000, minimumCommonEngagementMs: 12000 }); let damage = 0;
  for (const at of [2000, 6000, 10000]) {
    observe(ledger, at, fx([hit('a'), hit('b')])); damage += 20;
    observe(ledger, at + 1, hp(H5_BOSS.maxHp - damage));
  }
  const result = ledger.summary(21000);
  assert.equal(result.commonEngagementSeconds, 12);
  assert.equal(result.longestCommonEngagementSeconds, 12);
  assert.deepEqual(result.commonEngagementIntervals, [{ startedAtSeconds: 1, endedAtSeconds: 13, seconds: 12 }]);
  assert.equal(result.pass, true);
});

test('explicit early completion requires the continuous target and retains the bounded horizon', () => {
  const ledger = evidence({ allowEarlyCompletion: true });
  observe(ledger, 1000, fx([hit('a'), hit('b')])); observe(ledger, 1001, hp(H5_BOSS.maxHp - 20));
  observe(ledger, 4000, fx([hit('a'), hit('b')])); observe(ledger, 4001, hp(H5_BOSS.maxHp - 40));
  const unfinished = ledger.summary(5000);
  assert.equal(unfinished.longestCommonEngagementSeconds, 4);
  assert(unfinished.reasons.includes('incomplete_measurement'));
  assert(unfinished.reasons.includes('insufficient_common_engagement'));
  const finished = ledger.summary(6000);
  assert.equal(finished.pass, true); assert.equal(finished.seconds, 6);
  assert.equal(finished.longestCommonEngagementSeconds, 5);
  assert.equal(finished.allowEarlyCompletion, true); assert.equal(finished.measurementHorizonSeconds, 20);
  const defaultLedger = evidence();
  observe(defaultLedger, 1000, fx([hit('a'), hit('b')])); observe(defaultLedger, 1001, hp(H5_BOSS.maxHp - 20));
  observe(defaultLedger, 4000, fx([hit('a'), hit('b')])); observe(defaultLedger, 4001, hp(H5_BOSS.maxHp - 40));
  assert(defaultLedger.summary(6000).reasons.includes('incomplete_measurement'));
});

test('disjoint intervals cannot unlock early completion even when their total exceeds the target', () => {
  const ledger = evidence({ allowEarlyCompletion: true });
  observe(ledger, 1000, fx([hit('a'), hit('b')])); observe(ledger, 1001, hp(H5_BOSS.maxHp - 20));
  observe(ledger, 10000, fx([hit('a'), hit('b')])); observe(ledger, 10001, hp(H5_BOSS.maxHp - 40));
  const result = ledger.summary(14000);
  assert.equal(result.commonEngagementSeconds, 8); assert.equal(result.longestCommonEngagementSeconds, 4);
  assert.deepEqual(result.reasons, ['incomplete_measurement', 'insufficient_common_engagement']);
  assert.equal(result.pass, false);
});

test('global hit totals and animation cannot conceal a client without boss contribution', () => {
  const ledger = evidence(); observe(ledger, 1000, fx([hit('a', 100), { k: 'atk', from: 'b', to: runtimeId }]));
  observe(ledger, 1001, hp(H5_BOSS.maxHp - 100));
  assert(ledger.summary(20000).reasons.includes('missing_individual_boss_damage'));
  const uncorroborated = evidence(); observe(uncorroborated, 1000, fx([hit('a'), hit('b')]));
  assert(uncorroborated.summary(20000).reasons.includes('damage_not_corroborated_by_authoritative_hp'));
});

test('same runtime ID after explicit death is a distinct life and respawn downtime never counts', () => {
  const ledger = evidence({ boss: { ...baseline(), hp: 100 }, durationMs: 80000, minimumCommonEngagementMs: 1000 });
  observe(ledger, 1000, fx([hit('a', 30), hit('b', 30)])); observe(ledger, 1001, hp(40));
  observe(ledger, 2000, fx([hit('a', 20), hit('b', 20), { k: 'death', id: runtimeId, to: 'a' }]));
  observe(ledger, 2001, { _op: 'patch', removedMonsters: [runtimeId] });
  observe(ledger, 62000, hp(H5_BOSS.maxHp, baseline()));
  observe(ledger, 63000, fx([hit('a'), hit('b')])); observe(ledger, 63001, hp(H5_BOSS.maxHp - 20));
  const result = ledger.summary(80000);
  assert.equal(result.observedBossDeaths, 1); assert.equal(result.observedRespawns, 1); assert.equal(result.cycles.length, 2);
  assert.equal(result.commonEngagementSeconds, 5); assert.equal(result.bossAliveSeconds, 20);
  assert.equal(result.longestCommonEngagementSeconds, 4);
  assert.deepEqual(result.commonEngagementIntervals, [
    { startedAtSeconds: 1, endedAtSeconds: 2, seconds: 1 },
    { startedAtSeconds: 63, endedAtSeconds: 67, seconds: 4 },
  ]);
  assert.equal(result.cycles[0].observedHpLoss, 60); assert.equal(result.cycles[0].terminalHpLossFromDeathFx, 40);
  assert.equal(result.pass, true);
});

test('removal or a short timeout cannot prove natural boss death and respawn', () => {
  const ledger = evidence({ durationMs: 80000 });
  observe(ledger, 1000, { _op: 'patch', removedMonsters: [runtimeId] });
  observe(ledger, 61000, hp(H5_BOSS.maxHp, baseline()));
  const result = ledger.summary(80000);
  assert.equal(result.observedBossDeaths, 0); assert.equal(result.observedRespawns, 0);
  assert(result.reasons.includes('boss_removed_without_observed_death'));
  assert(result.reasons.includes('reappearance_without_observed_death'));
  const early = evidence(); observe(early, 1000, fx([{ k: 'death', id: runtimeId }])); observe(early, 1001, hp(H5_BOSS.maxHp, baseline()));
  const short = early.summary(20000);
  assert(short.reasons.includes('respawn_timing_uncertain_short_observer_interval'));
  assert.equal(short.observedRespawnIntervals[0].serverTimestampsAvailable, false);
  assert.equal(short.observedRespawnIntervals[0].expectedServerMinimumMs, 60000);
});

test('death, revive, wrong room, reconnect, disconnect and shortened stages cannot pass', () => {
  const ledger = evidence();
  observe(ledger, 1000, fx([hit('a'), hit('b')])); observe(ledger, 1001, hp(H5_BOSS.maxHp - 20));
  observe(ledger, 1500, { _op: 'patch', players: { a: { hp: 0 } } });
  observe(ledger, 1600, { _op: 'patch', players: { a: { hp: 249 } } });
  observe(ledger, 1700, fx([hit('b')]), 'room_bichThao_2');
  observe(ledger, 1800, { _op: 'welcome' }); ledger.disconnected('b', 1900);
  const result = ledger.summary(2000);
  for (const reason of ['continuous_survival_failed', 'revive_observed', 'wrong_room_broadcast', 'observer_reconnected_during_measurement', 'participant_disconnected', 'incomplete_measurement']) assert(result.reasons.includes(reason));
  assert.equal(result.pass, false); assert.equal(result.clients[0].deaths, 1);
});

test('evidence rejects mismatched populations, duplicate observers and undeclared engagement targets', () => {
  assert.throws(() => evidence({ participants: [{ sessionId: 'a', hp: 249, roomId: 'room_bichThao_2' }] }), /exact native room/);
  assert.throws(() => evidence({ participants: [participants()[0], participants()[0]] }), /Duplicate participant/);
  assert.throws(() => evidence({ minimumCommonEngagementMs: undefined }), /Declare a positive/);
  assert.throws(() => evidence({ allowEarlyCompletion: 'true' }), /explicitly enabled with a boolean/);
  const ledger = evidence(); observe(ledger, 1000, fx([hit('a')]));
  assert.throws(() => observe(ledger, 999, fx([hit('a')])), /wire order/);
});
