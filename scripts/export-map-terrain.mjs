#!/usr/bin/env node
// Export the client's collision rules; do not maintain a second map generator.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { t as definitions, st as generateTerrain, ft as tileBlocked } from '../web/src/game/data/maps.js';

const output = new URL('../src/map_terrain.generated.json', import.meta.url);
const geometryKeys = ['w', 'h', 'seed', 'biome', 'openEdge', 'features'];

// Match compact JSON with recursively sorted object keys. Array order is part
// of the geometry: later map features overwrite earlier features.
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]));
  }
  if (typeof value === 'number' && !Number.isFinite(value)) {
    throw new Error('Map geometry contains a non-finite number.');
  }
  return value;
}

function exportMap(id, definition) {
  const terrain = generateTerrain(definition);
  const { w, h, tiles } = terrain;
  if (!Number.isSafeInteger(w) || !Number.isSafeInteger(h) || w <= 0 || h <= 0
      || !Number.isSafeInteger(w * h) || tiles.length !== w * h) {
    throw new Error(`Invalid terrain dimensions for ${id}.`);
  }
  const geometry = Object.fromEntries(geometryKeys
    .filter((key) => Object.hasOwn(definition, key))
    .map((key) => [key, definition[key]]));
  const geometrySha256 = createHash('sha256').update(JSON.stringify(canonical(geometry))).digest('hex');
  const blocked = Buffer.alloc(Math.ceil(w * h / 8));
  // Row-major index = y * w + x. Bit 0 is the least significant bit of each
  // byte; unused high bits in the final byte remain zero. Hex is lowercase.
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const index = y * w + x;
      if (tileBlocked(terrain, x, y)) blocked[index >> 3] |= 1 << (index & 7);
    }
  }
  return { w, h, geometrySha256, blockedBits: blocked.toString('hex') };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length === 1 && args[0] !== '--check')) {
    throw new Error('Usage: node scripts/export-map-terrain.mjs [--check]');
  }
  const entries = Object.entries(definitions).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  if (entries.length === 0) throw new Error('The client exported no map definitions.');
  const rows = entries.map(([id, definition]) => `    ${JSON.stringify(id)}:${JSON.stringify(exportMap(id, definition))}`);
  const generated = `{\n  "version":1,\n  "maps":{\n${rows.join(',\n')}\n  }\n}\n`;
  const current = await readFile(output, 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (current === generated) return;
  if (args[0] === '--check') {
    throw new Error('Map terrain is stale: run node scripts/export-map-terrain.mjs.');
  }
  await writeFile(output, generated);
}

main().catch((error) => {
  process.stderr.write(`${fileURLToPath(new URL('.', import.meta.url))}export-map-terrain.mjs: ${error.message}\n`);
  process.exitCode = 1;
});
