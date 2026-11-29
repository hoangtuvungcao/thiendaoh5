// Observe the real scene in verify-projects.mjs's disposable browser/account.
// Actors and settings stay authoritative. If the village spawn has no visible
// creatures, temporarily aim the fixture camera at an existing monster.
import assert from 'node:assert/strict';

async function observeAnimation() {
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const until = async (condition, label, timeout = 15000) => {
    const deadline = performance.now() + timeout;
    while (!condition()) {
      if (performance.now() > deadline) throw Error(`Animation fixture timed out: ${label}`);
      await pause(80);
    }
  };
  await until(() => {
    const scene = window.TKL?.bridge?.scene;
    return scene?.ctrl && scene.views?.get(scene.selfId) && scene.worldAmbience?.alive;
  }, 'world/ambience readiness');
  const scene = window.TKL.bridge.scene, ambience = scene.worldAmbience;
  const camera = scene.cameras.main;
  let cameraPose = null, cameraProbe = null;
  const errors = [], monsters = new Map(), wind = new Map();
  const NativeWorker = window.Worker;
  const workers = [];
  if (typeof NativeWorker === 'function') window.Worker = class extends NativeWorker {
    constructor(url, options) {
      super(url, options);
      const record = { url: String(url), messages: 0, atlases: 0, errors: [] };
      workers.push(record);
      this.addEventListener('message', event => {
        record.messages++;
        if (event.data?.bitmap) record.atlases++;
        if (event.data?.error) record.errors.push('Atlas rasterization failed');
      });
      this.addEventListener('error', event => record.errors.push(event.message || 'Worker failed to load'));
    }
  };
  const support = { worker: typeof Worker === 'function', offscreenCanvas: typeof OffscreenCanvas === 'function', bitmap: typeof createImageBitmap === 'function' };
  const initialSettings = ambience.settings() ?? {};
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 48;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  let samples = 0, ticks = 0, visibleMonsters = 0, eligibleMonsters = 0, atlasTextures = 0;
  let observedEligible = false;
  let liquidCount = 0, sourceCount = 0, windCount = 0, sourceDraws = 0, waterDraws = 0;
  const onError = event => errors.push(String(event.error?.stack || event.reason || event.message));
  const onUpdate = () => { ticks++; };
  addEventListener('error', onError);
  addEventListener('unhandledrejection', onError);
  scene.events.on('update', onUpdate);
  const hashFrame = sprite => {
    if (!context) return null;
    const frame = sprite.frame, source = frame?.source?.image ?? sprite.texture.getSourceImage();
    context.clearRect(0, 0, 48, 48);
    context.drawImage(source, frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight, 0, 0, 48, 48);
    const bytes = context.getImageData(0, 0, 48, 48).data;
    let hash = 2166136261;
    for (const byte of bytes) hash = Math.imul(hash ^ byte, 16777619);
    return (hash >>> 0).toString(16);
  };
  const sample = () => {
    if (window.TKL.bridge.scene !== scene || scene.worldAmbience !== ambience) throw Error('Scene changed while observing animation');
    samples++;
    visibleMonsters = eligibleMonsters = 0;
    atlasTextures = Object.keys(scene.textures.list).filter(key => key.startsWith('motion/monster/')).length;
    const rect = scene.cameras.main.worldView;
    for (const [id, view] of scene.views) {
      if (view.kind !== 'monster' || view.dead || view.c?.active === false || view.c?.visible === false || view.spr?.active === false || view.spr?.visible === false) continue;
      const bounds = view.spr?.getBounds?.();
      if (!bounds || bounds.right <= rect.x || bounds.x >= rect.right || bounds.bottom <= rect.y || bounds.y >= rect.bottom) continue;
      visibleMonsters++;
      const source = view.idleTex || '';
      const mobId = source.replace(/^mob\//, '');
      const state = scene.state()?.monsters?.get(id);
      const definition = window.TKL.data?.monsters?.[state?.kind] ?? {};
      if (!source.startsWith('mob/') || definition.cart || definition.ward || definition.siege && definition.siege !== 'guard' ||
        /^(?:siege(?!Guard)|tieuXa|tinhTru|tinhToa)/.test(mobId) || /-(?:crack|broken|side|ally|foe)$/.test(mobId)) continue;
      eligibleMonsters++;
      observedEligible = true;
      const texture = view.spr.texture.key;
      if (!texture.startsWith('motion/monster/')) continue;
      let record = monsters.get(id);
      if (!record) {
        record = { id, source, texture, boss: !!view.bossBar, pixelProbe: monsters.size < 3,
          frames: new Set(), hashes: new Set(), samples: 0 };
        monsters.set(id, record);
      }
      record.samples++;
      const frame = String(view.spr.frame.name);
      if (!record.frames.has(frame) && record.hashes.size < 3 && record.pixelProbe) {
        const hash = hashFrame(view.spr);
        if (hash) record.hashes.add(hash);
      }
      record.frames.add(frame);
    }
    windCount = Math.max(windCount, ambience.activeWind.length);
    liquidCount = Math.max(liquidCount, ambience.liquids.length);
    sourceCount = Math.max(sourceCount, ambience.sources.length);
    if (ambience.water?.visible && ambience.water.commandBuffer?.length) waterDraws++;
    sourceDraws = Math.max(sourceDraws, [...ambience.drawings.values()].filter(graphics => graphics.visible && graphics.commandBuffer?.length).length);
    for (const record of ambience.activeWind) {
      if (record.object.active === false || record.object.visible === false) continue;
      const key = `${record.key}:${record.x}:${record.y}`;
      const rotation = record.object.rotation;
      if (!Number.isFinite(rotation)) throw Error(`Nonfinite scenery rotation: ${key}`);
      const previous = wind.get(key);
      if (previous) {
        previous.min = Math.min(previous.min, rotation);
        previous.max = Math.max(previous.max, rotation);
      } else wind.set(key, { min: rotation, max: rotation });
    }
  };
  try {
    sample();
    // Give the initial player viewport enough observations before probing a
    // creature elsewhere, so foliage culling cannot erase the wind evidence.
    for (let index = 0; index < 7; index++) {
      await pause(80);
      sample();
    }
    if (!eligibleMonsters) {
      const target = [...scene.views.values()].filter(view => view.kind === 'monster' && !view.dead && view.monsterAnimator)
        .sort((a, b) => (a.x - camera.midPoint.x) ** 2 + (a.y - camera.midPoint.y) ** 2 -
          (b.x - camera.midPoint.x) ** 2 - (b.y - camera.midPoint.y) ** 2)[0];
      if (target) {
        cameraPose = { follow: camera._follow, x: camera.scrollX, y: camera.scrollY,
          roundPixels: camera.roundPixels, lerpX: camera.lerp.x, lerpY: camera.lerp.y,
          offsetX: camera.followOffset.x, offsetY: camera.followOffset.y };
        camera.stopFollow().centerOn(target.x, target.y);
        cameraProbe = target.idleTex;
        await pause(160);
      }
    }
    const atlasDeadline = performance.now() + 15000;
    // Worker rasterization is asynchronous. A map with no visible creatures can
    // still verify the environment without manufacturing a monster encounter.
    do {
      sample();
      if (monsters.size || !Object.values(support).every(Boolean) || !cameraProbe && !eligibleMonsters) break;
      await pause(100);
    } while (performance.now() < atlasDeadline && !errors.length);
    const sampleUntil = performance.now() + 1900;
    do {
      await pause(80);
      sample();
    } while (performance.now() < sampleUntil && !errors.length);
    return {
      map: scene.mapId, samples, ticks, support, cameraProbe, calm: !!initialSettings.calm, lite: !!initialSettings.lite,
      visibleMonsters, eligibleMonsters, observedEligible, atlasTextures,
      monsters: [...monsters.values()].map(record => ({ ...record, frames: record.frames.size, hashes: record.hashes.size })),
      workers,
      actorDiagnostics: [...scene.views.values()].filter(view => view.kind === 'monster' && view.c?.visible).slice(0, 4)
        .map(view => ({ source: view.idleTex, texture: view.spr.texture.key, animator: !!view.monsterAnimator,
          frozen: view.frozen, freezeUntil: view.freezeUntil, dead: view.dead, phase: view.phase,
          sourceExists: scene.textures.exists(view.idleTex), sourceHeight: scene.textures.get(view.idleTex).get().cutHeight,
          failed: scene.failed.has(view.idleTex) })),
      environment: {
        wind: windCount, movingWind: [...wind.values()].filter(record => record.max - record.min > 0.00001).length,
        sources: sourceCount, sourceDraws, liquids: liquidCount, waterDraws,
      }, errors,
    };
  } finally {
    window.Worker = NativeWorker;
    if (cameraPose && window.TKL.bridge.scene === scene) {
      if (cameraPose.follow) camera.startFollow(cameraPose.follow, cameraPose.roundPixels,
        cameraPose.lerpX, cameraPose.lerpY, cameraPose.offsetX, cameraPose.offsetY);
      else camera.setScroll(cameraPose.x, cameraPose.y);
    }
    scene.events.off('update', onUpdate);
    removeEventListener('error', onError);
    removeEventListener('unhandledrejection', onError);
    canvas.width = canvas.height = 0;
  }
}

export async function checkH5Animation(command) {
  const evaluated = await command('Runtime.evaluate', {
    expression: `(${observeAnimation.toString()})()`, awaitPromise: true, returnByValue: true,
  }, 40000);
  assert(!evaluated.exceptionDetails, evaluated.exceptionDetails?.exception?.description || JSON.stringify(evaluated.exceptionDetails));
  const result = evaluated.result.value;
  assert.deepEqual(result.errors, [], 'Monster/environment animation raised browser JavaScript errors');
  assert(result.samples >= 5 && result.ticks >= 3, `The actual scene did not keep ticking: ${JSON.stringify(result)}`);
  if (result.observedEligible && Object.values(result.support).every(Boolean)) {
    assert(result.monsters.length > 0, `Visible monsters never received a generated atlas within 15 seconds: ${JSON.stringify(result)}`);
    if (!result.calm) {
      assert(result.monsters.some(monster => monster.frames >= 2), `Visible monster frames did not change: ${JSON.stringify(result)}`);
      assert(result.monsters.some(monster => monster.hashes >= 2), `Changing monster frames did not contain distinct artwork: ${JSON.stringify(result)}`);
    }
  }
  if (!result.calm && result.environment.wind) assert(result.environment.movingWind > 0, `Visible foliage did not respond to wind: ${JSON.stringify(result)}`);
  if (!result.calm && result.environment.sources) assert(result.environment.sourceDraws > 0, `Visible water/fire/light sources drew no decoration: ${JSON.stringify(result)}`);
  if (!result.calm && result.environment.liquids) assert(result.environment.waterDraws > 0, `Visible liquid tiles drew no moving highlights: ${JSON.stringify(result)}`);
  return result;
}
