#!/usr/bin/env node
import { link, mkdir, readFile, stat, unlink, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import { assetVariantInventory, headMotionInventory, screenArtInventory } from '../web/tooling/screen-art-plugin.mjs';

const webRoot = fileURLToPath(new URL('../web/', import.meta.url));
const publicOrigin = 'https://thiendaoh5.fun';
const indexes = ['artIndex.v3.js', 'artIndex.v2.js', 'artIndex.v4.js', 'artIndex.js', 'artIndex.kd.js'];
// The KD registry retained these obsolete names. evPage uses the six generic
// pass/login/task/exchange/chest/boost papers; Bách Quỷ uses ev-bachquy artwork.
const inventoryOnlyKeys = new Set(['art/ev-paper-bachquy', 'art/ev-paper-bachquy-land']);

export async function clientAssetInventory({ recoverOptional = false } = {}) {
  globalThis.__TKL_SCREEN_ART__ = screenArtInventory(webRoot);
  globalThis.__TKL_ASSET_VARIANTS__ = assetVariantInventory(webRoot);
  const installedHeads = headMotionInventory(webRoot);
  globalThis.__TKL_HEAD_MOTION__ = installedHeads;
  const urls = new Map();
  const inventoryOnly = new Map();
  const optionalUnavailable = new Map();
  const add = (art, key, extension, target = urls) => {
    const url = new URL(art.n(key, extension), publicOrigin);
    if (url.origin !== publicOrigin || !/^\/assets\/[\w./-]+\.(?:webp|mp3|json)$/.test(url.pathname)) {
      throw new Error(`Unexpected client asset URL: ${url.href}`);
    }
    if (url.pathname.split('/').some((part) => part === '..' || part.startsWith('.'))) {
      throw new Error(`Unsafe client asset path: ${url.pathname}`);
    }
    target.set(url.pathname, url);
  };
  for (const index of indexes) {
    const moduleUrl = pathToFileURL(join(webRoot, 'src/game/data', index));
    // Recovery deliberately reads the original optional motion registry. Check
    // mode uses the same installed inventory as the production build instead.
    moduleUrl.searchParams.set('assetInventory', recoverOptional ? 'recovery' : 'installed');
    if (recoverOptional) delete globalThis.__TKL_HEAD_MOTION__;
    const art = await import(moduleUrl);
    for (const key of art._) {
      const extension = /^(?:amb|sfx|music)\//.test(key) ? 'mp3' : 'webp';
      if (inventoryOnlyKeys.has(key)) {
        add(art, key, extension, inventoryOnly);
        continue;
      }
      // core/assets*.js loads atlas pairs in place of the source sheet.
      if (art.v.has(key)) {
        add(art, `${key}.a`, 'webp');
        add(art, `${key}.a`, 'json');
      } else {
        add(art, key, extension);
      }
      if (art.b.has(key)) {
        add(art, `${key}.s`, 'webp');
        if (art.v.has(key)) {
          add(art, `${key}.as`, 'webp');
          add(art, `${key}.as`, 'json');
        }
      }
      if (art.c(key)) add(art, `${key}.big`, 'webp');
    }
    for (const key of art.y) add(art, `head/${key}`, 'json');
    if (!recoverOptional) {
      // Keep absent source entries visible in the audit even though existing
      // sprite placement handles them without requesting a broken JSON URL.
      const rawUrl = new URL(moduleUrl);
      rawUrl.searchParams.set('assetInventory', 'recovery');
      delete globalThis.__TKL_HEAD_MOTION__;
      const raw = await import(rawUrl);
      for (const key of raw.y) if (!art.y.has(key)) add(raw, `head/${key}`, 'json', optionalUnavailable);
      globalThis.__TKL_HEAD_MOTION__ = installedHeads;
    }
  }
  globalThis.__TKL_HEAD_MOTION__ = installedHeads;
  const sorted = (values) => [...values].sort((a, b) => a.pathname.localeCompare(b.pathname));
  return {
    urls: sorted(urls.values()), inventoryOnly: sorted(inventoryOnly.values()),
    optionalUnavailable: sorted(optionalUnavailable.values()),
  };
}

export async function clientAssetUrls() {
  return (await clientAssetInventory()).urls;
}

export function validAssetBytes(pathname, bytes) {
  if (extname(pathname) === '.webp') {
    return bytes.length >= 20 && bytes.toString('ascii', 0, 4) === 'RIFF'
      && bytes.toString('ascii', 8, 12) === 'WEBP'
      && bytes.readUInt32LE(4) + 8 === bytes.length;
  }
  if (extname(pathname) === '.mp3') {
    return bytes.length >= 4 && (bytes.toString('ascii', 0, 3) === 'ID3'
      || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0));
  }
  if (extname(pathname) === '.json') {
    let value;
    try { value = JSON.parse(bytes.toString('utf8')); } catch { return false; }
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    if (pathname.startsWith('/assets/head/')) {
      const clips = Object.values(value);
      return clips.length > 0 && clips.every((clip) => clip && typeof clip === 'object'
        && Number.isFinite(clip.w) && clip.w > 0 && Number.isFinite(clip.h) && clip.h > 0
        && Array.isArray(clip.f) && clip.f.length > 0
        && clip.f.every((frame) => Array.isArray(frame) && frame.length >= 3 && frame.every(Number.isFinite)));
    }
    return /\.(?:a|as)\.json$/.test(pathname) && value.frames && typeof value.frames === 'object'
      && Number.isFinite(value.meta?.size?.w) && value.meta.size.w > 0
      && Number.isFinite(value.meta?.size?.h) && value.meta.size.h > 0;
  }
  return false;
}

async function exists(pathname) {
  try { return (await stat(pathname)).isFile(); } catch { return false; }
}

async function downloadAsset(url) {
  const target = resolve(webRoot, `.${url.pathname}`);
  if (await exists(target)) return null;
  let response;
  for (let attempt = 0; attempt < 3; attempt++) {
    response = await fetch(url, { signal: AbortSignal.timeout(30_000), redirect: 'error' });
    if (response.status < 500 && response.status !== 429) break;
    await response.body?.cancel();
  }
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`HTTP ${response.status}`);
  }
  const type = response.headers.get('content-type')?.split(';')[0];
  const expectedType = { '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.json': 'application/json' }[extname(url.pathname)];
  if (type !== expectedType && type !== 'application/octet-stream') {
    await response.body?.cancel();
    throw new Error(`Unexpected content type: ${type}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!validAssetBytes(url.pathname, bytes)) throw new Error('Invalid or truncated media body');
  await mkdir(dirname(target), { recursive: true });
  const temporary = `${target}.download-${randomUUID()}`;
  let published = false;
  try {
    await writeFile(temporary, bytes, { flag: 'wx' });
    // Publishing a completed download must never overwrite an existing asset.
    try { await link(temporary, target); published = true; } catch (error) { if (error.code !== 'EEXIST') throw error; }
  } finally {
    await unlink(temporary).catch(() => {});
  }
  return published ? {
    path: url.pathname, sourceUrl: url.href, contentType: type,
    bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'),
    retrievedAt: new Date().toISOString(),
  } : null;
}

async function main() {
  const arguments_ = process.argv.slice(2);
  if (arguments_.some((value) => value !== '--download' && value !== '--check' && !value.startsWith('--manifest='))) {
    throw new Error('Usage: node scripts/sync-client-assets.mjs [--check|--download] [--manifest=path.json]');
  }
  const manifest = arguments_.find((value) => value.startsWith('--manifest='))?.slice('--manifest='.length);
  if (manifest !== undefined && (!manifest || !arguments_.includes('--download'))) {
    throw new Error('--manifest requires a nonempty path and --download');
  }
  const { urls, inventoryOnly, optionalUnavailable } = await clientAssetInventory({ recoverOptional: arguments_.includes('--download') });
  const missing = [], invalid = [];
  for (const url of urls) {
    const target = resolve(webRoot, `.${url.pathname}`);
    if (!await exists(target)) missing.push(url);
    else if (url.pathname.endsWith('.json') && !validAssetBytes(url.pathname, await readFile(target))) invalid.push(url);
  }
  console.log(`Client asset inventory: ${urls.length} resources, ${missing.length} missing.`);
  if (invalid.length) {
    console.error(`Invalid existing runtime JSON: ${invalid.length}.`);
    for (const url of invalid) console.error(`  ${url.pathname}`);
    process.exitCode = 1;
  }
  console.log(`Legacy registry entries without runtime consumers: ${inventoryOnly.length}.`);
  for (const url of inventoryOnly) console.log(`  ${url.pathname}`);
  if (optionalUnavailable.length) console.log(`Unavailable optional head tracking (ordinary sprite placement retained): ${optionalUnavailable.length}.`);
  if (!arguments_.includes('--download')) {
    for (const url of missing) console.log(url.pathname);
    if (missing.length) process.exitCode = 1;
    return;
  }
  let cursor = 0, downloaded = 0, completed = 0;
  const failures = [], restored = [];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (cursor < missing.length) {
      const url = missing[cursor++];
      try {
        const record = await downloadAsset(url);
        if (record) { downloaded++; restored.push(record); }
      }
      catch (error) { failures.push(`${url.pathname}: ${error.message}`); }
      completed++;
      if (completed % 50 === 0 || completed === missing.length) {
        console.log(`Checked ${completed}/${missing.length}: ${downloaded} restored, ${failures.length} failed.`);
      }
    }
  }));
  if (manifest) {
    const target = resolve(manifest);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, `${JSON.stringify({
      sourceOrigin: publicOrigin, resources: urls.length,
      restored: restored.sort((a, b) => a.path.localeCompare(b.path)), failures,
    }, null, 2)}\n`, { flag: 'wx' });
    console.log(`Download provenance: ${target}`);
  }
  for (const failure of failures) console.error(failure);
  if (failures.length) process.exitCode = 1;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  await main();
}
