import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

function fixture() {
  const source = readFileSync(new URL('../src/game/network/net.js', import.meta.url), 'utf8');
  const marker = '}, me: ';
  const start = source.indexOf(marker) + marker.length;
  const end = source.indexOf('\n}, toast:', start);
  assert.ok(start >= marker.length && end > start, 'expected the live me message handler');
  const context = {
    T: {}, D: { screen: 'game' }, Bx: new Map(), Rx: null,
    Io: () => {}, Np: () => {}, zx: () => {}, nu: () => {}, _y: () => {},
  };
  vm.runInNewContext(`globalThis.me = ${source.slice(start, end + 2)};`, context);
  return { me: context.me, player: context.T };
}

test('authoritative player snapshots normalize effect maps for movement and UI consumers', () => {
  const { me, player } = fixture();
  const slow = Object.freeze({ until: 2000, stacks: 2, shield: 40 });
  const packet = Object.freeze({ id: 'player-1', hp: 80, effects: Object.freeze({ slow }) });
  me(packet);

  assert.ok(Array.isArray(player.effects));
  assert.equal(player.effects.some((effect) => effect.id === 'slow'), true);
  assert.equal(player.effects.find((effect) => effect.id === 'slow').ends, 2000);
  assert.equal(player.effects[0].until, 2000);
  assert.equal(player.effects[0].stacks, 2);
  assert.equal(player.effects[0].shield, 40);
  assert.equal(slow.id, undefined, 'normalization does not mutate the received packet');

  const effects = player.effects;
  me({ hp: 70 });
  assert.equal(player.hp, 70);
  assert.equal(player.effects, effects, 'a partial me update retains active movement effects');
  me(packet);
  assert.equal(player.effects, effects, 'an identical full snapshot reuses the normalized list');
});

test('authoritative player effect arrays normalize expiry and explicit empty/null patches clear', () => {
  const { me, player } = fixture();
  for (const clearedEffects of [[], {}, null]) {
    me({ effects: [{ id: 'stun', ends: 3000 }] });
    assert.equal(player.effects.some((effect) => effect.id === 'stun'), true);
    assert.equal(player.effects[0].until, 3000);
    assert.equal(player.effects[0].ends, 3000);
    assert.equal(player.effects[0].stacks, 1);

    me({ effects: clearedEffects });
    assert.ok(Array.isArray(player.effects));
    assert.equal(player.effects.length, 0);
    const effects = player.effects;
    me({ hp: 60 });
    assert.equal(player.effects, effects, 'a later partial update keeps the cleared list');
  }
});
