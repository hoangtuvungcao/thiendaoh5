/**
 * ============================================================================
 * REACT COMPONENT: ReactQuickAdminDock (frontend/src/components/ReactQuickAdminDock.jsx)
 * ============================================================================
 * Thanh điều khiển nổi React 18 bên trái màn hình game:
 * - Mở nhanh Bảng Quản Trị Tiên Giới Canvas 7 tab trong game
 * - Mở nhanh Trình Duyệt & Chỉnh Sửa Cơ Sở Dữ Liệu React ngay trong game (hoặc phím F9)
 * - Mở nhanh các cửa sổ tính năng (Túi Đồ, Tu Luyện, Lò Rèn, Tông Môn, Linh Thú...)
 */
import React, { useEffect, useState } from "react";
import { useGameSession } from "../hooks/useGameSession.js";
import { useCharacterState } from "../hooks/useCharacterState.js";
import { G as createReactiveRoot, q as watchReactive } from "../game/core/client.js";
import { f as gameUi } from "../game/core/windowManagerStore.js";

function canvasModalIsOpen() {
  return Boolean(gameUi.npc || gameUi.dialog || Object.values(gameUi.windows).some(Boolean));
}

export function subscribeToCanvasModal(onChange) {
  return createReactiveRoot(() => watchReactive(() => onChange(canvasModalIsOpen())));
}

export function ReactQuickAdminDock({ onOpenReactAdminModal, enabled = false }) {
  if (!enabled) return null;
  return <EnabledReactQuickAdminDock onOpenReactAdminModal={onOpenReactAdminModal} />;
}

function EnabledReactQuickAdminDock({ onOpenReactAdminModal }) {
  const { screen, openGameWindow, openInGameCanvasAdmin } = useGameSession();
  const character = useCharacterState();
  const [showQuickWindows, setShowQuickWindows] = useState(false);
  const [canvasModalOpen, setCanvasModalOpen] = useState(canvasModalIsOpen);

  useEffect(() => subscribeToCanvasModal(setCanvasModalOpen), []);

  if (canvasModalOpen) return null;

  return (
    <div
      id="tkl-react-quick-dock"
      style={{
        position: "fixed",
        left: 10,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        fontFamily: '"M PLUS Rounded 1c", system-ui, sans-serif',
      }}
    >
      <button
        onClick={openInGameCanvasAdmin}
        title="Mở Bảng Quản Trị Tiên Giới 7 Tab (Canvas trong game)"
        style={{
          background: "linear-gradient(180deg,#ffeaa0,#ffc83c 55%,#c98a0e)",
          color: "#1c2842",
          border: "2px solid #fff",
          borderRadius: 999,
          padding: "6px 12px",
          font: '800 12px/1 "M PLUS Rounded 1c", system-ui',
          boxShadow: "0 3px 10px rgba(0,0,0,0.45)",
          cursor: "pointer",
        }}
      >
        👑 GM / Admin
      </button>

      <button
        onClick={onOpenReactAdminModal}
        title="Mở Trình Duyệt & Sửa Cơ Sở Dữ Liệu React 18 ngay trong tab này"
        style={{
          background: "rgba(15,22,38,0.92)",
          color: "#ffeaa0",
          border: "1.5px solid #ffc83c",
          borderRadius: 999,
          padding: "5px 10px",
          font: '700 11px/1 "M PLUS Rounded 1c", system-ui',
          boxShadow: "0 3px 10px rgba(0,0,0,0.45)",
          cursor: "pointer",
        }}
      >
        🗄️ React DB / Admin
      </button>

      <a
        href="/admin"
        target="_blank"
        rel="noreferrer"
        title="Mở Trang Web Admin & Database Explorer trong tab mới"
        style={{
          background: "rgba(15,22,38,0.85)",
          color: "#93b4e9",
          border: "1px solid #334e82",
          borderRadius: 999,
          padding: "4px 10px",
          font: '700 10px/1 "M PLUS Rounded 1c", system-ui',
          textDecoration: "none",
          textAlign: "center",
          boxShadow: "0 3px 10px rgba(0,0,0,0.35)",
        }}
      >
        ⚙️ Web Admin ↗
      </a>

      {screen === "game" && (
        <button
          onClick={() => setShowQuickWindows((v) => !v)}
          title="Menu mở nhanh cửa sổ tính năng (React Controller)"
          style={{
            background: "rgba(24,35,60,0.92)",
            color: "#eef4fc",
            border: "1px solid #334e82",
            borderRadius: 999,
            padding: "4px 10px",
            font: '700 10px/1 "M PLUS Rounded 1c", system-ui',
            cursor: "pointer",
          }}
        >
          ⚡ {character.name} ({character.power}) {showQuickWindows ? "▲" : "▼"}
        </button>
      )}

      {screen === "game" && showQuickWindows && (
        <div
          style={{
            background: "rgba(15,22,38,0.95)",
            border: "1px solid #ffc83c",
            borderRadius: 10,
            padding: 8,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 4,
            boxShadow: "0 6px 18px rgba(0,0,0,0.5)",
          }}
        >
          {[
            ["character", "Nhân Vật"],
            ["inventory", "Túi Đồ"],
            ["tuLuyen", "Tu Luyện"],
            ["skills", "Võ Công"],
            ["guild", "Tông Môn"],
            ["companion", "Linh Thú"],
            ["sword", "Phi Kiếm"],
            ["giaVien", "Động Phủ"],
            ["arena", "Luận Kiếm"],
            ["welfare", "Phúc Lợi"],
          ].map(([winId, label]) => (
            <button
              key={winId}
              onClick={() => openGameWindow(winId, true)}
              style={{
                background: "#203052",
                color: "#eef4fc",
                border: "1px solid #334e82",
                borderRadius: 6,
                padding: "4px 6px",
                fontSize: 10,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
