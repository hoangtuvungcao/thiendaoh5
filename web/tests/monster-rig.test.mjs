import assert from 'node:assert/strict';
import test from 'node:test';
import { MONSTER_CLIPS, getMonsterRig, createMonsterDeformer } from '../src/game/engine/monsterRig.js';

const creatures = ['huyetLang', 'daTru', 'hoMi', 'linhTho', 'docCoc', 'thachHau',
  'thachHauVuong', 'thuYeu', 'phongUng', 'hoangPhong', 'coMauNuVuong',
  'huyetNguyetMaTon', 'huyetMang', 'huKhongNgu', 'thietGiapTrung', 'loiLinh', 'yeuVuongTranMon'];

test('creature anatomy follows the source art while stationary structures stay outside the rig', () => {
  const parts = id => getMonsterRig(`mob/${id}`).parts.map(part => part.kind);
  assert.equal(parts('huyetLang').filter(kind => kind === 'leg').length, 4);
  assert(parts('linhTho').includes('ear'));
  assert(parts('hoangPhong').includes('wing'));
  assert(parts('huKhongNgu').includes('fin'));
  assert(!parts('huyetNguyetMaTon').includes('leg'));
  assert.equal(parts('loiLinh').length, 0);
  assert.equal(getMonsterRig('mob/rareWolf', { art: 'huyetLang', boss: true }).type, 'quadruped');
  for (const key of ['char/kiem', 'prop/tree1', 'mob/tinhTru', 'mob/tinhToa', 'mob/siegeGate', 'mob/tieuXa', 'mob/cart-crack']) {
    assert.equal(getMonsterRig(key), null, key);
  }
  for (const definition of [{ cart: true }, { ward: true }, { siege: 'pillar' }]) {
    assert.equal(getMonsterRig('mob/unknown', definition), null);
  }
});

test('walking alternates the wolf paws locally instead of translating its whole image', () => {
  const rig = getMonsterRig('mob/huyetLang');
  const paws = rig.parts.filter(part => part.kind === 'leg');
  const offsets = progress => {
    const deform = createMonsterDeformer(rig, 'walk', progress);
    return paws.map(paw => deform(...paw.tip).map((value, index) => value - paw.tip[index]));
  };
  const first = offsets(0.25), second = offsets(0.75);
  for (let index = 0; index < paws.length; index++) {
    assert(first[index][0] * second[index][0] < 0, 'each paw reverses its own swing');
    assert(Math.abs(first[index][0] - second[index][0]) > 0.05, 'the local step is visible');
  }
  assert(first[0][0] * first[1][0] < 0, 'neighboring paws move in opposing directions');
  const idle = createMonsterDeformer(rig, 'idle', 0.25);
  assert.deepEqual(idle(...paws[2].tip), paws[2].tip, 'standing paws do not march in place');
});

test('idle and walking poses loop continuously and strikes return to their starting pose', () => {
  for (const id of creatures) for (const clip of ['idle', 'walk', 'attack', 'hurt']) {
    const rig = getMonsterRig(`mob/${id}`);
    const start = createMonsterDeformer(rig, clip, 0), end = createMonsterDeformer(rig, clip, 1);
    for (let y = 0; y <= 10; y++) for (let x = 0; x <= 10; x++) {
      const a = start(x / 10, y / 10), b = end(x / 10, y / 10);
      assert(Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-12, `${id}/${clip} jumps at the loop boundary`);
    }
  }
});

test('all creature clips retain finite bounded paint coordinates and the standing foot anchor', () => {
  for (const id of creatures) for (const [clip, { frames }] of Object.entries(MONSTER_CLIPS)) {
    const rig = getMonsterRig(`mob/${id}`);
    for (let frame = 0; frame < frames; frame++) {
      const deform = createMonsterDeformer(rig, clip, frame / (frames - 1));
      for (let y = 0; y <= 12; y++) for (let x = 0; x <= 12; x++) {
        const u = x / 12, v = y / 12, point = deform(u, v);
        assert(point.every(value => Number.isFinite(value) && value >= 0 && value <= 1), `${id}/${clip} clips outside its frame`);
        assert(Math.abs(point[0] - u) <= 0.0850001 && Math.abs(point[1] - v) <= 0.0750001);
      }
      if (clip === 'idle' && !rig.robe && !rig.energy && !rig.parts.some(part => part.kind === 'wing' || part.kind === 'fin')) {
        const foot = deform(0.5, 1);
        assert(Math.abs(foot[1] - 1) < 0.001, `${id} drifts away from its foot origin`);
      }
    }
  }
});
