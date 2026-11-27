// Thiên Kiếp Lục — src/game/data/tuTam.js
import { As as e, Ep as t, Ia as n, Ko as r, Mp as i, Nf as a, Oa as o, Pp as ee, Qs as s, Rp as te, Ru as c, Ts as ne, Xf as l, Xs as u, Zl as re, _f as ie, am as d, as as ae, bs as oe, dr as se, dt as ce, ep as le, fr as f, hf as ue, m as de, od as fe, os as p, r as pe, rd as me, t as he, to as ge, up as _e, vs as ve, wp as ye, xc as be, yr as xe, ys as Se } from "./maps.js";
import { An as Ce, Co as we, Mn as Te, Ur as m, ao as h, da as g, et as _, jo as v, ko as y, tt as b } from "./tongVan.js";
import { P as x } from "./contentRef.js";
import { Bn as S, Il as C, Rn as w, Yr as T, au as E, cn as D, n as O, tt as Ee, wl as De, yn as Oe } from "./tinhVuc.js";
import { C as ke, Fn as Ae, Ft as je, M as Me, Y as Ne, hr as k, m as Pe, mr as Fe, w as Ie } from "./activityDrops.js";
import { fn as A } from "./liveops.js";
import { o as Le } from "./mentor.js";
var j = `hoaTinhPhan`, M = { taiTaoTinh: 20, cuongHoaThach: 11, duongThuDan: 20, thuCuPhien: 30, tangBaoDo: 20 }, Re = 99999, N = [{ give: { items: [{ id: `tuLinhDan`, qty: 1 }] }, cost: 12, week: 3 }, { give: { items: [{ id: `chieuTaiDan`, qty: 1 }] }, cost: 15, week: 3 }, { give: { items: [{ id: `lietHoaDan`, qty: 1 }] }, cost: 18, week: 3 }, { give: { items: [{ id: `hoThanDan`, qty: 1 }] }, cost: 18, week: 3 }, { give: { khoa: 5 }, cost: 10, grow: 1.5 }];
function ze(e2, t2, n2 = 0) {
  let r2 = M[e2];
  if (!r2 || !Number.isInteger(t2) || t2 < 1 || t2 > 99999) return null;
  let i2 = t2 * r2 + n2;
  return { phan: Math.floor(i2 / 100), frac: i2 % 100 };
}
var P = (e2, t2, n2) => e2.hoaTinh?.wk === A(n2) ? e2.hoaTinh.n[t2] ?? 0 : 0;
function Be(e2, t2, n2) {
  let r2 = N[t2];
  if (!r2) return null;
  let i2 = P(e2, t2, n2);
  return r2.week !== void 0 && i2 >= r2.week ? null : Math.ceil(r2.cost * (r2.grow ?? 1) ** i2);
}
function Ve(e2, t2, n2) {
  let r2 = A(n2);
  e2.hoaTinh?.wk !== r2 && (e2.hoaTinh = { wk: r2, n: {}, frac: e2.hoaTinh?.frac ?? 0 }), e2.hoaTinh.n[t2] = (e2.hoaTinh.n[t2] ?? 0) + 1;
}
var He = `tangBaoDo`, Ue = 2.5, We = 8, F = (e2, t2) => e2.treasure?.day === n(t2) ? e2.treasure.n : 0, I = (e2, t2) => e2.treasure?.day === n(t2) ? e2.treasure.ccn ?? 0 : 0, Ge = (e2, t2) => {
  let r2 = I(e2, t2);
  return { day: n(t2), n: F(e2, t2), ...r2 ? { ccn: r2 } : {} };
};
function L(e2) {
  let t2 = k(e2).map((e3) => e3.level);
  return t2.length ? [Math.min(...t2), Math.max(...t2)] : null;
}
function Ke(e2, t2 = false) {
  let n2 = Object.values(he).filter((e3) => Fe(e3) && (!t2 || !e3.peace)).map((e3) => ({ d: e3, lv: L(e3) })), r2 = n2.filter((t3) => t3.lv[0] <= e2 && t3.lv[1] >= e2 - We).map((e3) => e3.d);
  return r2.length ? r2 : [(n2.filter((t3) => t3.lv[0] <= e2).sort((e3, t3) => t3.lv[0] - e3.lv[0])[0] ?? n2.sort((e3, t3) => e3.lv[0] - t3.lv[0])[0]).d];
}
function qe(e2, t2) {
  let n2 = new Set(k(e2).map((e3) => e3.id)), r2 = e2.spawns.filter((e3) => n2.has(e3.monster)), i2 = T(e2.id);
  for (let e3 = 0; e3 < 40; e3++) {
    let e4 = r2[Math.floor(t2() * r2.length)], n3 = Math.floor(e4.x + t2() * e4.w) + 0.5, a2 = Math.floor(e4.y + t2() * e4.h) + 0.5;
    if (!ce(i2, n3, a2)) return { x: n3, y: a2 };
  }
  return { x: e2.spawn[0], y: e2.spawn[1] };
}
var R = [{ k: `mats`, w: 40 }, { k: `guard`, w: 25 }, { k: `rare`, w: 20 }, { k: `jackpot`, w: 15 }], Je = (e2) => 1 + +(e2() < 0.5), Ye = 0.3, Xe = `tangBaoDoCC`;
function Ze(e2) {
  let t2 = e2() * R.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 of R) if ((t2 -= e3.w) < 0) return e3.k;
  return `mats`;
}
var Qe = (e2) => [], $e = { mats: 400, jackpot: 2e3, cc: 2e3 }, et = [`thuNoan`, `gem_kim_2`, `gem_moc_2`, `gem_thuy_2`, `gem_hoa_2`, `gem_tho_2`], z = { npc: `smith` }, B = { win: `giaVien` }, V = { win: `menhLuan` }, H = { key: `gvHerb`, go: B }, U = { [le]: { key: `eventShop`, go: { win: `events`, event: i } }, [u]: { key: `smithFocus`, go: z }, thanKhiTinh: { key: `uniqueAsc` }, boHon: { key: `sell` }, [j]: { key: `hoaTinh`, go: z }, cuongHoaThach: { key: `enhance`, go: z }, hoPhuThach: { key: `protect`, go: z }, taiTaoTinh: { key: `reroll`, go: z }, canKhonTinh: { key: `reforgeStone`, go: z }, thienDaoTinh: { key: `revalue`, go: z }, thangPhamThach: { key: `ascendStone`, go: z }, hoanBinhPhu: { key: `sectWeapon` }, honNguyenThach: { key: `refine`, go: z }, thanHoaTinh: { key: `godForge`, go: z }, hongMongTinh: { key: `gemUp`, go: { npc: `smith`, view: `fuse` } }, thuLinhChau: { key: `petStar`, go: { win: `companion` } }, boiLinhDan: { key: `petNurture`, go: { win: `companion`, nur: true } }, duongThuDan: { key: `petFeed`, go: { win: `companion` } }, thuNoan: { key: `petBreed`, go: { win: `companion` } }, thuHonThach: { key: `petTier`, go: { win: `companion` } }, nhanDongTam: { key: `ring`, go: { win: `companion` } }, nhanKimDuyen: { key: `ring`, go: { win: `companion` } }, nhanThienDuyen: { key: `ring`, go: { win: `companion` } }, duyenThach: { key: `ring`, go: { win: `companion` } }, thinhLeBao: { key: `wedding`, go: { npc: `wedding` } }, hoaHong: { key: `gift`, go: { win: `friends` } }, cuuCuuHong: { key: `gift`, go: { win: `friends` } }, kiemTinh: { key: `sword`, go: { win: `sword` } }, onKiemThach: { key: `swordWarm`, go: { win: `sword`, nur: true } }, thaiVanCam: { key: `avatarStar`, go: { win: `avatar` } }, tuTamAn: { key: `tuTam` }, hoaTuongHop: { key: `unlock` }, kimLoa: { key: `horn` }, ...Object.fromEntries(Object.keys(d).map((e2) => [e2, { key: `hongBao` }])), kyDuyenThiem: { key: `kdXam`, go: { win: `kyDuyen`, kdTab: `xam` } }, tuiMuLinhLung: { key: `kdTui`, go: { win: `kyDuyen`, kdTab: `tui` } }, vanThuHuong: { key: `kdThu`, go: { win: `kyDuyen`, kdTab: `thu` } }, thuCuPhien: { key: `tcForge`, go: { win: `thuCu` } }, linhThuTinh: { key: `tcWash`, go: { win: `thuCu` } }, thanThuTinh: { key: `tcForge`, go: { win: `thuCu` } }, kinhVan: { key: `congPhapUp`, go: { tu: `congPhap` } }, matTichTrang: { key: `matTichUp`, go: { tu: `matTich` } }, vanPhapBiTich: { key: `congPhapUp`, go: { tu: `congPhap` } }, thongMachDan: { key: `kinhMachUp`, go: { tu: `kinhMach` } }, thongMachDanTot: { key: `kinhMachUp`, go: { tu: `kinhMach` } }, yeuHuyet: { key: `luyenTheUp`, go: { tu: `luyenThe` } }, honTinh: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, thanThuAn: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, tayPhachDan: { key: `luyenTheUp`, go: { tu: `luyenThe` } }, thanTuongHon: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, thaiSoLinhDich: { key: `linhCanMutate`, go: { tu: `linhCan` } }, ngocTuy: { key: `jade`, go: { win: `jade` } }, tayNgocThach: { key: `jadeWash`, go: { win: `jade` } }, hoMachDan: { key: `breakthrough`, go: { tu: `canhGioi` } }, chuyenMonLenh: { key: `sectSwap` }, tayCanDan: { key: `rootSwap` }, amDuongDan: { key: `genderSwap` }, tayTamDan: { key: `tpReset`, go: { win: `tamPhap` } }, hoanPhapDan: { key: `cpSwap`, go: { tu: `congPhap` } }, hoanTuongDan: { key: `ptSwap`, go: { tu: `nguyenThan` } }, hoanTheDan: { key: `ltTcSwap`, go: { tu: `luyenThe` } }, tayMachDan: { key: `kmTalSwap`, go: { tu: `kinhMach` } }, hoaDang: { key: `eventShop`, go: { win: `events`, event: `hoaDang` } }, quyHoaDang: { key: `eventShop`, go: { win: `events`, event: `bachQuy` } }, tuyetLien: { key: `eventShop`, go: { win: `events`, event: `tuyetDa` } }, locXuan: { key: `eventShop`, go: { win: `events`, event: `tetHoi` } }, thanhDoan: { key: `eventShop`, go: { win: `events`, event: `thanhMinh` } }, ngaiHuong: { key: `eventShop`, go: { win: `events`, event: `doanNgo` } }, xaoTuyen: { key: `eventShop`, go: { win: `events`, event: `thatTich` } }, nguyetBinh: { key: `eventShop`, go: { win: `events`, event: `trungThu` } }, thuDu: { key: `eventShop`, go: { win: `events`, event: `trungDuong` } }, banhLaDan: { key: `eventShop`, go: { win: `events`, event: `tanNguyet` } }, huongThuyBat: { key: `eventShop`, go: { win: `events`, event: `thuyHoi` } }, lyNguKy: { key: `eventShop`, go: { win: `events`, event: `lyNgu` } }, theUocNguyen: { key: `eventShop`, go: { win: `events`, event: `tinhNguyen` } }, lienThuyen: { key: `eventShop`, go: { win: `events`, event: `lienDang` } }, tuKhiDan: { key: `sell` }, phuSanBoss: { key: `sell` }, cungSanCu: { key: `sell` }, chinhTaLenh: { key: `warTicket`, go: { npc: `war` } }, chienHuan: { key: `warHuan`, go: { npc: `war` } }, tinhHuy: { key: `tinhHuy`, go: { win: `tinhVuc`, tvTab: `shop` } }, huyetLinhChi: H, xichDuongQua: H, thietCotDang: H, tinhMucHoa: H, phongVuDiep: H, thanhTamThao: { key: `gvGuide`, go: B }, tuVanChi: { key: `gvSub`, go: B }, huyenSuongLan: { key: `gvSub`, go: B }, cuuDiepTienThao: { key: `gvSub`, go: B }, tienChung: { key: `gvSeed`, go: B }, thucLinhPhu: { key: `gvThuc`, go: B }, linhNgu: { key: `gvOrder`, go: B }, camLy: { key: `gvDecor`, go: B }, linhMoc: { key: `gvDecor`, go: B }, theQuanGia: { key: `gvCard`, go: B }, luanPhach: { key: `mlForge`, go: V }, menhTinh: { key: `mlForge`, go: V }, luanVanThach: { key: `mlLevel`, go: V }, tayLuanThach: { key: `mlWash`, go: V }, boiLuanDan: { key: `mlNurture`, go: { ...V, nur: true } }, danLoiPhu: { key: `lkStart`, go: { tu: `loiKiep` } }, loiTuy: { key: `lkTemper`, go: { tu: `loiKiep` } }, daoNguyenDan: { key: `dqUp`, go: { tu: `daoQua` } }, hoanQuaDan: { key: `dqSwap`, go: { tu: `daoQua` } }, tinhDang: { key: `ttLight`, go: { tu: `tinhTu` } }, tinhTuy: { key: `ttLuc`, go: { tu: `tinhTu` } }, quanTinhLenh: { key: `ttDraw`, go: { tu: `tinhTu`, qt: true } }, vucThach: { key: `dvUp`, go: { tu: `daoVuc` } }, vucVanThach: { key: `dvWash`, go: { tu: `daoVuc` } }, daoVucChau: { key: `dvBreak`, go: { tu: `daoVuc` } }, tayVucPhu: { key: `dvSwap`, go: { tu: `daoVuc` } }, phaTranLoi: { key: `siegeKit`, go: { win: `guildEvents` } }, hoMachPhu: { key: `siegeKit`, go: { win: `guildEvents` } }, chienKy: { key: `siegeKit`, go: { win: `guildEvents` } } }, tt = [[`thanThuThu_`, { key: `petSkill`, go: { win: `companion` } }], [`thanThuTanTrang`, { key: `petSkill`, go: { win: `companion` } }], [`gc_`, { key: `gvGc`, go: B }], [`gs_`, { key: `gvTheme`, go: B }], [`tinhPhach_`, { key: `linhCanUp`, go: { tu: `linhCan` } }], [`biTich_`, { key: `congPhapUp`, go: { tu: `congPhap` } }], [`thuThu_`, { key: `petSkill`, go: { win: `companion` } }], [`noan_`, { key: `petBreed`, go: { win: `companion` } }], [`huyenHinh_`, { key: `unlock` }], [`kiemPho_`, { key: `unlock` }], [`hoaTuong_`, { key: `unlock` }], [`manh_`, { key: `avatarStar`, go: { win: `avatar` } }]], W = (e2) => (e2?.items ?? []).map((e3) => e3.id), G = null, K = () => ({ mobs: [], elites: [], bosses: [], npcs: [], quests: [], shop: false, activity: false, acts: [], vip: [], events: [], exchanges: [], brewed: false, auction: false, thiDau: false, fieldLeader: false, tongVan: false, war: false, garden: false, salvage: false, stoneSalvage: false, release: false, petGod: false, hoaTinh: false, payMilestone: false, mentor: false, tinhVuc: false, guild: 0, topup: 0, fuse: 0, firstGift: false, vanThu: false, firsts: false, fund: false }), q = () => ({ system: null, brew: [], craft: false, quests: [], exchange: null });
function J() {
  let t2 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Map(), i2 = (e2) => {
    let n3 = t2.get(e2);
    return n3 || t2.set(e2, n3 = K()), n3;
  }, o2 = (e2) => {
    let t3 = n2.get(e2);
    return t3 || n2.set(e2, t3 = q()), t3;
  }, c2 = (e2, t3) => {
    e2.includes(t3) || e2.push(t3);
  };
  for (let e2 of Object.values(de)) {
    if (e2.rare || e2.champ) continue;
    let t3 = !e2.boss && (e2.elite ? Ie(e2.id) : ke(e2.id)), n3 = (t4) => e2.boss ? i2(t4).bosses : e2.elite ? i2(t4).elites : i2(t4).mobs;
    for (let r3 of e2.drops) {
      (!t3 || r3.quest) && !y(r3.item) && c2(n3(r3.item), e2.id);
      let i3 = be.get(r3.item);
      i3 && c2(n3(i3), e2.id);
    }
    let r2 = pe.some((t4) => t4.outland && t4.spawns.some((t5) => t5.monster === e2.id));
    for (let [t4] of Me(r2 ? je(e2, 10) : e2)) c2(r2 ? n3(t4) : i2(t4).bosses, e2.id);
    Pe(e2) && c2(i2(w).bosses, e2.id);
  }
  for (let e2 of C) if (e2.role === `shop` || e2.shop) for (let t3 of e2.shop ?? []) c2(i2(t3).npcs, e2.id);
  for (let e2 of Object.values(De)) {
    for (let t3 of W(e2.rewards)) c2(i2(t3).quests, e2.id);
    for (let t3 of e2.objectives) t3.kind === `collect` && c2(o2(t3.item).quests, e2.id);
  }
  for (let e2 of ge) for (let t3 of W(e2.give)) i2(t3).shop = true;
  e.forEach((e2, t3) => {
    for (let n3 of W(e2.gift)) c2(i2(n3).vip, t3);
  });
  for (let e2 of h) {
    let t3 = [...(e2.tiers ?? []).map((e3) => e3.reward), ...(e2.premium ?? []).map((e3) => e3.reward), ...(e2.rank?.top ?? []).map((e3) => e3.reward), ...(e2.exchange?.offers ?? []).map((e3) => e3.give)];
    for (let n3 of t3) for (let t4 of W(n3)) c2(i2(t4).events, e2.id);
    e2.exchange && c2(i2(e2.exchange.token).events, e2.id);
  }
  for (let e2 of Object.keys(s)) {
    let t3 = v(e2);
    t3.length && !/^(hopChienHon|hopThuLang)_/.test(e2) && (i2(e2).acts = t3);
  }
  for (let e2 of Te) e2.w > 0 && (i2(e2.id).auction = true);
  for (let e2 of Ce) i2(e2.id).auction = true;
  for (let e2 of Object.keys(s)) m(e2) && (i2(e2).auction = true);
  i2(a).thiDau = true, E.thiDau.offers.length && (i2(E.thiDau.token).thiDau = true), E.fieldLeader.offers.length && (i2(E.fieldLeader.token).fieldLeader = true), E.tongVan.offers.length && (i2(E.tongVan.token).tongVan = true), i2(Ee).war = true;
  for (let e2 of [`vault`, `tower`, `tide`, `arena`]) c2(i2(E[e2].token).acts, e2);
  i2(Le).mentor = true, i2(O).tinhVuc = true;
  for (let e2 of Object.keys(d)) i2(e2).topup = 100;
  i2(`tangBaoDoCC`).fuse = 5;
  for (let e2 of D) for (let t3 of e2.items) c2(i2(t3.id).acts, `tower`);
  for (let e2 of Ne) for (let t3 of e2.items) c2(i2(t3.id).acts, `arena`);
  for (let e2 of ae) for (let t3 of W(e2.reward)) i2(t3).firstGift = true;
  for (let e2 of _e) i2(ye(e2.id)).vanThu = true;
  for (let e2 of x) for (let t3 of [e2.first, e2.rest]) for (let e3 of W(t3)) /^(lenhDh_|cos_)/.test(e3) && (i2(e3).firsts = true);
  for (let e2 of Object.values(p)) for (let t3 of e2.tiers) for (let e3 of W(t3.reward)) /^(lenhDh_|cos_)/.test(e3) && (i2(e3).fund = true);
  for (let e2 of _) c2(i2(b).bosses, e2);
  Object.values(p).some((e2) => e2.tiers.some((e3) => W(e3.reward).includes(b))) && (i2(b).fund = true);
  for (let e2 of g) {
    let t3 = i2(e2.item);
    t3.guild = t3.guild ? Math.min(t3.guild, e2.minLevel) : e2.minLevel;
  }
  for (let e2 of f) i2(e2).garden = true;
  i2(me).salvage = true, i2(fe).salvage = true, i2(Oe).stoneSalvage = true, i2(S).stoneSalvage = true, i2(`boiLinhDan`).release = true, i2(j).hoaTinh = true;
  for (let e2 of ee) i2(te(e2)).petGod = true;
  i2(xe).garden = true;
  for (let e2 of [`linhNgu`, `camLy`, `bachThaoLenh`, `linhMoc`]) i2(e2).garden = true;
  for (let e2 of [...ve, ...oe.map((e3) => e3.reward), ...Se.map((e3) => e3.reward), ...ne.map((e3) => e3.reward)]) for (let t3 of W(e2)) i2(t3).payMilestone = true;
  for (let e2 of r) for (let t3 of W(e2.reward)) i2(t3).activity = true;
  for (let e2 of r) if (e2.gv) for (let t3 of W(e2.gv)) i2(t3).activity = true;
  for (let e2 of Object.values(E)) {
    for (let t3 of e2.herbs ? f.filter((e3) => se[e3].role === `main`) : [e2.token]) o2(t3).exchange = e2.id;
    for (let t3 of e2.offers) c2(i2(t3.id).exchanges, e2.id);
  }
  for (let e2 of Ae) {
    i2(e2.id).brewed = true;
    for (let t3 of e2.mats) c2(o2(t3.item).brew, e2.id);
  }
  for (let e2 of Object.keys(s)) {
    let t3 = U[e2] ?? tt.find(([t4]) => e2.startsWith(t4))?.[1];
    t3 && (o2(e2).system = t3);
  }
  for (let e2 of we) o2(e2).system ??= { key: `sell` };
  return { src: t2, use: n2 };
}
function nt() {
  G ??= J();
}
function rt(e2) {
  return G ??= J(), G.src.get(e2) ?? K();
}
function it(e2) {
  return G ??= J(), G.use.get(e2) ?? q();
}
var at = (e2) => {
  let t2 = s[e2];
  return !t2 || t2.kind === `gear` || !!t2.use || !!t2.box || !!t2.gem || !!t2.breakthrough;
}, Y = (e2) => !!e2.system || e2.brew.length > 0 || e2.craft || e2.quests.length > 0 || !!e2.exchange, ot = (e2) => !!re(e2) || !!t(e2) || !!c(e2, `nam`) || !!c(e2, `nu`) || !!l(e2) || !!d[e2] || !!ue(e2) || !!ie(e2) || e2 === `theQuanGia`, st = `tuTamAn`, ct = 0.5, X = 18e5, Z = 18e5, Q = 18e6, lt = (e2) => Math.floor((e2 + o()) / 864e5);
function ut(e2, t2, n2 = 0) {
  let r2 = e2 ? Math.max(0, t2 - e2.d) : 1;
  return Math.max(0, Math.min(Q - n2, (e2?.ms ?? 0) + r2 * X));
}
var dt = (e2, t2) => e2 + t2 + Z <= Q, ft = (e2, t2) => 50 + 10 * $(e2, t2), $ = (e2, t2) => e2?.d === t2 ? e2.b ?? 0 : 0;
export { Ge as A, Be as B, $e as C, qe as D, Ze as E, Re as F, j as I, N as L, Ke as M, Qe as N, I as O, M as P, P as R, et as S, L as T, ze as V, nt as _, Z as a, Ue as b, lt as c, U as d, Y as f, ot as g, at as h, Q as i, F as j, Je as k, ut as l, it as m, ct as n, $ as o, rt as p, X as r, dt as s, st as t, ft as u, Xe as v, R as w, He as x, Ye as y, Ve as z };
