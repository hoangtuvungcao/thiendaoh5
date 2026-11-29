import React, { useEffect, useState } from "react";

let modalRequest;
function loadAdminModal() {
  return modalRequest ||= import("./ReactAdminModal.jsx").catch((error) => {
    modalRequest = null;
    throw error;
  });
}

// The admin editor, icons and stylesheet are only needed after an explicit open.
// Keep the loaded component mounted when closed so unsaved drafts survive.
export function DeferredReactAdminModal({ isOpen, onClose, isStandalonePage }) {
  const [AdminModal, setAdminModal] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isOpen || AdminModal) return;
    let active = true;
    setLoadError(false);
    loadAdminModal().then(
      ({ ReactAdminModal }) => { if (active) setAdminModal(() => ReactAdminModal); },
      () => { if (active) setLoadError(true); },
    );
    return () => { active = false; };
  }, [isOpen, AdminModal, attempt]);

  if (AdminModal) return <AdminModal isOpen={isOpen} onClose={onClose} isStandalonePage={isStandalonePage} />;
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quản trị"
      style={{ position: "fixed", inset: 0, zIndex: 100000, display: "grid", placeItems: "center", background: "rgba(0,0,0,0.65)", fontFamily: "system-ui, sans-serif" }}
    >
      <div className="tkl-panel" style={{ maxWidth: 440, margin: 20, color: "#eef4fc" }}>
        <p role={loadError ? "alert" : "status"}>
          {loadError ? "Không tải được bảng quản trị. Vui lòng thử lại." : "Đang tải bảng quản trị…"}
        </p>
        {loadError && <button className="tkl-react-btn" onClick={() => setAttempt((value) => value + 1)}>Thử lại</button>}
        <button className="tkl-react-btn secondary" style={{ marginLeft: 8 }} onClick={onClose}>Đóng</button>
      </div>
    </div>
  );
}
