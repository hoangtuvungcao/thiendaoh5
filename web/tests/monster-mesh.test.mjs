import assert from 'node:assert/strict';
import test from 'node:test';
import { createMonsterMesh } from '../src/game/engine/monsterMesh.js';
import { MONSTER_CLIPS, createMonsterDeformer, getMonsterRig } from '../src/game/engine/monsterRig.js';

function areaRatios(mesh, width, height) {
  const { vertices, columns, rows } = mesh;
  const sourceArea = width / columns * height / rows;
  const determinant = (a, b, c) => ((b[0] - a[0]) * (c[1] - a[1]) -
    (b[1] - a[1]) * (c[0] - a[0])) / sourceArea;
  const ratios = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const index = row * (columns + 1) + column;
      const a = vertices[index], b = vertices[index + 1];
      const c = vertices[index + columns + 1], d = vertices[index + columns + 2];
      ratios.push(determinant(a, b, d), determinant(a, d, c));
    }
  }
  return ratios;
}

test('identity mesh keeps full gain, exact source coordinates and small dimensions', () => {
  for (const [width, height] of [[160, 160], [256, 128], [1, 1], [4, 7]]) {
    const mesh = createMonsterMesh(width, height, (u, v) => [u, v]);
    assert.equal(mesh.gain, 1);
    assert.equal(mesh.columns, Math.min(12, width));
    assert.equal(mesh.rows, Math.min(16, height));
    for (const [x, y, sx, sy] of mesh.vertices) assert.deepEqual([x, y], [sx, sy]);
    assert.ok(areaRatios(mesh, width, height).every(ratio => Math.abs(ratio - 1) < 1e-12));
  }
});

test('folded poses shrink once-sampled displacement without moving the source footprint', () => {
  let samples = 0;
  const width = 160, height = 96;
  const mesh = createMonsterMesh(width, height, (u, v) => {
    samples++;
    return [u + Math.sin(u * Math.PI * 8) * 0.25, v + Math.sin(v * Math.PI * 6) * 0.15];
  });
  assert.equal(samples, (mesh.columns + 1) * (mesh.rows + 1));
  assert.ok(mesh.gain > 0 && mesh.gain < 1);
  assert.ok(areaRatios(mesh, width, height).every(ratio => ratio >= 0.12 - 1e-12));
  for (const [x, y, sx, sy] of mesh.vertices) {
    const expectedX = sx + Math.sin(sx / width * Math.PI * 8) * 0.25 * width * mesh.gain;
    const expectedY = sy + Math.sin(sy / height * Math.PI * 6) * 0.15 * height * mesh.gain;
    assert.ok(Math.abs(x - expectedX) < 1e-12);
    assert.ok(Math.abs(y - expectedY) < 1e-12);
  }
});

test('every generated clip keeps positive triangle area across all creature anatomies', () => {
  const ids = ['yeuVuongTranMon', 'huyetLang', 'daTru', 'hoMi', 'linhTho', 'docCoc',
    'thachHau', 'thachHauVuong', 'thuYeu', 'phongUng', 'hoangPhong', 'coMauNuVuong',
    'cuuUMinhVuong', 'huyetMang', 'huKhongKinhVuong', 'thietGiapTrung', 'loiLinh'];
  const types = new Set();
  let limited = 0;
  for (const id of ids) {
    const rig = getMonsterRig(`mob/${id}`, { boss: /Vuong|Mon/.test(id) });
    types.add(rig.type);
    for (const [clip, { frames }] of Object.entries(MONSTER_CLIPS)) {
      const loop = clip === 'idle' || clip === 'walk';
      for (let frame = 0; frame < frames; frame++) {
        const progress = frame / (loop ? frames : frames - 1);
        const mesh = createMonsterMesh(160, 160, createMonsterDeformer(rig, clip, progress));
        if (mesh.gain < 1) limited++;
        assert.ok(mesh.gain > 0 && mesh.gain <= 1, `${id}/${clip}/${frame}: gain`);
        assert.ok(areaRatios(mesh, 160, 160).every(ratio => ratio >= 0.12 - 1e-12),
          `${id}/${clip}/${frame}: folded triangle`);
      }
    }
  }
  assert.equal(types.size, 17, 'all anatomy profiles are covered');
  assert.ok(limited > 0, 'extreme source poses exercise the safety limiter');
});
