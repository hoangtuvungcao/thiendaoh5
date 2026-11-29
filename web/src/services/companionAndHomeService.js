// Companion, sword and home actions follow the native public contracts.
import { sendRealtimePacket } from "./socketService.js";

function id(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(label + " không hợp lệ.");
  return value.trim();
}

function integer(value, label, min, max) {
  const n = typeof value === "number" || typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new TypeError(label + " không hợp lệ.");
  return n;
}

export function deployActiveCompanionPet(petId) {
  return sendRealtimePacket("petDeploy", { id: id(petId, "UID linh thú") });
}

export function feedCompanionPet(petId, foodItemId = "duongThuDan") {
  const item = id(foodItemId, "Thức ăn");
  if (item !== "duongThuDan") throw new TypeError("Cho linh thú ăn cần Dưỡng Thú Đan.");
  return sendRealtimePacket("petFeed", { id: id(petId, "UID linh thú"), item });
}

export function evolveCompanionPetStar(petId, donorPetId) {
  const target = id(petId, "UID linh thú"), food = id(donorPetId, "UID linh thú nguyên liệu");
  if (target === food) throw new Error("Không thể dùng chính linh thú làm nguyên liệu nâng sao.");
  return sendRealtimePacket("petStar", { id: target, food });
}

export function equipFlyingSword(swordId) {
  return sendRealtimePacket("swordSkin", { id: id(swordId, "Ngoại hình phi kiếm") });
}

export function upgradeFlyingSwordCultivation(batchCount = 1) {
  return sendRealtimePacket("swordUp", { n: integer(batchCount, "Số cấp phi kiếm", 1, 100) });
}

export function upgradeFlyingSwordLevel(swordId) {
  if (swordId !== undefined) throw new Error("Cấp Phi Kiếm là cấp chung, không theo mã ngoại hình; dùng upgradeFlyingSwordCultivation(n).");
  return upgradeFlyingSwordCultivation();
}

export function upgradeFlyingSwordStar() {
  throw new Error("Phi Kiếm public không có nâng sao. Dùng upgradeFlyingSwordCultivation(n) để tăng cấp hoặc selectFlyingSwordArt(tier, pick) để chọn Kiếm Quyết.");
}

export function selectFlyingSwordArt(tierIndex, choiceIndex) {
  return sendRealtimePacket("swordKq", {
    tier: integer(tierIndex, "Bậc Kiếm Quyết", 0, 4),
    pick: integer(choiceIndex, "Lựa chọn Kiếm Quyết", 0, 2),
  });
}

export function upgradeHomesteadBuilding(buildingKey) {
  if (!["linhDien", "danPhong", "ngocTuyen", "tinhThat", "hoVien"].includes(buildingKey)) {
    throw new TypeError("Công trình Gia Viên không hợp lệ.");
  }
  return sendRealtimePacket("gvUp", { b: buildingKey });
}

export function collectHomesteadSpiritEnergy() {
  throw new Error("Gia Viên không có lệnh nhận linh khí miễn phí. claimFinishedHomesteadAlchemy() chỉ nhận kết quả lò đan đã hoàn thành.");
}

export function claimFinishedHomesteadAlchemy() {
  return sendRealtimePacket("gvTake", {});
}

export function plantHomesteadHerbSeed(plotIndex, herbId) {
  return sendRealtimePacket("gvPlant", { plot: integer(plotIndex, "Ô linh điền", 0, 11), herb: id(herbId, "Dược liệu") });
}

export function harvestHomesteadHerbPlot(plotIndex) {
  return sendRealtimePacket("gvHarvest", { plot: integer(plotIndex, "Ô linh điền", 0, 11) });
}

export function catchHomesteadSpiritualFish() {
  return sendRealtimePacket("gvFish", {});
}

export function spinDestinyWheel() {
  throw new Error("Mệnh Luân không có thao tác quay. Dùng forgeDestinyWheel(kind, n) để rèn Mệnh Luân; vòng quay Phúc Lợi là hệ riêng.");
}

export function forgeDestinyWheel(kind = "thuong", batchCount = 1) {
  if (!["thuong", "thuongPham"].includes(kind)) throw new TypeError("Cách rèn Mệnh Luân không hợp lệ.");
  return sendRealtimePacket("mlForge", { kind, n: integer(batchCount, "Số lần rèn Mệnh Luân", 1, 10) });
}

export function equipCharacterCosmetic(category, cosmeticId) {
  const key = id(cosmeticId, "Ngoại quan");
  if (["outfit", "back", "spirit", "bg", "frame"].includes(category)) {
    return sendRealtimePacket("cos", { slot: category, id: key });
  }
  if (["title", "avatar", "swordSkin"].includes(category)) {
    return sendRealtimePacket(category, { id: key });
  }
  throw new TypeError("Loại ngoại quan không hợp lệ; dùng outfit/back/spirit/bg/frame/title/avatar/swordSkin.");
}
