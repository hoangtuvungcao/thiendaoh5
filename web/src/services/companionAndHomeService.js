/**
 * ============================================================================
 * COMPANION, FLYING SWORD & HOMESTEAD SERVICE (frontend/src/services/companionAndHomeService.js)
 * ============================================================================
 * Chuẩn hóa tên hàm cho Linh Thú, 30 Phi Kiếm, Gia Viên Động Phủ, Mệnh Luân & Ngoại Quan.
 */
import { sendRealtimePacket } from "./socketService.js";

export function deployActiveCompanionPet(petId) {
  return sendRealtimePacket("petDeploy", { id: petId });
}

export function feedCompanionPet(petId, foodItemId) {
  return sendRealtimePacket("petFeed", { id: petId, item: foodItemId });
}

export function evolveCompanionPetStar(petId) {
  return sendRealtimePacket("petStar", { id: petId });
}

export function equipFlyingSword(swordId) {
  return sendRealtimePacket("swordEquip", { id: swordId });
}

export function upgradeFlyingSwordLevel(swordId) {
  return sendRealtimePacket("swordLevel", { id: swordId });
}

export function upgradeFlyingSwordStar(swordId) {
  return sendRealtimePacket("swordStar", { id: swordId });
}

export function upgradeHomesteadBuilding(buildingKey) {
  return sendRealtimePacket("gvBuild", { b: buildingKey });
}

export function collectHomesteadSpiritEnergy() {
  return sendRealtimePacket("gvCollect", {});
}

export function plantHomesteadHerbSeed(plotIndex, seedItemId) {
  return sendRealtimePacket("gvPlant", { plot: Number(plotIndex), seed: seedItemId });
}

export function harvestHomesteadHerbPlot(plotIndex) {
  return sendRealtimePacket("gvHarvest", { plot: Number(plotIndex) });
}

export function catchHomesteadSpiritualFish() {
  return sendRealtimePacket("gvFish", {});
}

export function spinDestinyWheel() {
  return sendRealtimePacket("mlSpin", {});
}

export function equipCharacterCosmetic(category, cosmeticId) {
  return sendRealtimePacket("lookEquip", { cat: category, id: cosmeticId });
}
