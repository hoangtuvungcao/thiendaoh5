import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { MONSTER_SKILL_VISUALS, resolveMonsterSkillVisual } from '../src/game/engine/monsterSkillVisuals.js';

const sql = readFileSync(new URL('../../database.sql', import.meta.url), 'utf8').split('$h5_doc$');
const catalogIndex = sql.findIndex((chunk) => chunk.includes("VALUES ('tkl_full_maps_monsters_quests_npcs'"));
assert.ok(catalogIndex >= 0, 'the deployed SQL world catalog is available');
const { monsters } = JSON.parse(sql[catalogIndex + 1]);
const resolve = (monster, ability) => resolveMonsterSkillVisual({ monster, ability }, monsters[monster]);
const identity = (visual) => [visual.kind, visual.anim, visual.part, visual.ground || ''].join('/');

test('every deployed monster ability has an explicit visual, including world and field bosses', () => {
  const ids = new Set(Object.values(monsters).flatMap((monster) => (monster.abilities || []).map((ability) => ability.id)));
  assert.ok(ids.size >= 300, 'exercise the complete catalog, including instance copies');
  assert.deepEqual([...ids].filter((id) => !MONSTER_SKILL_VISUALS[id]), []);
  assert.deepEqual(Object.keys(MONSTER_SKILL_VISUALS).filter((id) => !ids.has(id)), []);
  assert.ok(new Set(Object.values(MONSTER_SKILL_VISUALS).map(identity)).size >= 60);
});

test('each monster with multiple abilities has distinct artwork or visual geometry for each cast', () => {
  for (const monster of Object.values(monsters)) {
    const visuals = new Map();
    for (const ability of monster.abilities || []) {
      const visual = resolve(monster.id, ability.id);
      assert.equal(visual.abilityId, ability.id);
      const key = identity(visual);
      assert.equal(visuals.has(key), false, `${monster.id}: ${visuals.get(key)} and ${ability.id} share the same visual`);
      visuals.set(key, ability.id);
    }
  }
});

test('monster casts use existing animation, ground and particle assets', () => {
  const particles = {
    spark: 'sparkle', star: 'star', dot: 'dot', petal: 'petal', leaf: 'leaf', ember: 'ember',
    smoke: 'smoke', wisp: 'wisp', drop: 'droplet', plus: 'plus', shard: 'shard', zap: 'zap',
    coin: 'coin', heart: 'heart', swirl: 'swirl', chip: 'chip', moonPetal: 'moonPetal',
    foxFur: 'foxFur', feather: 'feather',
  };
  const checked = new Set();
  for (const monster of Object.values(monsters)) for (const ability of monster.abilities || []) {
    const visual = resolve(monster.id, ability.id);
    assert.ok(Number.isInteger(visual.tint) && visual.tint >= 0 && visual.tint <= 0xffffff);
    for (const key of [visual.anim, visual.ground, `p-${particles[visual.part]}`].filter(Boolean)) {
      if (checked.has(key)) continue;
      assert.ok(existsSync(new URL(`../assets/vfx/${key}.webp`, import.meta.url)), `${key} exists locally`);
      checked.add(key);
    }
  }
});

test('same-element species use their actual mechanic, and fox and phoenix attacks retain their signatures', () => {
  assert.equal(resolve('huyetMangVuong', 'docTri').kind, 'venom');
  assert.equal(resolve('bangLinh', 'hanSuong').kind, 'frost');
  assert.equal(resolve('quySaiDanHon', 'hoiBaoHon').kind, 'soul');
  assert.equal(resolve('cuuViHo', 'meHon').kind, 'charm');
  assert.equal(resolve('cuuViHo', 'cuuViTao').kind, 'sweep');
  assert.equal(resolve('flNguyetTam', 'phuongHuyetVu').kind, 'phoenix');
  assert.equal(resolve('loiLongKiepVuong', 'longViem').kind, 'lightning');
  assert.notEqual(identity(resolve('cuuViHo', 'hoHoa')), identity(resolve('flKiepHoa', 'viemMaPhun')));
});

test('shared charge ability follows the base species even for tower and instance copies', () => {
  const boar = resolve('daTru', 'charge');
  const wolf = resolve('tuyetLangVuong', 'charge');
  const eagle = resolve('phongLoiUng', 'charge');
  assert.equal(boar.kind, 'charge');
  assert.equal(wolf.kind, 'charge');
  assert.equal(eagle.kind, 'charge');
  assert.notEqual(identity(boar), identity(wolf));
  assert.notEqual(identity(wolf), identity(eagle));
  assert.equal(identity(resolve('kt_phongLoiUng', 'charge')), identity(eagle));
  assert.equal(identity(resolve('tn_phongLoiUng', 'charge')), identity(eagle));
  assert.equal(identity(resolveMonsterSkillVisual({ monster: 'phongLoiUng', ability: 'charge' })), identity(eagle));
});

test('older packets can resolve exact abilities by their catalog name without changing the packet or catalog', () => {
  const monster = monsters.cuuViHo;
  const before = JSON.stringify(monster);
  const event = Object.freeze({ name: 'Mê Hồn Thuật', el: 'hoa' });
  const visual = resolveMonsterSkillVisual(event, monster);
  assert.equal(visual.abilityId, 'meHon');
  assert.equal(visual.name, event.name);
  assert.equal(visual.kind, 'charm');
  assert.equal(JSON.stringify(monster), before);
});

test('new catalog abilities fall back to mechanics and meaningful names before element and shape', () => {
  const monster = { id: 'futureSerpent', element: 'thuy', abilities: [
    { id: 'futureVenom', effects: [{ id: 'poison' }], shape: { kind: 'circle' } },
    { id: 'futureSummon', summon: { monster: 'serpent' }, shape: { kind: 'circle' } },
    { id: 'futureWeb', name: 'Tơ Nhện', shape: { kind: 'circle' } },
    { id: 'futureIce', name: 'Hàn Băng Trụ', shape: { kind: 'circle' } },
    { id: 'futureThunder', name: 'Thiên Lôi', shape: { kind: 'circle' } },
    { id: 'futureSlash', name: 'Kiếm Khí', shape: { kind: 'line' } },
  ] };
  const expected = ['venom', 'summon', 'web', 'frost', 'lightning', 'blade'];
  monster.abilities.forEach((ability, index) => {
    assert.equal(resolveMonsterSkillVisual({ ability: ability.id }, monster).kind, expected[index]);
  });
  assert.equal(resolveMonsterSkillVisual({ ability: 'unknown', el: 'thuy', shape: { kind: 'line' } }).kind, 'water');
  assert.equal(resolveMonsterSkillVisual({ ability: { id: 'unknown', effects: { poison: {} } }, el: 'hoa' }).kind, 'venom');
});

test('non-cast events do not create a monster skill effect', () => {
  for (const event of [null, undefined, '', {}, { el: 'hoa' }]) {
    assert.equal(resolveMonsterSkillVisual(event), null);
  }
});
