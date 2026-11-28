#!/usr/bin/env node
// Advance a single stable full gate through isolated SQL tests and release.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sourceManifest } from './fingerprint-final-capacity.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const [game, label] = process.argv.slice(2);
assert(['thiendaoh5', 'tutienpixel'].includes(game));
assert(/^[a-zA-Z0-9-]+$/.test(label));
const directory = path.join(root, 'artifacts/capacity/2026-11-29');
const crate = path.join(root, game), deadline = Date.now() + 35 * 60_000;
let gate;
while (Date.now() < deadline) {
  const names = (await readdir(directory)).filter(name => name.startsWith(`${game}-${label}-final-`) && name.endsWith('.result.json')).sort();
  if (names.length) { gate = JSON.parse(await readFile(path.join(directory, names.at(-1)))); break; }
  await new Promise(resolve => setTimeout(resolve, 1500));
}
assert(gate?.exitCode === 0 && gate.sourceStable, 'The selected full gate must pass on stable inputs.');
const before = await sourceManifest(crate);
assert.equal(before.sha256, gate.afterSha256, 'Inputs changed after the selected full gate.');
const startedAt = new Date().toISOString();
const prefix = path.join(directory, `${game}-current-postgres-${startedAt.replace(/[:.]/g, '-')}`);
await writeFile(`${prefix}.before.json`, JSON.stringify(before, null, 2) + '\n', { flag: 'wx' });
const logPath = `${prefix}.test.log`, log = createWriteStream(logPath, { flags: 'wx' });
const command = ['make', game === 'thiendaoh5' ? 'test-postgres-import' : 'test-postgres'];
const env = { ...process.env, CARGO_TARGET_DIR: path.join(root, 'tutienpixel/target'), CARGO_BUILD_JOBS: '1', RUST_TEST_THREADS: '4' };
for (const key of ['DATABASE_URL', 'GAME2_TEST_DATABASE_URL', 'THIENDAOH5_TEST_DATABASE_URL', 'PIXEL_TEST_DATABASE_URL']) delete env[key];
console.log(JSON.stringify({ event: `${game}-current-postgres-start`, startedAt, logPath }));
const exitCode = await new Promise((resolve, reject) => {
  const child = spawn(command[0], command.slice(1), { cwd: crate, env, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', data => log.write(data));
  child.stderr.on('data', data => log.write(data));
  child.on('error', reject); child.on('close', resolve);
});
await new Promise((resolve, reject) => { log.on('error', reject); log.end(resolve); });
const after = await sourceManifest(crate);
await writeFile(`${prefix}.after.json`, JSON.stringify(after, null, 2) + '\n', { flag: 'wx' });
const result = { game, startedAt, finishedAt: new Date().toISOString(), command, exitCode, sourceStable: before.sha256 === after.sha256, beforeSha256: before.sha256, afterSha256: after.sha256, inputFiles: after.entries.length, logPath };
await writeFile(`${prefix}.result.json`, JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(result));
assert(exitCode === 0 && result.sourceStable, 'The isolated PostgreSQL gate must pass on unchanged inputs.');
const releaseCode = await new Promise((resolve, reject) => {
  const child = spawn(process.execPath, ['thiendaoh5/scripts/dual-capacity/build-final-capacity.mjs', game, directory], { cwd: root, env, stdio: 'inherit' });
  child.on('error', reject); child.on('close', resolve);
});
process.exitCode = releaseCode ?? 1;
