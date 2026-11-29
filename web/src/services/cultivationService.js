// Public React helpers use the same commands and payloads as the native UI.
// Server state remains authoritative for ownership, costs, caps and outcomes.
import { sendRealtimePacket } from "./socketService.js";
import { getRealtimeContext } from "./realtimeTransport.js";

const ELEMENTS = ["kim", "moc", "thuy", "hoa", "tho"];
const CONSTELLATIONS = ["thanhLong", "huyenVu", "bachHo", "chuTuoc"];
const ATTRIBUTES = ["canCot", "lucDao", "thanPhap", "linhThuc"];
const pendingMeditation = new WeakMap();
const MEDITATION_ACK_TIMEOUT_MS = 5000;

function integer(value, label, min, max) {
  const n = typeof value === "number" || typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new TypeError(label + " không hợp lệ.");
  return n;
}

function id(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(label + " không hợp lệ.");
  return value.trim();
}

function character() {
  const value = getRealtimeContext().character;
  if (!value || typeof value.name !== "string" || !value.name) throw new Error("Chưa có trạng thái nhân vật từ máy chủ.");
  return value;
}

function setMeditation(on) {
  const actor = getRealtimeContext().actor;
  if (!actor || typeof actor !== "object" || typeof actor.action !== "string" && typeof actor.meditate !== "boolean") {
    throw new Error("Chưa có trạng thái người chơi trong phòng để bật/tắt thiền.");
  }
  const current = typeof actor.meditate === "boolean" ? actor.meditate : actor.action === "meditate";
  const pending = pendingMeditation.get(actor);
  if (pending) {
    if (current !== pending.from || Date.now() >= pending.expires) pendingMeditation.delete(actor);
    else return false;
  }
  if (current === on) return true;
  const result = sendRealtimePacket("meditate", {});
  // The native command toggles state. Do not issue a second toggle while the
  // authoritative room patch for this actor is still in flight.
  if (result !== false) pendingMeditation.set(actor, { from: current, expires: Date.now() + MEDITATION_ACK_TIMEOUT_MS });
  return result;
}

export function startCharacterMeditation() {
  return setMeditation(true);
}

export function stopCharacterMeditation() {
  return setMeditation(false);
}

export function attemptRealmBreakthrough(useProtectionPill = false) {
  return sendRealtimePacket("breakthrough", { usePill: Boolean(useProtectionPill) });
}

// There is no atomic batch command: each valid attribute delta is a native attr
// request. Validate the whole input before sending the first request.
export function allocateAttributePoints(attributesDelta = {}) {
  if (!attributesDelta || typeof attributesDelta !== "object" || Array.isArray(attributesDelta)) {
    throw new TypeError("Danh sách thuộc tính không hợp lệ.");
  }
  const entries = Object.entries(attributesDelta).map(([key, value]) => {
    if (!ATTRIBUTES.includes(key)) throw new TypeError("Thuộc tính không hợp lệ: " + key);
    return { key, n: integer(value, "Số điểm thuộc tính", 1, Number.MAX_SAFE_INTEGER) };
  });
  if (!entries.length) throw new TypeError("Cần chọn thuộc tính để cộng điểm.");
  let result;
  for (const payload of entries) {
    result = sendRealtimePacket("attr", payload);
    if (result === false) return false;
  }
  return result;
}

export function resetAllAttributePoints() {
  const item = character().inventory?.find((entry) => entry.id === "tayTuyDan"
    && entry.locked !== true && Number(entry.qty ?? 1) > 0 && typeof entry.uid === "string" && entry.uid);
  if (!item) throw new Error("Cần có Tẩy Tủy Đan chưa khóa trong túi để đặt lại thuộc tính.");
  return sendRealtimePacket("useItem", { uid: item.uid, n: 1 });
}

export function openMeridianAcupoint(meridianIndex, useHighGradePill = true, batchCount = 1) {
  return sendRealtimePacket("kmOpen", {
    k: integer(meridianIndex, "Chỉ số kinh mạch (0–7)", 0, 7),
    top: Boolean(useHighGradePill),
    n: integer(batchCount, "Số lần khai thông", 1, 9),
  });
}

export function learnCultivationArt(artId) {
  return sendRealtimePacket("cpLearn", { id: id(artId, "Công pháp") });
}

export function upgradeCultivationArt(artId, batchCount = 1) {
  const key = id(artId, "Công pháp"), n = integer(batchCount, "Số cấp công pháp", 1, 11);
  if (Number(character().tuLuyen?.cp?.lv?.[key] ?? 0) > 0) {
    return sendRealtimePacket("cpUp", { id: key, n });
  }
  if (n !== 1) throw new Error("Cần học công pháp trước khi nâng nhiều cấp.");
  return learnCultivationArt(key);
}

export function equipCultivationArt(artId, slotIndex = 0) {
  const key = id(artId, "Công pháp"), slot = integer(slotIndex, "Ô công pháp", 0, 2);
  const current = character().tuLuyen?.cp?.on;
  if (!Array.isArray(current)) throw new Error("Chưa có bộ công pháp hiện tại từ máy chủ.");
  const on = current.slice();
  if (on.includes(key) && on[slot] !== key) throw new Error("Công pháp đã được trang bị ở ô khác.");
  while (on.length <= slot) on.push("");
  on[slot] = key;
  if (!on[0]) throw new Error("Cần trang bị công pháp chính trước.");
  return sendRealtimePacket("cpEquip", { on });
}

export function switchCultivationArtPage(pageIndex) {
  return sendRealtimePacket("cpPage", { i: integer(pageIndex, "Trang công pháp", 0, 2) });
}

export function unlockCultivationArtPage() {
  return sendRealtimePacket("cpBuyPage", {});
}

export function upgradeSectSecretManual() {
  return sendRealtimePacket("mtUp", {});
}

export function studySecretManual(manualId) {
  if (manualId !== undefined) throw new Error("Mật tịch nâng chung theo môn phái; dùng upgradeSectSecretManual() không có mã sách.");
  return upgradeSectSecretManual();
}

export function upgradeBodyRefinement(batchCount = 1) {
  return sendRealtimePacket("ltUp", { n: integer(batchCount, "Số bậc luyện thể", 1, 90) });
}

export function upgradeDivineSoul(batchCount = 1) {
  return sendRealtimePacket("ntUp", { n: integer(batchCount, "Số cấp Nguyên Thần", 1, 50) });
}

export function upgradeDivineSoulPart(partIndex) {
  if (partIndex !== undefined) throw new Error("Nguyên Thần không nâng theo bộ phận; dùng upgradeDivineSoul(n).");
  return upgradeDivineSoul();
}

export function refineSpiritualRoot(element, batchCount = 1) {
  const el = element === undefined ? character().root?.elements?.[0] : element;
  if (!ELEMENTS.includes(el)) throw new TypeError("Cần chọn hệ linh căn đang sở hữu.");
  return sendRealtimePacket("rootRefine", { el, n: integer(batchCount, "Số lần luyện linh căn", 1, 80) });
}

export function washSpiritualRoot(element, batchCount = 1) {
  return refineSpiritualRoot(element, batchCount);
}

export function selectDaoDomain(element, secondaryElement) {
  if (!ELEMENTS.includes(element)) throw new TypeError("Hệ Đạo Vực không hợp lệ.");
  const payload = { el: element };
  if (secondaryElement !== undefined) {
    if (secondaryElement !== null && !ELEMENTS.includes(secondaryElement)) throw new TypeError("Hệ phụ Đạo Vực không hợp lệ.");
    payload.el2 = secondaryElement;
  }
  return sendRealtimePacket("dvPick", payload);
}

export function comprehendDaoDomain(element) {
  return selectDaoDomain(element);
}

export function upgradeDaoDomain(batchCount = 1) {
  return sendRealtimePacket("dvUp", { n: integer(batchCount, "Số cấp Đạo Vực", 1, 100) });
}

export function challengeLightningTribulation() {
  return sendRealtimePacket("lkStart", {});
}

export function lightStarConstellationNode(constellation, batchCount = 1) {
  if (!CONSTELLATIONS.includes(constellation)) throw new TypeError("Cần chọn tinh tượng thanhLong/huyenVu/bachHo/chuTuoc.");
  return sendRealtimePacket("ttLight", { ph: constellation, k: integer(batchCount, "Số sao thắp", 1, 28) });
}

export function selectDaoFruit(fruitIndex, branch) {
  if (!["sat", "ho", "hoa"].includes(branch)) throw new TypeError("Nhánh Đạo Quả không hợp lệ.");
  return sendRealtimePacket("dqPick", { i: integer(fruitIndex, "Ô Đạo Quả", 0, 8), b: branch });
}

export function upgradeDaoFruit(batchCount = 1) {
  return sendRealtimePacket("dqUp", { n: integer(batchCount, "Số bậc Quả Vị", 1, 100) });
}

export function condenseDaoFruit(fruitId) {
  if (fruitId !== undefined) throw new Error("Quả Vị nâng chung, không nhận mã quả; dùng selectDaoFruit(i, branch) hoặc upgradeDaoFruit(n).");
  return upgradeDaoFruit();
}

export function upgradeSectMartialSkill(skillId, batchCount = 1) {
  return sendRealtimePacket("learn", { id: id(skillId, "Võ công"), n: integer(batchCount, "Số cấp võ công", 1, 1000) });
}

export function upgradePassiveHeartLaw(heartLawId, pointCount = 1) {
  return sendRealtimePacket("tpApply", { add: { [id(heartLawId, "Nút Tâm Pháp")]: integer(pointCount, "Điểm Tâm Pháp", 1, 40) } });
}
