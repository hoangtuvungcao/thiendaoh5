/**
 * ============================================================================
 * INVENTORY, EQUIPMENT & SMITHING SERVICE (frontend/src/services/inventoryService.js)
 * ============================================================================
 * Chuẩn hóa tên hàm cho hệ thống Túi đồ, Trang bị, Thương khố và Lò Rèn
 * (Cường hóa +1..+15, Tinh luyện ★1..★20, Tẩy luyện, Khảm ngọc, Chế tạo, Phân giải).
 */
import { sendRealtimePacket } from "./socketService.js";

export function equipGearItem(itemUid) {
  return sendRealtimePacket("equip", { uid: itemUid });
}

export function unequipGearSlot(slotName) {
  return sendRealtimePacket("unequip", { slot: slotName });
}

export function useInventoryItem(itemUid, quantity = 1) {
  return sendRealtimePacket("useItem", { uid: itemUid, qty: Number(quantity) });
}

export function discardInventoryItem(itemUid, quantity = 1) {
  return sendRealtimePacket("dropItem", { uid: itemUid, qty: Number(quantity) });
}

export function sortPlayerInventory() {
  return sendRealtimePacket("sortBag", {});
}

export function depositItemToBank(itemUid, quantity = 1) {
  return sendRealtimePacket("bankIn", { uid: itemUid, qty: Number(quantity) });
}

export function withdrawItemFromBank(itemUid, quantity = 1) {
  return sendRealtimePacket("bankOut", { uid: itemUid, qty: Number(quantity) });
}

export function enhanceGearLevel(targetSlotOrUid, useLuckyStone = false) {
  return sendRealtimePacket("enhance", {
    target: targetSlotOrUid,
    lucky: Boolean(useLuckyStone),
  });
}

export function refineGearStarLevel(targetSlotOrUid) {
  return sendRealtimePacket("refine", { target: targetSlotOrUid });
}

export function ascendGearTier(targetSlotOrUid) {
  return sendRealtimePacket("ascendGear", { target: targetSlotOrUid });
}

export function reforgeGearAffixes(targetSlotOrUid, lockedIndices = []) {
  return sendRealtimePacket("reforge", {
    target: targetSlotOrUid,
    locks: lockedIndices,
  });
}

export function inheritGearEnhancement(sourceUid, targetUid) {
  return sendRealtimePacket("inheritGear", { from: sourceUid, to: targetUid });
}

export function socketGemIntoGear(targetSlotOrUid, gemSlotIndex, gemItemId) {
  return sendRealtimePacket("gemIn", {
    target: targetSlotOrUid,
    idx: Number(gemSlotIndex),
    gem: gemItemId,
  });
}

export function unsocketGemFromGear(targetSlotOrUid, gemSlotIndex) {
  return sendRealtimePacket("gemOut", {
    target: targetSlotOrUid,
    idx: Number(gemSlotIndex),
  });
}

export function craftSmithRecipe(recipeId, quantity = 1) {
  return sendRealtimePacket("craft", { id: recipeId, qty: Number(quantity) });
}

export function salvageEquipmentItems(itemUids = []) {
  return sendRealtimePacket("salvage", { uids: itemUids });
}
