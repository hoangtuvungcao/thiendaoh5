// Thiên Kiếp Lục — src/game/core/worldMap.js
import { u as e } from "./toastNoticeStore.js";
import { n as t } from "../engine/geometry.js";
import { Qs as n, h as r, r as i, t as a } from "../data/maps.js";
import { Fl as o, Gr as s, Jr as c, _i as l, bi as u, li as d, ui as f } from "../data/tinhVuc.js";
import { Vn as p } from "../data/companion.v2.js";
import { in as m } from "../data/liveops.js";
import { _ as h } from "./i18nTranslator.js";
import { r as g, t as _ } from "./gameSessionStore.js";
import { a as v, o as y } from "./phaserSceneBridge.js";
import { f as b } from "./windowManagerStore.js";
import { t as x } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { o as S, qo as C, st as w, yo as T } from "../network/net.js";
var E = { trung: { art: `art/worldmap`, pos: { vanKhe: [7, 50], lacPhong: [32, 43], bichThao: [55, 52], meVu: [42, 20], hacThach: [70, 18], huyetTrach: [70, 57], coMo: [92, 44], namCuong: [40, 80], cuuU: [76, 80], ...Object.fromEntries(i.filter((e2) => e2.sect).map((e2) => [e2.id, [26, 16]])) } }, bac: { art: `art/worldmap-bac`, pos: { lacPhong: [19, 77], tuyetLinh: [27, 44], bangCung: [64, 52], thienMon: [77, 22], loiKiep: [47, 16] } }, thien: { art: `art/worldmap-thien`, pos: { loiKiep: [18, 78], kiepVan: [43, 39], phiThang: [75, 22] } }, hukhong: { art: `art/worldmap-hukhong`, pos: { phiThang: [22, 74], huKhong: [46, 52], honDon: [80, 23] } }, hongtran: { art: `art/worldmap-hongtran`, pos: { honDon: [23, 16], lietThien: [45, 44], coThanh: [70, 74] } }, tienmon: { art: `art/worldmap-tienmon`, pos: { kiepHoa: [28, 80], doanTien: [48, 46], thienHa: [77, 22], nvTuVan: [10, 60] } }, cuutrung: { art: `art/worldmap-cuutrung`, pos: { coThanh: [22, 66], loiNguc: [57, 34], kiepHoa: [78, 74] } }, nguyetcung: { art: `art/worldmap-nguyetcung`, pos: { thienHa: [24, 76], quangHan: [56, 42], nguyetTam: [76, 16], nvTuHa: [8, 56], nvDoanThien: [92, 34] } } }, D = () => [[`trung`, h(`ui.map.sheet.trung`), { icon: `world` }], [`bac`, h(`ui.map.sheet.bac`), { icon: `wolf-howl` }], [`thien`, h(`ui.map.sheet.thien`), { icon: `sun` }], [`hukhong`, h(`ui.map.sheet.hukhong`), { icon: `portal` }], [`hongtran`, h(`ui.map.sheet.hongtran`), { icon: `paper-lantern` }], [`cuutrung`, h(`ui.map.sheet.cuutrung`), { icon: `pagoda` }], [`tienmon`, h(`ui.map.sheet.tienmon`), { icon: `castle` }], [`nguyetcung`, h(`ui.map.sheet.nguyetcung`), { icon: `moon` }]], O = () => [[`area`, h(`ui.map.tabArea`), { icon: `compass` }], [`world`, h(`ui.map.tabWorld`), { icon: `world` }]], k = () => a[_.mapId] && v.base ? `area` : `world`, A = (e2 = _.mapId) => e2 in E.nguyetcung.pos && e2 !== `thienHa` ? `nguyetcung` : e2 in E.tienmon.pos && e2 !== `kiepHoa` ? `tienmon` : e2 in E.cuutrung.pos && e2 !== `coThanh` ? `cuutrung` : e2 in E.hongtran.pos && e2 !== `honDon` ? `hongtran` : e2 in E.hukhong.pos && e2 !== `phiThang` ? `hukhong` : e2 in E.thien.pos && e2 !== `loiKiep` ? `thien` : e2 in E.bac.pos && e2 !== `lacPhong` ? `bac` : `trung`, j = { trung: [8.5, 85.9, 13.5], hukhong: [7.8, 84, 13.5], hongtran: [8.5, 85.3, 13.5], tienmon: [8.5, 85.9, 13.5], cuutrung: [7.6, 86.6, 13.5], nguyetcung: [9.7, 84, 17] }, M = () => g.sect, N = () => Object.values(a).filter((e2) => !c(e2.id, M())).flatMap((e2) => d(e2, M()).map((t2) => [e2.id, t2.to])).concat([[`vanKhe`, `lacPhong`]]), P = (e2) => Object.values(a).filter((t2) => !t2.hidden && !c(t2.id, M()) && t2.id in E[e2].pos), F = (e2) => _.mapId === e2 || s({ sect: M(), visited: g.visited ?? [] }, e2), I = (e2) => e2 === u(M()), L = (e2) => r.find((t2) => t2.boss && (a[e2]?.spawns ?? []).some((e3) => e3.monster === t2.id)), R = (e2) => (L(e2)?.drops ?? []).filter((e3) => !e3.quest && n[e3.item]).slice(0, 6).map((e3) => e3.item), z = (e2, t2, n2 = true) => {
  if (I(e2)) return h(`ui.map.sonMon`);
  let r2 = t2 ? L(e2) : void 0;
  return `${x.mapLevelRange(e2)}${r2 ? ` · ☠${n2 ? ` ${x.monster(r2.id)}` : ``}` : ``}`;
}, B = () => a[_.mapId]?.npcs.find((e2) => o[e2.id]?.role === `teleport`), V = () => !a[_.mapId]?.hidden && !a[_.mapId]?.war, H = () => {
  let e2 = B(), n2 = y.scene?.ctrl.pos;
  return !!e2 && !!n2 && t(n2, e2) <= 4.5;
}, U = (e2) => m(C.wallet.topupVnd).freeTeleport ? 0 : p(H() ? f(e2) : l(e2), g.sword), W = () => {
  b.windows.map = false;
};
function G(t2) {
  let n2 = T(`teleport`);
  if (n2) {
    e(n2, `error`), W();
    return;
  }
  let r2 = B();
  S(`teleport`, H() && r2 ? { npc: r2.id, map: t2 } : { map: t2 }), W();
}
function K(e2, t2) {
  let n2 = a[e2];
  n2 && (w({ map: e2, x: n2.spawn[0], y: n2.spawn[1], label: t2 ? x.map(e2) : `???` }), W());
}
function q(e2) {
  W(), w({ map: e2.map, x: e2.x, y: e2.y, cart: e2.gid, labelKey: `ui.tongVan.cartLabel` });
}
export { G as _, U as a, I as c, z as d, F as f, A as g, k as h, V as i, N as l, P as m, E as n, R as o, D as p, L as r, q as s, j as t, O as u, K as v };
