import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { clientAssetInventory, validAssetBytes } from '../../scripts/sync-client-assets.mjs';

const webRoot = fileURLToPath(new URL('../', import.meta.url));

test('runtime asset inventory is installed and every motion JSON is valid', async () => {
  const { urls, inventoryOnly, optionalUnavailable } = await clientAssetInventory();
  const missing = await Promise.all(urls.map(async (url) => {
    const path = resolve(webRoot, `.${url.pathname}`);
    try { await access(path); return null; } catch { return url; }
  }));
  assert.deepEqual(missing.filter(Boolean).map((url) => url.pathname), []);

  const jsonUrls = urls.filter((url) => url.pathname.endsWith('.json'));
  assert.ok(jsonUrls.some((url) => url.pathname === '/assets/head/bangTam-nam.json'));
  for (const url of jsonUrls) {
    const bytes = await readFile(resolve(webRoot, `.${url.pathname}`));
    assert.ok(validAssetBytes(url.pathname, bytes), `${url.pathname} has the expected runtime JSON shape`);
  }

  assert.deepEqual(inventoryOnly.map((url) => url.pathname), [
    '/assets/art/ev-paper-bachquy-land.webp',
    '/assets/art/ev-paper-bachquy.webp',
  ]);
  assert.ok(optionalUnavailable.every((url) => url.pathname.startsWith('/assets/head/fit-yChienCo-')),
    'any additional unavailable motion family needs investigation');
});
