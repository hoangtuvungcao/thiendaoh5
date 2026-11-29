/**
 * Thiên Kiếp Lục — Service Worker (PWA)
 * Chunk có hash dùng lại đúng byte qua các phiên/bản cập nhật. Entrypoint và
 * CSS tên cố định luôn kiểm tra máy chủ để không trộn hai bản game.
 */
const assetRevision = "f7d2b062b106308ab2021e06ed2b8fa6ab349f067388da76b4c59d0f9791d6fc";
const assetCache = `tkl-app-${assetRevision}`;
const immutableCache = "tkl-immutable-v1";
const maxCodeEntries = 96;
let writes = Promise.resolve();

async function openCache(name) {
  try { return await caches.open(name); } catch { return null; }
}

function storeCode(cache, request, response) {
  if (!cache || response.status !== 200 || response.redirected
    || !/^(?:application\/(?:javascript|x-javascript)|text\/(?:javascript|css))(?:;|$)/i.test(response.headers.get("content-type") || "")) return;
  const copy = response.clone();
  // Serialize writes and trimming so concurrent chunk requests cannot grow the
  // cache indefinitely. Keep only code; the multi-GB media tree stays on demand.
  writes = writes.then(async () => {
    await cache.put(request, copy);
    const keys = await cache.keys();
    await Promise.all(keys.slice(0, Math.max(0, keys.length - maxCodeEntries)).map((key) => cache.delete(key)));
  }).catch(() => {}); // Quota/private-mode failures must not interrupt gameplay.
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("tkl-app-") && key !== assetCache).map((key) => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", (event) => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("range")) return;
  if (/\.(?:js|css)$/.test(url.pathname) && (url.pathname.startsWith("/app/") || url.pathname.startsWith("/styles/"))) {
    const immutable = /^\/app\/(?:chunks|media|workers)\/[^/]+-[a-f0-9]{8}\.(?:js|css)$/.test(url.pathname);
    const work = (async () => {
      const cache = await openCache(immutable ? immutableCache : assetCache);
      if (immutable && cache) {
        try {
          const cached = await cache.match(request);
          if (cached) return cached;
        } catch {}
      }
      try {
        const response = await fetch(immutable ? request : new Request(request, { cache: "no-cache" }));
        storeCode(cache, request, response);
        return response;
      } catch (error) {
        const cached = cache && await cache.match(request).catch(() => null);
        if (cached) return cached;
        throw error;
      }
    })();
    event.respondWith(work);
    event.waitUntil(work.then(() => writes).catch(() => {}));
    return;
  }
  const fresh = request.mode === "navigate" || /\.(?:js|css|html)$/.test(url.pathname) || url.pathname.startsWith("/api/");
  if (fresh) {
    event.respondWith(fetch(new Request(request, { cache: url.pathname.startsWith("/api/") ? "no-store" : "no-cache" })));
  }
});
