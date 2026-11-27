// Thiên Kiếp Lục — src/game/plugins/customHooks.js
export function initDeveloperHooks(TKL) {
  // Phím tắt F9 mở nhanh Bảng Quản Trị Tiên Giới ngay trong game
  window.addEventListener("keydown", (e) => {
    if (e.key === "F9") {
      e.preventDefault();
      window.dispatchEvent(new Event("tkl-admin-open"));
    }
  });

  console.info(
    "%c[Thiên Kiếp Lục Dev SDK] Sẵn sàng! Gõ window.TKL trong Console để truy cập session, character, net, windows, data, admin.",
    "color:#ffc83c;font-weight:bold;"
  );
}
