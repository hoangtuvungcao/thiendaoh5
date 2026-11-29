import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import test from 'node:test';
import { screenArtBootstrap, screenArtInventory } from '../tooling/screen-art-plugin.mjs';
import { loginSects, resolveScreenArtKey, selectScreenArt } from '../src/game/shared/screenArt.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const keys = screenArtInventory(root);
const available = new Set(keys);
globalThis.__TKL_SCREEN_ART__ = keys;

function assertExistingUrl(url) {
  assert.ok(url.startsWith('/assets/'), url);
  assert.ok(existsSync(new URL(`..${url}`, import.meta.url)), `screen art must exist: ${url}`);
}

test('all faction login/load art exists for desktop, portrait, landscape and lite screens', () => {
  for (const sect of loginSects) {
    for (const screen of ['out', 'load']) {
      for (const [w, h] of [[1440, 900], [1920, 1080], [390, 844], [900, 390], [800, 1280]]) {
        for (const lite of [false, true]) assertExistingUrl(selectScreenArt(`art/${screen}-${sect}`, w, h, lite, available).url);
      }
    }
  }
});

test('missing faction variants retain their own existing artwork before a generic fallback', () => {
  const partial = new Set(['art/out-tinhLien-land', 'art/out-nguThi-land', 'art/out-miAnh', 'art/load-thanhTruc', 'art/login-m']);
  assert.equal(resolveScreenArtKey('art/out-tinhLien', partial), 'art/out-tinhLien-land');
  assert.equal(resolveScreenArtKey('art/out-nguThi', partial), 'art/out-nguThi-land');
  assert.equal(resolveScreenArtKey('art/out-miAnh-m.s', partial), 'art/out-miAnh');
  assert.equal(resolveScreenArtKey('art/load-thanhTruc-m.s', partial), 'art/load-thanhTruc');
  assert.equal(resolveScreenArtKey('art/login', partial), 'art/login-m');
  assert.equal(resolveScreenArtKey('icon/coin', partial), 'icon/coin');
});

test('inline bootstrap and runtime selectors agree and never advertise nonexistent lightweight files', () => {
  const context = { window: {} };
  vm.runInNewContext(screenArtBootstrap(keys), context);
  for (const base of ['art/login', ...loginSects.map((sect) => `art/out-${sect}`)]) {
    for (const [w, h] of [[1440, 900], [390, 844], [900, 390]]) {
      const result = context.window.__screenArt(base, w, h, true);
      assertExistingUrl(result.url);
      assert.equal(result.url, selectScreenArt(base, w, h, true, available).url);
    }
  }
});

test('every legacy art index resolves login and lightweight art to a real file', async () => {
  for (const file of ['artIndex.js', 'artIndex.kd.js', 'artIndex.v2.js', 'artIndex.v3.js', 'artIndex.v4.js']) {
    const art = await import(`../src/game/data/${file}`);
    for (const key of ['art/login', ...loginSects.flatMap((sect) => [`art/out-${sect}`, `art/load-${sect}`])]) {
      for (const suffix of ['', '-m', '-land', '.s', '-m.s', '-land.s']) assertExistingUrl(art.n(`${key}${suffix}`));
    }
  }
});
