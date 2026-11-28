#!/usr/bin/env node
// Save an untruncated test log and reject a pass when build inputs drift.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sourceManifest } from './fingerprint-final-capacity.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const [game, label = 'current'] = process.argv.slice(2);
assert(['thiendaoh5', 'tutienpixel'].includes(game));
assert(/^[a-zA-Z0-9-]+$/.test(label));
const directory = path.join(root, 'artifacts/capacity/2026-11-29');
await mkdir(directory, { recursive: true });
const startedAt = new Date().toISOString();
const prefix = path.join(directory, `${game}-${label}-final-${startedAt.replace(/[:.]/g, '-')}`);
const crate = path.join(root, game);
const before = await sourceManifest(crate);
await writeFile(`${prefix}.before.json`, JSON.stringify(before, null, 2) + '\n', { flag: 'wx' });
const logPath = `${prefix}.test.log`;
const log = createWriteStream(logPath, { flags: 'wx' });
const args = ['test', '--all-targets', '--locked', '--jobs', '1', '--', '--test-threads=4'];
const env = { ...process.env, RUST_TEST_THREADS: '4', CARGO_TARGET_DIR: path.join(root, 'tutienpixel/target') };
for (const key of ['DATABASE_URL', 'THIENDAOH5_TEST_DATABASE_URL', 'GAME2_TEST_DATABASE_URL', 'PIXEL_TEST_DATABASE_URL']) delete env[key];
console.log(JSON.stringify({ game, startedAt, beforeSha256: before.sha256, inputFiles: before.entries.length, logPath }));
const outcome = await new Promise((resolve, reject) => {
  const child = spawn('cargo', args, { cwd: crate, env, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', data => log.write(data));
  child.stderr.on('data', data => log.write(data));
  child.on('error', reject);
  child.on('close', (exitCode, signal) => resolve({ exitCode, signal }));
});
await new Promise((resolve, reject) => { log.on('error', reject); log.end(resolve); });
const after = await sourceManifest(crate);
await writeFile(`${prefix}.after.json`, JSON.stringify(after, null, 2) + '\n', { flag: 'wx' });
const result = { game, startedAt, finishedAt: new Date().toISOString(), ...outcome, sourceStable: before.sha256 === after.sha256, beforeSha256: before.sha256, afterSha256: after.sha256, inputFiles: after.entries.length, command: ['cargo', ...args], logPath };
await writeFile(`${prefix}.result.json`, JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(result));
if (outcome.exitCode !== 0 || !result.sourceStable) process.exitCode = 1;
