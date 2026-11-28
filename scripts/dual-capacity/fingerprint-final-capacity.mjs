#!/usr/bin/env node
// Record hashes only: never copy runtime assets or include input file contents.
import { createHash } from 'node:crypto';
import { constants, createReadStream } from 'node:fs';
import { lstat, mkdir, readFile, readdir, realpath, writeFile } from 'node:fs/promises';
import { isBuiltin } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const games = ['thiendaoh5', 'tutienpixel'];
const hash = value => createHash('sha256').update(value).digest('hex');
const digestPattern = /^[a-f0-9]{64}$/;
const buildCandidates = ['Cargo.toml', 'Cargo.lock', 'database.sql', 'data/vetnut_public.json', 'build.rs', '.cargo/config', '.cargo/config.toml', 'rust-toolchain', 'rust-toolchain.toml'];
const harnessNames = ['build-final-capacity.mjs', 'capacity-final-lab.mjs', 'probe-dual-final-capacity.mjs', 'capacity-final-route.mjs', 'fingerprint-final-capacity.mjs'];
const harnessDirectories = ['scripts', 'thiendaoh5/scripts/dual-capacity'];
export const OWN_HARNESS_DIRECTORY = path.relative(root, path.dirname(fileURLToPath(import.meta.url))).split(path.sep).join('/');
export const HARNESS_ENTRYPOINTS = Object.freeze(harnessDirectories.flatMap(directory => harnessNames.map(name => `${directory}/${name}`)).sort());
const h5FixturePolicy = {
  kind: 'h5-ws-test-fixture-only-v1', file: 'src/ws.rs', inputFiles: 134,
  builtSourceSha256: 'f8496f1caca0b9358fbeee0088e63fe72af937887266b421ab2c73dc11c3681d',
  currentSourceSha256: 'd09d93af416299e1fba0ab93c1d1d67ed37a2754c4fefad678089c7aab23f45a',
  builtFileSha256: '64d2ae4bd73f65317842931f9f7693c47e3fb38f62bc78b578759e1a436a1044',
  currentFileSha256: '00ac427c18c43e42dba80a67dfce761cc81d7b0aee6b8bbb1dd2409a78a8a86e',
  originalManifestFileSha256: '15687949718b7edf36da9fec6531bb01352a432facc6b2495b008391784ea981',
  moduleStart: '#[cfg(test)]\nmod tests {',
  moduleEnd: '\n}\n\n/// Resolve each timed hit through the same durable event rules as a skill.\nfn tick_monster_effects(',
};
const h5ReverseTransforms = [
  { match: '            // Keep this synthetic combat sheet stable: first-time sword\n            // initialization otherwise recalculates the real starter stats.\n            ch["_swordMounted"] = json!(false);\n            ch["_regenAt"] = json!(now);\n            ch["hp"] = json!(500);\n            ch["mp"] = json!(100);\n', replacement: '' },
  { match: 'assert!((92..=108).contains(&lost), "telegraph health loss: {lost}");', replacement: 'assert!((92..=108).contains(&lost));' },
];

class FingerprintError extends Error {
  constructor(code, file) { super(code); this.code = code; this.file = file; }
}
function requireValue(condition, code, file) {
  if (!condition) throw new FingerprintError(code, file);
}
function errorRecord(error, file) {
  return { code: error instanceof FingerprintError ? error.code : 'IO_ERROR', ...(error?.file || file ? { path: error?.file || file } : {}), ...(typeof error?.code === 'string' && /^(ENOENT|EACCES|EPERM|ELOOP|EISDIR|ENOTDIR|EEXIST)$/.test(error.code) ? { errno: error.code } : {}) };
}
function inside(directory, file) {
  const relative = path.relative(directory, file);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}
function label(workspaceRoot, file) {
  return inside(workspaceRoot, file) ? path.relative(workspaceRoot, file) : file;
}
async function regularFile(file) {
  const info = await lstat(file, { bigint: true });
  requireValue(!info.isSymbolicLink() && info.isFile(), 'NOT_A_REGULAR_FILE', file);
  requireValue(await realpath(file) === path.resolve(file), 'SYMLINK_INPUT', file);
  return info;
}
function sameStat(a, b) {
  return ['dev', 'ino', 'size', 'mtimeNs', 'ctimeNs'].every(key => a[key] === b[key]);
}
export async function hashFile(file) {
  const before = await regularFile(file), digest = createHash('sha256');
  for await (const chunk of createReadStream(file, { flags: constants.O_RDONLY | constants.O_NOFOLLOW })) digest.update(chunk);
  const after = await regularFile(file);
  requireValue(sameStat(before, after), 'FILE_CHANGED_DURING_CAPTURE', file);
  return digest.digest('hex');
}
async function files(directory) {
  const info = await lstat(directory);
  requireValue(!info.isSymbolicLink() && info.isDirectory(), 'NOT_A_DIRECTORY', directory);
  const entries = await readdir(directory, { withFileTypes: true }), result = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const file = path.join(directory, entry.name);
    requireValue(!entry.isSymbolicLink(), 'SYMLINK_INPUT', file);
    if (entry.isDirectory()) result.push(...await files(file));
    else if (entry.isFile()) result.push(file);
    else throw new FingerprintError('UNSUPPORTED_FILE_TYPE', file);
  }
  return result;
}
async function manifest(fileList, base) {
  const result = [];
  for (const file of [...new Set(fileList)].sort()) result.push({ path: path.relative(base, file), sha256: await hashFile(file) });
  return result;
}
async function buildFiles(crate) {
  const list = await files(path.join(crate, 'src'));
  for (const name of buildCandidates) {
    const file = path.join(crate, name);
    try {
      const info = await lstat(file);
      requireValue(!info.isSymbolicLink(), 'SYMLINK_INPUT', file);
      if (info.isFile()) list.push(file);
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  // Literal compile-time includes may live outside src/ (for example the
  // Pixel rift catalog and client-contract fixtures). Track them recursively.
  const pending = list.filter(file => file.endsWith('.rs')), visited = new Set();
  while (pending.length) {
    const file = pending.pop();
    if (visited.has(file)) continue;
    visited.add(file);
    await regularFile(file);
    const source = await readFile(file, 'utf8');
    const macros = /\b(include(?:_str|_bytes)?)!\s*\(\s*/g;
    for (const match of source.matchAll(macros)) {
      const argument = source.slice(match.index + match[0].length);
      const quoted = /^"([^"\\\r\n]+)"\s*,?\s*\)/.exec(argument);
      const raw = quoted ? null : /^r(#{0,16})"([\s\S]*?)"\1\s*,?\s*\)/.exec(argument);
      requireValue(quoted || raw, 'UNSUPPORTED_BUILD_INCLUDE', file);
      const dependency = path.resolve(path.dirname(file), quoted ? quoted[1] : raw[2]);
      requireValue(inside(crate, dependency), 'BUILD_INCLUDE_ESCAPES_CRATE', file);
      await regularFile(dependency);
      list.push(dependency);
      if (match[1] === 'include') pending.push(dependency);
    }
  }
  return [...new Set(list)].sort();
}
export async function sourceManifest(crate) {
  const before = await buildFiles(crate), entries = await manifest(before, crate);
  requireValue(JSON.stringify(before) === JSON.stringify(await buildFiles(crate)), 'SOURCE_FILE_SET_CHANGED', crate);
  // Keep property order, path spelling and sorting identical to build-final-capacity.mjs.
  return { sha256: hash(JSON.stringify(entries)), entries };
}
async function readJson(file, code) {
  const info = await regularFile(file);
  requireValue(info.size <= 32n * 1024n * 1024n, 'JSON_INPUT_TOO_LARGE', file);
  const sha256 = await hashFile(file), bytes = await readFile(file);
  requireValue(hash(bytes) === sha256, 'FILE_CHANGED_DURING_CAPTURE', file);
  try { return { value: JSON.parse(bytes.toString('utf8')), sha256 }; }
  catch { throw new FingerprintError(code, file); }
}
async function releaseRecord(file, game) {
  const { value, sha256 } = await readJson(file, 'INVALID_RELEASE_JSON');
  requireValue(value?.game === game && value?.sourceStable === true && value?.exitCode === 0, 'RELEASE_NOT_SUCCESSFUL_AND_STABLE', file);
  requireValue(digestPattern.test(value.beforeSha256) && value.beforeSha256 === value.afterSha256, 'INVALID_RELEASE_SOURCE_HASH', file);
  requireValue(Number.isSafeInteger(value.inputFiles) && value.inputFiles > 0, 'INVALID_RELEASE_FILE_COUNT', file);
  requireValue(typeof value.binaryPath === 'string' && path.isAbsolute(value.binaryPath) && path.basename(value.binaryPath) === `${game}-server` && digestPattern.test(value.binarySha256), 'INVALID_RELEASE_BINARY_RECORD', file);
  const binarySha256 = await hashFile(value.binaryPath);
  requireValue(binarySha256 === value.binarySha256, 'FROZEN_BINARY_HASH_MISMATCH', value.binaryPath);
  return { game, path: file, sha256, sourceSha256: value.afterSha256, inputFiles: value.inputFiles, binaryPath: value.binaryPath, binarySha256 };
}

function uniqueOffset(source, text) {
  const offset = source.indexOf(text);
  requireValue(offset >= 0 && source.lastIndexOf(text) === offset, 'H5_ATTESTATION_NONUNIQUE_PATCH_OR_BOUNDARY', h5FixturePolicy.file);
  return offset;
}
// Pure reconstruction for focused tests. Capture invokes this only after the
// exact whole-file hashes and both complete source manifests have been pinned.
export function reconstructH5TestFixture(source) {
  const start = uniqueOffset(source, h5FixturePolicy.moduleStart), end = uniqueOffset(source, h5FixturePolicy.moduleEnd);
  requireValue(start < end, 'H5_ATTESTATION_INVALID_TEST_BOUNDARY', h5FixturePolicy.file);
  const edits = h5ReverseTransforms.map(transform => {
    const offset = uniqueOffset(source, transform.match);
    requireValue(offset >= start + h5FixturePolicy.moduleStart.length && offset + transform.match.length <= end, 'H5_ATTESTATION_PATCH_OUTSIDE_TEST_MODULE', h5FixturePolicy.file);
    return { ...transform, offset };
  });
  let reconstructed = source;
  for (const edit of [...edits].sort((a, b) => b.offset - a.offset)) reconstructed = reconstructed.slice(0, edit.offset) + edit.replacement + reconstructed.slice(edit.offset + edit.match.length);
  const reconstructedEnd = uniqueOffset(reconstructed, h5FixturePolicy.moduleEnd);
  requireValue(source.slice(0, start) === reconstructed.slice(0, start) && source.slice(end) === reconstructed.slice(reconstructedEnd), 'H5_ATTESTATION_PRODUCTION_TEXT_CHANGED', h5FixturePolicy.file);
  return { reconstructed, proof: {
    file: h5FixturePolicy.file, builtSha256: h5FixturePolicy.builtFileSha256, currentSha256: h5FixturePolicy.currentFileSha256,
    reconstructedSha256: hash(reconstructed),
    module: { startMarker: h5FixturePolicy.moduleStart, endMarker: h5FixturePolicy.moduleEnd, startByte: Buffer.byteLength(source.slice(0, start)), endByte: Buffer.byteLength(source.slice(0, end)) },
    reverseTransforms: edits.map(edit => ({ match: edit.match, replacement: edit.replacement, startByte: Buffer.byteLength(source.slice(0, edit.offset)), endByte: Buffer.byteLength(source.slice(0, edit.offset + edit.match.length)) })),
  } };
}
function requireCanonicalManifest(manifest, expectedSha256) {
  requireValue(manifest?.sha256 === expectedSha256 && Array.isArray(manifest.entries) && manifest.entries.length === h5FixturePolicy.inputFiles, 'H5_ATTESTATION_INVALID_SOURCE_MANIFEST');
  requireValue(manifest.entries.every(entry => typeof entry.path === 'string' && digestPattern.test(entry.sha256)) && hash(JSON.stringify(manifest.entries)) === expectedSha256, 'H5_ATTESTATION_INVALID_SOURCE_MANIFEST');
  const names = manifest.entries.map(entry => entry.path);
  requireValue(new Set(names).size === names.length && JSON.stringify(names) === JSON.stringify([...names].sort()), 'H5_ATTESTATION_INVALID_SOURCE_MANIFEST');
}
async function h5AttestationDocument(workspaceRoot, release, source) {
  requireValue(release.game === 'thiendaoh5' && release.sourceSha256 === h5FixturePolicy.builtSourceSha256 && release.inputFiles === h5FixturePolicy.inputFiles, 'H5_ATTESTATION_RELEASE_NOT_PINNED');
  requireCanonicalManifest(source, h5FixturePolicy.currentSourceSha256);
  requireValue(release.path.endsWith('.result.json'), 'H5_ATTESTATION_INVALID_RELEASE_PATH', release.path);
  const manifestPath = release.path.replace(/\.result\.json$/, '.after.json');
  const original = await readJson(manifestPath, 'H5_ATTESTATION_INVALID_ORIGINAL_MANIFEST');
  requireValue(original.sha256 === h5FixturePolicy.originalManifestFileSha256, 'H5_ATTESTATION_ORIGINAL_MANIFEST_FILE_CHANGED', manifestPath);
  requireCanonicalManifest(original.value, h5FixturePolicy.builtSourceSha256);
  requireValue(source.entries.every((entry, index) => entry.path === original.value.entries[index].path && (entry.path === h5FixturePolicy.file ? entry.sha256 === h5FixturePolicy.currentFileSha256 && original.value.entries[index].sha256 === h5FixturePolicy.builtFileSha256 : entry.sha256 === original.value.entries[index].sha256)), 'H5_ATTESTATION_NONFIXTURE_SOURCE_DELTA');
  const file = path.join(workspaceRoot, 'thiendaoh5', h5FixturePolicy.file), before = await regularFile(file);
  requireValue(before.size <= 4n * 1024n * 1024n, 'H5_ATTESTATION_CURRENT_FILE_TOO_LARGE', file);
  const bytes = await readFile(file);
  requireValue(sameStat(before, await regularFile(file)), 'FILE_CHANGED_DURING_CAPTURE', file);
  requireValue(hash(bytes) === h5FixturePolicy.currentFileSha256, 'H5_ATTESTATION_CURRENT_FILE_NOT_PINNED', file);
  const { proof } = reconstructH5TestFixture(bytes.toString('utf8'));
  requireValue(proof.reconstructedSha256 === h5FixturePolicy.builtFileSha256, 'H5_ATTESTATION_RECONSTRUCTION_HASH_MISMATCH', file);
  return { schemaVersion: 1, kind: h5FixturePolicy.kind, game: 'thiendaoh5',
    originalReleaseResult: { path: release.path, sha256: release.sha256 },
    originalAfterManifest: { path: manifestPath, sha256: original.sha256 },
    builtSourceManifest: original.value, currentSourceManifest: source, proof,
  };
}
export async function createH5TestAttestation({ releaseResultPath, workspaceRoot = root }) {
  workspaceRoot = await realpath(path.resolve(workspaceRoot));
  const release = await releaseRecord(path.resolve(releaseResultPath), 'thiendaoh5');
  return h5AttestationDocument(workspaceRoot, release, await sourceManifest(path.join(workspaceRoot, 'thiendaoh5')));
}
async function checkH5TestAttestation(workspaceRoot, sidecarPath, release, source) {
  const saved = await readJson(sidecarPath, 'H5_ATTESTATION_INVALID_SIDECAR_JSON');
  const expected = await h5AttestationDocument(workspaceRoot, release, source);
  requireValue(JSON.stringify(saved.value) === JSON.stringify(expected), 'H5_ATTESTATION_SIDECAR_DOES_NOT_MATCH_EXACT_PROOF', sidecarPath);
  return { path: sidecarPath, sha256: saved.sha256, kind: expected.kind, originalReleaseResult: expected.originalReleaseResult, originalAfterManifest: expected.originalAfterManifest,
    builtSourceSha256: expected.builtSourceManifest.sha256, currentSourceSha256: expected.currentSourceManifest.sha256,
    file: expected.proof.file, builtFileSha256: expected.proof.builtSha256, currentFileSha256: expected.proof.currentSha256, reconstructedSha256: expected.proof.reconstructedSha256,
    proofSha256: hash(JSON.stringify(expected.proof)),
  };
}
export async function verifyH5TestAttestation({ sidecarPath, releaseResultPath, workspaceRoot = root }) {
  workspaceRoot = await realpath(path.resolve(workspaceRoot));
  const release = await releaseRecord(path.resolve(releaseResultPath), 'thiendaoh5');
  return checkH5TestAttestation(workspaceRoot, path.resolve(sidecarPath), release, await sourceManifest(path.join(workspaceRoot, 'thiendaoh5')));
}

// A small lexer reads dependency declarations without evaluating any driver code.
// It skips comments, strings, regular expressions and template text; expressions
// within templates are still scanned. Computed dynamic imports fail closed.
function moduleTokens(source, file) {
  const result = [];
  let i = 0;
  const regexAfter = new Set(['(', '[', '{', '=', ':', ',', ';', '!', '?', '&', '|', '+', '-', '*', '%', '^', '~', '<', '>', 'return', 'throw', 'case', 'yield', 'await', 'else', 'do']);
  function scan(untilBrace = false) {
    let depth = 0;
    while (i < source.length) {
      const ch = source[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (source.startsWith('//', i)) { i = source.indexOf('\n', i + 2); if (i < 0) i = source.length; continue; }
      if (source.startsWith('/*', i)) { const end = source.indexOf('*/', i + 2); requireValue(end >= 0, 'UNTERMINATED_DRIVER_COMMENT', file); i = end + 2; continue; }
      if (ch === '"' || ch === "'") {
        const quote = ch; let value = '', escaped = false; i++;
        while (i < source.length && source[i] !== quote) {
          if (source[i] === '\\') { escaped = true; value += source[i++]; requireValue(i < source.length, 'UNTERMINATED_DRIVER_STRING', file); }
          value += source[i++];
        }
        requireValue(source[i] === quote, 'UNTERMINATED_DRIVER_STRING', file); i++;
        result.push({ type: 'string', value, escaped }); continue;
      }
      if (ch === '`') {
        result.push({ type: 'template', value: '`' }); i++;
        let closed = false;
        while (i < source.length) {
          if (source[i] === '\\') { i += 2; continue; }
          if (source[i] === '`') { i++; closed = true; break; }
          if (source.startsWith('${', i)) { i += 2; result.push({ type: 'punctuation', value: '{' }); scan(true); result.push({ type: 'punctuation', value: '}' }); continue; }
          i++;
        }
        requireValue(closed, 'UNTERMINATED_DRIVER_TEMPLATE', file);
        result.push({ type: 'template', value: '`' }); continue;
      }
      const previous = result.at(-1);
      if (ch === '/' && (!previous || regexAfter.has(previous.value))) {
        i++; let closed = false, characterClass = false;
        while (i < source.length) {
          if (source[i] === '\\') { i += 2; continue; }
          if (source[i] === '[') characterClass = true;
          if (source[i] === ']') characterClass = false;
          if (source[i++] === '/' && !characterClass) { closed = true; break; }
        }
        requireValue(closed, 'UNTERMINATED_DRIVER_REGEX', file);
        while (/[a-z]/i.test(source[i] ?? '')) i++;
        result.push({ type: 'regex', value: '/' }); continue;
      }
      if (/[A-Za-z_$]/.test(ch)) {
        const start = i++;
        while (/[\w$]/.test(source[i] ?? '')) i++;
        result.push({ type: 'word', value: source.slice(start, i) }); continue;
      }
      if (untilBrace && ch === '}' && depth === 0) { i++; return; }
      if (ch === '{') depth++;
      if (ch === '}') depth--;
      result.push({ type: 'punctuation', value: ch }); i++;
    }
    requireValue(!untilBrace, 'UNTERMINATED_DRIVER_EXPRESSION', file);
  }
  scan(); return result;
}
export function localImportSpecifiers(source, file = '<driver>') {
  const tokens = moduleTokens(source, file), imports = [];
  const add = token => {
    requireValue(token?.type === 'string' && !token.escaped, 'UNSUPPORTED_DRIVER_IMPORT', file);
    if (isBuiltin(token.value)) return;
    requireValue((token.value.startsWith('./') || token.value.startsWith('../')) && !/[?#\u0000]/.test(token.value), 'NONLOCAL_DRIVER_DEPENDENCY', file);
    imports.push(token.value);
  };
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type !== 'word' || tokens[i - 1]?.value === '.') continue;
    if (token.value === 'import') {
      const next = tokens[i + 1];
      if (next?.value === '.' || [':', ',', '}'].includes(next?.value)) continue;
      if (next?.value === '(') { add(tokens[i + 2]); requireValue(tokens[i + 3]?.value === ')', 'COMPUTED_DRIVER_IMPORT', file); }
      else if (next?.type === 'string') add(next);
      else {
        let j = i + 1;
        while (j < tokens.length && tokens[j].value !== 'from' && tokens[j].value !== ';') j++;
        requireValue(tokens[j]?.value === 'from', 'UNSUPPORTED_DRIVER_IMPORT', file); add(tokens[j + 1]);
      }
    } else if (token.value === 'export' && ['*', '{'].includes(tokens[i + 1]?.value)) {
      let j = i + 2;
      if (tokens[i + 1].value === '{') { while (j < tokens.length && tokens[j].value !== '}') j++; j++; }
      else { while (j < tokens.length && tokens[j].value !== 'from' && tokens[j].value !== ';') j++; }
      if (tokens[j]?.value === 'from') add(tokens[j + 1]);
    }
  }
  return [...new Set(imports)].sort();
}
async function harnessLayout(workspaceRoot) {
  const copies = [];
  for (const directory of harnessDirectories) {
    const file = path.join(workspaceRoot, directory);
    let present = false;
    try {
      const info = await lstat(file);
      requireValue(info.isDirectory() && !info.isSymbolicLink(), 'INVALID_HARNESS_DIRECTORY', file);
      requireValue(await realpath(file) === path.resolve(file), 'SYMLINK_INPUT', file);
      present = true;
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    copies.push({ directory, present });
  }
  return { copies, entrypoints: copies.filter(copy => copy.present).flatMap(copy => harnessNames.map(name => `${copy.directory}/${name}`)).sort() };
}
async function requireHarnessEntries(workspaceRoot, layout) {
  requireValue(layout.copies.some(copy => copy.directory === OWN_HARNESS_DIRECTORY && copy.present), 'OWN_HARNESS_COPY_MISSING', OWN_HARNESS_DIRECTORY);
  for (const entrypoint of layout.entrypoints) {
    const file = path.join(workspaceRoot, entrypoint);
    try { await regularFile(file); }
    catch (error) { if (error.code === 'ENOENT') throw new FingerprintError('MISSING_HARNESS_ENTRYPOINT', file); throw error; }
  }
}
async function harnessManifest(workspaceRoot, layout) {
  requireValue(JSON.stringify(layout) === JSON.stringify(await harnessLayout(workspaceRoot)), 'HARNESS_COPY_PRESENCE_CHANGED_DURING_CAPTURE', workspaceRoot);
  await requireHarnessEntries(workspaceRoot, layout);
  const visited = new Map(), pending = layout.entrypoints.map(file => path.join(workspaceRoot, file));
  while (pending.length) {
    const file = pending.pop();
    requireValue(inside(workspaceRoot, file), 'DRIVER_OUTSIDE_WORKSPACE', file);
    if (visited.has(file)) continue;
    const sha256 = await hashFile(file);
    visited.set(file, sha256);
    if (/\.[cm]?js$/.test(file)) {
      const info = await regularFile(file);
      requireValue(info.size <= 8n * 1024n * 1024n, 'DRIVER_TOO_LARGE', file);
      const bytes = await readFile(file);
      requireValue(hash(bytes) === sha256, 'FILE_CHANGED_DURING_CAPTURE', file);
      for (const specifier of localImportSpecifiers(bytes.toString('utf8'), file)) pending.push(path.resolve(path.dirname(file), specifier));
    }
  }
  requireValue(JSON.stringify(layout) === JSON.stringify(await harnessLayout(workspaceRoot)), 'HARNESS_COPY_PRESENCE_CHANGED_DURING_CAPTURE', workspaceRoot);
  await requireHarnessEntries(workspaceRoot, layout);
  return { ...layout, files: [...visited].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([file, sha256]) => ({ path: path.relative(workspaceRoot, file), sha256 })) };
}
async function runtimeFiles(workspaceRoot) {
  const list = [];
  // H5 node_modules/, release/ and android/ are deliberately never traversed.
  for (const prefix of ['thiendaoh5/web/dist', 'thiendaoh5/web/assets', 'thiendaoh5/web/public', 'tutienpixel/web']) list.push(...await files(path.join(workspaceRoot, prefix)));
  const h5Web = path.join(workspaceRoot, 'thiendaoh5/web');
  for (const entry of await readdir(h5Web, { withFileTypes: true })) if (/\.html$/i.test(entry.name)) {
    requireValue(entry.isFile() && !entry.isSymbolicLink(), 'NOT_A_REGULAR_FILE', path.join(h5Web, entry.name));
    list.push(path.join(h5Web, entry.name));
  }
  requireValue(list.includes(path.join(h5Web, 'index.html')), 'H5_ROOT_HTML_MISSING', h5Web);
  return [...new Set(list)].sort();
}
async function collectFingerprint(workspaceRoot, releaseResultPaths, h5TestAttestationPath = null) {
  const payload = { workspaceRoot, releaseResultPaths, releases: [], buildSources: [], h5TestAttestation: null, runtime: [], sql: [], harness: { copies: [], entrypoints: [], files: [] } }, errors = [];
  try {
    payload.harness = { ...await harnessLayout(workspaceRoot), files: [] };
    await requireHarnessEntries(workspaceRoot, payload.harness);
  } catch (error) { errors.push(errorRecord(error, 'harness')); }
  for (const game of games) {
    let release;
    try { release = await releaseRecord(releaseResultPaths[game], game); payload.releases.push(release); }
    catch (error) { errors.push(errorRecord(error, releaseResultPaths[game])); }
    try {
      const source = await sourceManifest(path.join(workspaceRoot, game));
      payload.buildSources.push({ game, ...source });
      if (release) {
        if (game === 'thiendaoh5' && h5TestAttestationPath) payload.h5TestAttestation = await checkH5TestAttestation(workspaceRoot, h5TestAttestationPath, release, source);
        else requireValue(source.sha256 === release.sourceSha256 && source.entries.length === release.inputFiles, 'CURRENT_SOURCE_DOES_NOT_MATCH_RELEASE', game);
      }
    } catch (error) { errors.push(errorRecord(error, game)); }
  }
  // Fail before walking the multi-GiB runtime when a release/source precheck fails.
  if (errors.length) return { payload, errors };
  try {
    const before = await runtimeFiles(workspaceRoot);
    payload.runtime = await manifest(before, workspaceRoot);
    requireValue(JSON.stringify(before) === JSON.stringify(await runtimeFiles(workspaceRoot)), 'RUNTIME_FILE_SET_CHANGED', workspaceRoot);
  } catch (error) { errors.push(errorRecord(error, 'runtime')); }
  for (const game of games) {
    const file = path.join(workspaceRoot, game, 'database.sql');
    try { payload.sql.push({ path: label(workspaceRoot, file), sha256: await hashFile(file) }); }
    catch (error) { errors.push(errorRecord(error, file)); }
  }
  try { payload.harness = await harnessManifest(workspaceRoot, { copies: payload.harness.copies, entrypoints: payload.harness.entrypoints }); }
  catch (error) { errors.push(errorRecord(error, 'harness')); }
  // Source, release records and frozen executables must also match after the
  // runtime walk, which can take long enough for an accidental edit to occur.
  for (const game of games) {
    try {
      const source = await sourceManifest(path.join(workspaceRoot, game));
      const before = payload.buildSources.find(record => record.game === game);
      requireValue(JSON.stringify(source) === JSON.stringify({ sha256: before.sha256, entries: before.entries }), 'SOURCE_CHANGED_DURING_CAPTURE', game);
      const release = await releaseRecord(releaseResultPaths[game], game);
      requireValue(JSON.stringify(release) === JSON.stringify(payload.releases.find(record => record.game === game)), 'RELEASE_CHANGED_DURING_CAPTURE', game);
      if (game === 'thiendaoh5' && h5TestAttestationPath) requireValue(JSON.stringify(await checkH5TestAttestation(workspaceRoot, h5TestAttestationPath, release, source)) === JSON.stringify(payload.h5TestAttestation), 'H5_ATTESTATION_CHANGED_DURING_CAPTURE', h5TestAttestationPath);
    } catch (error) { errors.push(errorRecord(error, game)); }
  }
  return { payload, errors };
}
function outputSafe(file, workspaceRoot, protectedFiles = []) {
  const protectedTrees = ['thiendaoh5/src', 'tutienpixel/src', 'thiendaoh5/web', 'tutienpixel/web'];
  requireValue(!protectedTrees.some(prefix => inside(path.join(workspaceRoot, prefix), file)), 'OUTPUT_OVERLAPS_INPUT', file);
  const exact = games.flatMap(game => buildCandidates.map(name => path.join(workspaceRoot, game, name)));
  requireValue(![...exact, ...protectedFiles, ...HARNESS_ENTRYPOINTS.map(name => path.join(workspaceRoot, name))].includes(file), 'OUTPUT_OVERLAPS_INPUT', file);
}
async function writeArtifact(out, artifact, workspaceRoot, protectedFiles) {
  outputSafe(out, workspaceRoot, protectedFiles);
  await mkdir(path.dirname(out), { recursive: true });
  outputSafe(path.join(await realpath(path.dirname(out)), path.basename(out)), workspaceRoot, protectedFiles);
  await writeFile(out, `${JSON.stringify(artifact, null, 2)}\n`, { flag: 'wx', mode: 0o600 });
  return artifact;
}
export async function captureFingerprint({ out, h5Result, pixelResult, h5TestAttestationPath = null, workspaceRoot = root }) {
  workspaceRoot = await realpath(path.resolve(workspaceRoot)); out = path.resolve(out);
  h5TestAttestationPath = h5TestAttestationPath ? path.resolve(h5TestAttestationPath) : null;
  const releaseResultPaths = { thiendaoh5: path.resolve(h5Result), tutienpixel: path.resolve(pixelResult) };
  outputSafe(out, workspaceRoot, [...Object.values(releaseResultPaths), ...(h5TestAttestationPath ? [h5TestAttestationPath] : [])]);
  const { payload, errors } = await collectFingerprint(workspaceRoot, releaseResultPaths, h5TestAttestationPath);
  return writeArtifact(out, { schemaVersion: 1, mode: 'capture', generatedAt: new Date().toISOString(), pass: errors.length === 0, errors, payloadSha256: hash(JSON.stringify(payload)), payload }, workspaceRoot, [...Object.values(releaseResultPaths), ...(h5TestAttestationPath ? [h5TestAttestationPath] : []), ...(payload.h5TestAttestation ? [payload.h5TestAttestation.originalAfterManifest.path] : []), ...payload.releases.map(release => release.binaryPath), ...payload.harness.files.map(file => path.join(workspaceRoot, file.path))]);
}
function flattened(payload) {
  const entries = new Map([['workspaceRoot', payload.workspaceRoot], ['releaseResultPaths', JSON.stringify(payload.releaseResultPaths)], ['harness/entrypoints', JSON.stringify(payload.harness.entrypoints)]]);
  entries.set('h5-test-attestation', JSON.stringify(payload.h5TestAttestation ?? null));
  for (const copy of payload.harness.copies ?? []) entries.set(`harness/copy/${copy.directory}`, String(copy.present));
  for (const release of payload.releases) entries.set(`release/${release.game}`, JSON.stringify(release));
  for (const source of payload.buildSources) {
    entries.set(`source/${source.game}/manifest`, source.sha256);
    for (const file of source.entries) entries.set(`source/${source.game}/${file.path}`, file.sha256);
  }
  for (const group of ['runtime', 'sql']) for (const file of payload[group]) entries.set(`${group}/${file.path}`, file.sha256);
  for (const file of payload.harness.files) entries.set(`harness/${file.path}`, file.sha256);
  return entries;
}
function comparePayloads(baseline, current) {
  const before = flattened(baseline), after = flattened(current), added = [], removed = [], changed = [];
  for (const key of [...new Set([...before.keys(), ...after.keys()])].sort()) {
    if (!before.has(key)) added.push(key);
    else if (!after.has(key)) removed.push(key);
    else if (before.get(key) !== after.get(key)) changed.push(key);
  }
  return { equal: JSON.stringify(baseline) === JSON.stringify(current), added, removed, changed };
}
export async function verifyFingerprint({ baseline, out, workspaceRoot = root }) {
  workspaceRoot = await realpath(path.resolve(workspaceRoot)); baseline = path.resolve(baseline); out = path.resolve(out);
  outputSafe(out, workspaceRoot, [baseline]);
  const artifact = { schemaVersion: 1, mode: 'verify', generatedAt: new Date().toISOString(), pass: false, errors: [], baseline: { path: baseline }, payloadSha256: null, payload: null, comparison: null };
  try {
    const saved = await readJson(baseline, 'INVALID_BASELINE_JSON'), value = saved.value;
    artifact.baseline.sha256 = saved.sha256;
    requireValue(value?.schemaVersion === 1 && value.mode === 'capture' && value.pass === true && Array.isArray(value.errors) && value.errors.length === 0 && value.payload?.workspaceRoot === workspaceRoot, 'INVALID_BASELINE_RECORD', baseline);
    requireValue(digestPattern.test(value.payloadSha256) && hash(JSON.stringify(value.payload)) === value.payloadSha256, 'BASELINE_PAYLOAD_HASH_MISMATCH', baseline);
    requireValue(games.every(game => typeof value.payload.releaseResultPaths?.[game] === 'string' && path.isAbsolute(value.payload.releaseResultPaths[game])), 'INVALID_BASELINE_RELEASE_PATHS', baseline);
    artifact.baseline.payloadSha256 = value.payloadSha256;
    const attestationPath = value.payload.h5TestAttestation?.path ?? null;
    requireValue(attestationPath === null || typeof attestationPath === 'string' && path.isAbsolute(attestationPath), 'INVALID_BASELINE_H5_ATTESTATION_PATH', baseline);
    outputSafe(out, workspaceRoot, [...Object.values(value.payload.releaseResultPaths), ...(attestationPath ? [attestationPath] : [])]);
    const { payload, errors } = await collectFingerprint(workspaceRoot, value.payload.releaseResultPaths, attestationPath);
    artifact.payload = payload; artifact.errors.push(...errors); artifact.payloadSha256 = hash(JSON.stringify(payload));
    artifact.comparison = comparePayloads(value.payload, payload);
    if (!artifact.comparison.equal) artifact.errors.push({ code: 'PAYLOAD_DRIFT' });
    artifact.pass = artifact.errors.length === 0;
  } catch (error) { artifact.errors.push(errorRecord(error, baseline)); }
  const protectedFiles = [baseline, ...Object.values(artifact.payload?.releaseResultPaths ?? {}), ...(artifact.payload?.h5TestAttestation ? [artifact.payload.h5TestAttestation.path, artifact.payload.h5TestAttestation.originalAfterManifest.path] : []), ...(artifact.payload?.releases ?? []).map(release => release.binaryPath), ...(artifact.payload?.harness.files ?? []).map(file => path.join(workspaceRoot, file.path))];
  return writeArtifact(out, artifact, workspaceRoot, protectedFiles);
}
export async function main(argv = process.argv.slice(2)) {
  let artifact;
  if (argv[0] === 'capture' && (argv.length === 4 || argv.length === 6 && argv[4] === '--h5-test-attestation')) artifact = await captureFingerprint({ out: argv[1], h5Result: argv[2], pixelResult: argv[3], h5TestAttestationPath: argv[5] ?? null });
  else if (argv[0] === 'verify' && argv.length === 3) artifact = await verifyFingerprint({ baseline: argv[1], out: argv[2] });
  else throw new FingerprintError('USAGE_CAPTURE_OUT_H5_RESULT_PIXEL_RESULT_OPTIONAL_H5_TEST_ATTESTATION_OR_VERIFY_BASELINE_OUT');
  console.log(JSON.stringify({ mode: artifact.mode, pass: artifact.pass, payloadSha256: artifact.payloadSha256, errors: artifact.errors.map(error => error.code), ...(artifact.comparison ? { drift: { added: artifact.comparison.added.length, removed: artifact.comparison.removed.length, changed: artifact.comparison.changed.length } } : {}) }));
  if (!artifact.pass) process.exitCode = 1;
  return artifact;
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  main().catch(error => { console.error(JSON.stringify({ pass: false, errors: [errorRecord(error)] })); process.exitCode = 1; });
}
