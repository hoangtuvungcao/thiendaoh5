/**
 * ============================================================================
 * SOCIAL, SECT, MARKET & ACTIVITIES SERVICE (frontend/src/services/socialAndEconomyService.js)
 * ============================================================================
 * Chuẩn hóa tên hàm cho Tông Môn, Thương Hội, Kỳ Trân Các, Phúc Lợi, Giftcode,
 * Bí Cảnh, Luận Kiếm Đài và Nạp Kim Phiếu SePay.
 */
import { sendRealtimePacket } from "./socketService.js";

export function createPlayerSect(sectName, declaration = "") {
  return sendRealtimePacket("guildCreate", { name: sectName, desc: declaration });
}

export function joinPlayerSect(sectId) {
  return sendRealtimePacket("guildJoin", { id: sectId });
}

export function donateToPlayerSect(donationTier = 1) {
  return sendRealtimePacket("guildDonate", { tier: Number(donationTier) });
}

export function listMarketItemForSale(itemUid, priceInLinhThach, quantity = 1) {
  return sendRealtimePacket("marketList", {
    uid: itemUid,
    price: Number(priceInLinhThach),
    qty: Number(quantity),
  });
}

export function buyMarketListing(listingId) {
  return sendRealtimePacket("marketBuy", { id: listingId });
}

export function buyShopCatalogItem(itemId, quantity = 1, currencyType = "ngoc") {
  return sendRealtimePacket("buyShop", {
    id: itemId,
    qty: Number(quantity),
    cur: currencyType,
  });
}

export function claimDailySignInReward() {
  return sendRealtimePacket("claimSignIn", {});
}

export function claimOnlineDurationReward(tierIndex = 0) {
  return sendRealtimePacket("claimOnline", { i: Number(tierIndex) });
}

export function claimRealmMilestoneReward(realmIndex = 0) {
  return sendRealtimePacket("claimLevel", { r: Number(realmIndex) });
}

export function redeemGiftcodeReward(giftcodeString) {
  return sendRealtimePacket("giftcode", {
    code: String(giftcodeString || "").trim().toUpperCase(),
  });
}

export function enterSecretDungeon(dungeonId) {
  return sendRealtimePacket("enterVault", { id: dungeonId });
}

export function challengeArenaOpponent(opponentId = "") {
  return sendRealtimePacket("arenaFight", { target: opponentId });
}

export async function createSepayTopupOrder(packageId = "p100", authToken = "") {
  const response = await fetch("/api/payments/sepay/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    body: JSON.stringify({ pkg: packageId }),
  });
  return response.json();
}
