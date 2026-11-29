/**
 * ============================================================================
 * REACT HOOK: useCharacterState (frontend/src/hooks/useCharacterState.js)
 * ============================================================================
 * Đồng bộ dữ liệu nhân vật đang chơi (cảnh giới, lực chiến, túi đồ, ví tiền) với React 18.
 */
import { useState, useEffect } from "react";
import { getRealtimeContext } from "../services/realtimeTransport.js";

const REALM_NAMES = [
  "Luyện Khí",
  "Trúc Cơ",
  "Kim Đan",
  "Nguyên Anh",
  "Hóa Thần",
  "Luyện Hư",
  "Hợp Thể",
  "Đại Thừa",
  "Độ Kiếp",
  "Chân Tiên",
  "Tiên Đế",
];

export function formatRealmDisplayName(realmIndex = 0, layerIndex = 1) {
  const baseName = REALM_NAMES[realmIndex] || `Cảnh Giới ${realmIndex}`;
  return `${baseName} · Tầng ${layerIndex}`;
}

export function useCharacterState() {
  const [characterState, setCharacterState] = useState(() => extractCharacterSummary());

  useEffect(() => {
    const timer = setInterval(() => {
      setCharacterState(extractCharacterSummary());
    }, 300);
    return () => clearInterval(timer);
  }, []);

  return characterState;
}

function extractCharacterSummary() {
  const context = getRealtimeContext();
  const ch = context.character || window.TKL?.character || {};
  const wallet = context.wallet || ch.wallet || {};
  const stats = ch.stats || {};
  const realm = ch.realm ?? 0;
  const layer = ch.layer ?? 1;
  return {
    name: ch.name || "Đạo Hữu",
    sect: ch.sect || "thaiHu",
    realm,
    layer,
    realmDisplayName: formatRealmDisplayName(realm, layer),
    power: ch.power ?? 168,
    hp: ch.hp ?? stats.maxHp ?? 500,
    maxHp: stats.maxHp ?? 500,
    mp: ch.mp ?? stats.maxMp ?? 200,
    maxMp: stats.maxMp ?? 200,
    linhThach: ch.linhThach ?? 0,
    tuVi: ch.tuVi ?? 0,
    ngoc: wallet.ngoc ?? 0,
    khoa: wallet.khoa ?? 0,
    phieu: wallet.phieu ?? 0,
    xu: wallet.xu ?? 0,
    inventoryCount: Array.isArray(ch.inventory) ? ch.inventory.length : 0,
    rawCharacter: ch,
  };
}
