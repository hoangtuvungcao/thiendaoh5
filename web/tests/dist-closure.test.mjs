import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const checker = fileURLToPath(new URL('../tooling/check-dist-closure.mjs', import.meta.url));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'h5-dist-closure-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const files = {
    'index.html': '<script type="module" src="/app/main.js"></script><link rel="stylesheet" href="/app/style.css">',
    'app/main.js': 'import "./chunks/shared.js"; import("./chunks/lazy.js"); new Worker(new URL("./worker.js", import.meta.url));',
    'app/chunks/shared.js': 'export const ready = true;',
    'app/chunks/lazy.js': 'export { ready } from "./shared.js";',
    'app/worker.js': 'self.onmessage = () => {};',
    'app/style.css': '@import "./reset.css"; body { background: url("./media/icon.svg"); }',
    'app/reset.css': 'body { margin: 0; }',
    'app/media/icon.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>',
  };
  const write = (relative, content) => {
    const path = join(root, relative);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  };
  for (const [relative, content] of Object.entries(files)) write(relative, content);
  return {
    write,
    remove: (relative) => unlinkSync(join(root, relative)),
    check: () => {
      const result = spawnSync(process.execPath, [checker, root], { cwd: tmpdir(), encoding: 'utf8' });
      assert.ifError(result.error);
      return { status: result.status, output: `${result.stdout}${result.stderr}` };
    },
  };
}

test('production closure accepts complete HTML, CSS, imports and worker references from any working directory', (t) => {
  const result = fixture(t).check();
  assert.equal(result.status, 0, result.output);
  assert.match(result.output, /8 files; all local imports/);
});

for (const [label, missing] of [
  ['static module', 'app/chunks/shared.js'],
  ['dynamic module', 'app/chunks/lazy.js'],
  ['worker', 'app/worker.js'],
  ['CSS import', 'app/reset.css'],
  ['CSS image', 'app/media/icon.svg'],
]) {
  test(`production closure rejects a missing ${label}`, (t) => {
    const bundle = fixture(t);
    bundle.remove(missing);
    const result = bundle.check();
    assert.equal(result.status, 1, result.output);
    assert.match(result.output, /broken references/);
    assert.ok(result.output.includes(missing.split('/').at(-1)), result.output);
  });
}

test('production closure rejects source maps left by a prior debug build', (t) => {
  const bundle = fixture(t);
  bundle.write('app/main.js.map', '{"version":3,"sources":["../src/main.jsx"]}');
  const result = bundle.check();
  assert.equal(result.status, 1, result.output);
  assert.match(result.output, /app\/main\.js\.map exposes a production source map/);
});

test('production closure rejects a removed legacy chunk even if its old file remains', (t) => {
  const bundle = fixture(t);
  bundle.write('app/chunks/gamota.svelte--AX2EDOc.js', 'export const legacy = true;');
  bundle.write('app/main.js', 'import "./chunks/gamota.svelte--AX2EDOc.js";');
  const result = bundle.check();
  assert.equal(result.status, 1, result.output);
  assert.match(result.output, /still mentions obsolete gamota/);
});
