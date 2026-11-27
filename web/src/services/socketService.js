/**
 * ============================================================================
 * REALTIME WEBSOCKET ACTION SERVICE (frontend/src/services/socketService.js)
 * ============================================================================
 * Chuẩn hóa toàn bộ các hàm gửi gói tin thời gian thực (Colyseus WebSocket)
 * từ React Client lên Rust Authoritative Server.
 */
import { o as rawSendPacket } from "../game/network/net.js";

export function sendRealtimePacket(actionType, payload = {}) {
  return rawSendPacket(actionType, payload);
}

export function movePlayerToPosition(x, y) {
  return rawSendPacket("move", { x, y });
}

export function castCharacterSkill(skillId, targetId = "", targetX = undefined, targetY = undefined) {
  return rawSendPacket("cast", {
    id: skillId,
    target: targetId,
    x: targetX,
    y: targetY,
  });
}

export function selectCombatTarget(targetId) {
  return rawSendPacket("target", { id: targetId });
}

export function switchMapChannelLine(lineNumber) {
  return rawSendPacket("switchLine", { line: Number(lineNumber) });
}

export function travelToWorldMap(mapId) {
  return rawSendPacket("travel", { map: mapId });
}

export function interactWithWorldNpc(npcId) {
  return rawSendPacket("talkNpc", { id: npcId });
}

export function acceptPlayerQuest(questId) {
  return rawSendPacket("acceptQuest", { id: questId });
}

export function completePlayerQuest(questId) {
  return rawSendPacket("completeQuest", { id: questId });
}

export function sendWorldChatMessage(channel = "world", messageText = "") {
  return rawSendPacket("chat", { ch: channel, text: messageText });
}

export function executeInGameGmCommand(commandText) {
  const normalized = commandText.startsWith("/") ? commandText : `/${commandText}`;
  return rawSendPacket("chat", { ch: "world", text: normalized });
}
