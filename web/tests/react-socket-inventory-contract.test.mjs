import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'esbuild';
import { configureRealtimeTransport } from '../src/services/realtimeTransport.js';
import * as socket from '../src/services/socketService.js';
import * as inventory from '../src/services/inventoryService.js';
import { useCharacterState } from '../src/hooks/useCharacterState.js';

function fixture(context = {}) {
  const packets = [];
  const accepted = { queued: true };
  configureRealtimeTransport((...args) => { packets.push(args); return accepted; }, () => context);
  return { packets, accepted, context };
}

test('React movement and world travel use the native controller and route planner', () => {
  const { packets, context } = fixture();
  assert.throws(() => socket.movePlayerToPosition(1, 2), /bản đồ/);
  assert.throws(() => socket.movePlayerToPosition(NaN, 2), TypeError);
  assert.throws(() => socket.travelToWorldMap('vanKhe'), /bản đồ/);
  const moves = [], routes = [];
  context.controller = { moveTo: (...args) => { moves.push(args); return false; } };
  context.navigateMap = (map) => { routes.push(map); return 'route'; };
  assert.equal(socket.movePlayerToPosition('12', '34'), false);
  assert.deepEqual(moves, [[12, 34]]);
  assert.equal(socket.travelToWorldMap('lacPhong'), 'route');
  assert.deepEqual(routes, ['lacPhong']);
  assert.deepEqual(packets, [], 'movement must retain the native collision, sequencing and portal pipeline');
});

test('React world, quest and combat helpers use authoritative protocol names and keys', () => {
  const { packets, accepted } = fixture();
  assert.equal(socket.switchMapChannelLine('2'), accepted);
  socket.interactWithWorldNpc('npc');
  socket.acceptPlayerQuest('quest');
  socket.completePlayerQuest('quest');
  socket.selectCombatTarget('monster');
  socket.castCharacterSkill('skill', 'monster');
  assert.deepEqual(packets, [
    ['lineGo', { line: 2 }], ['talk', { npc: 'npc' }],
    ['questAccept', { id: 'quest' }], ['questTurnIn', { id: 'quest' }],
    ['target', { id: 'monster' }], ['cast', { id: 'skill', target: 'monster' }],
  ]);
});

test('inventory quantities and bank commands retain the actual server contract', () => {
  const { packets } = fixture();
  inventory.useInventoryItem('potion', '3');
  inventory.discardInventoryItem('junk', '2');
  inventory.depositItemToBank('ore', '4');
  inventory.withdrawItemFromBank('ore', '2');
  assert.deepEqual(packets, [
    ['useItem', { uid: 'potion', n: 3 }], ['destroy', { uid: 'junk', qty: 2 }],
    ['bankPut', { uid: 'ore', qty: 4 }], ['bankTake', { uid: 'ore', qty: 2 }],
  ]);
});

test('smith helpers resolve current equipped UIDs and use protection and socket fields', () => {
  const { packets, context } = fixture({ character: { equipment: { weapon: { uid: 'first' } } } });
  inventory.enhanceGearLevel('weapon', true);
  context.character.equipment.weapon = { uid: 'second' };
  inventory.refineGearStarLevel('weapon');
  inventory.ascendGearTier('weapon');
  inventory.socketGemIntoGear('weapon', '1', 'gem');
  inventory.unsocketGemFromGear('weapon', 1);
  inventory.inheritGearEnhancement('donor', 'weapon');
  assert.deepEqual(packets, [
    ['enhance', { uid: 'first', protect: true }], ['refine', { uid: 'second' }],
    ['ascend', { uid: 'second' }], ['gemSet', { uid: 'second', at: 1, gem: 'gem' }],
    ['gemTake', { uid: 'second', at: 1 }], ['inherit', { from: 'donor', to: 'second' }],
  ]);
});

test('two-phase reforge sends the NPC and current pending receipt before taking a roll', () => {
  const { packets, context } = fixture({ character: {}, npc: 'smith' });
  assert.throws(() => inventory.reforgeGearAffixes('gear', []), /một dòng/);
  assert.throws(() => inventory.chooseReforgeResult(), /đang chờ/);
  assert.deepEqual(packets, []);
  inventory.reforgeGearAffixes('gear', 1, true);
  context.character.rfPend = { uid: 'gear', at: 8 };
  inventory.chooseReforgeResult(false);
  assert.deepEqual(packets, [
    ['reforge', { uid: 'gear', line: 1, hq: true, npc: 'smith' }],
    ['reforgePick', { uid: 'gear', at: 8, take: false }],
  ]);
  assert.deepEqual(context.character.rfPend, { uid: 'gear', at: 8 }, 'only the server may consume the pending receipt');
});

test('ordinary smithing carries its recipe, NPC and durable retry serial; alchemy stays separate', () => {
  const { packets, context } = fixture({ character: { smithSerial: 11 }, npc: 'smith' });
  inventory.craftSmithRecipe('wp_thaiHu_2', '3');
  inventory.craftSmithRecipe('wp_thaiHu_2', '3');
  assert.deepEqual(packets[0], ['smithCraft', { npc: 'smith', slot: 'weapon', tier: 2, n: 3, at: 11 }]);
  assert.deepEqual(packets[1], packets[0], 'a retry must not invent a newer server serial');
  context.character.smithSerial = 12;
  inventory.craftSmithRecipe({ slot: 'robe', tier: 3, key: 'maxHp' });
  assert.deepEqual(packets[2], ['smithCraft', { npc: 'smith', slot: 'robe', tier: 3, n: 1, at: 12, key: 'maxHp' }]);
  inventory.craftAlchemyRecipe('dan', '2');
  assert.deepEqual(packets[3], ['craft', { id: 'dan', batch: 2 }]);
  delete context.npc;
  assert.throws(() => inventory.salvageEquipmentItems(['gear']), /thợ rèn/);
  assert.equal(packets.length, 4);
});

test('the character hook reads the live wallet store instead of stale character wallet data', () => {
  const context = { character: { name: 'Fixture', wallet: { ngoc: 1 } }, wallet: { ngoc: 20, khoa: 30, phieu: 40 } };
  fixture(context);
  let summary;
  function Probe() { summary = useCharacterState(); return null; }
  renderToStaticMarkup(React.createElement(Probe));
  assert.equal(summary.ngoc, 20);
  assert.equal(summary.khoa, 30);
  assert.equal(summary.phieu, 40);
  context.wallet = { ngoc: 50 };
  renderToStaticMarkup(React.createElement(Probe));
  assert.equal(summary.ngoc, 50);
});

test('the production context rereads the current room, actor, controller, NPC and wallet', async () => {
  const fixture = {
    character: { name: 'Fixture' }, session: { mapId: 'vanKhe' }, bridge: { scene: { ctrl: {} } },
    windows: { npc: { id: 'smith' } }, maps: { vanKhe: {} }, economy: { wallet: { ngoc: 7 } },
    arena: { msg: { opps: [] } }, roomHolder: { room: { sessionId: 'a', state: { players: new Map([['a', { action: 'meditate' }]]) } } },
    routes: [],
  };
  globalThis.__reactContextFixture = fixture;
  try {
    const bundled = await build({
      entryPoints: [new URL('../src/game/plugins/reactServiceContext.js', import.meta.url).pathname],
      bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
      plugins: [{ name: 'native-store-fixtures', setup(plugin) {
        plugin.onResolve({ filter: /gameSessionStore|phaserSceneBridge|windowManagerStore|\/maps|\/net|worldMap/ }, ({ path }) => ({ path, namespace: 'fixture' }));
        plugin.onLoad({ filter: /.*/, namespace: 'fixture' }, ({ path }) => {
          const f = 'globalThis.__reactContextFixture';
          let contents;
          if (path.includes('gameSessionStore')) contents = `export const r=${f}.character,t=${f}.session;`;
          else if (path.includes('phaserSceneBridge')) contents = `export const o=${f}.bridge;`;
          else if (path.includes('windowManagerStore')) contents = `export const f=${f}.windows;`;
          else if (path.includes('/maps')) contents = `export const t=${f}.maps;`;
          else if (path.includes('/net')) contents = `export const a=${f}.roomHolder,qo=${f}.economy,x=${f}.arena;`;
          else contents = `export const v=(...args)=>${f}.routes.push(args);`;
          return { contents, loader: 'js' };
        });
      } }],
    });
    const { getGameServiceContext } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
    assert.equal(getGameServiceContext().actor.action, 'meditate');
    assert.equal(getGameServiceContext().npc, 'smith');
    fixture.roomHolder.room = null;
    fixture.bridge.scene = null;
    fixture.windows.npc = null;
    fixture.windows.dialog = { npc: 'mentor' };
    fixture.economy.wallet = { ngoc: 9 };
    const current = getGameServiceContext();
    assert.equal(current.actor, undefined);
    assert.equal(current.controller, undefined);
    assert.equal(current.npc, 'mentor');
    assert.equal(current.wallet.ngoc, 9);
    assert.throws(() => current.navigateMap('missing'), /không tồn tại/);
    current.navigateMap('vanKhe');
    assert.deepEqual(fixture.routes, [['vanKhe', true]]);
  } finally {
    delete globalThis.__reactContextFixture;
  }
});
