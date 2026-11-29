// Compose portrait shadows off the rendering thread. Each caller owns its
// renderer and the returned bitmaps; the source image always remains usable.
const MAX_DIMENSION = 4096;
const MAX_PIXELS = 4 * 1024 * 1024;

function closeBitmap(bitmap) {
  try { bitmap?.close?.(); } catch { /* Already transferred or closed. */ }
}

function closeLayers(layers) {
  closeBitmap(layers?.front);
  closeBitmap(layers?.back);
}

function layerOptions(options) {
  if (!options) return null;
  const width = Math.round(options.width), height = Math.round(options.height);
  const padding = Math.ceil(options.padding ?? 0);
  const glow = Number(options.glow ?? 0), offsetY = Number(options.offsetY ?? 0);
  const outerWidth = width + padding * 2, outerHeight = height + padding * 2;
  if (![width, height, padding, glow, offsetY].every(Number.isFinite) ||
      width < 1 || height < 1 || padding < 0 || padding > 512 ||
      glow < 0 || glow > 512 || Math.abs(offsetY) > 512 ||
      outerWidth > MAX_DIMENSION || outerHeight > MAX_DIMENSION ||
      outerWidth * outerHeight > MAX_PIXELS ||
      typeof options.accent !== "string" || typeof options.shadow !== "string") return null;
  return { width, height, padding, glow, offsetY,
    accent: options.accent, shadow: options.shadow };
}

export function createPortraitLayerRenderer({ maxQueue = 4, timeoutMs = 15000 } = {}) {
  const queueLimit = Math.max(0, Math.min(8, Math.floor(Number(maxQueue) || 0)));
  const timeout = Math.max(1, Math.min(60000, Number(timeoutMs) || 15000));
  const queue = [];
  let worker = null, active = null, sequence = 0, destroyed = false, disabled = false;

  function settle(job, result) {
    clearTimeout(job.timer);
    job.resolve(result);
  }

  function stop() {
    disabled = true;
    if (worker) {
      worker.onmessage = worker.onerror = worker.onmessageerror = null;
      worker.terminate();
      worker = null;
    }
    const job = active;
    active = null;
    if (job) settle(job, null);
    for (const waiting of queue.splice(0)) settle(waiting, null);
  }

  function finish(job, result) {
    if (active !== job) {
      closeLayers(result);
      return;
    }
    active = null;
    settle(job, result);
    pump();
  }

  function getWorker() {
    if (worker) return worker;
    worker = new Worker(new URL("./portraitLayersWorker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => {
      const job = active;
      if (!job || data?.id !== job.id) {
        closeLayers(data);
        return;
      }
      if (!data.front || !data.back || data.error) {
        closeLayers(data);
        stop();
        return;
      }
      finish(job, { front: data.front, back: data.back });
    };
    worker.onerror = (event) => {
      event.preventDefault?.();
      stop();
    };
    worker.onmessageerror = stop;
    return worker;
  }

  function pump() {
    if (destroyed || disabled || active || !queue.length) return;
    const job = active = queue.shift();
    try {
      const target = getWorker();
      job.timer = setTimeout(stop, timeout);
      // Clone and resize only the active request. Transferring the caller's
      // bitmap would detach it and make the synchronous fallback unusable.
      Promise.resolve().then(() => createImageBitmap(job.source, {
        resizeWidth: job.options.width, resizeHeight: job.options.height,
        resizeQuality: "high",
      })).then((bitmap) => {
        if (active !== job || destroyed || disabled) {
          closeBitmap(bitmap);
          return;
        }
        try {
          target.postMessage({ id: job.id, bitmap, options: job.options }, [bitmap]);
        } catch {
          closeBitmap(bitmap);
          stop();
        }
      }, () => finish(job, null));
    } catch {
      stop();
    }
  }

  return {
    render(source, options) {
      const normalized = layerOptions(options);
      if (destroyed || disabled || !source || !normalized ||
          typeof Worker !== "function" || typeof OffscreenCanvas !== "function" ||
          typeof createImageBitmap !== "function" ||
          (active && queue.length >= queueLimit)) return Promise.resolve(null);
      return new Promise((resolve) => {
        queue.push({ id: ++sequence, source, options: normalized, resolve, timer: null });
        pump();
      });
    },
    destroy() {
      destroyed = true;
      stop();
    },
  };
}

export async function createPortraitLayers(source, options) {
  const renderer = createPortraitLayerRenderer();
  try { return await renderer.render(source, options); }
  finally { renderer.destroy(); }
}
