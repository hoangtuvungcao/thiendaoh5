import { MONSTER_CLIPS, getMonsterRig } from "./monsterRig.js";

const CACHE_BYTES = 48 * 1024 * 1024;
const INACTIVE_GRACE_MS = 2000;
const JOB_TIMEOUT_MS = 15000;
const MAX_QUEUED = 4;
const TAU = Math.PI * 2;
const managers = new WeakMap();
let managerSequence = 0;

function closeBitmap(bitmap) {
  try { bitmap?.close?.(); } catch { /* Already transferred or closed. */ }
}

const clock = () => globalThis.performance?.now?.() ?? Date.now();
const wrap = (value) => ((value % 1) + 1) % 1;
const activeProgress = (value) => Number.isFinite(value) && value >= 0 && value <= 1;

// Phase comes from distance travelled, so a correction or a held position
// cannot make a creature's feet run in place. Action clips retain both ends.
export function selectMonsterFrame(rig, state, clips = MONSTER_CLIPS) {
  let name = "idle", progress = 0;
  for (const action of ["attack", "cast", "hurt"]) {
    if (activeProgress(state[action])) {
      name = action;
      progress = state[action];
      break;
    }
  }
  if (name === "idle") {
    if (state.moving) {
      name = "walk";
      progress = wrap((Number(state.phase) || 0) / TAU);
    } else if (!state.calm) {
      progress = wrap((Number(state.time) || 0) / Math.max(100, rig.idleMs || 2000) +
        (Number(state.seed) || 0));
    }
  }
  const count = clips[name].frames;
  return { clip: name, frame: Math.min(count - 1, Math.floor(progress * count)) };
}

function sourceFrame(textures, key) {
  if (!textures.exists(key)) return null;
  const texture = textures.get(key), frame = texture?.get?.();
  const image = frame?.source?.image ?? texture?.source?.[0]?.image;
  const width = Number(frame?.cutWidth ?? frame?.realWidth ?? image?.width);
  const height = Number(frame?.cutHeight ?? frame?.realHeight ?? image?.height);
  if (!image || !Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) return null;
  return { image, width, height, x: Number(frame?.cutX) || 0, y: Number(frame?.cutY) || 0 };
}

function createManager(textures) {
  const managerId = ++managerSequence;
  const entries = new Map(), owners = new Map(), queue = [];
  let worker = null, active = null, entrySequence = 0, jobSequence = 0;
  let bytes = 0, reservedBytes = 0, disabled = false, disposed = false;
  let cleanupTimer = null;

  function evict(entry) {
    if (entry.state !== "ready") return;
    if (textures.exists(entry.atlasKey)) textures.remove(entry.atlasKey);
    closeBitmap(entry.bitmap);
    bytes -= entry.bytes;
    entry.bitmap = null;
    entry.bytes = 0;
    entry.layout = null;
    entry.state = "idle";
  }

  function trim(now = clock()) {
    for (const [key, entry] of entries) {
      if (entry.refs || entry === active || entry.state === "queued" ||
          now - entry.lastUsed < INACTIVE_GRACE_MS) continue;
      evict(entry);
      entries.delete(key);
    }
  }

  function scheduleTrim() {
    if (cleanupTimer || disposed) return;
    cleanupTimer = setTimeout(() => {
      cleanupTimer = null;
      trim();
      pump();
      // A second actor may have released its atlas shortly after the first.
      // Keep a timer until every inactive entry has received its own grace.
      if ([...entries.values()].some(entry => !entry.refs)) scheduleTrim();
    }, INACTIVE_GRACE_MS + 10);
  }

  function settle(entry) {
    clearTimeout(entry.timer);
    reservedBytes -= entry.reservedBytes || 0;
    entry.reservedBytes = 0;
    entry.timer = null;
    if (active === entry) active = null;
  }

  function stopWorker() {
    if (worker) {
      worker.onmessage = worker.onerror = worker.onmessageerror = null;
      worker.terminate();
      worker = null;
    }
    if (active) {
      const entry = active;
      settle(entry);
      entry.state = "failed";
    }
    for (const entry of queue.splice(0)) entry.state = "failed";
  }

  function disable() {
    disabled = true;
    stopWorker();
  }

  function getWorker() {
    if (worker) return worker;
    worker = new Worker(new URL("./monsterAnimationWorker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => {
      const entry = active;
      if (disposed || !entry || data?.id !== entry.jobId) {
        closeBitmap(data?.bitmap);
        return;
      }
      settle(entry);
      const layout = data?.layout;
      if (data.error || !data.bitmap || !layout ||
          layout.width !== entry.width || layout.height !== entry.height ||
          layout.atlasWidth !== data.bitmap.width || layout.atlasHeight !== data.bitmap.height ||
          layout.atlasWidth > 2048 || layout.atlasHeight > 2048) {
        closeBitmap(data?.bitmap);
        entry.state = "failed";
        pump();
        return;
      }
      if (!entry.refs) {
        closeBitmap(data.bitmap);
        entry.state = "idle";
        scheduleTrim();
        pump();
        return;
      }
      try {
        const texture = textures.addImage(entry.atlasKey, data.bitmap);
        if (!texture) throw Error("Monster atlas texture unavailable");
        for (let index = 0; index < layout.frames; index++) {
          const frame = texture.add(index, 0, index % layout.columns * layout.width,
            Math.floor(index / layout.columns) * layout.height, layout.width, layout.height);
          // WebGL ignores UNPACK_FLIP_Y for ImageBitmap. This Phaser renderer
          // uploads ordinary images flipped and uses matching inverted UVs;
          // bitmap frames therefore need the opposite V coordinates. The
          // source bitmap and Canvas2D cut coordinates stay upright, and the
          // actor's own flip flags remain under the actor renderer's control.
          if (frame?.source?.flipY) {
            frame.setUVs(layout.width, layout.height, frame.u0, 1 - frame.v0,
              frame.u1, 1 - frame.v1);
          }
        }
        entry.layout = layout;
        entry.bitmap = data.bitmap;
        entry.bytes = layout.atlasWidth * layout.atlasHeight * 8;
        bytes += entry.bytes;
        entry.state = "ready";
      } catch {
        if (textures.exists(entry.atlasKey)) textures.remove(entry.atlasKey);
        closeBitmap(data.bitmap);
        entry.state = "failed";
      }
      pump();
    };
    worker.onerror = (event) => {
      event.preventDefault?.();
      disable();
    };
    worker.onmessageerror = disable;
    return worker;
  }

  function dimensions(entry, source) {
    trim();
    let totalWeight = 2;
    for (const item of entries.values()) if (item.refs) totalWeight += item.rig.boss ? 2.4 : 1;
    const fairShare = CACHE_BYTES * (entry.rig.boss ? 2.4 : 1) / totalWeight;
    const available = CACHE_BYTES - bytes - reservedBytes;
    const maxBytes = Math.min(fairShare, available);
    const totalFrames = Object.values(MONSTER_CLIPS).reduce((sum, clip) => sum + clip.frames, 0);
    const slots = Math.ceil(totalFrames / 8) * 8;
    const aspect = Math.min(source.width, source.height) / Math.max(source.width, source.height);
    const budgetDimension = Math.floor(Math.sqrt(maxBytes / (slots * 8 * aspect)));
    const preferred = entry.rig.boss ? 256 : 160;
    const longest = Math.min(preferred, Math.max(source.width, source.height), budgetDimension);
    // Do not replace readable source art with a tiny, heavily downsampled atlas.
    if (longest < Math.min(entry.rig.boss ? 112 : 72, Math.max(source.width, source.height))) return null;
    const scale = Math.min(1, longest / Math.max(source.width, source.height));
    const width = Math.max(1, Math.floor(source.width * scale));
    const height = Math.max(1, Math.floor(source.height * scale));
    return { width, height, bytes: width * height * slots * 8 };
  }

  function pump() {
    if (disposed || disabled || active) return;
    while (queue.length) {
      const entry = queue.shift();
      if (!entry.refs) {
        entry.state = "idle";
        continue;
      }
      const source = sourceFrame(textures, entry.sourceKey);
      const size = source && dimensions(entry, source);
      if (!size) {
        entry.state = "idle";
        entry.retryAt = clock() + 500;
        continue;
      }
      active = entry;
      entry.state = "working";
      entry.jobId = ++jobSequence;
      entry.width = size.width;
      entry.height = size.height;
      entry.originalHeight = source.height;
      entry.reservedBytes = size.bytes;
      reservedBytes += size.bytes;
      try {
        const target = getWorker();
        entry.timer = setTimeout(disable, JOB_TIMEOUT_MS);
        Promise.resolve().then(() => createImageBitmap(source.image,
          source.x, source.y, source.width, source.height,
          { resizeWidth: size.width, resizeHeight: size.height, resizeQuality: "high" }))
          .then((bitmap) => {
            if (active !== entry || disposed || disabled) {
              closeBitmap(bitmap);
              return;
            }
            try {
              target.postMessage({ id: entry.jobId, bitmap,
                options: { width: size.width, height: size.height, rig: entry.rig } }, [bitmap]);
            } catch {
              closeBitmap(bitmap);
              disable();
            }
          }, () => {
            if (active !== entry) return;
            settle(entry);
            entry.state = "failed";
            pump();
          });
      } catch {
        disable();
      }
      return;
    }
  }

  function ensure(entry) {
    if (disposed || disabled || !entry.refs || entry.state !== "idle" ||
        clock() < entry.retryAt || queue.length >= MAX_QUEUED) return;
    entry.state = "queued";
    queue.push(entry);
    pump();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearTimeout(cleanupTimer);
    cleanupTimer = null;
    stopWorker();
    for (const entry of entries.values()) evict(entry);
    entries.clear();
    managers.delete(textures);
  }

  return {
    attach(scene, handle) {
      let owner = owners.get(scene);
      if (!owner) {
        const events = scene.sys?.events ?? scene.events;
        owner = { handles: new Set(), events, close: null };
        owner.close = () => {
          events?.off?.("shutdown", owner.close);
          events?.off?.("destroy", owner.close);
          for (const item of [...owner.handles]) item.destroy();
          owners.delete(scene);
          if (!owners.size) dispose();
        };
        owners.set(scene, owner);
        events?.once?.("shutdown", owner.close);
        events?.once?.("destroy", owner.close);
      }
      owner.handles.add(handle);
    },
    acquire(sourceKey, rig) {
      const key = `${sourceKey}\0${rig.type}\0${rig.boss ? 1 : 0}`;
      let entry = entries.get(key);
      if (!entry) {
        entry = { sourceKey, rig, refs: 0, state: "idle", retryAt: 0, lastUsed: clock(),
          atlasKey: `motion/monster/${managerId}/${++entrySequence}`, bitmap: null,
          layout: null, bytes: 0, reservedBytes: 0, timer: null };
        entries.set(key, entry);
      }
      entry.refs++;
      entry.lastUsed = clock();
      return entry;
    },
    release(scene, handle, entry) {
      owners.get(scene)?.handles.delete(handle);
      entry.refs = Math.max(0, entry.refs - 1);
      entry.lastUsed = clock();
      if (!entry.refs) scheduleTrim();
    },
    update(entry) {
      if (disposed) return false;
      entry.lastUsed = clock();
      if (entry.state === "ready" && !textures.exists(entry.atlasKey)) {
        closeBitmap(entry.bitmap);
        bytes -= entry.bytes;
        entry.bitmap = null;
        entry.bytes = 0;
        entry.layout = null;
        entry.state = "idle";
      }
      ensure(entry);
      return entry.state === "ready";
    },
  };
}

// This object changes only the sprite frame. Origin, tint, facing, hit flashes,
// scale and the existing world transform remain with the actor renderer.
export function createMonsterAnimator(scene, textureKey, definition) {
  const rig = getMonsterRig(textureKey, definition);
  if (!rig || !scene?.textures || typeof Worker !== "function" ||
      typeof OffscreenCanvas !== "function" || typeof createImageBitmap !== "function") return null;
  let manager = managers.get(scene.textures);
  if (!manager) {
    manager = createManager(scene.textures);
    managers.set(scene.textures, manager);
  }
  const entry = manager.acquire(textureKey, rig);
  let destroyed = false;
  const handle = {
    update(sprite, state) {
      if (destroyed || !sprite || !manager.update(entry)) return null;
      const selection = selectMonsterFrame(rig, state, entry.layout.clips);
      const frame = entry.layout.clips[selection.clip].start + selection.frame;
      if (sprite.texture?.key !== entry.atlasKey || String(sprite.frame?.name) !== String(frame)) {
        sprite.setTexture(entry.atlasKey, frame);
      }
      return entry.originalHeight / entry.layout.height;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      manager.release(scene, handle, entry);
    },
  };
  manager.attach(scene, handle);
  return handle;
}
