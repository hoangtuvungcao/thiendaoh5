#!/usr/bin/env node
// Read-only audit of the SQL fixtures actually consumed by the H5 loader.
// Run: node scripts/audit-world-content.mjs [--json]
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { m as clientMonsters, t as clientMaps } from '../web/src/game/data/maps.js';
import { m as updatedClientMonsters } from '../web/src/game/data/worldMapsAndMonstersCatalog.js';

// bootstrapLatest imports nov22Content before applicationBootstrap. That plugin
// updates the legacy catalog's HP in place. Audit the effective shipped data,
// while keeping the raw legacy difference visible as provenance.
const rawClientHp = new Map(Object.entries(clientMonsters).map(([id, monster]) => [id, monster.hp]));
const bootstrapContent = readFileSync(new URL('../web/src/game/plugins/nov22Content.js', import.meta.url), 'utf8');
assert.ok(bootstrapContent.includes('monster.hp = updatedMonsters[id].hp'), 'Update the audit when shipped HP bootstrap changes');
for (const [id, monster] of Object.entries(clientMonsters)) {
  if (updatedClientMonsters[id]?.hp !== undefined) monster.hp = updatedClientMonsters[id].hp;
}

const root = new URL('../', import.meta.url);
const sql = readFileSync(new URL('database.sql', root), 'utf8');
const documents = new Map();
for (const match of sql.matchAll(/VALUES \('([^']+)', \$h5_doc\$([\s\S]*?)\$h5_doc\$/g)) {
  assert.ok(!documents.has(match[1]), `Duplicate SQL fixture: ${match[1]}`);
  documents.set(match[1], JSON.parse(match[2]));
}
const world = documents.get('tkl_full_maps_monsters_quests_npcs');
assert.ok(world, 'The server world fixture must exist');
for (const key of ['maps', 'monsters', 'quests', 'npcs', 'dungeons']) {
  assert.deepEqual(documents.get(key), world[key], `${key}: editable default and gameplay fixture drifted`);
}
assert.deepEqual(clientMaps, world.maps, 'Client minimap/navigation and SQL world geometry/spawns must agree');
assert.deepEqual(Object.keys(clientMonsters).sort(), Object.keys(world.monsters).sort(), 'Client must know every server enemy ID');

const maps = Object.values(world.maps);
const quests = new Map(world.quests.map(quest => [quest.id, quest]));
assert.equal(quests.size, world.quests.length, 'Duplicate quest ID');
const items = new Map(documents.get('tkl_full_items').items.map(item => [item.id, item]));
const placements = new Map();
const objectiveCounts = {};
// This list follows quest_progress.rs and the authoritative talk/cast handlers.
// The audit validates data contracts; runtime action tests remain a separate gate.
const objectiveKinds = new Set(['talk', 'kill', 'equip', 'skill', 'tamPhap', 'cast', 'attr',
  'collect', 'realm', 'act', 'reach', 'killAny', 'gv', 'killBoss', 'tower', 'dv',
  'vault', 'lk', 'tt', 'jadePlus', 'killMap', 'killElite']);
const sectMaps = maps.filter(map => map.sect);
const publicMaps = maps.filter(map => !map.hidden && !map.instanced);
const adventureMaps = publicMaps.filter(map => !map.sect && !map.safe && !map.peace);
const hpDifferences = [];
let spawnGroups = 0;
let placedEnemies = 0;
let staticBossGroups = 0;
let publicBossGroups = 0;

for (const [id, monster] of Object.entries(world.monsters)) {
  assert.equal(monster.id, id, `${id}: enemy key/id mismatch`);
  const { hp: serverHp, ...serverOther } = monster;
  const { hp: clientHp, ...clientOther } = clientMonsters[id];
  // SQL JSON omits JavaScript's explicit undefined optional properties.
  assert.deepEqual(JSON.parse(JSON.stringify(clientOther)), serverOther, `${id}: enemy properties other than HP drifted`);
  if (serverHp !== clientHp) hpDifferences.push({ id, serverHp, clientHp });
}

for (const map of maps) {
  assert.equal(world.maps[map.id], map, `${map.id}: map key/id mismatch`);
  assert.ok(existsSync(new URL(`web/assets/map/${map.id}.webp`, root)), `${map.id}: map art is missing`);
  assert.ok(Number.isFinite(map.w) && map.w > 0 && Number.isFinite(map.h) && map.h > 0, `${map.id}: invalid dimensions`);
  for (const npc of map.npcs ?? []) {
    // Envoy is the public client's sect-dependent NPC definition.
    assert.ok(world.npcs[npc.id] || npc.id === 'envoy', `${map.id}: unknown NPC ${npc.id}`);
    assert.ok(Number.isFinite(npc.x) && Number.isFinite(npc.y) && npc.x >= 0 && npc.y >= 0
      && npc.x < map.w && npc.y < map.h, `${map.id}/${npc.id}: NPC outside map`);
    const locations = placements.get(npc.id) ?? [];
    locations.push(map.id);
    placements.set(npc.id, locations);
  }
  for (const spawn of map.spawns ?? []) {
    spawnGroups++;
    const monster = world.monsters[spawn.monster];
    assert.ok(monster, `${map.id}: missing enemy ${spawn.monster}`);
    const count = spawn.count ?? 3; // AppState::get_or_create_room default.
    assert.ok(Number.isInteger(count) && count > 0, `${map.id}/${spawn.monster}: invalid count`);
    assert.ok([spawn.x, spawn.y, spawn.w, spawn.h].every(Number.isFinite), `${map.id}/${spawn.monster}: invalid rectangle`);
    assert.ok(spawn.x >= 0 && spawn.y >= 0 && spawn.w > 0 && spawn.h > 0 && spawn.x + spawn.w <= map.w && spawn.y + spawn.h <= map.h, `${map.id}/${spawn.monster}: spawn rectangle outside map`);
    if (spawn.camps) assert.equal(spawn.camps.reduce((sum, n) => sum + n, 0), count, `${map.id}/${spawn.monster}: camps/count drift`);
    placedEnemies += count;
    if (monster.boss) {
      staticBossGroups++;
      if (!map.hidden && !map.instanced) publicBossGroups++;
    }
  }
  for (const portal of map.portals ?? []) {
    assert.ok(world.maps[portal.to] || portal.to === 'sonMon', `${map.id}: unknown portal map ${portal.to}`);
    if (portal.requireQuest) assert.ok(quests.has(portal.requireQuest), `${map.id}: unknown portal quest ${portal.requireQuest}`);
  }
}

// This proves eventual portal connectivity, not that quest/level gates are bypassed
// or that every procedurally generated terrain tile is walkable.
const reachable = new Set(['vanKhe']);
const queue = ['vanKhe'];
while (queue.length) {
  const map = world.maps[queue.shift()];
  for (const portal of map.portals ?? []) {
    const targets = portal.to === 'sonMon' ? sectMaps.map(map => map.id) : [portal.to];
    for (const id of targets) if (!reachable.has(id)) {
      reachable.add(id);
      queue.push(id);
    }
  }
}
for (const map of publicMaps) assert.ok(reachable.has(map.id), `${map.id}: public map is disconnected from the tutorial portal graph`);
for (const map of adventureMaps) {
  assert.ok(map.spawns.some(spawn => world.monsters[spawn.monster].boss), `${map.id}: adventure map has no static boss`);
  assert.ok(map.spawns.some(spawn => !world.monsters[spawn.monster].boss && !world.monsters[spawn.monster].elite), `${map.id}: adventure map has no ordinary enemies`);
}
function requireNpc(id, context) {
  const ids = id === 'master' ? sectMaps.map(map => `master_${map.sect}`) : [id];
  for (const resolved of ids) assert.ok(placements.has(resolved), `${context}: unplaced NPC ${resolved}`);
}
for (const id of Object.keys(world.npcs)) assert.ok(placements.has(id), `${id}: NPC definition has no map placement`);
const visitedQuests = new Set();
function visitQuest(id, ancestors = new Set()) {
  assert.ok(!ancestors.has(id), `${id}: circular quest prerequisite`);
  if (visitedQuests.has(id)) return;
  const next = new Set(ancestors).add(id);
  for (const required of quests.get(id).requires ?? []) {
    assert.ok(quests.has(required), `${id}: unknown prerequisite ${required}`);
    visitQuest(required, next);
  }
  visitedQuests.add(id);
}
for (const quest of world.quests) {
  visitQuest(quest.id);
  for (const id of quest.requires ?? []) assert.ok(quests.has(id), `${quest.id}: unknown prerequisite ${id}`);
  if (!quest.autoAccept) requireNpc(quest.giver, `${quest.id}/giver`);
  if (!quest.autoComplete) requireNpc(quest.turnIn, `${quest.id}/turnIn`);
  assert.ok(Array.isArray(quest.objectives) && quest.objectives.length > 0, `${quest.id}: no objective`);
  for (const objective of quest.objectives) {
    assert.ok(objectiveKinds.has(objective.kind), `${quest.id}: unknown objective kind ${objective.kind}`);
    objectiveCounts[objective.kind] = (objectiveCounts[objective.kind] ?? 0) + 1;
    if (objective.count !== undefined) assert.ok(Number.isInteger(objective.count) && objective.count > 0, `${quest.id}: invalid objective count`);
    if (objective.monster) assert.ok(world.monsters[objective.monster], `${quest.id}: unknown objective enemy ${objective.monster}`);
    if (objective.npc) requireNpc(objective.npc, `${quest.id}/talk`);
    if (objective.map) assert.ok(world.maps[objective.map], `${quest.id}: unknown objective map ${objective.map}`);
    if (objective.item) assert.ok(items.has(objective.item), `${quest.id}: unknown objective item ${objective.item}`);
    if (objective.vault) assert.ok(world.dungeons[objective.vault], `${quest.id}: unknown objective dungeon ${objective.vault}`);
  }
  for (const item of [...(quest.startItems ?? []), ...(quest.rewards?.items ?? [])]) assert.ok(items.has(item.id), `${quest.id}: unknown granted item ${item.id}`);
  for (const gear of quest.rewards?.gear ?? []) {
    const ids = gear.slot === 'weapon' ? sectMaps.map(map => `wp_${map.sect}_${gear.tier}`) : [`${gear.slot}_${gear.tier}`];
    for (const id of ids) assert.equal(items.get(id)?.kind, 'gear', `${quest.id}: missing reward gear ${id}`);
  }
}
for (const dungeon of Object.values(world.dungeons)) {
  assert.ok(world.maps[dungeon.map], `${dungeon.id}: unknown dungeon map ${dungeon.map}`);
  if (dungeon.boss?.monster) assert.ok(world.monsters[dungeon.boss.monster]?.boss, `${dungeon.id}: missing boss definition`);
  for (const wave of dungeon.waves ?? []) for (const spawn of wave.mobs ?? []) {
    assert.ok(world.monsters[spawn.monster], `${dungeon.id}: unknown wave enemy ${spawn.monster}`);
    assert.ok(Number.isInteger(spawn.count) && spawn.count > 0, `${dungeon.id}: invalid wave enemy count`);
  }
}

const report = {
  game: 'Thiên Kiếp Lục H5',
  scope: 'Repository SQL defaults and shipped client; no database accessed or changed',
  maps: maps.length,
  publicMaps: publicMaps.length,
  adventureMaps: adventureMaps.length,
  starterSectMaps: sectMaps.length,
  enemyDefinitions: Object.keys(world.monsters).length,
  bossDefinitions: Object.values(world.monsters).filter(monster => monster.boss).length,
  staticSpawnGroups: spawnGroups,
  placedEnemiesPerOneRoomOfEachMap: placedEnemies,
  staticBossGroups,
  publicStaticBossGroups: publicBossGroups,
  dungeons: Object.keys(world.dungeons).length,
  quests: quests.size,
  questObjectiveCounts: objectiveCounts,
  npcDefinitions: Object.keys(world.npcs).length,
  placedNpcIds: placements.size,
  questPrerequisiteGraphAcyclic: true,
  questReferencesValid: true,
  clientMapParity: true,
  publicPortalConnectivity: true,
  hpPreviewDiscrepancies: hpDifferences.length,
  hpPreviewExamples: hpDifferences.slice(0, 3),
  rawLegacyHpDifferencesBeforeBootstrap: Object.entries(world.monsters).filter(([id, monster]) => rawClientHp.get(id) !== monster.hp).length,
  limitations: [
    'Counts exclude dynamically spawned event/dungeon waves and do not represent simultaneously active rooms.',
    'Portal connectivity permits eventual quest/level progression; it does not bypass gates or prove procedural tile walkability.',
    'HP parity uses the effective bootstrap catalog; raw legacy differences before nov22Content are separately reported and are not runtime defects.',
    'Quest/NPC reference validation does not prove gated progression, terrain walkability, reward rates or runtime transaction behavior.',
  ],
};
if (process.argv.includes('--json')) console.log(JSON.stringify(report, null, 2));
else {
  console.log(`PASS ${report.game}: ${report.maps} maps; ${report.enemyDefinitions} enemy definitions; ${placedEnemies} placed enemies in ${spawnGroups} groups; ${publicBossGroups} public boss groups; ${report.dungeons} dungeons.`);
  console.log(`PASS all ${adventureMaps.length} adventure maps contain regular enemies and a boss; all ${publicMaps.length} public maps are connected by eventual portal progression; shipped client map parity is exact.`);
  console.log(`PASS ${quests.size} quests / ${Object.keys(objectiveCounts).length} objective kinds: prerequisite graph, NPC placements and map/enemy/item/gear/dungeon references; ${Object.keys(world.npcs).length} NPC definitions placed.`);
  console.log(`${hpDifferences.length ? 'ADVISORY' : 'PASS'} ${hpDifferences.length} effective client HP previews differ from authoritative SQL HP; ${report.rawLegacyHpDifferencesBeforeBootstrap} raw legacy differences are resolved by shipped bootstrap.`);
  console.log(`Read only: ${fileURLToPath(new URL('database.sql', root))}`);
}
