// Thiên Kiếp Lục — src/game/plugins/clientUpdate.js
// Vite's dev HTML is not the built artifact whose revision the backend serves.
// HMR owns development updates; comparing the two would reload forever.
const baseline = import.meta.env.DEV ? null : document.querySelector("script[data-revision]")?.dataset.revision;
let updating = false;
const updates = baseline ? new EventSource("/api/client-updates") : null;
function checkRevision(revision) {
  if (updating || !/^[a-f0-9]{64}$/.test(revision) || revision === baseline) return;
  updating = true;
  updates?.close();
  void update();
}
updates?.addEventListener("message", (event) => {
  try {
    checkRevision(JSON.parse(event.data).revision);
  } catch {
  }
});
let checking = false;
async function checkOnReturn() {
  if (!baseline || updating || checking || document.hidden) return;
  checking = true;
  try {
    const response = await fetch("/api/client-version", { cache: "no-store", signal: AbortSignal.timeout(5e3) });
    if (response.ok) checkRevision((await response.json()).revision);
  } catch {
  } finally {
    checking = false;
  }
}
document.addEventListener("visibilitychange", checkOnReturn);
window.addEventListener("online", checkOnReturn);
window.addEventListener("pageshow", checkOnReturn);
window.addEventListener("focus", checkOnReturn);
async function update() {
  const banner = document.createElement("div");
  banner.id = "client-update-notice";
  banner.setAttribute("role", "status");
  banner.setAttribute("aria-live", "polite");
  Object.assign(banner.style, { position: "fixed", top: "max(16px, env(safe-area-inset-top))", left: "50%", transform: "translateX(-50%)", zIndex: "2147483647", width: "max-content", maxWidth: "calc(100vw - 32px)", boxSizing: "border-box", padding: "14px 22px", borderRadius: "16px", background: "#fff8e8", color: "#25344e", border: "2px solid #e9b851", boxShadow: "0 4px 24px #0005", font: "700 16px/1.5 system-ui", textAlign: "center", pointerEvents: "none" });
  document.body.append(banner);
  for (let seconds = 5; seconds > 0; seconds--) {
    banner.textContent = `Có bản cập nhật mới. Trò chơi sẽ tự tải lại sau ${seconds} giây…`;
    await new Promise((resolve) => setTimeout(resolve, 1e3));
  }
  banner.textContent = "Đang cập nhật trò chơi…";
  window.dispatchEvent(new Event("tkl-before-update"));
  if ("serviceWorker" in navigator) {
    await Promise.race([
      navigator.serviceWorker.getRegistration().then((registration) => registration?.update()).catch(() => {
      }),
      new Promise((resolve) => setTimeout(resolve, 2e3))
    ]);
  }
  if ("caches" in window) {
    try {
      const keys = await caches.keys();
      // Hash-pinned code is valid across releases; retaining it avoids another
      // download of every unchanged chunk. The worker bounds this cache.
      await Promise.all(keys.filter((key) => key.startsWith("tkl-app-")).map((key) => caches.delete(key)));
    } catch {
    }
  }
  const { n: reload } = await import("../core/clientHotReload.js").catch(() => ({ n: () => location.reload() }));
  reload();
}
