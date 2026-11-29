/**
 * ============================================================================
 * INVENTORY, EQUIPMENT & SMITHING SERVICE (frontend/src/services/inventoryService.js)
 * ============================================================================
 * Chuẩn hóa tên hàm cho hệ thống Túi đồ, Trang bị, Thương khố và Lò Rèn
 * (Cường hóa +1..+15, Tinh luyện ★1..★20, Tẩy luyện, Khảm ngọc, Chế tạo, Phân giải).
 */
import { sendRealtimePacket } from "./socketService.js";
import { getRealtimeContext } from "./realtimeTransport.js";

function gearUid(slotOrUid) {
  return getRealtimeContext().character?.equipment?.[slotOrUid]?.uid || slotOrUid;
}

function smithNpc(npcId) {
  const npc = npcId || getRealtimeContext().npc;
  if (!npc) throw new Error("Hãy mở dịch vụ của thợ rèn trước.");
  return npc;
}

export function equipGearItem(itemUid) {
  return sendRealtimePacket("equip", { uid: itemUid });
}

export function unequipGearSlot(slotName) {
  return sendRealtimePacket("unequip", { slot: slotName });
}

export function useInventoryItem(itemUid, quantity = 1) {
  return sendRealtimePacket("useItem", { uid: itemUid, n: Number(quantity) });
}

export function discardInventoryItem(itemUid, quantity = 1) {
  return sendRealtimePacket("destroy", { uid: itemUid, qty: Number(quantity) });
}

export function sortPlayerInventory() {
  return sendRealtimePacket("sortBag", {});
}

export function depositItemToBank(itemUid, quantity = 1) {
  return sendRealtimePacket("bankPut", { uid: itemUid, qty: Number(quantity) });
}

export function withdrawItemFromBank(itemUid, quantity = 1) {
  return sendRealtimePacket("bankTake", { uid: itemUid, qty: Number(quantity) });
}

export function enhanceGearLevel(targetSlotOrUid, useLuckyStone = false) {
  return sendRealtimePacket("enhance", {
    uid: gearUid(targetSlotOrUid),
    protect: Boolean(useLuckyStone),
  });
}

export function refineGearStarLevel(targetSlotOrUid) {
  return sendRealtimePacket("refine", { uid: gearUid(targetSlotOrUid) });
}

export function ascendGearTier(targetSlotOrUid) {
  return sendRealtimePacket("ascend", { uid: gearUid(targetSlotOrUid) });
}

export function reforgeGearAffixes(targetSlotOrUid, lineIndex, highQuality = false, npcId) {
  if (!Number.isInteger(Number(lineIndex)) || Array.isArray(lineIndex)) {
    throw new Error("Tái tạo cần chỉ số một dòng thuộc tính; không dùng danh sách khóa dòng.");
  }
  return sendRealtimePacket("reforge", {
    uid: gearUid(targetSlotOrUid),
    line: Number(lineIndex),
    hq: Boolean(highQuality),
    npc: smithNpc(npcId),
  });
}

export function chooseReforgeResult(keepNewAffix = true) {
  const pending = getRealtimeContext().character?.rfPend;
  if (!pending?.uid || !Number.isSafeInteger(pending.at)) throw new Error("Không có kết quả tái tạo đang chờ.");
  return sendRealtimePacket("reforgePick", { uid: pending.uid, at: pending.at, take: Boolean(keepNewAffix) });
}

export function inheritGearEnhancement(sourceUid, targetUid) {
  return sendRealtimePacket("inherit", { from: gearUid(sourceUid), to: gearUid(targetUid) });
}

export function socketGemIntoGear(targetSlotOrUid, gemSlotIndex, gemItemId) {
  return sendRealtimePacket("gemSet", {
    uid: gearUid(targetSlotOrUid),
    at: Number(gemSlotIndex),
    gem: gemItemId,
  });
}

export function unsocketGemFromGear(targetSlotOrUid, gemSlotIndex) {
  return sendRealtimePacket("gemTake", {
    uid: gearUid(targetSlotOrUid),
    at: Number(gemSlotIndex),
  });
}

export function craftSmithRecipe(recipe, quantity = 1, npcId) {
  let specification = recipe;
  if (typeof recipe === "string") {
    const match = /^(wp_[^_]+|weapon|robe|belt|boots|pendant|wrist|ring)_(\d+)$/.exec(recipe);
    if (!match) throw new Error("Luyện khí cần công thức trang bị {slot, tier} hoặc mã trang bị trong catalog.");
    specification = { slot: match[1].startsWith("wp_") ? "weapon" : match[1], tier: Number(match[2]) };
  }
  if (!specification || typeof specification !== "object") throw new Error("Công thức luyện khí không hợp lệ.");
  const character = getRealtimeContext().character;
  if (!character) throw new Error("Chưa có dữ liệu nhân vật để luyện khí.");
  return sendRealtimePacket("smithCraft", {
    npc: smithNpc(npcId),
    slot: specification.slot,
    tier: Number(specification.tier),
    n: Number(quantity),
    at: character.smithSerial ?? 0,
    ...(specification.key ? { key: specification.key } : {}),
  });
}

export function craftAlchemyRecipe(recipeId, quantity = 1) {
  return sendRealtimePacket("craft", { id: recipeId, batch: Number(quantity) });
}

export function salvageEquipmentItems(itemUids = [], npcId) {
  return sendRealtimePacket("salvage", { uids: itemUids, npc: smithNpc(npcId) });
}
