// Economy helpers identify catalog entries, current opponent slots and native
// currencies. The backend owns eligibility, prices and committed outcomes.
import { sendRealtimePacket } from "./socketService.js";
import { getRealtimeContext } from "./realtimeTransport.js";
import { purchaseRequestId } from "../game/core/shopPurchase.js";

function id(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(label + " không hợp lệ.");
  return value.trim();
}

function integer(value, label, min, max) {
  const n = typeof value === "number" || typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new TypeError(label + " không hợp lệ.");
  return n;
}

export function foundPlayerSect(sectName, emblem = "long") {
  return sendRealtimePacket("guildCreate", { name: id(sectName, "Tên tông môn"), emblem: id(emblem, "Huy hiệu") });
}

export function createPlayerSect(sectName, declaration = "") {
  if (declaration !== "") throw new Error("Lệnh tạo tông môn không nhận tuyên bố. Dùng foundPlayerSect(name, emblem), rồi setPlayerSectNotice(text) sau khi tạo thành công.");
  return foundPlayerSect(sectName);
}

export function setPlayerSectNotice(text) {
  if (typeof text !== "string" || [...text].length > 120) throw new TypeError("Thông báo tông môn tối đa 120 ký tự.");
  return sendRealtimePacket("guildNotice", { text });
}

// This submits an application; automatic membership depends on server rules.
export function joinPlayerSect(sectId) {
  return sendRealtimePacket("guildApply", { id: id(sectId, "Tông môn") });
}

export function donateToPlayerSect(amount = 1) {
  return sendRealtimePacket("guildDonate", { amount: integer(amount, "Linh thạch cống hiến", 1, Number.MAX_SAFE_INTEGER) });
}

// unit is the price per item. ltt means Linh Thạch Thưởng, not raw linhThach.
export function listMarketItemForSale(itemUid, unitPrice, quantity = 1, currencyType = "ngoc", lots = 1, hours = 24) {
  const max = { ngoc: 1000000, td: 9999, ltt: 100000000 }[currencyType];
  if (!max) throw new TypeError("Chợ chỉ nhận ngoc, td hoặc ltt (Linh Thạch Thưởng).");
  const duration = integer(hours, "Thời gian treo bán", 12, 48);
  if (![12, 24, 48].includes(duration)) throw new TypeError("Chỉ treo bán 12, 24 hoặc 48 giờ.");
  return sendRealtimePacket("marketSell", {
    uid: id(itemUid, "UID vật phẩm"),
    unit: integer(unitPrice, "Đơn giá", 1, max),
    qty: integer(quantity, "Số vật phẩm mỗi lô", 1, 999),
    cur: currencyType,
    n: integer(lots, "Số lô", 1, 20),
    hours: duration,
  });
}

export function buyMarketListing(listingId) {
  return sendRealtimePacket("marketBuy", { id: id(listingId, "Tin bán") });
}

// entryId is the shop catalog ENTRY id, which can differ from its item id.
// Supply the same requestId only when retrying this exact confirmation.
export function buyShopCatalogItem(entryId, quantity = 1, currencyType = "ngoc", requestId = purchaseRequestId()) {
  return sendRealtimePacket("shopBuy", {
    entry: id(entryId, "Mã hàng trong catalog"),
    qty: integer(quantity, "Số lượt mua", 1, 99),
    pay: id(currencyType, "Tiền tệ"),
    requestId: id(requestId, "Mã xác nhận mua"),
  });
}

export function claimDailySignInReward() {
  return sendRealtimePacket("claim", { k: "sign" });
}

export function claimOnlineDurationReward(tierIndex = 0) {
  return sendRealtimePacket("claim", { k: "online", i: integer(tierIndex, "Chỉ số mốc online", 0, Number.MAX_SAFE_INTEGER) });
}

// The index is a row in the public reward catalog, not a raw realm number.
export function claimRealmMilestoneReward(rewardIndex = 0) {
  return sendRealtimePacket("claim", { k: "level", i: integer(rewardIndex, "Chỉ số mốc thưởng", 0, Number.MAX_SAFE_INTEGER) });
}

export function redeemGiftcodeReward(giftcodeString) {
  return sendRealtimePacket("giftcode", { code: id(giftcodeString, "Giftcode").toUpperCase() });
}

export function enterSecretDungeon(dungeonId, difficulty = "normal", npcId) {
  if (!["normal", "hard", "hell"].includes(difficulty)) throw new TypeError("Độ khó bí cảnh không hợp lệ.");
  const npc = npcId === undefined ? getRealtimeContext().npc : npcId;
  if (typeof npc !== "string" || !npc) throw new Error("Cần mở NPC bí cảnh hoặc truyền npcId trước khi vào.");
  return sendRealtimePacket("vaultEnter", { npc, vault: id(dungeonId, "Bí cảnh"), diff: difficulty });
}

export function refreshArenaOpponents() {
  return sendRealtimePacket("arenaInfo", { refresh: true });
}

export function challengeArenaOpponent(opponentSlot) {
  const i = integer(opponentSlot, "Ô đối thủ Luận Kiếm (0–2)", 0, 2);
  const arena = getRealtimeContext().arena;
  if (!Array.isArray(arena?.opps) || !arena.opps[i]) throw new Error("Chưa có đối thủ tại ô này; dùng refreshArenaOpponents() trước.");
  return sendRealtimePacket("arenaFight", { i });
}

export async function createSepayTopupOrder(packageId = "p100", authToken = "") {
  const response = await fetch("/api/payments/sepay/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: "Bearer " + authToken } : {}),
    },
    body: JSON.stringify({ pkg: packageId }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.error) {
    throw Object.assign(new Error(data.error || "Tạo đơn nạp thất bại (" + response.status + ")."), { status: response.status });
  }
  return data;
}
