// Thiên Kiếp Lục — src/game/plugins/nov22Content.js
import "../core/skinUpdateNov20.js";
import { ka as timezone, ha as opening, m as monsters } from "../data/maps.js";
import { Tl as quests } from "../data/tinhVuc.js";
import { ja as setZone, ya as setOpen, m as updatedMonsters } from "../data/worldMapsAndMonstersCatalog.js";
import { Ol as updatedQuests } from "../data/tinhVuc.v2.js";
for (const [id, monster] of Object.entries(monsters)) if (updatedMonsters[id]?.hp !== void 0) monster.hp = updatedMonsters[id].hp;
for (const id of ["c1_hocVo", "c1_thuYeu", "c1_yeuHo", "c1_binhCanh"]) {
  const existing = quests.find((q) => q.id === id), updated = updatedQuests.find((q) => q.id === id);
  if (existing && updated) Object.assign(existing, structuredClone(updated));
}
export function syncUpdateCalendar() {
  setZone(timezone());
  setOpen(opening());
}
syncUpdateCalendar();
