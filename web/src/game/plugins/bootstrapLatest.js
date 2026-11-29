// Thiên Kiếp Lục — src/game/plugins/bootstrapLatest.js
import { startupDiagnostics } from "../core/startupDiagnostics.js";
import "./nov22Content.js";
import "./testCalendar.js";
import "../core/pwa.js";
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch((error) => console.warn("[pwa]", error));
}
window.TKL_STARTUP = startupDiagnostics;
startupDiagnostics.mark("engine-import-start");
await import("../core/applicationBootstrap.js");
startupDiagnostics.mark("engine-imported");
await import("../devSdk.js").catch((e) => console.warn("[TKL Dev SDK]", e));
const { autoSnapshot, restoreUpdateAuto } = await import("./updateAuto.js");
const { t: session, r: character } = await import("../core/gameSessionStore.js");
window.addEventListener("tkl-before-update", () => {
  if (session.screen !== "game") return;
  sessionStorage.setItem("tkl_update_resume", JSON.stringify({ at: Date.now(), sid: localStorage.getItem("tkl_server"), ...autoSnapshot(character) }));
});
let resume;
try {
  resume = JSON.parse(sessionStorage.getItem("tkl_update_resume") || "null");
} catch {
}
sessionStorage.removeItem("tkl_update_resume");
if (resume && Date.now() - resume.at < 12e4 && resume.sid === localStorage.getItem("tkl_server")) {
  const { t: enter } = await import("../core/worldEntryBoot.js");
  await enter({ enter: true });
  if (resume.auto === true) {
    const { send } = await import("../network/net.v3.js");
    void restoreUpdateAuto(resume, { session, character, send });
  }
}
startupDiagnostics.mark("boot-ready");
