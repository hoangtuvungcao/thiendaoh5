// Thiên Kiếp Lục — src/game/plugins/openingNotice.js
let dialog, ticker, pending = false;
const pad = (value) => String(value).padStart(2, "0");
function ensureDialog() {
  if (dialog) return;
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "/styles/opening-notice.css";
  document.head.append(style);
  dialog = document.createElement("dialog");
  dialog.id = "tkl-opening";
  dialog.tabIndex = -1;
  dialog.setAttribute("aria-labelledby", "tkl-opening-title");
  dialog.innerHTML = `<section class="opening-frame">
    <h2 id="tkl-opening-title">Thiệp mời nhập thế</h2>
    <button class="opening-close" type="button" aria-label="Đóng"></button>
    <div class="opening-body">
      <p class="opening-name"></p>
      <p class="opening-invite">Tiên lộ rộng mở, hẹn ngày tương phùng.</p>
      <div class="opening-date"><div class="opening-day"></div><div class="opening-meta"><span class="opening-month"></span><b class="opening-time"></b><span>Giờ Việt Nam</span></div></div>
      <div class="opening-count" role="timer" aria-live="off"></div>
      <p class="opening-invite">Hẹn đạo hữu nhập thế khi máy chủ khai mở.</p>
      <button class="opening-continue" type="button">Đã hiểu</button>
    </div>
  </section>`;
  document.body.append(dialog);
  const close = () => dialog.close();
  dialog.querySelector(".opening-close").onclick = close;
  dialog.querySelector(".opening-continue").onclick = close;
  dialog.addEventListener("close", () => clearInterval(ticker));
  dialog.addEventListener("keydown", (event) => event.stopPropagation());
}
export async function showOpeningNotice() {
  if (pending || dialog?.open) return true;
  pending = true;
  try {
    let update = function() {
      const seconds = Math.max(0, Math.ceil((open - now()) / 1e3));
      if (!seconds) {
        dialog.close();
        return;
      }
      set(".opening-count", `Còn ${pad(Math.floor(seconds / 86400))} ngày · ${pad(Math.floor(seconds / 3600) % 24)}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`);
    };
    let token = "";
    try {
      token = localStorage.getItem("tkl_gate") || localStorage.getItem("tkl_token:s1") || localStorage.getItem("tkl_token") || "";
    } catch {
    }
    const response = await fetch("/api/servers", { cache: "no-store", headers: token ? { Authorization: "Bearer " + token } : {} });
    if (!response.ok) return false;
    const data = await response.json();
    if (data.earlyAccess === true) return false;
    const server = data.list?.find((row) => row.id === data.self?.id);
    const open = typeof server?.open === "number" ? server.open : Date.parse(server?.open);
    const serverTime = Date.parse(response.headers.get("date"));
    const syncedAt = performance.now();
    const baseTime = Number.isFinite(serverTime) ? serverTime : Date.now();
    const now = () => baseTime + performance.now() - syncedAt;
    if (!Number.isFinite(open) || now() >= open) return false;
    ensureDialog();
    const set = (selector, text) => {
      dialog.querySelector(selector).textContent = text;
    };
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(open);
    const part = (type) => parts.find((row) => row.type === type).value;
    set(".opening-name", server.name);
    set(".opening-day", part("day"));
    set(".opening-month", `THÁNG ${part("month")} · ${part("year")}`);
    set(".opening-time", `${part("hour")}:${part("minute")}`);
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    update();
    ticker = setInterval(update, 250);
    return true;
  } catch (error) {
    console.warn("[opening notice]", error);
    return false;
  } finally {
    pending = false;
  }
}
