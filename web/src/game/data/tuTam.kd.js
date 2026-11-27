// Thiên Kiếp Lục — src/game/data/tuTam.kd.js
import { As as e, Bp as t, Bu as n, Ep as r, Ff as i, Ia as a, Ip as ee, Ko as o, Oa as s, Op as c, Pp as l, Qf as te, Qs as u, Ts as ne, Xs as re, Zl as d, _f as f, ad as ie, as as ae, bs as oe, cd as se, dr as ce, dt as le, fp as ue, fr as p, m as de, np as fe, os as m, r as pe, sm as h, t as me, to as he, vs as ge, xc as _e, yf as ve, yr as ye, ys as be } from "./maps.kd.js";
import { Aa as g, Kc as xe, Ra as Se, Yf as Ce, jf as we, mr as _, rn as v, rp as y, tn as b, tp as x, za as S } from "./tongVan.kd.js";
import { P as C } from "./contentRef.kd.js";
import { Bn as w, Dl as T, Rn as E, Yr as D, cn as O, cu as k, n as Te, tt as Ee, yn as De, zl as Oe } from "./tinhVuc.kd.js";
import { C as ke, Fn as Ae, Ft as je, M as Me, Y as Ne, hr as A, m as Pe, mr as Fe, w as Ie } from "./activityDrops.kd.js";
import { o as Le } from "./mentor.kd.js";
var j = `hoaTinhPhan`, M = { taiTaoTinh: 20, cuongHoaThach: 11, duongThuDan: 20, thuCuPhien: 30, tangBaoDo: 20 }, Re = 99999, N = [{ give: { items: [{ id: `tuLinhDan`, qty: 1 }] }, cost: 12, week: 3 }, { give: { items: [{ id: `chieuTaiDan`, qty: 1 }] }, cost: 15, week: 3 }, { give: { items: [{ id: `lietHoaDan`, qty: 1 }] }, cost: 18, week: 3 }, { give: { items: [{ id: `hoThanDan`, qty: 1 }] }, cost: 18, week: 3 }, { give: { khoa: 5 }, cost: 10, grow: 1.5 }];
function ze(e2, t2, n2 = 0) {
  let r2 = M[e2];
  if (!r2 || !Number.isInteger(t2) || t2 < 1 || t2 > 99999) return null;
  let i2 = t2 * r2 + n2;
  return { phan: Math.floor(i2 / 100), frac: i2 % 100 };
}
var P = (e2, t2, n2) => e2.hoaTinh?.wk === g(n2) ? e2.hoaTinh.n[t2] ?? 0 : 0;
function Be(e2, t2, n2) {
  let r2 = N[t2];
  if (!r2) return null;
  let i2 = P(e2, t2, n2);
  return r2.week !== void 0 && i2 >= r2.week ? null : Math.ceil(r2.cost * (r2.grow ?? 1) ** i2);
}
function Ve(e2, t2, n2) {
  let r2 = g(n2);
  e2.hoaTinh?.wk !== r2 && (e2.hoaTinh = { wk: r2, n: {}, frac: e2.hoaTinh?.frac ?? 0 }), e2.hoaTinh.n[t2] = (e2.hoaTinh.n[t2] ?? 0) + 1;
}
var He = `tangBaoDo`, Ue = 2.5, We = 8, F = (e2, t2) => e2.treasure?.day === a(t2) ? e2.treasure.n : 0, I = (e2, t2) => e2.treasure?.day === a(t2) ? e2.treasure.ccn ?? 0 : 0, Ge = (e2, t2) => {
  let n2 = I(e2, t2);
  return { day: a(t2), n: F(e2, t2), ...n2 ? { ccn: n2 } : {} };
};
function L(e2) {
  let t2 = A(e2).map((e3) => e3.level);
  return t2.length ? [Math.min(...t2), Math.max(...t2)] : null;
}
function Ke(e2, t2 = false) {
  let n2 = Object.values(me).filter((e3) => Fe(e3) && (!t2 || !e3.peace)).map((e3) => ({ d: e3, lv: L(e3) })), r2 = n2.filter((t3) => t3.lv[0] <= e2 && t3.lv[1] >= e2 - We).map((e3) => e3.d);
  return r2.length ? r2 : [(n2.filter((t3) => t3.lv[0] <= e2).sort((e3, t3) => t3.lv[0] - e3.lv[0])[0] ?? n2.sort((e3, t3) => e3.lv[0] - t3.lv[0])[0]).d];
}
function qe(e2, t2) {
  let n2 = new Set(A(e2).map((e3) => e3.id)), r2 = e2.spawns.filter((e3) => n2.has(e3.monster)), i2 = D(e2.id);
  for (let e3 = 0; e3 < 40; e3++) {
    let e4 = r2[Math.floor(t2() * r2.length)], n3 = Math.floor(e4.x + t2() * e4.w) + 0.5, a2 = Math.floor(e4.y + t2() * e4.h) + 0.5;
    if (!le(i2, n3, a2)) return { x: n3, y: a2 };
  }
  return { x: e2.spawn[0], y: e2.spawn[1] };
}
var R = [{ k: `mats`, w: 40 }, { k: `guard`, w: 25 }, { k: `rare`, w: 20 }, { k: `jackpot`, w: 15 }], Je = (e2) => 1 + +(e2() < 0.5), Ye = 0.3, Xe = `tangBaoDoCC`;
function Ze(e2) {
  let t2 = e2() * R.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 of R) if ((t2 -= e3.w) < 0) return e3.k;
  return `mats`;
}
var Qe = (e2) => [], $e = { mats: 400, jackpot: 2e3, cc: 2e3 }, et = [`thuNoan`, `gem_kim_2`, `gem_moc_2`, `gem_thuy_2`, `gem_hoa_2`, `gem_tho_2`], z = { npc: `smith` }, B = { win: `giaVien` }, V = { win: `menhLuan` }, H = { key: `gvHerb`, go: B }, U = { [fe]: { key: `eventShop`, go: { win: `events`, event: l } }, [re]: { key: `smithFocus`, go: z }, thanKhiTinh: { key: `uniqueAsc` }, boHon: { key: `sell` }, [j]: { key: `hoaTinh`, go: z }, cuongHoaThach: { key: `enhance`, go: z }, hoPhuThach: { key: `protect`, go: z }, taiTaoTinh: { key: `reroll`, go: z }, canKhonTinh: { key: `reforgeStone`, go: z }, thienDaoTinh: { key: `revalue`, go: z }, thangPhamThach: { key: `ascendStone`, go: z }, hoanBinhPhu: { key: `sectWeapon` }, honNguyenThach: { key: `refine`, go: z }, thanHoaTinh: { key: `godForge`, go: z }, hongMongTinh: { key: `gemUp`, go: { npc: `smith`, view: `fuse` } }, thuLinhChau: { key: `petStar`, go: { win: `companion` } }, boiLinhDan: { key: `petNurture`, go: { win: `companion`, nur: true } }, duongThuDan: { key: `petFeed`, go: { win: `companion` } }, thuNoan: { key: `petBreed`, go: { win: `companion` } }, thuHonThach: { key: `petTier`, go: { win: `companion` } }, nhanDongTam: { key: `ring`, go: { win: `companion` } }, nhanKimDuyen: { key: `ring`, go: { win: `companion` } }, nhanThienDuyen: { key: `ring`, go: { win: `companion` } }, duyenThach: { key: `ring`, go: { win: `companion` } }, thinhLeBao: { key: `wedding`, go: { npc: `wedding` } }, hoaHong: { key: `gift`, go: { win: `friends` } }, cuuCuuHong: { key: `gift`, go: { win: `friends` } }, kiemTinh: { key: `sword`, go: { win: `sword` } }, onKiemThach: { key: `swordWarm`, go: { win: `sword`, nur: true } }, thaiVanCam: { key: `avatarStar`, go: { win: `avatar` } }, tuTamAn: { key: `tuTam` }, hoaTuongHop: { key: `unlock` }, kimLoa: { key: `horn` }, ...Object.fromEntries(Object.keys(h).map((e2) => [e2, { key: `hongBao` }])), kyDuyenThiem: { key: `kdXam`, go: { win: `kyDuyen`, kdTab: `xam` } }, tuiMuLinhLung: { key: `kdTui`, go: { win: `kyDuyen`, kdTab: `tui` } }, vanThuHuong: { key: `kdThu`, go: { win: `kyDuyen`, kdTab: `thu` } }, thuCuPhien: { key: `tcForge`, go: { win: `thuCu` } }, linhThuTinh: { key: `tcWash`, go: { win: `thuCu` } }, thanThuTinh: { key: `tcForge`, go: { win: `thuCu` } }, kinhVan: { key: `congPhapUp`, go: { tu: `congPhap` } }, matTichTrang: { key: `matTichUp`, go: { tu: `matTich` } }, vanPhapBiTich: { key: `congPhapUp`, go: { tu: `congPhap` } }, thongMachDan: { key: `kinhMachUp`, go: { tu: `kinhMach` } }, thongMachDanTot: { key: `kinhMachUp`, go: { tu: `kinhMach` } }, yeuHuyet: { key: `luyenTheUp`, go: { tu: `luyenThe` } }, honTinh: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, thanThuAn: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, tayPhachDan: { key: `luyenTheUp`, go: { tu: `luyenThe` } }, thanTuongHon: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, thaiSoLinhDich: { key: `linhCanMutate`, go: { tu: `linhCan` } }, ngocTuy: { key: `jade`, go: { win: `jade` } }, tayNgocThach: { key: `jadeWash`, go: { win: `jade` } }, hoMachDan: { key: `breakthrough`, go: { tu: `canhGioi` } }, chuyenMonLenh: { key: `sectSwap` }, tayCanDan: { key: `rootSwap` }, amDuongDan: { key: `genderSwap` }, tayTamDan: { key: `tpReset`, go: { win: `tamPhap` } }, hoanPhapDan: { key: `cpSwap`, go: { tu: `congPhap` } }, hoanTuongDan: { key: `ptSwap`, go: { tu: `nguyenThan` } }, hoanTheDan: { key: `ltTcSwap`, go: { tu: `luyenThe` } }, tayMachDan: { key: `kmTalSwap`, go: { tu: `kinhMach` } }, hoaDang: { key: `eventShop`, go: { win: `events`, event: `hoaDang` } }, quyHoaDang: { key: `eventShop`, go: { win: `events`, event: `bachQuy` } }, tuyetLien: { key: `eventShop`, go: { win: `events`, event: `tuyetDa` } }, locXuan: { key: `eventShop`, go: { win: `events`, event: `tetHoi` } }, thanhDoan: { key: `eventShop`, go: { win: `events`, event: `thanhMinh` } }, ngaiHuong: { key: `eventShop`, go: { win: `events`, event: `doanNgo` } }, xaoTuyen: { key: `eventShop`, go: { win: `events`, event: `thatTich` } }, nguyetBinh: { key: `eventShop`, go: { win: `events`, event: `trungThu` } }, thuDu: { key: `eventShop`, go: { win: `events`, event: `trungDuong` } }, banhLaDan: { key: `eventShop`, go: { win: `events`, event: `tanNguyet` } }, huongThuyBat: { key: `eventShop`, go: { win: `events`, event: `thuyHoi` } }, lyNguKy: { key: `eventShop`, go: { win: `events`, event: `lyNgu` } }, theUocNguyen: { key: `eventShop`, go: { win: `events`, event: `tinhNguyen` } }, lienThuyen: { key: `eventShop`, go: { win: `events`, event: `lienDang` } }, tuKhiDan: { key: `sell` }, phuSanBoss: { key: `sell` }, cungSanCu: { key: `sell` }, chinhTaLenh: { key: `warTicket`, go: { npc: `war` } }, chienHuan: { key: `warHuan`, go: { npc: `war` } }, tinhHuy: { key: `tinhHuy`, go: { win: `tinhVuc`, tvTab: `shop` } }, huyetLinhChi: H, xichDuongQua: H, thietCotDang: H, tinhMucHoa: H, phongVuDiep: H, thanhTamThao: { key: `gvGuide`, go: B }, tuVanChi: { key: `gvSub`, go: B }, huyenSuongLan: { key: `gvSub`, go: B }, cuuDiepTienThao: { key: `gvSub`, go: B }, tienChung: { key: `gvSeed`, go: B }, thucLinhPhu: { key: `gvThuc`, go: B }, linhNgu: { key: `gvOrder`, go: B }, camLy: { key: `gvDecor`, go: B }, linhMoc: { key: `gvDecor`, go: B }, theQuanGia: { key: `gvCard`, go: B }, luanPhach: { key: `mlForge`, go: V }, menhTinh: { key: `mlForge`, go: V }, luanVanThach: { key: `mlLevel`, go: V }, tayLuanThach: { key: `mlWash`, go: V }, boiLuanDan: { key: `mlNurture`, go: { ...V, nur: true } }, danLoiPhu: { key: `lkStart`, go: { tu: `loiKiep` } }, loiTuy: { key: `lkTemper`, go: { tu: `loiKiep` } }, daoNguyenDan: { key: `dqUp`, go: { tu: `daoQua` } }, hoanQuaDan: { key: `dqSwap`, go: { tu: `daoQua` } }, tinhDang: { key: `ttLight`, go: { tu: `tinhTu` } }, tinhTuy: { key: `ttLuc`, go: { tu: `tinhTu` } }, quanTinhLenh: { key: `ttDraw`, go: { tu: `tinhTu`, qt: true } }, vucThach: { key: `dvUp`, go: { tu: `daoVuc` } }, vucVanThach: { key: `dvWash`, go: { tu: `daoVuc` } }, daoVucChau: { key: `dvBreak`, go: { tu: `daoVuc` } }, tayVucPhu: { key: `dvSwap`, go: { tu: `daoVuc` } }, phaTranLoi: { key: `siegeKit`, go: { win: `guildEvents` } }, hoMachPhu: { key: `siegeKit`, go: { win: `guildEvents` } }, chienKy: { key: `siegeKit`, go: { win: `guildEvents` } } }, tt = [[`thanThuThu_`, { key: `petSkill`, go: { win: `companion` } }], [`thanThuTanTrang`, { key: `petSkill`, go: { win: `companion` } }], [`gc_`, { key: `gvGc`, go: B }], [`gs_`, { key: `gvTheme`, go: B }], [`tinhPhach_`, { key: `linhCanUp`, go: { tu: `linhCan` } }], [`biTich_`, { key: `congPhapUp`, go: { tu: `congPhap` } }], [`thuThu_`, { key: `petSkill`, go: { win: `companion` } }], [`noan_`, { key: `petBreed`, go: { win: `companion` } }], [`huyenHinh_`, { key: `unlock` }], [`kiemPho_`, { key: `unlock` }], [`hoaTuong_`, { key: `unlock` }], [`manh_`, { key: `avatarStar`, go: { win: `avatar` } }]], W = (e2) => (e2?.items ?? []).map((e3) => e3.id), G = null, K = () => ({ mobs: [], elites: [], bosses: [], npcs: [], quests: [], shop: false, activity: false, acts: [], vip: [], events: [], exchanges: [], brewed: false, auction: false, thiDau: false, fieldLeader: false, tongVan: false, war: false, garden: false, salvage: false, stoneSalvage: false, release: false, petGod: false, hoaTinh: false, payMilestone: false, mentor: false, tinhVuc: false, guild: 0, topup: 0, fuse: 0, firstGift: false, vanThu: false, firsts: false, fund: false }), q = () => ({ system: null, brew: [], craft: false, quests: [], exchange: null });
function J() {
  let n2 = /* @__PURE__ */ new Map(), a2 = /* @__PURE__ */ new Map(), s2 = (e2) => {
    let t2 = n2.get(e2);
    return t2 || n2.set(e2, t2 = K()), t2;
  }, c2 = (e2) => {
    let t2 = a2.get(e2);
    return t2 || a2.set(e2, t2 = q()), t2;
  }, l2 = (e2, t2) => {
    e2.includes(t2) || e2.push(t2);
  };
  for (let e2 of Object.values(de)) {
    if (e2.rare || e2.champ) continue;
    let t2 = !e2.boss && (e2.elite ? Ie(e2.id) : ke(e2.id)), n3 = (t3) => e2.boss ? s2(t3).bosses : e2.elite ? s2(t3).elites : s2(t3).mobs;
    for (let r3 of e2.drops) {
      (!t2 || r3.quest) && !x(r3.item) && l2(n3(r3.item), e2.id);
      let i2 = _e.get(r3.item);
      i2 && l2(n3(i2), e2.id);
    }
    let r2 = pe.some((t3) => t3.outland && t3.spawns.some((t4) => t4.monster === e2.id));
    for (let [t3] of Me(r2 ? je(e2, 10) : e2)) l2(r2 ? n3(t3) : s2(t3).bosses, e2.id);
    Pe(e2) && l2(s2(E).bosses, e2.id);
  }
  for (let e2 of Oe) if (e2.role === `shop` || e2.shop) for (let t2 of e2.shop ?? []) l2(s2(t2).npcs, e2.id);
  for (let e2 of Object.values(T)) {
    for (let t2 of W(e2.rewards)) l2(s2(t2).quests, e2.id);
    for (let t2 of e2.objectives) t2.kind === `collect` && l2(c2(t2.item).quests, e2.id);
  }
  for (let e2 of he) for (let t2 of W(e2.give)) s2(t2).shop = true;
  e.forEach((e2, t2) => {
    for (let n3 of W(e2.gift)) l2(s2(n3).vip, t2);
  });
  for (let e2 of we) {
    let t2 = [...(e2.tiers ?? []).map((e3) => e3.reward), ...(e2.premium ?? []).map((e3) => e3.reward), ...(e2.rank?.top ?? []).map((e3) => e3.reward), ...(e2.exchange?.offers ?? []).map((e3) => e3.give)];
    for (let n3 of t2) for (let t3 of W(n3)) l2(s2(t3).events, e2.id);
    e2.exchange && l2(s2(e2.exchange.token).events, e2.id);
  }
  for (let e2 of Object.keys(u)) {
    let t2 = y(e2);
    t2.length && !/^(hopChienHon|hopThuLang)_/.test(e2) && (s2(e2).acts = t2);
  }
  for (let e2 of v) e2.w > 0 && (s2(e2.id).auction = true);
  for (let e2 of b) s2(e2.id).auction = true;
  for (let e2 of Object.keys(u)) _(e2) && (s2(e2).auction = true);
  s2(i).thiDau = true, k.thiDau.offers.length && (s2(k.thiDau.token).thiDau = true), k.fieldLeader.offers.length && (s2(k.fieldLeader.token).fieldLeader = true), k.tongVan.offers.length && (s2(k.tongVan.token).tongVan = true), s2(Ee).war = true;
  for (let e2 of [`vault`, `tower`, `tide`, `arena`]) l2(s2(k[e2].token).acts, e2);
  s2(Le).mentor = true, s2(Te).tinhVuc = true;
  for (let e2 of Object.keys(h)) s2(e2).topup = 100;
  s2(`tangBaoDoCC`).fuse = 5;
  for (let e2 of O) for (let t2 of e2.items) l2(s2(t2.id).acts, `tower`);
  for (let e2 of Ne) for (let t2 of e2.items) l2(s2(t2.id).acts, `arena`);
  for (let e2 of ae) for (let t2 of W(e2.reward)) s2(t2).firstGift = true;
  for (let e2 of ue) s2(r(e2.id)).vanThu = true;
  for (let e2 of C) for (let t2 of [e2.first, e2.rest]) for (let e3 of W(t2)) /^(lenhDh_|cos_)/.test(e3) && (s2(e3).firsts = true);
  for (let e2 of Object.values(m)) for (let t2 of e2.tiers) for (let e3 of W(t2.reward)) /^(lenhDh_|cos_)/.test(e3) && (s2(e3).fund = true);
  for (let e2 of Se) l2(s2(S).bosses, e2);
  Object.values(m).some((e2) => e2.tiers.some((e3) => W(e3.reward).includes(S))) && (s2(S).fund = true);
  for (let e2 of xe) {
    let t2 = s2(e2.item);
    t2.guild = t2.guild ? Math.min(t2.guild, e2.minLevel) : e2.minLevel;
  }
  for (let e2 of p) s2(e2).garden = true;
  s2(ie).salvage = true, s2(se).salvage = true, s2(De).stoneSalvage = true, s2(w).stoneSalvage = true, s2(`boiLinhDan`).release = true, s2(j).hoaTinh = true;
  for (let e2 of ee) s2(t(e2)).petGod = true;
  s2(ye).garden = true;
  for (let e2 of [`linhNgu`, `camLy`, `bachThaoLenh`, `linhMoc`]) s2(e2).garden = true;
  for (let e2 of [...ge, ...oe.map((e3) => e3.reward), ...be.map((e3) => e3.reward), ...ne.map((e3) => e3.reward)]) for (let t2 of W(e2)) s2(t2).payMilestone = true;
  for (let e2 of o) for (let t2 of W(e2.reward)) s2(t2).activity = true;
  for (let e2 of o) if (e2.gv) for (let t2 of W(e2.gv)) s2(t2).activity = true;
  for (let e2 of Object.values(k)) {
    for (let t2 of e2.herbs ? p.filter((e3) => ce[e3].role === `main`) : [e2.token]) c2(t2).exchange = e2.id;
    for (let t2 of e2.offers) l2(s2(t2.id).exchanges, e2.id);
  }
  for (let e2 of Ae) {
    s2(e2.id).brewed = true;
    for (let t2 of e2.mats) l2(c2(t2.item).brew, e2.id);
  }
  for (let e2 of Object.keys(u)) {
    let t2 = U[e2] ?? tt.find(([t3]) => e2.startsWith(t3))?.[1];
    t2 && (c2(e2).system = t2);
  }
  for (let e2 of Ce) c2(e2).system ??= { key: `sell` };
  return { src: n2, use: a2 };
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
  let t2 = u[e2];
  return !t2 || t2.kind === `gear` || !!t2.use || !!t2.box || !!t2.gem || !!t2.breakthrough;
}, Y = (e2) => !!e2.system || e2.brew.length > 0 || e2.craft || e2.quests.length > 0 || !!e2.exchange, ot = (e2) => !!d(e2) || !!c(e2) || !!n(e2, `nam`) || !!n(e2, `nu`) || !!te(e2) || !!h[e2] || !!f(e2) || !!ve(e2) || e2 === `theQuanGia`, st = `tuTamAn`, ct = 0.5, X = 18e5, Z = 18e5, Q = 18e6, lt = (e2) => Math.floor((e2 + s()) / 864e5);
function ut(e2, t2, n2 = 0) {
  let r2 = e2 ? Math.max(0, t2 - e2.d) : 1;
  return Math.max(0, Math.min(Q - n2, (e2?.ms ?? 0) + r2 * X));
}
var dt = (e2, t2) => e2 + t2 + Z <= Q, ft = (e2, t2) => 50 + 10 * $(e2, t2), $ = (e2, t2) => e2?.d === t2 ? e2.b ?? 0 : 0;
export { Ge as A, Be as B, $e as C, qe as D, Ze as E, Re as F, j as I, N as L, Ke as M, Qe as N, I as O, M as P, P as R, et as S, L as T, ze as V, nt as _, Z as a, Ue as b, lt as c, U as d, Y as f, ot as g, at as h, Q as i, F as j, Je as k, ut as l, it as m, ct as n, $ as o, rt as p, X as r, dt as s, st as t, ft as u, Xe as v, R as w, He as x, Ye as y, Ve as z };
