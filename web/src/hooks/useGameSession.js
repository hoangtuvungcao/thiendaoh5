/**
 * ============================================================================
 * REACT HOOK: useGameSession (frontend/src/hooks/useGameSession.js)
 * ============================================================================
 * Đồng bộ trạng thái phiên (screen, mapId, worldReady, error) với React 18.
 */
import { useState, useEffect, useCallback } from "react";

export function useGameSession() {
  const [sessionSnapshot, setSessionSnapshot] = useState(() => {
    const s = window.TKL?.session || {};
    return {
      screen: s.screen || "boot",
      mapId: s.mapId || "vanKhe",
      worldReady: Boolean(s.worldReady),
      error: s.error || "",
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const s = window.TKL?.session;
      if (!s) return;
      setSessionSnapshot((prev) => {
        if (
          prev.screen === s.screen &&
          prev.mapId === s.mapId &&
          prev.worldReady === Boolean(s.worldReady) &&
          prev.error === (s.error || "")
        ) {
          return prev;
        }
        return {
          screen: s.screen || "boot",
          mapId: s.mapId || "vanKhe",
          worldReady: Boolean(s.worldReady),
          error: s.error || "",
        };
      });
    }, 250);
    return () => clearInterval(timer);
  }, []);

  const openGameWindow = useCallback((windowName, forceOpen = true) => {
    window.TKL?.windows?.open?.(windowName, forceOpen);
  }, []);

  const openCultivationSubTab = useCallback((subTabKey = "canhGioi") => {
    window.TKL?.windows?.openCultivation?.(subTabKey);
  }, []);

  const showToastMessage = useCallback((message, type = "info") => {
    window.TKL?.notify?.(message, type);
  }, []);

  const openInGameCanvasAdmin = useCallback(() => {
    window.dispatchEvent(new Event("tkl-admin-open"));
  }, []);

  return {
    ...sessionSnapshot,
    openGameWindow,
    openCultivationSubTab,
    showToastMessage,
    openInGameCanvasAdmin,
  };
}
