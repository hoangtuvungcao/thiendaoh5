// Thiên Kiếp Lục — src/game/plugins/textureCache.js
const blobs = /* @__PURE__ */ new Map();
const pending = /* @__PURE__ */ new Map();
const budget = 16 * 1024 * 1024;
let bytes = 0;
export function textureBlob(url) {
  if (blobs.has(url)) {
    const blob = blobs.get(url);
    blobs.delete(url);
    blobs.set(url, blob);
    return Promise.resolve(blob);
  }
  if (pending.has(url)) return pending.get(url);
  const task = fetch(url, { mode: "cors", credentials: "omit" }).then((response) => {
    if (!response.ok) throw Error(String(response.status));
    return response.blob();
  }).then((blob) => {
    if (blob.size <= budget) {
      while (bytes + blob.size > budget || blobs.size >= 128) {
        const oldest = blobs.keys().next().value;
        bytes -= blobs.get(oldest).size;
        blobs.delete(oldest);
      }
      blobs.set(url, blob);
      bytes += blob.size;
    }
    return blob;
  }).finally(() => pending.delete(url));
  pending.set(url, task);
  return task;
}
