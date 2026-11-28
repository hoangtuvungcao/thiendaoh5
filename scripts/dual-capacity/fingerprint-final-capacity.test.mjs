import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import * as rootHelper from './fingerprint-final-capacity.mjs';
const siblingHelperUrl = new URL('../../../scripts/fingerprint-final-capacity.mjs', import.meta.url);
const packagedHelper = await import(siblingHelperUrl.href).catch(error => { if (error.code === 'ERR_MODULE_NOT_FOUND') return null; throw error; });

const sha256 = value => createHash('sha256').update(value).digest('hex');
async function put(file, value) { await mkdir(path.dirname(file), { recursive: true }); await writeFile(file, value); }
async function fixture(t) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'capacity-fingerprint-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const workspaceRoot = path.join(directory, 'workspace'), reports = path.join(directory, 'reports');
  await mkdir(reports);
  for (const game of ['thiendaoh5', 'tutienpixel']) {
    for (const [name, content] of Object.entries({ 'Cargo.toml': '[package]\nname = "fixture"\n', 'Cargo.lock': '# fixture lock\n', 'database.sql': 'SELECT 1;\n', 'build.rs': 'fn main() {}\n', '.cargo/config.toml': '[build]\njobs = 1\n', 'src/main.rs': 'fn main() {}\n', 'src/nested/data.json': '{"fixture":true}\n', 'web/index.html': '<html>fixture</html>\n', 'web/admin.html': '<html>admin</html>\n' })) await put(path.join(workspaceRoot, game, name), content);
  }
  for (const name of ['dist', 'assets', 'public']) await put(path.join(workspaceRoot, 'thiendaoh5/web', name, 'fixture.js'), 'fixture-runtime\n');
  await put(path.join(workspaceRoot, 'tutienpixel/web/assets/tile.bin'), 'pixel-tile\n');
  for (const name of rootHelper.HARNESS_ENTRYPOINTS) await put(path.join(workspaceRoot, name), "import 'node:fs';\n");
  await put(path.join(workspaceRoot, 'scripts/probe-dual-final-capacity.mjs'), "import './driver.mjs';\n");
  await put(path.join(workspaceRoot, 'scripts/driver.mjs'), "export { snapshot } from '../tutienpixel/scripts/deep-driver.mjs';\n");
  await put(path.join(workspaceRoot, 'tutienpixel/scripts/deep-driver.mjs'), 'export const snapshot = 1;\n');
  const releasePaths = {};
  for (const game of ['thiendaoh5', 'tutienpixel']) {
    const source = await rootHelper.sourceManifest(path.join(workspaceRoot, game));
    const binaryPath = path.join(directory, 'frozen', `${game}-server`);
    await put(binaryPath, `frozen-${game}\n`);
    const release = { game, exitCode: 0, sourceStable: true, beforeSha256: source.sha256, afterSha256: source.sha256, inputFiles: source.entries.length, binaryPath, binarySha256: await rootHelper.hashFile(binaryPath) };
    releasePaths[game] = path.join(reports, `${game}.result.json`);
    await put(releasePaths[game], JSON.stringify(release));
  }
  const out = name => path.join(reports, name);
  const capture = (name = 'baseline.json', helper = rootHelper) => helper.captureFingerprint({ workspaceRoot, out: out(name), h5Result: releasePaths.thiendaoh5, pixelResult: releasePaths.tutienpixel });
  const verify = (name = 'verified.json', helper = rootHelper) => helper.verifyFingerprint({ workspaceRoot, baseline: out('baseline.json'), out: out(name) });
  return { directory, workspaceRoot, reports, releasePaths, out, capture, verify };
}

test('import-safe helper captures and verifies a complete payload and matches the available sibling copy', async t => {
  const f = await fixture(t), first = await f.capture();
  assert.equal(first.pass, true, JSON.stringify(first.errors));
  assert.equal((await f.verify()).pass, true);
  if (packagedHelper) {
    const packaged = await f.capture('packaged.json', packagedHelper);
    assert.deepEqual(packaged.payload, first.payload);
    assert.equal((await f.verify('packaged-verify.json', packagedHelper)).pass, true);
  }
  assert(first.payload.harness.files.some(file => file.path === 'scripts/driver.mjs'));
  assert(first.payload.harness.files.some(file => file.path === 'tutienpixel/scripts/deep-driver.mjs'));
  assert(first.payload.runtime.some(file => file.path === 'thiendaoh5/web/admin.html'));
  assert(first.payload.runtime.some(file => file.path === 'tutienpixel/web/assets/tile.bin'));
  assert.equal(first.payload.sql.length, 2);
  assert.deepEqual(JSON.parse(await readFile(f.out('baseline.json'), 'utf8')), first);
});

test('build-source manifest uses the release helper algorithm including optional files', async t => {
  const f = await fixture(t), crate = path.join(f.workspaceRoot, 'thiendaoh5');
  const names = ['Cargo.toml', 'Cargo.lock', 'database.sql', 'build.rs', '.cargo/config.toml', 'src/main.rs', 'src/nested/data.json'].map(name => path.join(crate, name)).sort();
  const entries = [];
  for (const file of names) entries.push({ path: path.relative(crate, file), sha256: sha256(await readFile(file)) });
  assert.deepEqual(await rootHelper.sourceManifest(crate), { sha256: sha256(JSON.stringify(entries)), entries });
});

test('build-source manifests include external literal assets and recursively included Rust', async t => {
  const f = await fixture(t), crate = path.join(f.workspaceRoot, 'tutienpixel');
  await put(path.join(crate, 'src/main.rs'), 'const A: &str = include_str!("../data/payload.json");\nconst B: &[u8] = include_bytes!(r#"../data/blob.bin"#);\ninclude!("../data/loader.inc");\n');
  await put(path.join(crate, 'data/payload.json'), '{"value":1}\n');
  await put(path.join(crate, 'data/blob.bin'), 'binary-fixture\n');
  await put(path.join(crate, 'data/loader.inc'), 'const C: &str = include_str!("nested.txt");\n');
  await put(path.join(crate, 'data/nested.txt'), 'nested-fixture\n');
  const before = await rootHelper.sourceManifest(crate);
  for (const file of ['data/payload.json', 'data/blob.bin', 'data/loader.inc', 'data/nested.txt']) assert(before.entries.some(entry => entry.path === file), file);
  if (packagedHelper) assert.deepEqual(await packagedHelper.sourceManifest(crate), before);
  await put(path.join(crate, 'data/payload.json'), '{"value":2}\n');
  assert.notEqual((await rootHelper.sourceManifest(crate)).sha256, before.sha256);
});

test('build includes cannot read outside the game checkout', async t => {
  const f = await fixture(t), crate = path.join(f.workspaceRoot, 'tutienpixel');
  await put(path.join(crate, 'src/main.rs'), 'const A: &str = include_str!("../../private.sql");\n');
  for (const helper of [rootHelper, packagedHelper].filter(Boolean)) await assert.rejects(helper.sourceManifest(crate), error => error.code === 'BUILD_INCLUDE_ESCAPES_CRATE');
});

test('build includes reject symbolic links to uncaptured files', async t => {
  const f = await fixture(t), crate = path.join(f.workspaceRoot, 'tutienpixel');
  await put(path.join(crate, 'src/main.rs'), 'const A: &str = include_str!("../data/link.txt");\n');
  await put(path.join(crate, 'data/actual.txt'), 'fixture\n');
  await symlink('actual.txt', path.join(crate, 'data/link.txt'));
  for (const helper of [rootHelper, packagedHelper].filter(Boolean)) await assert.rejects(helper.sourceManifest(crate), error => error.code === 'NOT_A_REGULAR_FILE');
});

test('computed build includes fail closed until their inputs can be tracked', async t => {
  const f = await fixture(t), crate = path.join(f.workspaceRoot, 'tutienpixel');
  await put(path.join(crate, 'src/main.rs'), 'const A: &str = include_str!(concat!("../", "payload.txt"));\n');
  for (const helper of [rootHelper, packagedHelper].filter(Boolean)) await assert.rejects(helper.sourceManifest(crate), error => error.code === 'UNSUPPORTED_BUILD_INCLUDE');
});

test('packaged-only workspace captures and verifies with explicit root-copy absence', async t => {
  const f = await fixture(t);
  const helper = rootHelper.OWN_HARNESS_DIRECTORY === 'thiendaoh5/scripts/dual-capacity' ? rootHelper : packagedHelper;
  assert(helper, 'Packaged helper must be available for the packaged-only fixture');
  await rm(path.join(f.workspaceRoot, 'scripts'), { recursive: true });
  const result = await f.capture('baseline.json', helper);
  assert.equal(result.pass, true, JSON.stringify(result.errors));
  assert.deepEqual(result.payload.harness.copies, [{ directory: 'scripts', present: false }, { directory: 'thiendaoh5/scripts/dual-capacity', present: true }]);
  assert.equal(result.payload.harness.entrypoints.length, 5);
  assert.equal(result.payload.harness.files.length, 5);
  assert.equal((await f.verify('verified.json', helper)).pass, true);
});

test('adding a previously absent complete harness copy invalidates verification', async t => {
  const f = await fixture(t);
  const helper = rootHelper.OWN_HARNESS_DIRECTORY === 'thiendaoh5/scripts/dual-capacity' ? rootHelper : packagedHelper;
  assert(helper);
  await rm(path.join(f.workspaceRoot, 'scripts'), { recursive: true });
  assert.equal((await f.capture('baseline.json', helper)).pass, true);
  for (const name of rootHelper.HARNESS_ENTRYPOINTS.filter(name => name.startsWith('scripts/'))) await put(path.join(f.workspaceRoot, name), "import 'node:fs';\n");
  const result = await f.verify('verified.json', helper);
  assert.equal(result.pass, false);
  assert(result.errors.some(error => error.code === 'PAYLOAD_DRIFT'));
  assert(result.comparison.changed.includes('harness/copy/scripts'));
  assert(result.payload.harness.copies.find(copy => copy.directory === 'scripts').present);
});

test('removing an optional harness copy invalidates verification and records its absence', async t => {
  const f = await fixture(t); assert.equal((await f.capture()).pass, true);
  const removedDirectory = rootHelper.OWN_HARNESS_DIRECTORY === 'scripts' ? 'thiendaoh5/scripts/dual-capacity' : 'scripts';
  await rm(path.join(f.workspaceRoot, removedDirectory), { recursive: true });
  const result = await f.verify();
  assert.equal(result.pass, false);
  assert(result.errors.some(error => error.code === 'PAYLOAD_DRIFT'));
  assert(result.comparison.changed.includes(`harness/copy/${removedDirectory}`));
  assert.equal(result.payload.harness.copies.find(copy => copy.directory === removedDirectory).present, false);
});

test('the executing helper copy and every entrypoint of any present copy are required', async t => {
  const f = await fixture(t);
  const optionalDirectory = rootHelper.OWN_HARNESS_DIRECTORY === 'scripts' ? 'thiendaoh5/scripts/dual-capacity' : 'scripts';
  await rm(path.join(f.workspaceRoot, optionalDirectory, 'capacity-final-route.mjs'));
  const incomplete = await f.capture('incomplete.json');
  assert.equal(incomplete.pass, false);
  assert(incomplete.errors.some(error => error.code === 'MISSING_HARNESS_ENTRYPOINT'));
  assert(incomplete.payload.harness.copies.every(copy => copy.present));
  assert.equal(incomplete.payload.runtime.length, 0);
  await rm(path.join(f.workspaceRoot, rootHelper.OWN_HARNESS_DIRECTORY), { recursive: true });
  const absent = await f.capture('absent-own.json');
  assert.equal(absent.pass, false);
  assert(absent.errors.some(error => error.code === 'OWN_HARNESS_COPY_MISSING'));
  assert.equal(absent.payload.harness.copies.find(copy => copy.directory === rootHelper.OWN_HARNESS_DIRECTORY).present, false);
  assert.equal(absent.payload.runtime.length, 0);
});

test('unstable release fails before runtime hashing and persists a sanitized failure artifact', async t => {
  const f = await fixture(t), file = f.releasePaths.thiendaoh5;
  const release = JSON.parse(await readFile(file, 'utf8')); release.sourceStable = false; release.password = 'NEVER_INCLUDE_THIS_SECRET';
  await put(file, JSON.stringify(release));
  await rm(path.join(f.workspaceRoot, 'thiendaoh5/web'), { recursive: true });
  const result = await f.capture();
  assert.equal(result.pass, false);
  assert(result.errors.some(error => error.code === 'RELEASE_NOT_SUCCESSFUL_AND_STABLE'));
  assert(!result.errors.some(error => error.path === 'runtime'));
  assert.deepEqual(result.payload.runtime, []);
  assert(!(await readFile(f.out('baseline.json'), 'utf8')).includes('NEVER_INCLUDE_THIS_SECRET'));
});

test('source mismatch and binary tampering both reject stale releases', async t => {
  const f = await fixture(t);
  await put(path.join(f.workspaceRoot, 'thiendaoh5/src/main.rs'), 'fn main() { changed(); }\n');
  const pixel = JSON.parse(await readFile(f.releasePaths.tutienpixel, 'utf8'));
  await put(pixel.binaryPath, 'tampered\n');
  const result = await f.capture();
  assert.equal(result.pass, false);
  assert(result.errors.some(error => error.code === 'CURRENT_SOURCE_DOES_NOT_MATCH_RELEASE'));
  assert(result.errors.some(error => error.code === 'FROZEN_BINARY_HASH_MISMATCH'));
});

test('closing provenance checks reject source and release drift during runtime hashing', async t => {
  const f = await fixture(t), original = fs.createReadStream;
  const runtimeFile = path.join(f.workspaceRoot, 'thiendaoh5/web/assets/fixture.js');
  let injected = false;
  fs.createReadStream = function (file, ...args) {
    if (file === runtimeFile && !injected) {
      injected = true;
      fs.writeFileSync(path.join(f.workspaceRoot, 'thiendaoh5/src/main.rs'), 'fn main() { drift(); }\n');
      fs.appendFileSync(f.releasePaths.tutienpixel, '\n');
    }
    return original.call(this, file, ...args);
  };
  syncBuiltinESMExports();
  let result;
  try { result = await f.capture(); }
  finally { fs.createReadStream = original; syncBuiltinESMExports(); }
  assert.equal(injected, true);
  assert.equal(result.pass, false);
  assert(result.errors.some(error => error.code === 'SOURCE_CHANGED_DURING_CAPTURE'));
  assert(result.errors.some(error => error.code === 'RELEASE_CHANGED_DURING_CAPTURE'));
  assert.equal(JSON.parse(await readFile(f.out('baseline.json'), 'utf8')).pass, false);
});

test('verification identifies runtime additions, deletions and changed contents', async t => {
  const f = await fixture(t); assert.equal((await f.capture()).pass, true);
  await put(path.join(f.workspaceRoot, 'thiendaoh5/web/assets/fixture.js'), 'changed\n');
  await put(path.join(f.workspaceRoot, 'thiendaoh5/web/extra.html'), '<html>new</html>\n');
  await rm(path.join(f.workspaceRoot, 'tutienpixel/web/assets/tile.bin'));
  const result = await f.verify();
  assert.equal(result.pass, false);
  assert(result.comparison.added.includes('runtime/thiendaoh5/web/extra.html'));
  assert(result.comparison.removed.includes('runtime/tutienpixel/web/assets/tile.bin'));
  assert(result.comparison.changed.includes('runtime/thiendaoh5/web/assets/fixture.js'));
  assert(result.errors.some(error => error.code === 'PAYLOAD_DRIFT'));
  assert.equal(JSON.parse(await readFile(f.out('verified.json'), 'utf8')).pass, false);
});

test('recursive driver drift is covered and irrelevant H5 trees are excluded', async t => {
  const f = await fixture(t); assert.equal((await f.capture()).pass, true);
  for (const name of ['node_modules', 'release', 'android']) await put(path.join(f.workspaceRoot, 'thiendaoh5/web', name, 'ignored.txt'), 'ignored\n');
  assert.equal((await f.verify('excluded.json')).pass, true);
  await put(path.join(f.workspaceRoot, 'tutienpixel/scripts/deep-driver.mjs'), 'export const snapshot = 2;\n');
  const result = await f.verify();
  assert.equal(result.pass, false);
  assert(result.comparison.changed.includes('harness/tutienpixel/scripts/deep-driver.mjs'));
});

test('release-record changes and invalid baselines are rejected with failure artifacts', async t => {
  const f = await fixture(t); assert.equal((await f.capture()).pass, true);
  await put(f.releasePaths.thiendaoh5, `${await readFile(f.releasePaths.thiendaoh5, 'utf8')}\n`);
  const drift = await f.verify();
  assert.equal(drift.pass, false);
  assert(drift.comparison.changed.includes('release/thiendaoh5'));
  await put(f.out('bad-baseline.json'), '{"password":"NEVER_INCLUDE_THIS_SECRET"');
  const bad = await rootHelper.verifyFingerprint({ workspaceRoot: f.workspaceRoot, baseline: f.out('bad-baseline.json'), out: f.out('bad-verify.json') });
  assert.equal(bad.pass, false);
  assert.equal(bad.errors[0].code, 'INVALID_BASELINE_JSON');
  assert(!(await readFile(f.out('bad-verify.json'), 'utf8')).includes('NEVER_INCLUDE_THIS_SECRET'));
});

function h5ReverseFixture() {
  const block = '            // Keep this synthetic combat sheet stable: first-time sword\n            // initialization otherwise recalculates the real starter stats.\n            ch["_swordMounted"] = json!(false);\n            ch["_regenAt"] = json!(now);\n            ch["hp"] = json!(500);\n            ch["mp"] = json!(100);\n';
  const assertion = 'assert!((92..=108).contains(&lost), "telegraph health loss: {lost}");';
  const source = 'production prefix\n#[cfg(test)]\nmod tests {\n' + block + assertion + '\n}\n\n/// Resolve each timed hit through the same durable event rules as a skill.\nfn tick_monster_effects(production suffix';
  return { block, assertion, source };
}

test('the exact H5 reverse fixture changes only the identified test-module region', () => {
  const { source, block, assertion } = h5ReverseFixture();
  const result = rootHelper.reconstructH5TestFixture(source);
  const expected = source.replace(block, '').replace(assertion, 'assert!((92..=108).contains(&lost));');
  assert.equal(result.reconstructed, expected);
  assert.equal(result.proof.reconstructedSha256, sha256(expected));
  assert.equal(result.proof.reverseTransforms.length, 2);
  assert(result.proof.reverseTransforms.every(edit => edit.startByte > result.proof.module.startByte && edit.endByte <= result.proof.module.endByte));
  if (packagedHelper) assert.deepEqual(packagedHelper.reconstructH5TestFixture(source), result);
});

test('H5 reconstruction rejects duplicated, changed or out-of-module patch text and boundaries', () => {
  const { source, block } = h5ReverseFixture();
  assert.throws(() => rootHelper.reconstructH5TestFixture(block + source.replace(block, '')), /H5_ATTESTATION_PATCH_OUTSIDE_TEST_MODULE/);
  assert.throws(() => rootHelper.reconstructH5TestFixture(source + block), /H5_ATTESTATION_NONUNIQUE_PATCH_OR_BOUNDARY/);
  assert.throws(() => rootHelper.reconstructH5TestFixture(source.replace('mod tests {', 'mod different {')), /H5_ATTESTATION_NONUNIQUE_PATCH_OR_BOUNDARY/);
  assert.throws(() => rootHelper.reconstructH5TestFixture(source.replace('telegraph health loss', 'changed message')), /H5_ATTESTATION_NONUNIQUE_PATCH_OR_BOUNDARY/);
});

test('H5 attestation creation rejects every release outside the hard-pinned original manifest', async t => {
  const f = await fixture(t);
  await assert.rejects(rootHelper.createH5TestAttestation({ workspaceRoot: f.workspaceRoot, releaseResultPath: f.releasePaths.thiendaoh5 }), /H5_ATTESTATION_RELEASE_NOT_PINNED/);
});

test('optional H5 sidecars fail closed without relaxing source checks or leaking their contents', async t => {
  const f = await fixture(t), sidecar = f.out('untrusted-attestation.json');
  await put(sidecar, JSON.stringify({ schemaVersion: 1, kind: 'h5-ws-test-fixture-only-v1', password: 'NEVER_INCLUDE_THIS_SECRET' }));
  const result = await rootHelper.captureFingerprint({ workspaceRoot: f.workspaceRoot, out: f.out('rejected-attestation.json'), h5Result: f.releasePaths.thiendaoh5, pixelResult: f.releasePaths.tutienpixel, h5TestAttestationPath: sidecar });
  assert.equal(result.pass, false);
  assert.equal(result.payload.h5TestAttestation, null);
  assert.equal(result.payload.runtime.length, 0);
  assert(result.errors.some(error => error.code === 'H5_ATTESTATION_RELEASE_NOT_PINNED'));
  assert(!(await readFile(f.out('rejected-attestation.json'), 'utf8')).includes('NEVER_INCLUDE_THIS_SECRET'));
  const missing = await rootHelper.captureFingerprint({ workspaceRoot: f.workspaceRoot, out: f.out('missing-attestation.json'), h5Result: f.releasePaths.thiendaoh5, pixelResult: f.releasePaths.tutienpixel, h5TestAttestationPath: f.out('missing.json') });
  assert.equal(missing.pass, false);
  assert(missing.errors.some(error => error.errno === 'ENOENT'));
  assert.equal(missing.payload.runtime.length, 0);
});

test('dependency scanning handles native syntax and fails closed on unsupported dependencies', () => {
  const source = ["import x from './first.mjs';", "export { x } from './second.mjs';", "export * from './third.mjs';", "import './side-effect.mjs';", "const load = () => import('./dynamic.mjs');", "import 'node:fs';", "// import './comment.mjs';", "const text = \"import './string.mjs'\";", "const template = `import './template-text.mjs' ${import('./template-expression.mjs')}`;", "const regex = /import\\('fake'\\)/;"].join('\n');
  assert.deepEqual(rootHelper.localImportSpecifiers(source), ['./dynamic.mjs', './first.mjs', './second.mjs', './side-effect.mjs', './template-expression.mjs', './third.mjs']);
  assert.throws(() => rootHelper.localImportSpecifiers("import 'untracked-package';"), /NONLOCAL_DRIVER_DEPENDENCY/);
  assert.throws(() => rootHelper.localImportSpecifiers('import(name);'), /UNSUPPORTED_DRIVER_IMPORT/);
  assert.throws(() => rootHelper.localImportSpecifiers("import('./literal.mjs' + suffix);"), /COMPUTED_DRIVER_IMPORT/);
});

test('symlinked imported files and attempts to overwrite inputs fail safely', async t => {
  const f = await fixture(t);
  await rm(path.join(f.workspaceRoot, 'scripts/driver.mjs'));
  await symlink(path.join(f.workspaceRoot, 'tutienpixel/scripts/deep-driver.mjs'), path.join(f.workspaceRoot, 'scripts/driver.mjs'));
  const failed = await f.capture();
  assert.equal(failed.pass, false);
  assert(failed.errors.some(error => error.code === 'NOT_A_REGULAR_FILE'));
  const original = await readFile(f.releasePaths.thiendaoh5, 'utf8');
  await assert.rejects(rootHelper.captureFingerprint({ workspaceRoot: f.workspaceRoot, out: f.releasePaths.thiendaoh5, h5Result: f.releasePaths.thiendaoh5, pixelResult: f.releasePaths.tutienpixel }), /OUTPUT_OVERLAPS_INPUT/);
  assert.equal(await readFile(f.releasePaths.thiendaoh5, 'utf8'), original);
});
