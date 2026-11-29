/**
 * ============================================================================
 * REALTIME WEBSOCKET ACTION SERVICE (frontend/src/services/socketService.js)
 * ============================================================================
 * Chuẩn hóa toàn bộ các hàm gửi gói tin thời gian thực (Colyseus WebSocket)
 * từ React Client lên Rust Authoritative Server.
 */
import { sendRealtimeTransport as rawSendPacket } from "./realtimeTransport.js";
import { getRealtimeContext } from "./realtimeTransport.js";

export function sendRealtimePacket(actionType, payload = {}) {
  return rawSendPacket(actionType, payload);
}

export function movePlayerToPosition(x, y) {
  x = Number(x);
  y = Number(y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new TypeError("Tọa độ không hợp lệ.");
  const controller = getRealtimeContext().controller;
  if (!controller?.moveTo) throw new Error("Chưa vào bản đồ để di chuyển.");
  return controller.moveTo(x, y);
}

export function castCharacterSkill(skillId, targetId = "") {
  return rawSendPacket("cast", {
    id: skillId,
    target: targetId,
  });
}

export function selectCombatTarget(targetId) {
  return rawSendPacket("target", { id: targetId });
}

export function switchMapChannelLine(lineNumber) {
  return rawSendPacket("lineGo", { line: Number(lineNumber) });
}

export function travelToWorldMap(mapId) {
  const navigate = getRealtimeContext().navigateMap;
  if (!navigate) throw new Error("Chưa khởi tạo bản đồ thế giới.");
  return navigate(mapId);
}

export function interactWithWorldNpc(npcId) {
  return rawSendPacket("talk", { npc: npcId });
}

export function acceptPlayerQuest(questId) {
  return rawSendPacket("questAccept", { id: questId });
}

export function completePlayerQuest(questId) {
  return rawSendPacket("questTurnIn", { id: questId });
}

export function sendWorldChatMessage(channel = "world", messageText = "") {
  return rawSendPacket("chat", { ch: channel, text: messageText });
}

export function executeInGameGmCommand(commandText) {
  const normalized = commandText.startsWith("/") ? commandText : `/${commandText}`;
  return rawSendPacket("chat", { ch: "world", text: normalized });
}
