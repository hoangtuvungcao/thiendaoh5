/**
 * ============================================================================
 * REACT HOOK: useRealtimeSocket (frontend/src/hooks/useRealtimeSocket.js)
 * ============================================================================
 * Cung cấp toàn bộ các hàm gửi gói tin thời gian thực đã chuẩn hóa tên hàm cho React Component.
 */
import { useCallback } from "react";
import * as socketService from "../services/socketService.js";
import * as cultivationService from "../services/cultivationService.js";
import * as inventoryService from "../services/inventoryService.js";
import * as companionAndHomeService from "../services/companionAndHomeService.js";
import * as socialAndEconomyService from "../services/socialAndEconomyService.js";

export function useRealtimeSocket() {
  const sendAction = useCallback((actionType, payload = {}) => {
    return socketService.sendRealtimePacket(actionType, payload);
  }, []);

  return {
    sendAction,
    ...socketService,
    ...cultivationService,
    ...inventoryService,
    ...companionAndHomeService,
    ...socialAndEconomyService,
  };
}
