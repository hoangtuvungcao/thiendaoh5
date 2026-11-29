// Thiên Kiếp Lục — src/game/plugins/customHooks.js
// In-game development controls are opt-in only in a local development build.
// Production administrators use the separate /admin entry and its authentication.
const buildEnvironment = import.meta.env || {};
export const developerToolsEnabled = buildEnvironment.DEV === true
  && buildEnvironment.VITE_IN_GAME_ADMIN_TOOLS === "true";

export function initDeveloperHooks(TKL) {
  if (!developerToolsEnabled) return () => {};

  // Phím tắt F9 mở nhanh Bảng Quản Trị Tiên Giới ngay trong game
  const handleKeyDown = (e) => {
    if (e.key === "F9") {
      e.preventDefault();
      window.dispatchEvent(new Event("tkl-admin-open"));
    }
  };
  window.addEventListener("keydown", handleKeyDown);

  console.info(
    "%c[Thiên Kiếp Lục Dev SDK] Sẵn sàng! Gõ window.TKL trong Console để truy cập session, character, net, windows, data, admin.",
    "color:#ffc83c;font-weight:bold;"
  );

  return () => window.removeEventListener("keydown", handleKeyDown);
}
