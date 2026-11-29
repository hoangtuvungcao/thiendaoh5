/**
 * ============================================================================
 * ROOT REACT 18 APPLICATION (frontend/src/App.jsx)
 * ============================================================================
 * Component gốc quản lý giao diện React 18 đồng bộ trực tiếp với Phaser 3 WebGL
 * Engine và hệ thống Quản Trị Tiên Giới / Cơ Sở Dữ Liệu.
 */
import React, { useState, useEffect } from "react";
import { ReactQuickAdminDock } from "./components/ReactQuickAdminDock.jsx";
import { DeferredReactAdminModal } from "./components/DeferredReactAdminModal.jsx";
import { developerToolsEnabled } from "./game/plugins/customHooks.js";

export function ThienKiepLucReactApp() {
  if (!developerToolsEnabled) return null;
  return <DeveloperAdminTools />;
}

function DeveloperAdminTools() {
  const [isReactAdminOpen, setIsReactAdminOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "F8") {
        event.preventDefault();
        setIsReactAdminOpen((prev) => !prev);
      }
    };
    const handleOpenReactAdmin = () => setIsReactAdminOpen(true);

    // Native game inputs stop keydown propagation, including function keys.
    // Capture the global shortcut before it reaches those focused controls.
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("tkl-react-admin-open", handleOpenReactAdmin);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("tkl-react-admin-open", handleOpenReactAdmin);
    };
  }, []);

  return (
    <>
      <ReactQuickAdminDock enabled onOpenReactAdminModal={() => setIsReactAdminOpen(true)} />
      <DeferredReactAdminModal
        isOpen={isReactAdminOpen}
        onClose={() => setIsReactAdminOpen(false)}
        isStandalonePage={false}
      />
    </>
  );
}

export default ThienKiepLucReactApp;
