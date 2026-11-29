// Thiên Kiếp Lục — src/game/plugins/testCalendar.js
let pending, previousCalendar;
export async function refreshTestCalendar() {
  if (pending) return pending;
  pending = (async () => {
    try {
      const { a: target } = await import("../network/api.v2.js");
      const controller = new AbortController();
      let timeout, data;
      try {
        // Keep optional calendar refreshes from holding the initial boot open.
        const deadline = new Promise((_, reject) => {
          timeout = setTimeout(() => {
            controller.abort();
            reject(new Error("Test calendar request timed out"));
          }, 3e3);
        });
        const response = await Promise.race([
          fetch((target.url || "") + "/api/test-calendar", { cache: "no-store", signal: controller.signal }),
          deadline,
        ]);
        if (!response.ok) return;
        data = await Promise.race([response.json(), deadline]);
      } finally {
        clearTimeout(timeout);
      }
      const snapshot = JSON.stringify(data);
      if (snapshot === previousCalendar) return;
      const { ao: professionEvents } = await import("../data/tongVan.js");
      for (const entry of data.professionCalendar || []) {
        const event = professionEvents.find((e) => e.id === entry.id);
        if (event) {
          event.from = entry.from;
          event.to = entry.to;
        }
      }
      globalThis.__tklTestActivityWindows = data.windows || {};
      globalThis.__tklFullTest = data.realmOpening?.full === true;
      const { Qi: opening } = await import("../data/maps.v3.js");
      const { Xi: legacyOpening } = await import("../data/maps.v4.js");
      opening.upTo = legacyOpening.upTo = data.realmOpening?.full === true ? 10 : 0;
      const { $a: events } = await import("../data/tongVan.v4.js");
      const { G } = await import("../data/liveContent.v4.js");
      globalThis.__tklOriginalRewards ||= /* @__PURE__ */ new Map();
      const originals = globalThis.__tklOriginalRewards;
      for (const [key, original] of originals) {
        if (!Object.hasOwn(data.rewards || {}, key)) original.parent[original.field] = structuredClone(original.value);
      }
      for (const [key, value] of Object.entries(data.rewards || {})) {
        const slash = key.indexOf("/"), id = key.slice(0, slash), parts = key.slice(slash + 1).split(".");
        let parent = id.startsWith("event:") ? events.find((e) => e.id === id.slice(6)) : G().events.find((e) => e.id === id.slice(9));
        const field = parts.pop();
        for (const p of parts) parent = parent?.[p];
        if (parent && Object.hasOwn(parent, field)) {
          if (!originals.has(key)) originals.set(key, { parent, field, value: structuredClone(parent[field]) });
          parent[field] = value;
        }
      }
      previousCalendar = snapshot;
      window.dispatchEvent(new Event("tkl-test-calendar-updated"));
    } catch {
    }
  })().finally(() => {
    pending = null;
  });
  return pending;
}
await refreshTestCalendar();
setInterval(() => {
  if (!document.hidden) refreshTestCalendar();
}, 15e3);
window.addEventListener("focus", refreshTestCalendar);
