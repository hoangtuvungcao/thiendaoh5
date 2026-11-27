/**
 * ============================================================================
 * ADMIN & DATABASE EXPLORER SERVICE (frontend/src/services/adminService.js)
 * ============================================================================
 * Chuẩn hóa toàn bộ các hàm gọi REST API Quản trị Tiên Giới (/api/admin/*)
 * và Trình duyệt / Chỉnh sửa Cơ sở dữ liệu (/api/admin/db/*).
 */

import { requestAdminApi } from "./adminAuth.js";

export function fetchAdminDashboardOverview() {
  return requestAdminApi("overview");
}

export function fetchAdminGameCatalog() {
  return requestAdminApi("catalog");
}

export function fetchAllItemsCatalog() {
  return requestAdminApi("items");
}

export function searchPlayerCharacters(searchQuery = "") {
  return requestAdminApi(`characters?q=${encodeURIComponent(searchQuery)}`);
}

export function fetchCharacterFullDetail(accountId) {
  return requestAdminApi(`characters/${accountId}`);
}

export function executeCharacterAdminAction(accountId, actionPayload) {
  return requestAdminApi(`characters/${accountId}`, actionPayload);
}

export function grantCurrencyToCharacter(accountId, currencyKey, amount) {
  return executeCharacterAdminAction(accountId, {
    action: "grant",
    currency: currencyKey,
    amount: Number(amount),
  });
}

export function setCharacterRealmAndLayer(accountId, realmIndex, layerIndex) {
  return executeCharacterAdminAction(accountId, {
    action: "level",
    realm: Number(realmIndex),
    layer: Number(layerIndex),
  });
}

export function grantItemToCharacter(accountId, itemId, quantity = 1) {
  return executeCharacterAdminAction(accountId, {
    action: "item",
    itemId,
    amount: Number(quantity),
  });
}

export function restoreCharacterFullHpMp(accountId) {
  return executeCharacterAdminAction(accountId, { action: "heal" });
}

export function unlockAllSectSkillsForCharacter(accountId) {
  return executeCharacterAdminAction(accountId, { action: "skills" });
}

export function teleportCharacterToMap(accountId, mapId) {
  return executeCharacterAdminAction(accountId, { action: "teleport", mapId });
}

export function moderatePlayerAccount(accountId, action = "ban", reason = "") {
  return requestAdminApi(`characters/${accountId}/moderation`, { action, reason });
}

export function kickPlayerAccount(accountId) {
  return requestAdminApi(`characters/${accountId}/kick`, {});
}

export function fetchAdminHistory() {
  return requestAdminApi("history");
}

export function fetchAdminActivities() {
  return requestAdminApi("activities");
}

export function fetchAdminPaymentConfig() {
  return requestAdminApi("sepay");
}

export function saveAdminPaymentConfig(config) {
  return requestAdminApi("sepay", config);
}

export function fetchServerConfigRates() {
  return requestAdminApi("server-config");
}

export async function saveServerConfigRates(newConfig) {
  return requestAdminApi("server-config", newConfig);
}

export function fetchActiveGiftcodes() {
  return requestAdminApi("giftcodes");
}

export function createOrUpdateGiftcode(giftcodePayload) {
  return requestAdminApi("giftcodes", giftcodePayload);
}

export function deleteGiftcodeByCode(code) {
  return requestAdminApi(`giftcodes/${encodeURIComponent(code)}/delete`, {});
}

export function fetchSepayTopupOrders() {
  return requestAdminApi("sepay/orders");
}

export function approveSepayTopupOrder(orderCode) {
  return requestAdminApi(`sepay/orders/${encodeURIComponent(orderCode)}/approve`, {});
}

export function fetchAllDatabaseTables() {
  return requestAdminApi("db/tables");
}

export function fetchDatabaseTableRows(tableName, searchQuery = "", limit = 30, offset = 0) {
  return requestAdminApi(
    `db/table/${encodeURIComponent(tableName)}?limit=${limit}&offset=${offset}&q=${encodeURIComponent(searchQuery)}`
  );
}

export function saveDatabaseTableRow(tableName, rowObject) {
  return requestAdminApi(`db/table/${encodeURIComponent(tableName)}`, { row: rowObject });
}
