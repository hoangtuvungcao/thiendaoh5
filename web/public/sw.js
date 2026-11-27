/**
 * Thiên Kiếp Lục — Service Worker (PWA)
 * Mã game do Vite build ra /app/*.js với tên cố định (không băm), nên JS/CSS luôn
 * lấy bản mới nhất từ máy chủ (network-first) và chỉ dùng bộ đệm khi mất mạng.
 */
const assetRevision = "f7d2b062b106308ab2021e06ed2b8fa6ab349f067388da76b4c59d0f9791d6fc";
const assetCache = `tkl-app-${assetRevision}`;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("tkl-") && key !== assetCache).map((key) => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", (event) => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (/\.(?:js|css)$/.test(url.pathname) && (url.pathname.startsWith("/app/") || url.pathname.startsWith("/styles/"))) {
    event.respondWith((async () => {
      let cache;
      try {
        cache = await caches.open(assetCache);
      } catch {
      }
      try {
        const response = await fetch(new Request(url.href, new Request(request, { cache: "no-store" })));
        if (cache && response.ok && !response.redirected) {
          try {
            await cache.put(url.href, response.clone());
          } catch {
          }
        }
        return response;
      } catch (error) {
        const cached = cache && await cache.match(url.href);
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }
  const fresh = request.mode === "navigate" || /\.(?:js|css|html)$/.test(url.pathname) || url.pathname.startsWith("/api/");
  if (fresh) {
    event.respondWith(fetch(new Request(url.href, new Request(request, { cache: "no-store" }))));
  }
});
