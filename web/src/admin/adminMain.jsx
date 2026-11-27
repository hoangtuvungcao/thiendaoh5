/**
 * ============================================================================
 * REACT 18 STANDALONE ADMIN PORTAL ENTRY (frontend/src/admin/adminMain.jsx)
 * ============================================================================
 * Khởi chạy Trang Web Quản Trị Tiên Giới & Trình Duyệt Cơ Sở Dữ Liệu (/admin)
 * hoàn toàn bằng React 18.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import { ReactAdminModal } from "../components/ReactAdminModal.jsx";

const rootEl = document.getElementById("admin-react-root");
if (rootEl) {
  const root = createRoot(rootEl);
  root.render(<ReactAdminModal isOpen={true} isStandalonePage={true} />);
}
