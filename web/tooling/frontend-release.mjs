import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants as zlibConstants, gzipSync } from 'node:zlib';

// Kept self-contained in each game's build tree: Docker and native packaging
// can run without the sibling game or a workspace-level node_modules folder.
export const releaseManifestName = 'frontend-release.json';
export const clientRevisionName = 'client-revision.json';
const markerName = 'game2-frontend-release';
const digest = (value) => createHash('sha256').update(value).digest('hex');
const normalizedRevision = '0'.repeat(64);

function checkedPath(root, relative) {
  if (typeof relative !== 'string' || !relative || relative.includes('\\')
    || relative.includes('\0') || path.posix.isAbsolute(relative)
    || path.posix.normalize(relative) !== relative || relative === '..'
    || relative.startsWith('../')) throw new Error(`Unsafe frontend release path: ${relative}`);
  let file = root;
  for (const part of relative.split('/')) {
    file = path.join(file, part);
    if (fs.lstatSync(file).isSymbolicLink()) throw new Error(`Frontend release paths cannot be symlinks: ${relative}`);
  }
  return file;
}

function inventory(root, relative) {
  const file = checkedPath(root, relative);
  const info = fs.lstatSync(file);
  if (info.isDirectory()) return fs.readdirSync(file).flatMap((name) => inventory(root, `${relative}/${name}`));
  if (!info.isFile()) throw new Error(`Not a frontend release file: ${relative}`);
  return [relative];
}

function releaseFileNames(root, outputFiles, extraPaths) {
  return [...new Set([...outputFiles, ...extraPaths.flatMap((name) => inventory(root, name))])].sort();
}

function replaceRevisionMarkers(name, content, revision) {
  if (name !== 'index.html' && name !== 'sw.js') return content;
  let source = content.toString('utf8');
  if (name === 'index.html') {
    source = source.replace(/<script\b[^>]*>/gi, (tag) => {
      if (!/\bid\s*=\s*(["'])tkl-client-revision\1/i.test(tag)) return tag;
      if (!/\bdata-revision\s*=\s*(["'])[^"']*\1/i.test(tag)) {
        throw new Error('Client revision script is missing its data-revision attribute.');
      }
      return tag.replace(/(\bdata-revision\s*=\s*)(["'])[^"']*\2/i,
        (_match, prefix, quote) => `${prefix}${quote}${revision}${quote}`);
    });
  } else {
    source = source.replace(/(\bconst\s+assetRevision\s*=\s*)(["'])[^"']*\2/g,
      (_match, prefix, quote) => `${prefix}${quote}${revision}${quote}`);
  }
  return Buffer.from(source);
}

function writeAtomic(root, name, content) {
  const destination = path.join(root, name);
  const temporary = `${destination}.${randomUUID()}.tmp`;
  try {
    fs.writeFileSync(temporary, content, { flag: 'wx' });
    fs.renameSync(temporary, destination);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

export function stampClientRevision(directory, outputFiles, { extraPaths = [] } = {}) {
  const root = path.resolve(directory);
  // Hash original emitted/public bytes, independent of compression versions,
  // stale sidecars and previous revision stamps. Retained chunks outside the
  // current output inventory must not change this release's identity.
  const names = releaseFileNames(root, outputFiles, extraPaths).filter((name) => (
    name !== clientRevisionName && name !== releaseManifestName && !/\.(?:br|gz)$/i.test(name)
  ));
  const files = names.map((name) => {
    const content = replaceRevisionMarkers(name, fs.readFileSync(checkedPath(root, name)), normalizedRevision);
    return { path: name, bytes: content.length, sha256: digest(content) };
  });
  const revision = digest(JSON.stringify(files));
  for (const name of ['index.html', 'sw.js'].filter((name) => names.includes(name))) {
    const content = fs.readFileSync(checkedPath(root, name));
    const stamped = replaceRevisionMarkers(name, content, revision);
    if (!stamped.equals(content)) writeAtomic(root, name, stamped);
  }
  writeAtomic(root, clientRevisionName, JSON.stringify({ revision }) + '\n');
  return { revision };
}

export function precompressEmittedFiles(directory, outputFiles, { extraPaths = [] } = {}) {
  const root = path.resolve(directory);
  const compressedFiles = [];
  // Only explicitly inventoried styles/ CSS joins Vite's emitted files. Do
  // not discover legacy JavaScript or walk the multi-GB art/audio tree.
  const styleFiles = extraPaths.filter((name) => name === 'styles' || name.startsWith('styles/'))
    .flatMap((name) => inventory(root, name));
  const extraCss = new Set(styleFiles.filter((name) => /\.css$/i.test(name)));
  for (const name of styleFiles) {
    if (/\.css\.(?:br|gz)$/i.test(name) && !extraCss.has(name.replace(/\.(?:br|gz)$/i, ''))) {
      fs.rmSync(checkedPath(root, name), { force: true });
    }
  }
  const encoders = [
    ['br', (content) => brotliCompressSync(content, { params: {
      [zlibConstants.BROTLI_PARAM_QUALITY]: 5,
      [zlibConstants.BROTLI_PARAM_MODE]: zlibConstants.BROTLI_MODE_TEXT,
    } })],
    ['gz', (content) => gzipSync(content, { level: 6 })],
  ];
  // One text file at a time bounds peak memory and CPU; originals stay intact.
  for (const name of [...new Set([...outputFiles, ...extraCss])].sort()) {
    if (!/\.(?:m?js|css)$/i.test(name)) continue;
    const content = fs.readFileSync(checkedPath(root, name));
    for (const [extension, encode] of encoders) {
      const relative = `${name}.${extension}`;
      const destination = path.join(root, relative);
      const compressed = content.length >= 1024 ? encode(content) : null;
      if (!compressed || compressed.length >= content.length) {
        // Stable entrypoints can shrink between builds. Do not let the server
        // negotiate an obsolete sidecar left by the previous larger build.
        fs.rmSync(destination, { force: true });
        continue;
      }
      const temporary = `${destination}.${randomUUID()}.tmp`;
      try {
        fs.writeFileSync(temporary, compressed, { flag: 'wx' });
        fs.renameSync(temporary, destination);
      } finally {
        fs.rmSync(temporary, { force: true });
      }
      compressedFiles.push(relative);
    }
  }
  return compressedFiles;
}

export function writeReleaseManifest(directory, outputFiles, { extraPaths = [] } = {}) {
  const root = path.resolve(directory);
  const names = releaseFileNames(root, outputFiles, extraPaths)
    .filter((name) => name !== releaseManifestName).sort();
  const files = names.map((name) => {
    const content = fs.readFileSync(checkedPath(root, name));
    return { path: name, bytes: content.length, sha256: digest(content) };
  });
  for (const entry of ['index.html', 'admin.html']) {
    if (!names.includes(entry)) throw new Error(`Frontend release is missing entrypoint: ${entry}`);
  }
  const manifest = { schemaVersion: 1, releaseSha256: digest(JSON.stringify(files)), files };
  const temporary = path.join(root, `.${releaseManifestName}.${randomUUID()}.tmp`);
  try {
    fs.writeFileSync(temporary, JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' });
    fs.renameSync(temporary, path.join(root, releaseManifestName));
  } finally {
    fs.rmSync(temporary, { force: true });
  }
  verifyReleaseManifest(root, { required: true });
  return manifest;
}

export function verifyReleaseManifest(directory, { required = false } = {}) {
  const root = path.resolve(directory);
  const manifestFile = path.join(root, releaseManifestName);
  const marked = ['index.html', 'admin.html'].some((entry) => {
    const file = path.join(root, entry);
    return fs.existsSync(file) && fs.readFileSync(file, 'utf8').includes(`name="${markerName}"`);
  });
  if (!fs.existsSync(manifestFile)) {
    if (required || marked) throw new Error('Missing frontend release manifest; rebuild before publishing or packaging.');
    return null; // Older unmarked bundles remain readable for rollback.
  }
  const manifest = JSON.parse(fs.readFileSync(checkedPath(root, releaseManifestName), 'utf8'));
  if (manifest?.schemaVersion !== 1 || !Array.isArray(manifest.files)
    || !/^[a-f0-9]{64}$/.test(manifest.releaseSha256 || '')
    || manifest.releaseSha256 !== digest(JSON.stringify(manifest.files))) {
    throw new Error('Invalid frontend release manifest.');
  }
  const names = manifest.files.map((entry) => entry?.path);
  if (names.some((name) => typeof name !== 'string') || new Set(names).size !== names.length
    || JSON.stringify([...names].sort()) !== JSON.stringify(names)
    || !['index.html', 'admin.html'].every((name) => names.includes(name))) {
    throw new Error('Invalid frontend release file inventory.');
  }
  for (const entry of manifest.files) {
    if (!Number.isSafeInteger(entry.bytes) || entry.bytes < 0 || !/^[a-f0-9]{64}$/.test(entry.sha256 || '')) {
      throw new Error('Invalid frontend release file digest.');
    }
    let content;
    try { content = fs.readFileSync(checkedPath(root, entry.path)); }
    catch (error) { throw new Error(`Missing or unsafe frontend release file: ${entry.path}`, { cause: error }); }
    if (content.length !== entry.bytes || digest(content) !== entry.sha256) {
      throw new Error(`Frontend release integrity mismatch: ${entry.path}`);
    }
  }
  return manifest;
}

export function frontendReleasePlugin({ extraPaths = [], stableAliases = [] } = {}) {
  let configuration;
  return {
    name: 'frontend-release-integrity',
    apply: 'build',
    configResolved(config) { configuration = config; },
    transformIndexHtml: {
      order: 'post',
      handler() {
        return [{ tag: 'meta', attrs: { name: markerName, content: '1' }, injectTo: 'head' }];
      },
    },
    generateBundle(_options, bundle) {
      // Smoke tools use these public diagnostic names. Runtime imports always
      // reference hashed chunks; aliases are never a dependency of game code.
      for (const { name, fileName } of stableAliases) {
        const matches = Object.values(bundle).filter((item) => item.type === 'chunk' && item.name === name);
        if (matches.length !== 1) this.error(`Expected one diagnostic chunk for ${name}; found ${matches.length}.`);
        const chunk = matches[0];
        const relative = path.posix.relative(path.posix.dirname(fileName), chunk.fileName);
        const specifier = relative.startsWith('.') ? relative : `./${relative}`;
        const source = `export * from ${JSON.stringify(specifier)};\n`
          + (chunk.exports.includes('default') ? `export { default } from ${JSON.stringify(specifier)};\n` : '');
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
    writeBundle: {
      order: 'post',
      sequential: true,
      handler(output, bundle) {
        const directory = path.resolve(configuration.root, output.dir || configuration.build.outDir);
        const outputFiles = Object.keys(bundle);
        stampClientRevision(directory, outputFiles, { extraPaths });
        const compressedFiles = precompressEmittedFiles(directory, outputFiles, { extraPaths });
        writeReleaseManifest(directory, [...outputFiles, ...compressedFiles, clientRevisionName], { extraPaths });
      },
    },
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] !== '--verify' || !process.argv[3] || process.argv.length !== 4) {
    throw new Error('Usage: node frontend-release.mjs --verify <built-directory>');
  }
  const manifest = verifyReleaseManifest(process.argv[3], { required: true });
  console.log(`Frontend release ${manifest.releaseSha256}: ${manifest.files.length} files verified.`);
}
