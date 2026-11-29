import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import test from 'node:test';
import { ambientAudioInventory } from '../tooling/screen-art-plugin.mjs';
import { validAssetBytes } from '../../scripts/sync-client-assets.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const installed = ambientAudioInventory(root);
const nextTick = () => new Promise(resolve => setImmediate(resolve));
const availabilitySource = readFileSync(new URL('../src/game/shared/ambientAudio.js', import.meta.url), 'utf8');

function availability(inventory) {
  const context = inventory === undefined ? {} : { __TKL_AMBIENT_AUDIO__: inventory };
  vm.runInNewContext(availabilitySource.replace('export function', 'function') +
    ';globalThis.available = hasBundledAmbientAudio;', context);
  return context.available;
}

function fixture(file, inventory = installed) {
  const source = readFileSync(new URL(`../src/game/network/${file}`, import.meta.url), 'utf8');
  const ambientFunction = source.match(/function P\(\) \{[\s\S]*?\n\}/)?.[0];
  assert.ok(ambientFunction, `${file} contains the real ambient loader`);
  const mapName = ambientFunction.match(/\.amb \? ([\w$]+)\[/)[1];
  const escaped = mapName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const mapSource = source.match(new RegExp(`(?:var |, )${escaped} = (\\{[^}]*\\})`))?.[1];
  assert.ok(mapSource, `${file} contains its actual biome mapping`);
  const maps = vm.runInNewContext(`(${mapSource})`);
  const requests = [], plays = [], gains = [], timers = [];
  const sound = {
    ac: { state: 'running', currentTime: 1,
      createGain() {
        const node = { gain: { value: 0, setTargetAtTime() {} },
          connect() { return node; }, disconnect() { node.disconnected = true; } };
        gains.push(node);
        return node;
      },
      decodeAudioData: async bytes => ({ bytes, duration: 5 }),
    }, amb: {},
  };
  const state = { amb: null };
  const context = {
    hasBundledAmbientAudio: availability(inventory),
    M: null, N: new Map(), [mapName]: maps,
    setTimeout: callback => timers.push(callback),
    fetch(url) {
      let resolve;
      const promise = new Promise(done => { resolve = done; });
      requests.push({ url, resolve });
      return promise;
    },
  };
  if (file === 'track.js') Object.assign(context, {
    S: sound, T: state, n: key => `/assets/${key}.mp3`, $e: () => plays.push(context.M),
  });
  else Object.assign(context, {
    w: sound, E: state, o: key => `/assets/${key}.mp3`, rt: () => plays.push(context.M),
  });
  vm.runInNewContext(ambientFunction, context);
  return {
    maps, requests, plays, gains, timers, current: () => context.M,
    select(map) { state.amb = map; context.P(); },
    async finish(index) {
      requests[index].resolve({ ok: true, arrayBuffer: async () => new ArrayBuffer(4) });
      await nextTick();
    },
  };
}

test('ambient inventory records genuine installed MP3 files and is wired into the production build', () => {
  assert.ok(installed.includes('village'));
  for (const key of installed) {
    assert.ok(validAssetBytes(`/assets/amb/${key}.mp3`, readFileSync(`${root}assets/amb/${key}.mp3`)));
  }
  const config = readFileSync(new URL('../vite.config.mjs', import.meta.url), 'utf8');
  assert.match(config, /ambientAudioKeys = ambientAudioInventory\(import\.meta\.dirname\)/);
  assert.match(config, /__TKL_AMBIENT_AUDIO__: JSON\.stringify\(ambientAudioKeys\)/);
});

test('ambient availability follows an incomplete or extended installation and preserves the unbundled village', () => {
  assert.equal(availability([])('village'), false);
  assert.equal(availability(['village'])('meadow'), false);
  assert.equal(availability(['village', 'meadow'])('meadow'), true);
  assert.equal(availability()('village'), true);
  assert.equal(availability()('meadow'), false);
});

for (const file of ['track.js', 'track.v2.js', 'track.v3.js']) {
  test(`${file}: every finite biome skips an absent optional recording before creating a gain or request`, () => {
    const maps = fixture(file).maps;
    assert.equal(new Set(Object.values(maps)).size, 18);
    assert.equal(maps.bichThao, 'meadow');
    for (const [map, recording] of Object.entries(maps)) {
      if (installed.includes(recording)) continue;
      const f = fixture(file);
      f.select(map);
      assert.deepEqual(f.requests, [], `${map} must not request missing ${recording}.mp3`);
      assert.deepEqual(f.gains, []);
      assert.equal(f.current(), null);
    }
  });

  test(`${file}: the actual village recording still fetches, decodes and shares its pending/cached request`, async () => {
    const f = fixture(file);
    f.select('vanKhe');
    f.select('vanKhe');
    assert.equal(f.requests.length, 1);
    assert.equal(f.requests[0].url, '/assets/amb/village.mp3');
    f.select('bichThao');
    assert.equal(f.current(), null);
    f.select('vanKhe');
    assert.equal(f.requests.length, 1, 'returning during decode reuses the original promise');
    await f.finish(0);
    assert.equal(f.plays.length, 1);
    assert.equal(f.current().id, 'village');
    assert.equal(f.current().buf.duration, 5);
  });

  test(`${file}: a stale decoded recording cannot replace the current biome after a handoff`, async () => {
    const f = fixture(file, ['village', 'meadow']);
    f.select('vanKhe');
    f.select('bichThao');
    await f.finish(0);
    assert.equal(f.current().id, 'meadow');
    assert.equal(f.current().buf, null);
    assert.deepEqual(f.plays, []);
    await f.finish(1);
    assert.equal(f.plays.length, 1);
    assert.equal(f.plays[0].id, 'meadow');
  });
}
