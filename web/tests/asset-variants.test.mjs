import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { assetVariantInventory, headMotionInventory, screenArtInventory } from '../tooling/screen-art-plugin.mjs';
import { constrainArtVariants, constrainHeadMotion } from '../src/game/shared/assetVariants.js';

test('sprite optimizations require existing images and complete atlas pairs', () => {
  const small = new Set(['full', 'sheet', 'atlas', 'mobile', 'incomplete']);
  const atlas = new Set(['atlas', 'mobile', 'incomplete']);
  const large = new Set(['full', 'sheet']);
  constrainArtVariants(small, atlas, large, [
    'sheet.s.webp', 'sheet.big.webp',
    'atlas.s.webp', 'atlas.a.webp', 'atlas.a.json',
    'mobile.s.webp', 'mobile.a.webp', 'mobile.a.json', 'mobile.as.webp', 'mobile.as.json',
    'incomplete.s.webp', 'incomplete.a.webp',
  ]);
  assert.deepEqual([...small], ['sheet', 'mobile', 'incomplete']);
  assert.deepEqual([...atlas], ['atlas', 'mobile']);
  assert.deepEqual([...large], ['sheet']);
});

test('head tracking uses installed motion data and retains the ordinary sprite path otherwise', () => {
  const heads = new Set(['bangTam-nam', 'fit-yChienCo-nam']);
  constrainHeadMotion(heads, ['bangTam-nam']);
  assert.deepEqual([...heads], ['bangTam-nam']);
});

test('every client index requests only installed sprite variants', async () => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const variants = assetVariantInventory(root);
  const available = new Set(variants);
  globalThis.__TKL_SCREEN_ART__ = screenArtInventory(root);
  globalThis.__TKL_ASSET_VARIANTS__ = variants;
  const heads = new Set(headMotionInventory(root));
  globalThis.__TKL_HEAD_MOTION__ = [...heads];
  for (const file of ['artIndex.js', 'artIndex.kd.js', 'artIndex.v2.js', 'artIndex.v3.js', 'artIndex.v4.js']) {
    const art = await import(`../src/game/data/${file}`);
    for (const key of art.b) {
      assert.ok(available.has(`${key}.s.webp`), `${file}: ${key}.s`);
      if (art.v.has(key)) {
        assert.ok(available.has(`${key}.as.webp`), `${file}: ${key}.as image`);
        assert.ok(available.has(`${key}.as.json`), `${file}: ${key}.as atlas`);
      }
    }
    for (const key of art.v) {
      assert.ok(available.has(`${key}.a.webp`), `${file}: ${key}.a image`);
      assert.ok(available.has(`${key}.a.json`), `${file}: ${key}.a atlas`);
    }
    for (const key of art._) {
      if (art.c(key)) assert.ok(available.has(`${key}.big.webp`), `${file}: ${key}.big`);
    }
    for (const key of art.y) assert.ok(heads.has(key), `${file}: head/${key}.json`);
  }
});
