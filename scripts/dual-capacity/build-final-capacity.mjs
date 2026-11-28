#!/usr/bin/env node
// Preserve release provenance; never label a drifting source build final.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { copyFile, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sourceManifest } from './fingerprint-final-capacity.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const game = process.argv[2];
assert(['thiendaoh5', 'tutienpixel'].includes(game), 'Choose thiendaoh5 or tutienpixel.');
const reportDirectory = path.resolve(process.argv[3] ?? path.join(root, 'artifacts/capacity/2026-11-29'));
const crate = path.join(root, game), binary = `${game}-server`;
await mkdir(reportDirectory, { recursive: true });
const sha256 = value => createHash('sha256').update(value).digest('hex');
const inputs = () => sourceManifest(crate);
const startedAt = new Date().toISOString(), before = await inputs();
const suffix = startedAt.replace(/[:.]/g, '-');
const prefix = path.join(reportDirectory, `${game}-release-${suffix}`);
await writeFile(`${prefix}.before.json`, JSON.stringify(before, null, 2) + '\n');
const logPath = `${prefix}.build.log`, stream = createWriteStream(logPath, { flags: 'wx', mode: 0o644 });
const targetDirectory = process.env.CARGO_TARGET_DIR ? path.resolve(crate, process.env.CARGO_TARGET_DIR) : path.join(crate, 'target');
const command = ['build', '--release', '--locked', '--bin', binary, '--jobs', '1'];
const outcome = await new Promise((resolve, reject) => {
  const child = spawn('cargo', command, { cwd: crate, env: process.env, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', data => stream.write(data));
  child.stderr.on('data', data => stream.write(data));
  child.on('error', reject); child.on('close', (exitCode, signal) => resolve({ exitCode, signal }));
});
await new Promise((resolve, reject) => { stream.on('error', reject); stream.end(resolve); });
const after = await inputs();
await writeFile(`${prefix}.after.json`, JSON.stringify(after, null, 2) + '\n');
const result = { game, startedAt, finishedAt: new Date().toISOString(), command: ['cargo', ...command], targetDirectory, ...outcome, sourceStable: before.sha256 === after.sha256, beforeSha256: before.sha256, afterSha256: after.sha256, inputFiles: after.entries.length, logPath };
if (outcome.exitCode === 0 && result.sourceStable) {
  const freeze = await mkdtemp('/tmp/game2-final-release-');
  result.binaryPath = path.join(freeze, binary);
  await copyFile(path.join(targetDirectory, 'release', binary), result.binaryPath);
  result.binarySha256 = sha256(await readFile(result.binaryPath));
}
await writeFile(`${prefix}.result.json`, JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
if (outcome.exitCode !== 0 || !result.sourceStable) process.exitCode = 1;
