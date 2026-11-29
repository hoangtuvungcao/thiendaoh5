import assert from 'node:assert/strict';
import test from 'node:test';
import { configureRealtimeTransport } from '../src/services/realtimeTransport.js';
import * as cultivation from '../src/services/cultivationService.js';
import * as companions from '../src/services/companionAndHomeService.js';
import * as social from '../src/services/socialAndEconomyService.js';

function fixture(initial = {}) {
  const calls = [];
  let context = initial;
  let sender = () => true;
  configureRealtimeTransport((...args) => {
    calls.push(args);
    return sender(...args);
  }, () => context);
  return {
    calls,
    context: (value) => { context = value; },
    sender: (value) => { sender = value; },
    take: () => calls.splice(0),
  };
}

test('meditation waits for the authoritative actor patch instead of toggling twice', () => {
  const actor = { action: 'idle' };
  const f = fixture({ actor });
  const accepted = { accepted: true };
  f.sender(() => accepted);
  assert.equal(cultivation.startCharacterMeditation(), accepted);
  assert.equal(cultivation.startCharacterMeditation(), false);
  assert.equal(cultivation.stopCharacterMeditation(), false);
  assert.deepEqual(f.take(), [['meditate', {}]]);
  actor.action = 'meditate';
  assert.equal(cultivation.startCharacterMeditation(), true);
  assert.deepEqual(f.take(), []);
  assert.equal(cultivation.stopCharacterMeditation(), accepted);
  assert.equal(cultivation.stopCharacterMeditation(), false);
  actor.action = 'idle';
  assert.equal(cultivation.stopCharacterMeditation(), true);
  assert.deepEqual(f.take(), [['meditate', {}]]);

  f.context({ actor: { meditate: false } });
  assert.equal(cultivation.startCharacterMeditation(), accepted);
  f.context({ actor: { meditate: true } });
  assert.equal(cultivation.startCharacterMeditation(), true);
  f.context({});
  assert.throws(() => cultivation.startCharacterMeditation(), /trạng thái/);
  assert.deepEqual(f.take(), [['meditate', {}]]);
});

test('meditation does not retain failed sends and permits retry after an ack timeout', () => {
  const actor = { action: 'idle' };
  const f = fixture({ actor });
  f.sender(() => false);
  assert.equal(cultivation.startCharacterMeditation(), false);
  assert.equal(cultivation.startCharacterMeditation(), false);
  assert.equal(f.take().length, 2);
  const failure = new Error('transport failed');
  f.sender(() => { throw failure; });
  assert.throws(() => cultivation.startCharacterMeditation(), (error) => error === failure);
  f.take();
  const realNow = Date.now;
  try {
    let now = 1000;
    Date.now = () => now;
    f.sender(() => true);
    assert.equal(cultivation.startCharacterMeditation(), true);
    assert.equal(cultivation.startCharacterMeditation(), false);
    now += 5000;
    assert.equal(cultivation.startCharacterMeditation(), true);
    assert.equal(f.take().length, 2);
  } finally {
    Date.now = realNow;
  }
});

test('attribute allocation validates the entire batch and stops at transport backpressure', () => {
  const f = fixture();
  for (const invalid of [{ canCot: 1, strength: 1 }, { lucDao: 1.2 }, { thanPhap: true }, {}, []]) {
    assert.throws(() => cultivation.allocateAttributePoints(invalid));
  }
  assert.deepEqual(f.take(), []);
  let attempt = 0;
  f.sender(() => ++attempt < 2);
  assert.equal(cultivation.allocateAttributePoints({ canCot: '2', lucDao: 1, linhThuc: 4 }), false);
  assert.deepEqual(f.take(), [['attr', { key: 'canCot', n: 2 }], ['attr', { key: 'lucDao', n: 1 }]]);
});

test('attribute reset consumes an owned unlocked pill UID rather than an item template', () => {
  const inventory = [
    { id: 'tayTuyDan', uid: 'locked', qty: 1, locked: true },
    { id: 'tayTuyDan', uid: 'empty', qty: 0 },
    { id: 'tayTuyDan', uid: 'owned', qty: 2 },
  ];
  const f = fixture({ character: { name: 'Tester', inventory } });
  cultivation.resetAllAttributePoints();
  assert.deepEqual(f.take(), [['useItem', { uid: 'owned', n: 1 }]]);
  assert.equal(inventory[2].qty, 2);
  f.context({ character: { name: 'Tester', inventory: [] } });
  assert.throws(() => cultivation.resetAllAttributePoints(), /Tẩy Tủy/);
  f.context({});
  assert.throws(() => cultivation.resetAllAttributePoints(), /trạng thái/);
  assert.deepEqual(f.take(), []);
});

test('cultivation art decisions use current character state and retain the entire loadout', () => {
  const on = ['art-a', 'art-b', 'art-c'];
  const cp = { lv: {}, on };
  const f = fixture({ character: { name: 'Tester', tuLuyen: { cp } } });
  cultivation.upgradeCultivationArt('art-a');
  assert.deepEqual(f.take(), [['cpLearn', { id: 'art-a' }]]);
  assert.throws(() => cultivation.upgradeCultivationArt('art-a', 2), /Cần học/);
  cp.lv['art-a'] = 1;
  cultivation.upgradeCultivationArt('art-a', 3);
  cultivation.equipCultivationArt('art-d', 1);
  assert.deepEqual(f.take(), [['cpUp', { id: 'art-a', n: 3 }], ['cpEquip', { on: ['art-a', 'art-d', 'art-c'] }]]);
  assert.deepEqual(on, ['art-a', 'art-b', 'art-c']);
  assert.throws(() => cultivation.equipCultivationArt('art-a', 2), /ô khác/);
  cp.on = [];
  assert.throws(() => cultivation.equipCultivationArt('art-d', 1), /chính/);
  cp.on = undefined;
  assert.throws(() => cultivation.equipCultivationArt('art-d'), /hiện tại/);
  assert.deepEqual(f.take(), []);
});

test('cultivation public helpers send the native commands and their distinct quantities', () => {
  const f = fixture({ character: { name: 'Tester', root: { elements: ['thuy'] } } });
  const cases = [
    [() => cultivation.attemptRealmBreakthrough(true), 'breakthrough', { usePill: true }],
    [() => cultivation.openMeridianAcupoint(7, false, 9), 'kmOpen', { k: 7, top: false, n: 9 }],
    [() => cultivation.learnCultivationArt('new-art'), 'cpLearn', { id: 'new-art' }],
    [() => cultivation.switchCultivationArtPage(2), 'cpPage', { i: 2 }],
    [() => cultivation.unlockCultivationArtPage(), 'cpBuyPage', {}],
    [() => cultivation.studySecretManual(), 'mtUp', {}],
    [() => cultivation.upgradeBodyRefinement(90), 'ltUp', { n: 90 }],
    [() => cultivation.upgradeDivineSoul(50), 'ntUp', { n: 50 }],
    [() => cultivation.upgradeDivineSoulPart(), 'ntUp', { n: 1 }],
    [() => cultivation.refineSpiritualRoot(), 'rootRefine', { el: 'thuy', n: 1 }],
    [() => cultivation.washSpiritualRoot('moc', 80), 'rootRefine', { el: 'moc', n: 80 }],
    [() => cultivation.selectDaoDomain('hoa', null), 'dvPick', { el: 'hoa', el2: null }],
    [() => cultivation.comprehendDaoDomain('kim'), 'dvPick', { el: 'kim' }],
    [() => cultivation.upgradeDaoDomain(100), 'dvUp', { n: 100 }],
    [() => cultivation.challengeLightningTribulation(), 'lkStart', {}],
    [() => cultivation.lightStarConstellationNode('chuTuoc', 28), 'ttLight', { ph: 'chuTuoc', k: 28 }],
    [() => cultivation.selectDaoFruit(8, 'ho'), 'dqPick', { i: 8, b: 'ho' }],
    [() => cultivation.upgradeDaoFruit(100), 'dqUp', { n: 100 }],
    [() => cultivation.condenseDaoFruit(), 'dqUp', { n: 1 }],
    [() => cultivation.upgradeSectMartialSkill('skill-a', 1000), 'learn', { id: 'skill-a', n: 1000 }],
    [() => cultivation.upgradePassiveHeartLaw('node-a', 40), 'tpApply', { add: { 'node-a': 40 } }],
  ];
  const marker = Symbol('sender-result');
  f.sender(() => marker);
  for (const [invoke, command, payload] of cases) {
    assert.equal(invoke(), marker, command);
    assert.deepEqual(f.take(), [[command, payload]], command);
  }
});

test('invalid and former imaginary cultivation contracts never emit packets', () => {
  const f = fixture();
  for (const invoke of [
    () => cultivation.openMeridianAcupoint('route-id'),
    () => cultivation.openMeridianAcupoint(8),
    () => cultivation.openMeridianAcupoint(0, true, 10),
    () => cultivation.upgradeCultivationArt('learned-art', 12),
    () => cultivation.studySecretManual('book-id'),
    () => cultivation.upgradeDivineSoulPart(0),
    () => cultivation.lightStarConstellationNode(0),
    () => cultivation.condenseDaoFruit('fruit-id'),
    () => cultivation.refineSpiritualRoot('air'),
    () => cultivation.selectDaoDomain('hoa', 'air'),
    () => cultivation.selectDaoFruit(0, 'other'),
    () => cultivation.upgradeBodyRefinement(91),
    () => cultivation.upgradeDivineSoul(51),
    () => cultivation.upgradePassiveHeartLaw('node', 41),
  ]) assert.throws(invoke);
  assert.deepEqual(f.take(), []);
});

test('pet evolution requires a distinct donor and sword upgrades do not discard cosmetic IDs', () => {
  const f = fixture();
  assert.throws(() => companions.evolveCompanionPetStar('pet-a'));
  assert.throws(() => companions.evolveCompanionPetStar('pet-a', 'pet-a'));
  assert.throws(() => companions.feedCompanionPet('pet-a', 'nonsense'), /Dưỡng Thú Đan/);
  assert.throws(() => companions.feedCompanionPet('pet-a', 'thuNoan'), /Dưỡng Thú Đan/);
  assert.throws(() => companions.upgradeFlyingSwordLevel('sword-skin'));
  assert.throws(() => companions.upgradeFlyingSwordStar('sword-skin'));
  assert.throws(() => companions.collectHomesteadSpiritEnergy());
  assert.throws(() => companions.spinDestinyWheel());
  assert.deepEqual(f.take(), []);
  companions.deployActiveCompanionPet('pet-a');
  companions.feedCompanionPet('pet-a');
  companions.evolveCompanionPetStar('pet-a', 'pet-b');
  companions.equipFlyingSword('sword-skin');
  companions.upgradeFlyingSwordLevel();
  companions.upgradeFlyingSwordCultivation(100);
  companions.selectFlyingSwordArt(4, 2);
  assert.deepEqual(f.take(), [
    ['petDeploy', { id: 'pet-a' }], ['petFeed', { id: 'pet-a', item: 'duongThuDan' }],
    ['petStar', { id: 'pet-a', food: 'pet-b' }], ['swordSkin', { id: 'sword-skin' }],
    ['swordUp', { n: 1 }], ['swordUp', { n: 100 }], ['swordKq', { tier: 4, pick: 2 }],
  ]);
});

test('home and cosmetics distinguish real actions, catalog keys and cosmetic command families', () => {
  const f = fixture();
  companions.upgradeHomesteadBuilding('linhDien');
  companions.claimFinishedHomesteadAlchemy();
  companions.plantHomesteadHerbSeed(11, 'herb-a');
  companions.harvestHomesteadHerbPlot(11);
  companions.catchHomesteadSpiritualFish();
  companions.forgeDestinyWheel('thuongPham', 10);
  for (const slot of ['outfit', 'back', 'spirit', 'bg', 'frame', 'title', 'avatar', 'swordSkin']) {
    companions.equipCharacterCosmetic(slot, 'cosmetic-a');
  }
  assert.deepEqual(f.take(), [
    ['gvUp', { b: 'linhDien' }], ['gvTake', {}], ['gvPlant', { plot: 11, herb: 'herb-a' }],
    ['gvHarvest', { plot: 11 }], ['gvFish', {}], ['mlForge', { kind: 'thuongPham', n: 10 }],
    ...['outfit', 'back', 'spirit', 'bg', 'frame'].map((slot) => ['cos', { slot, id: 'cosmetic-a' }]),
    ...['title', 'avatar', 'swordSkin'].map((command) => [command, { id: 'cosmetic-a' }]),
  ]);
  for (const invoke of [
    () => companions.upgradeHomesteadBuilding('missing'),
    () => companions.plantHomesteadHerbSeed(12, 'herb-a'),
    () => companions.forgeDestinyWheel('spin'),
    () => companions.forgeDestinyWheel('thuong', 11),
    () => companions.equipCharacterCosmetic('unknown', 'cosmetic-a'),
    () => companions.selectFlyingSwordArt(5, 0),
  ]) assert.throws(invoke);
  assert.deepEqual(f.take(), []);
});

test('guild helpers preserve notices and distinguish an application from creation', () => {
  const f = fixture();
  assert.throws(() => social.createPlayerSect('Test Sect', 'A declaration'), /tuyên bố/);
  assert.throws(() => social.setPlayerSectNotice('😀'.repeat(121)), /120/);
  assert.deepEqual(f.take(), []);
  social.createPlayerSect(' Test Sect ');
  social.foundPlayerSect('Other Sect', 'ho');
  social.setPlayerSectNotice('😀'.repeat(120));
  social.joinPlayerSect('guild-id');
  social.donateToPlayerSect(1000);
  assert.deepEqual(f.take(), [
    ['guildCreate', { name: 'Test Sect', emblem: 'long' }],
    ['guildCreate', { name: 'Other Sect', emblem: 'ho' }],
    ['guildNotice', { text: '😀'.repeat(120) }],
    ['guildApply', { id: 'guild-id' }], ['guildDonate', { amount: 1000 }],
  ]);
});

test('market helpers preserve per-item price, lot quantities, supported currency and duration', () => {
  const f = fixture();
  social.listMarketItemForSale('item-uid', 100000000, 3, 'ltt', 20, 48);
  social.buyMarketListing('listing-id');
  assert.deepEqual(f.take(), [
    ['marketSell', { uid: 'item-uid', unit: 100000000, qty: 3, cur: 'ltt', n: 20, hours: 48 }],
    ['marketBuy', { id: 'listing-id' }],
  ]);
  for (const invoke of [
    () => social.listMarketItemForSale('uid', 1, 1, 'linhThach'),
    () => social.listMarketItemForSale('uid', 1000001),
    () => social.listMarketItemForSale('uid', 10000, 1, 'td'),
    () => social.listMarketItemForSale('uid', 1, 1000),
    () => social.listMarketItemForSale('uid', 1, 1, 'ngoc', 21),
    () => social.listMarketItemForSale('uid', 1, 1, 'ngoc', 1, 36),
  ]) assert.throws(invoke);
  assert.deepEqual(f.take(), []);
});

test('shop confirmations retain catalog entry IDs and explicit retry identity', () => {
  const f = fixture();
  social.buyShopCatalogItem('entry-not-item', 2, 'ngoc', 'stable-confirmation');
  social.buyShopCatalogItem('entry-not-item', 2, 'ngoc', 'stable-confirmation');
  assert.deepEqual(f.take(), Array.from({ length: 2 }, () => [
    'shopBuy', { entry: 'entry-not-item', qty: 2, pay: 'ngoc', requestId: 'stable-confirmation' },
  ]));
  social.buyShopCatalogItem('entry-a');
  social.buyShopCatalogItem('entry-a');
  const generated = f.take();
  assert.ok(generated.every(([command, payload]) => command === 'shopBuy' && typeof payload.requestId === 'string' && payload.requestId.length > 0));
  assert.notEqual(generated[0][1].requestId, generated[1][1].requestId);
  assert.throws(() => social.buyShopCatalogItem('entry-a', 100));
  assert.throws(() => social.buyShopCatalogItem('entry-a', 1, 'ngoc', ''));
  assert.deepEqual(f.take(), []);
});

test('claim helpers use catalog row indices and giftcodes use canonical capitalization', () => {
  const f = fixture();
  social.claimDailySignInReward();
  social.claimOnlineDurationReward(2);
  social.claimRealmMilestoneReward(4);
  social.redeemGiftcodeReward('  reward2026  ');
  assert.deepEqual(f.take(), [
    ['claim', { k: 'sign' }], ['claim', { k: 'online', i: 2 }],
    ['claim', { k: 'level', i: 4 }], ['giftcode', { code: 'REWARD2026' }],
  ]);
  assert.throws(() => social.claimRealmMilestoneReward(-1));
  assert.throws(() => social.claimOnlineDurationReward(0.5));
  assert.deepEqual(f.take(), []);
});

test('dungeon and arena actions require live server context instead of invented identifiers', () => {
  const f = fixture();
  assert.throws(() => social.enterSecretDungeon('vault-a'), /NPC/);
  assert.throws(() => social.challengeArenaOpponent(0), /đối thủ/);
  assert.deepEqual(f.take(), []);
  f.context({ npc: 'npc-a', arena: { opps: [{ name: 'Opponent A' }] } });
  social.enterSecretDungeon('vault-a', 'hell');
  social.enterSecretDungeon('vault-b', 'hard', 'npc-b');
  social.refreshArenaOpponents();
  social.challengeArenaOpponent(0);
  assert.deepEqual(f.take(), [
    ['vaultEnter', { npc: 'npc-a', vault: 'vault-a', diff: 'hell' }],
    ['vaultEnter', { npc: 'npc-b', vault: 'vault-b', diff: 'hard' }],
    ['arenaInfo', { refresh: true }], ['arenaFight', { i: 0 }],
  ]);
  f.context({ npc: 'npc-c', arena: { opps: [] } });
  assert.throws(() => social.challengeArenaOpponent(0), /đối thủ/);
  assert.throws(() => social.challengeArenaOpponent('account-id'));
  assert.throws(() => social.enterSecretDungeon('vault-a', 1));
  assert.deepEqual(f.take(), []);
});

test('SePay order request preserves HTTP credentials and exposes useful server failures', async () => {
  const realFetch = globalThis.fetch;
  const requests = [];
  try {
    globalThis.fetch = async (...args) => {
      requests.push(args);
      return { ok: true, status: 201, json: async () => ({ id: 'order-a' }) };
    };
    assert.deepEqual(await social.createSepayTopupOrder('p100', 'token-a'), { id: 'order-a' });
    assert.deepEqual(requests, [['/api/payments/sepay/orders', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer token-a' },
      body: JSON.stringify({ pkg: 'p100' }),
    }]]);
    globalThis.fetch = async () => ({ ok: false, status: 401, json: async () => { throw new SyntaxError('empty'); } });
    await assert.rejects(social.createSepayTopupOrder(), (error) => error.status === 401 && /401/.test(error.message));
    globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ error: 'disabled' }) });
    await assert.rejects(social.createSepayTopupOrder(), /disabled/);
  } finally {
    globalThis.fetch = realFetch;
  }
});
