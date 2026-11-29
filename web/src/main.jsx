/**
 * ============================================================================
 * REACT 18 ENTRY POINT (frontend/src/main.jsx)
 * ============================================================================
 * Khởi tạo ứng dụng React 18 (<ThienKiepLucReactApp />), gắn CSS theme chuẩn
 * và xuất toàn bộ các service, hook đã chuẩn hóa tên hàm lên `window.TKL_REACT`.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import { ThienKiepLucReactApp } from "./App.jsx";
import * as authService from "./services/authService.js";
import * as socketService from "./services/socketService.js";
import { configureRealtimeTransport } from "./services/realtimeTransport.js";
import * as cultivationService from "./services/cultivationService.js";
import * as inventoryService from "./services/inventoryService.js";
import * as companionAndHomeService from "./services/companionAndHomeService.js";
import * as socialAndEconomyService from "./services/socialAndEconomyService.js";
import * as adminService from "./services/adminService.js";
import { useGameSession } from "./hooks/useGameSession.js";
import { useCharacterState, formatRealmDisplayName } from "./hooks/useCharacterState.js";
import { useRealtimeSocket } from "./hooks/useRealtimeSocket.js";

function injectReactAdminStyles() {
  if (document.getElementById("tkl-react-admin-styles")) return;
  const style = document.createElement("style");
  style.id = "tkl-react-admin-styles";
  style.textContent = `
    .tkl-react-btn {
      background: linear-gradient(180deg, #ffeaa0 0%, #ffc83c 50%, #c98a0e 100%);
      color: #1c2842;
      border: none;
      border-radius: 8px;
      padding: 8px 14px;
      font-weight: 800;
      cursor: pointer;
      text-decoration: none;
      font-size: 13px;
    }
    .tkl-react-btn.secondary {
      background: #203052;
      color: #eef4fc;
      border: 1px solid #334e82;
    }
    .tkl-react-btn.danger {
      background: #e84c5c;
      color: #fff;
    }
    .tkl-stat-card {
      background: #18233c;
      border: 1px solid #334e82;
      border-radius: 12px;
      padding: 16px;
    }
    .tkl-stat-card .label { color: #93b4e9; font-size: 13px; }
    .tkl-stat-card .value { font-size: 28px; font-weight: 900; color: #ffc83c; margin-top: 4px; }
    .tkl-tab-btn {
      background: #18233c;
      color: #93b4e9;
      border: 1px solid #334e82;
      padding: 10px 18px;
      border-radius: 10px;
      font-weight: 700;
      cursor: pointer;
    }
    .tkl-tab-btn.active {
      background: #ffc83c;
      color: #1c2842;
      border-color: #ffc83c;
    }
    .tkl-panel {
      background: #18233c;
      border: 1px solid #334e82;
      border-radius: 14px;
      padding: 20px;
      margin-bottom: 20px;
    }
    .tkl-panel h2 { margin-top: 0; color: #ffc83c; font-size: 18px; }
    .tkl-panel input, .tkl-panel select, .tkl-panel textarea {
      background: #0f1626;
      color: #eef4fc;
      border: 1px solid #334e82;
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 14px;
      width: 100%;
    }
    .tkl-panel label { display: block; font-size: 12px; color: #93b4e9; margin-bottom: 4px; margin-top: 10px; }
    .tkl-panel table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .tkl-panel th, .tkl-panel td { text-align: left; padding: 9px 10px; border-bottom: 1px solid rgba(147,180,233,0.15); vertical-align: top; }
    .tkl-panel th { color: #93b4e9; font-size: 12px; text-transform: uppercase; }
    .tkl-panel tr.clickable:hover { background: rgba(255, 200, 60, 0.08); cursor: pointer; }
    .tkl-panel tr.selected { background: rgba(255, 200, 60, 0.16); }
    .tkl-grid-2 { display: grid; grid-template-columns: 360px 1fr; gap: 18px; }
    @media (max-width: 900px) { .tkl-grid-2 { grid-template-columns: 1fr; } }
    .tkl-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 700;
      background: rgba(47, 184, 114, 0.2);
      color: #6fcf9a;
    }
  `;
  document.head.appendChild(style);
}

export function mountReactFrontend() {
  if (window.TKL_REACT) return;
  injectReactAdminStyles();

  // Remove old static HTML quick-admin if present so React owns it cleanly
  const oldStaticDock = document.getElementById("tkl-quick-admin");
  if (oldStaticDock) oldStaticDock.remove();

  let reactRootEl = document.getElementById("tkl-react-root");
  if (!reactRootEl) {
    reactRootEl = document.createElement("div");
    reactRootEl.id = "tkl-react-root";
    document.body.appendChild(reactRootEl);
  }

  const root = createRoot(reactRootEl);
  root.render(<ThienKiepLucReactApp />);

  window.TKL_REACT = {
    version: React.version,
    services: {
      authService,
      socketService,
      cultivationService,
      inventoryService,
      companionAndHomeService,
      socialAndEconomyService,
      adminService,
    },
    hooks: {
      useGameSession,
      useCharacterState,
      useRealtimeSocket,
      formatRealmDisplayName,
    },
    openReactAdminModal: () => window.dispatchEvent(new Event("tkl-react-admin-open")),
  };

  console.info(
    `%c[Thiên Kiếp Lục React ${React.version}] Đã khởi chạy thành công! Truy cập window.TKL_REACT.services để gọi các hàm đã chuẩn hóa.`,
    "color:#2fb872;font-weight:bold;"
  );
}

// ---------------------------------------------------------------------------
// Khởi động: plugin thanh toán + tự cập nhật chạy song song, sau đó nạp game
// (src/game/plugins/bootstrapLatest.js) rồi mới gắn lớp React lên trên.
// ---------------------------------------------------------------------------
import "./game/plugins/sepayCheckout.js";
import "./game/plugins/clientUpdate.js";

await import("./game/plugins/bootstrapLatest.js");
// Keep the React API synchronous without pulling the network/world graph into
// the entry module's static imports. Bootstrap has already loaded this sender.
const { o: sendRealtimePacket } = await import("./game/network/net.js");
const { getGameServiceContext } = await import("./game/plugins/reactServiceContext.js");
configureRealtimeTransport(sendRealtimePacket, getGameServiceContext);
mountReactFrontend();
