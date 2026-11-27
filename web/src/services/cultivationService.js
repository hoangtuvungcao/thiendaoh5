/**
 * ============================================================================
 * CULTIVATION & 11 TU LUYỆN SYSTEMS SERVICE (frontend/src/services/cultivationService.js)
 * ============================================================================
 * Chuẩn hóa tên hàm dễ hiểu cho toàn bộ 11 hệ thống Tu Luyện:
 * Cảnh Giới, Kinh Mạch, Công Pháp, Mật Tịch, Luyện Thể, Nguyên Thần,
 * Linh Căn, Đạo Vực, Lôi Kiếp, Tinh Tú, Đạo Quả, Tâm Pháp & Võ Công.
 */
import { sendRealtimePacket } from "./socketService.js";

export function startCharacterMeditation() {
  return sendRealtimePacket("meditate", { on: true });
}

export function stopCharacterMeditation() {
  return sendRealtimePacket("meditate", { on: false });
}

export function attemptRealmBreakthrough(useProtectionPill = false) {
  return sendRealtimePacket("breakthrough", { pill: Boolean(useProtectionPill) });
}

export function allocateAttributePoints(attributesDelta = {}) {
  return sendRealtimePacket("allocAttr", attributesDelta);
}

export function resetAllAttributePoints() {
  return sendRealtimePacket("resetAttr", {});
}

export function openMeridianAcupoint(meridianKey, isTopRoute = true, batchCount = 1) {
  return sendRealtimePacket("kmOpen", {
    k: meridianKey,
    top: Boolean(isTopRoute),
    n: Number(batchCount),
  });
}

export function upgradeCultivationArt(artId) {
  return sendRealtimePacket("cpLearn", { id: artId });
}

export function equipCultivationArt(artId, slotIndex = 0) {
  return sendRealtimePacket("cpEquip", { id: artId, slot: Number(slotIndex) });
}

export function switchCultivationArtPage(pageIndex) {
  return sendRealtimePacket("cpPage", { i: Number(pageIndex) });
}

export function unlockCultivationArtPage() {
  return sendRealtimePacket("cpBuyPage", {});
}

export function studySecretManual(manualId) {
  return sendRealtimePacket("mtStudy", { id: manualId });
}

export function upgradeBodyRefinement() {
  return sendRealtimePacket("ltTrain", {});
}

export function upgradeDivineSoulPart(partIndex = 0) {
  return sendRealtimePacket("ntUpgrade", { i: Number(partIndex) });
}

export function washSpiritualRoot() {
  return sendRealtimePacket("lcWash", {});
}

export function comprehendDaoDomain(domainId) {
  return sendRealtimePacket("dvStudy", { id: domainId });
}

export function challengeLightningTribulation() {
  return sendRealtimePacket("lkChallenge", {});
}

export function lightStarConstellationNode(starIndex) {
  return sendRealtimePacket("ttLight", { i: Number(starIndex) });
}

export function condenseDaoFruit(fruitId) {
  return sendRealtimePacket("dqUpgrade", { id: fruitId });
}

export function upgradeSectMartialSkill(skillId) {
  return sendRealtimePacket("upgradeSkill", { id: skillId });
}

export function upgradePassiveHeartLaw(heartLawId) {
  return sendRealtimePacket("tpUpgrade", { id: heartLawId });
}
