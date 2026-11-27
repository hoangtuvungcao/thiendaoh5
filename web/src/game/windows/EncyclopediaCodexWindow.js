// Thiên Kiếp Lục — src/game/windows/EncyclopediaCodexWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n } from "../core/client.js";
import { Ct as r, Tt as i, an as a, on as o, wt as s } from "../data/nguyenThan.js";
import { Bh as c, Bt as l, Ko as u, Qs as d, Rt as f, Vt as p, Wo as m, Ys as h, Zn as g, da as _, fm as ee, jt as v, lp as y, no as b, w as x, yg as te } from "../data/maps.js";
import { aa as S } from "../data/tongVan.js";
import { Js as ne, Ys as re, nu as ie, zn as C } from "../data/tinhVuc.js";
import { E as ae, M as oe, T as se, Z as ce, _ as le, l as ue, z as de } from "../data/companion.v2.js";
import { Ot as fe } from "../data/traits.js";
import { b as pe, w } from "../data/tuTam.js";
import { h as me, x as he } from "../data/farm.js";
import { n as ge, o as T } from "../data/artIndex.js";
import { S as E, _ as D, d as O, l as _e, n as ve, r as ye, v as k, w as be } from "../core/i18nTranslator.js";
import { r as A, t as xe } from "../core/gameSessionStore.js";
import { i as Se } from "../core/phaserSceneBridge.js";
import { d as Ce, u as we } from "../core/responsiveUiScaler.js";
import { d as Te, f as j, u as Ee } from "../core/windowManagerStore.js";
import { t as M } from "../data/vietnameseDisplayNames.js";
import { a as De } from "../data/shared.js";
import { a as N } from "../core/indexClient.js";
import { F as Oe, I as ke, Oo as Ae, co as je, ct as Me, da as Ne, do as Pe, o as Fe, vo as Ie } from "../network/net.js";
import "../engine/motion.js";
import "../ui/copy.js";
import "../core/assets.js";
import { t as Le } from "../engine/phaser.js";
import { $ as Re, L as ze, M as Be, P as Ve, Q as P, R as He, U as Ue, W as We, a as Ge, ct as F, i as I, it as Ke, n as L, r as R, rt as qe, tt as z } from "../ui/canvasFlexLayoutNode.js";
import { r as Je } from "../ui/parts.js";
import { I as Ye, M as Xe, S as Ze, _ as Qe, c as $e, g as et, k as tt, t as nt, y as rt } from "../ui/pop.js";
import { a as it, r as at } from "../ui/scroll.js";
import { I as ot, O as st, T as ct, f as lt, o as ut, s as dt, t as ft } from "../ui/canvasButtonsAndInputs.js";
import { Dt as pt, J as mt, Mt as ht, Q as B, _t as gt, d as _t, it as vt, kt as V, mt as yt, rt as bt, t as xt, yt as H, zt as St } from "../ui/window.js";
import { An as Ct, Tn as wt, cr as Tt, li as Et, ln as Dt, lr as Ot, pr as kt, sn as At, ui as jt, xi as Mt } from "../data/itemsAndEquipmentCatalog.js";
import { _ as Nt, g as Pt, l as Ft, m as It, r as Lt, u as Rt } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as zt } from "../ui/pct.js";
import { a as Bt, i as Vt } from "../data/reward.js";
import { c as Ht, i as Ut, o as Wt, t as Gt } from "../data/collection.js";
import { t as Kt } from "../ui/card.js";
import { _ as qt, i as Jt } from "../ui/social.js";
import { T as Yt } from "../core/userSettingsStore.js";
import { r as Xt } from "../shared/bosses.js";
import { t as Zt } from "./CharacterEquipmentWindow.js";
import { n as Qt } from "../core/sectTraits.js";
import { d as U, i as $t, r as en, s as tn, u as nn } from "../core/soPage.js";
import { t as rn } from "../shared/parts.v2.js";
var an = e(Le(), 1);
function on(e2, t2, n2, r2) {
  let i2 = e2.scene, a2 = () => i2.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), o2 = { t: a2(), b: a2() };
  e2.content.c.add([o2.t, o2.b]);
  let s2 = ``, c2 = (e3, t3, n3, r3) => {
    let a3 = `ui:edge:${e3}:${n3}:${t3}`;
    if (!i2.textures.exists(a3)) {
      let e4 = i2.textures.createCanvas(a3, 4, Math.max(1, t3)), o3 = e4.context, s3 = o3.createLinearGradient(0, 0, 0, t3);
      s3.addColorStop(+!r3, n3), s3.addColorStop(+!!r3, n3.replace(/[\d.]+\)$/, `0)`)), o3.fillStyle = s3, o3.fillRect(0, 0, 4, t3), e4.refresh();
    }
    return a3;
  }, l2 = () => {
    if (!e2.c.active || !o2.t.active) return;
    let i3 = e2.k, a3 = e2.w * i3, l3 = e2.h, u2 = `${a3}|${l3}|${e2.max > 0}`;
    if (u2 !== s2) {
      s2 = u2;
      let l4 = Math.round(t2 * i3), d2 = Math.round(n2 * i3), f2 = e2.max > 0;
      t2 && f2 ? o2.t.setTexture(c2(`t`, l4, r2(0), true)).setDisplaySize(a3, l4).setVisible(true) : o2.t.setVisible(false), n2 && f2 ? o2.b.setTexture(c2(`b`, d2, r2(1), false)).setDisplaySize(a3, d2).setVisible(true) : o2.b.setVisible(false);
    }
    o2.t.setPosition(0, Math.round(e2.pos * i3)), o2.b.setPosition(0, Math.round((e2.pos + l3 - n2) * i3)), e2.content.c.bringToTop(o2.t), e2.content.c.bringToTop(o2.b);
  };
  return i2.events.on(an.Scenes.Events.POST_UPDATE, l2), () => {
    i2.events.off(an.Scenes.Events.POST_UPDATE, l2), o2.t.destroy(), o2.b.destroy();
  };
}
function sn(e2) {
  return `rgba(255,255,255,1)`;
}
var cn = () => [[`start`, D(`ui.codex.tab.start`), { icon: `flag-objective` }], [`sys`, D(`ui.codex.tab.sys`), { icon: `open-book` }], [`sect`, D(`ui.codex.tab.sect`), { icon: `pagoda` }], [`act`, D(`ui.codex.tab.act`), { icon: `compass` }], [`tips`, D(`ui.codex.tab.tips`), { icon: `light-bulb` }]], ln = () => [[`satThuong`, D(`ui.create.profile.satThuong`)], [`chongChiu`, D(`ui.create.profile.chongChiu`)], [`khongChe`, D(`ui.create.profile.khongChe`)], [`coDong`, D(`ui.create.profile.coDong`)], [`hoTro`, D(`ui.create.profile.hoTro`)], [`doKho`, D(`ui.create.profile.doKho`)]], W = (e2) => e2 ? e2.need && De(A) < e2.need ? D(`ui.map.needLevel`, { level: M.levelShort(e2.need) }) : e2.win ? Pe(e2.win) : `` : ``, un = (e2) => {
  W(e2) || (e2.run(), j.windows.codex = false);
}, G = (e2) => ({ win: e2, open: `ui.win.${e2}`, run: () => Te(e2, true) }), dn = (e2) => ({ ...G(`companion`), run: () => {
  Ne.view = e2, Te(`companion`, true);
} }), fn = (e2) => ({ ...G(`settings`), run: () => {
  Yt.cat = e2, Te(`settings`, true);
} }), pn = (e2) => ({ open: `ui.win.tuLuyen`, run: () => Ee(e2) }), mn = (e2) => e2.open ? D(`ui.codex.openWin`, { name: D(e2.open) }) : D(`ui.kit.goThere`), hn = (e2) => e2.need ?? (e2.win ? je[e2.win]?.level : void 0), gn = (e2, t2) => ({ need: t2, run: () => Me(e2) }), _n = (e2, t2, n2) => ({ need: n2, run: () => {
  j.npc = { id: e2, kind: t2 };
} }), vn = [{ glyph: `scroll-quill`, cap: `ui.win.quests`, line: `ui.codex.start.loop1`, go: [[`ui.win.quests`, G(`quests`)]] }, { glyph: `crossed-swords`, cap: `ui.lfgGoal.farm`, line: `ui.codex.start.loop2`, go: [[`ui.auto.on`, { run: () => {
  A.auto || Ft();
} }]] }, { glyph: `yin-yang`, cap: `ui.keys.meditate`, line: `ui.codex.start.loop3`, go: [[`ui.keys.meditate`, { run: () => {
  Se.action !== `meditate` && Rt();
} }]] }, { glyph: `lightning-helix`, cap: `ui.keys.breakthrough`, line: `ui.codex.start.loop4`, go: [[`ui.win.tuLuyen`, pn(`canhGioi`)]] }, { glyph: `crowned-skull`, cap: `ui.win.bosses`, line: `ui.codex.start.loop5`, go: [[`ui.win.guild`, G(`guild`)], [`ui.win.bosses`, G(`bosses`)]] }], yn = (e2) => String(e2).replace(`.`, `,`), bn = (e2) => yn(Math.round(e2 * 1e3) / 10), xn = (e2) => bn(w.find((t2) => t2.k === e2).w / w.reduce((e3, t2) => e3 + t2.w, 0));
function Sn() {
  let e2 = m.filter((e3) => !e3.gate || Ae() && De(A) >= g);
  return { welfare: { n: e2.length, max: e2.reduce((e3, t2) => e3 + t2.points, 0), k: u.length, boxes: u.map((e3) => e3.need).join(`/`) }, treasure: { boss: bn(x.boss.chance), elite: bn(x.elite.chance), rare: bn(x.rare.chance), range: yn(pe), n: 10, mats: xn(`mats`), guard: xn(`guard`), kim: xn(`rare`), jack: xn(`jackpot`), fuse: 5, cc: 1 }, pet: { gift: M.level(9), base: 10, max: 20, odds: y.map(O).join(`/`), star: 5, starPct: O(de * 100), atk: O(se / 1e3), guard: 2, guardPct: O(oe * 100), book: ae.map((e3) => e3.n).join(`/`) }, forge: { max: h.length, step: O(Math.round((te(1) - 1) * 1e3) / 10), drop: 7, soft: 10, rmax: 20, rstep: O(ne * 100), hstep: O(re * 100), fire: M.item(C) }, meditate: { med: O(f.med * 100) }, partner: { ring1: O(d.nhanDongTam.price), ring2: O(b.nhanThienDuyen.price), tiers: le.map(O).join(` · `), fee1: O(ce[1].fee), fee2: O(ce[2].fee), divorce: O(ue) }, guildEv: { cost: O(S) }, trade: { day: 10, slots: 8 }, gap: { free: v.free, step: O(v.step * 100), floor: O(v.floor * 100), up: O(p * 100), upMax: O(l * 100), upDrop: O(Math.round((v.up - 1) * 100)), sgap: 4, sec: me / 1e3, per: Math.round(he(1) * 100), cap: 30 } };
}
var Cn = [{ id: `grow`, items: [{ id: `meditate`, glyph: `yin-yang`, go: pn(`canhGioi`) }, { id: `skills`, glyph: `lightning-helix`, go: G(`skills`) }, { id: `root`, glyph: `cycle`, go: pn(`linhCan`) }, { id: `dao`, glyph: `yin-yang`, go: pn(`canhGioi`) }, { id: `sword`, glyph: `sword-clash`, go: G(`sword`) }, { id: `jade`, glyph: `two-coins`, go: G(`character`) }, { id: `auto`, glyph: `compass`, go: fn(`auto`) }, { id: `idle`, glyph: `meditation` }, { id: `gap`, glyph: `crossed-swords` }] }, { id: `gear`, items: [{ id: `forge`, glyph: `anvil-impact`, go: gn(`luuThietThu`) }, { id: `gems`, glyph: `two-coins`, go: gn(`luuThietThu`) }, { id: `cosmetic`, glyph: `present`, go: G(`avatar`) }] }, { id: `pals`, items: [{ id: `pet`, glyph: `wolf-howl`, go: dn(`pet`) }, { id: `ally`, glyph: `three-friends`, go: dn(`ally`) }, { id: `partner`, glyph: `linked-rings`, go: dn(`partner`) }, { id: `trade`, glyph: `two-coins`, go: G(`market`) }, { id: `guildEv`, glyph: `pagoda`, go: G(`guild`) }] }, { id: `fun`, items: [{ id: `tide`, glyph: `wolf-howl`, go: G(`activity`) }, { id: `treasure`, glyph: `locked-chest` }, { id: `race`, glyph: `crowned-skull`, go: G(`race`) }] }, { id: `shop`, items: [{ id: `welfare`, glyph: `present`, go: G(`welfare`) }, { id: `gem`, glyph: `hearts`, go: G(`treasure`) }, { id: `mail`, glyph: `scroll-quill`, go: G(`mail`) }] }], K = Cn.flatMap((e2) => e2.items), wn = (e2) => Cn.map((t2) => ({ ...t2, items: t2.items.filter((t3) => !e2.trim() || fe(`${D(`ui.codex.sys.${t3.id}.t`)} ${In(t3.id)}`).includes(fe(e2))) })).filter((e3) => e3.items.length), Tn = (e2) => D(`ui.codex.sys.${e2}.d`, Sn()[e2]).split(`
`), En = ie.find((e2) => e2.tower)?.minLevel ?? 0, Dn = Math.min(...ie.filter((e2) => !e2.tower).map((e2) => e2.minLevel)), q = [{ id: `boss`, glyph: `crowned-skull`, art: `art/win-bosses`, go: G(`bosses`), own: `boss`, line: (e2) => {
  if (!Ie.loaded) return ``;
  let t2 = Xt(e2, `all`);
  return D(`ui.bosses.alive`, { n: t2.alive, total: t2.total });
} }, { id: `worldBoss`, glyph: `crowned-skull`, art: ``, go: G(`bosses`), own: `worldBoss`, line: (e2) => Tt(`wb`, e2) }, { id: `war`, glyph: `yin-yang`, art: `art/win-war`, go: gn(`chienSu`, 9), own: `war`, line: (e2) => Tt(`war`, e2) }, { id: `tide`, glyph: `wolf-howl`, art: `art/win-tide`, go: G(`activity`), own: `tide`, line: (e2) => Tt(`tide`, e2) }, { id: `arena`, glyph: `sword-clash`, art: `art/win-arena`, go: G(`arena`), own: `arena`, line: (e2) => Tt(`arena`, e2) }, { id: `tower`, glyph: `castle`, art: `art/win-tower`, go: _n(`tranThapSu`, `tower`, En), own: `tower` }, { id: `vault`, glyph: `locked-chest`, art: `art/win-vault`, go: _n(`biCanhSu`, `vault`, Dn), own: `vault`, line: () => Oe.list.length ? D(`ui.activity.vaultLine`, { n: ke(De(A)) }) : `` }, { id: `guild`, glyph: `pagoda`, art: `art/win-guild`, go: G(`guild`), own: `gboss` }, { id: `daily`, glyph: `checklist`, art: `art/win-activity`, go: G(`activity`) }, { id: `market`, glyph: `two-coins`, art: `art/win-market`, go: G(`market`) }], On = () => {
  Fe(`bossList`, {}), Fe(`warInfo`, {}), Fe(`tideInfo`, {}), Fe(`vaultInfo`, {});
}, kn = (e2, t2) => W(e2.go) || e2.line?.(t2) || ``, An = (e2) => e2.id === `worldBoss` ? T(`art/win-worldBoss`) ? `art/win-worldBoss` : `map/${kt()}` : e2.art, jn = (e2) => e2.replace(/\s*[(（](?:key )?(?:[A-Z0-9]|F\d{1,2}|Space)[)）]/g, ``).split(` · `).filter((e3) => !/^phím /i.test(e3.trim())).join(` · `), Mn = { meditate: `ui.codex.sys.meditate.wt`, skills: `ui.codex.sys.skills.wt` }, Nn = (e2) => k.touch ? jn(e2) : e2, Pn = (e2) => Nn(D(e2)), Fn = (e2) => Nn(D(`ui.codex.sys.${e2}.t`)), In = (e2) => k.touch ? Mn[e2] ? D(Mn[e2]) : jn(D(`ui.codex.sys.${e2}.w`)) : D(`ui.codex.sys.${e2}.w`), Ln = (e2) => {
  let t2 = D(`ui.codex.tip.${e2}`);
  return k.touch ? jn(t2) : t2;
}, Rn = () => i.filter(_).sort((e2, t2) => Number(t2 === A.sect) - Number(e2 === A.sect)), zn = () => It.flatMap((e2) => e2.rows).flatMap(([e2, t2]) => {
  let n2 = e2.split(` · `);
  return n2.length > 1 && n2.length === t2.length ? n2.map((e3, n3) => [Pt(e3, D), D(t2[n3])]) : [[Pt(e2, D), Nt(t2, D)]];
}), Bn = [`auto`, `meditate`, `breakthrough`, `guild`, `daily`, `party`, `gear`], Vn = [`cycle`, `yin-yang`, `lightning-helix`, `pagoda`, `checklist`, `three-friends`, `anvil-impact`], J = () => k.dev === `phone`, Y = (e2, t2) => He(t2, e2) ?? (J() ? t2 * Ue() / Ce() : t2 * Ue() * e2.tz) * Ve(), X = (e2, t2) => ze(e2, t2) ?? (J() ? vt(t2, e2) / we() : vt(t2, e2)), Z = (e2, t2) => J() ? t2 * 0.361 : e2 * 0.75, Q = (e2) => new I(e2, { h: 1 }, `cx-hair`, { r: 0, fill: P.sky200 }), Hn = (e2, t2) => ({ px: e2, weight: 900, color: `#ffffff`, halo: P.navy900, stroke: t2, shadowY: 1 });
function Un(e2, t2 = z.title) {
  let n2 = /[:：]\s/.exec(e2), r2 = /[.。!?]\s/.exec(e2), i2 = n2 && (!r2 || n2.index < r2.index) ? n2.index + 1 : r2 ? r2.index + 1 : 0;
  return i2 ? [{ s: e2.slice(0, i2), color: t2, weight: 800 }, { s: e2.slice(i2), color: t2, weight: 500 }] : [{ s: e2, color: t2, weight: 500 }];
}
function Wn(e2, t2, n2, r2 = `gold`, i2, a2 = false, o2, s2 = `compass`) {
  let c2 = W(t2);
  return new ft(e2, o2?.h ? { h: o2.h } : {}, { size: a2 && !k.short ? `lg` : k.ctl, variant: r2, ...s2 && { icon: s2 }, text: n2, disabled: !!c2, reason: c2 || void 0, ...o2 && { dims: o2 } }, () => {
    i2?.(), un(t2);
  });
}
var Gn = { root: `art/win-linhcan`, sword: `art/win-phikiem`, forge: `art/win-forge`, gems: `art/win-forge`, cosmetic: `art/win-wardrobe`, pet: `art/win-companion`, ally: `art/win-companion`, partner: `art/win-wedding`, trade: `art/win-market`, guildEv: `art/win-guild`, tide: `art/win-tide`, race: `art/win-race`, welfare: `art/win-welfare`, gem: `art/win-treasure`, mail: `art/win-mail` }, Kn = qe.lg;
function qn(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = (e3, t3) => X(o2, Z(e3, t3)), c2 = (e3, t3) => Y(o2, Z(e3, t3)), l2 = e2.add(new Gt(o2, { h: s2(260, 395), dir: `col`, justify: `end`, align: `start`, gap: s2(2, 4), pad: [0, s2(18, 31), s2(14, 30), s2(18, 31)] }));
  return l2.add(new rt(o2, { abs: { x: 0, y: 0 } }, ge(t2), r2 ? { focus: a2, r: Kn, flat: `bottom` } : { focus: a2, r: s2(12, 12) })), l2.add(new Xe(o2, { shrink: 1 }, Hn(c2(32.4, 62), J() ? 4 : 5), 1.15, 2, n2)).setWrap(i2 - s2(36, 62)), l2;
}
function Jn(e2, t2, n2, r2) {
  let i2 = new I(e2, { w: t2, h: t2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `cx-coin-${Math.round(t2 * 10)}`, dt);
  return i2.add(new L(e2, {}, { px: r2, weight: 900, color: z.title }, n2)), i2;
}
function Yn(e2, t2, n2, r2 = false) {
  let i2 = e2.root, a2 = (e3, t3) => X(i2, Z(e3, t3)), o2 = (e3, t3) => Y(i2, Z(e3, t3)), s2 = Gn[t2.id], c2 = Fn(t2.id), l2 = r2 ? a2(0, 44) : 0, u2 = e2;
  if (s2 && T(s2)) {
    let d3 = qn(e2, s2, c2, r2, n2);
    d3.add(new H(i2, {}, Hn(o2(17.6, 31), J() ? 3 : 3.5), In(t2.id), 1.3)).lay.maxW = n2 - a2(36, 62), r2 && (u2 = e2.add(new R(i2, { dir: `col`, align: `stretch`, pad: [a2(0, 30), l2, 0, l2] })));
  } else {
    r2 && (u2 = e2.add(new R(i2, { dir: `col`, align: `stretch`, pad: [a2(0, 54), l2, 0, l2] })));
    let n3 = u2.add(new R(i2, { dir: `row`, align: `center`, gap: a2(18, 30), pad: [a2(4, 0), r2 ? a2(0, 80) : 0, a2(16, 24), a2(14, 40)] }));
    n3.add(new St(i2, t2.glyph, a2(85, 180)));
    let s3 = n3.add(new R(i2, { dir: `col`, align: `stretch`, gap: a2(4, 6), grow: 1, shrink: 1 }));
    s3.add(new H(i2, {}, { px: o2(27, 59.5), weight: 900, color: z.title }, c2, 1.2)), s3.add(new H(i2, {}, { px: o2(21.6, 36), weight: 500, color: z.sub }, In(t2.id), 1.3));
  }
  let d2 = a2(39, 66), f2 = a2(26, 46), p2 = n2 - l2 * 2 - a2(14, 10) - d2 - f2;
  Tn(t2.id).forEach((e3, t3) => {
    (t3 || !s2 || !T(s2)) && u2.add(Q(i2));
    let n3 = u2.add(new R(i2, { dir: `row`, align: `start`, gap: f2, pad: [a2(17, 26), 0, a2(17, 26), a2(14, 10)] }));
    n3.add(Jn(i2, d2, String(t3 + 1), o2(24, 40))), n3.add(new ot(i2, { maxW: p2, shrink: 1 }, { px: o2(20.3, 35), lh: J() ? 1.3 : 1.48, lines: 40, pretty: true })).set(Un(e3));
  }), r2 || u2.add(Q(i2));
}
var Xn = { worldBoss: `wb`, war: `war`, tide: `tide` };
function Zn(e2, t2) {
  let n2 = Xn[e2.id];
  return n2 ? wt([...Dt, ...At].filter(([e3]) => e3 === n2), Ct(t2), () => true) : [];
}
function Qn(e2, t2, n2, r2 = false) {
  let i2 = e2.root, a2 = (e3, t3) => X(i2, Z(e3, t3)), o2 = (e3, t3) => Y(i2, Z(e3, t3)), s2 = An(t2), c2 = W(t2.go), l2 = hn(t2.go), u2 = t2.own ? Ot(t2.own, 4) : null, d2 = D(`ui.codex.act.${t2.id}.t`), f2 = r2 ? a2(0, 30) : 0, p2 = n2 - f2 * 2, m2 = e2, h2 = (e3, n3) => {
    if (!t2.line) return;
    let r3 = e3.add(new H(i2, {}, n3, t2.line(N.sec), 1.3));
    V(r3, () => {
      r3.text = t2.line(N.sec), r3.shown = !!r3.text;
    });
  };
  T(s2) ? (h2(qn(e2, s2, d2, r2, n2, t2.id === `worldBoss` ? [0.5, 0.3] : s2 === `art/win-forge` ? [0.15, 0.5] : [0.5, 0.4]), Hn(o2(17.6, 31), J() ? 3 : 3.5)), r2 && (m2 = e2.add(new R(i2, { dir: `col`, align: `stretch`, pad: [0, f2, 0, f2] })))) : (r2 && (m2 = e2.add(new R(i2, { dir: `col`, align: `stretch`, pad: [a2(0, 54), f2, 0, f2] }))), m2.add(new H(i2, {}, { px: o2(32.4, 59.5), weight: 900, color: z.title }, d2, 1.2)).lay.maxW = p2 - (r2 ? a2(0, 80) : 0), h2(m2, { px: o2(17.6, 31), weight: 700, color: z.sub }));
  let g2 = m2.add(new R(i2, { dir: `col`, align: `stretch`, pad: [a2(20, 34), 0, 0, 0] })).add(new jt(i2, {}, { width: () => p2, gap: a2(12, 28), rowGap: a2(8, 14) })), _2 = { h: a2(48, 78), px: o2(17.6, 34), icon: a2(36, 55), gap: a2(10, 22), pad: [0, a2(20, 44), 0, a2(12, 22)] }, ee2 = (e3, t3, n3 = z.title) => {
    let r3 = g2.add(bt(i2, e3, t3, {}, `md`, _2));
    n3 !== z.title && r3.kids[1].style({ color: n3 });
  };
  (l2 || c2) && ee2(c2 ? `padlock` : `padlock-open`, c2 || D(`ui.map.needLevel`, { level: M.levelShort(l2) }), c2 ? z.down : z.title);
  let v2 = Zn(t2, N.sec);
  if (!v2.length) ee2(`hourglass`, D(`ui.activity.allDay`));
  else {
    let e3 = m2.add(new R(i2, { dir: `col`, align: `stretch`, gap: a2(8, 12), pad: [a2(26, 40), 0, 0, 0] }));
    B(e3, D(`ui.codex.act.times`), void 0, { px: o2(27, 44.6), pip: a2(17, 30) });
    let t3 = e3.add(new Et(i2, {}, a2(18, 30), a2(4, 8)));
    for (let e4 of v2) {
      let n3 = t3.add(new L(i2, {}, { px: o2(20.3, 35), weight: 600, color: z.body }, ve(e4.at))), r3 = ``;
      V(n3, () => {
        let t4 = e4 === v2.find((e5) => N.sec < e5.end), i3 = N.sec >= e4.end, a3 = `${t4}|${i3}`;
        a3 !== r3 && (r3 = a3, n3.style({ weight: t4 ? 900 : 600, color: t4 ? z.warn : i3 ? z.off : z.body }), n3.c.setAlpha(i3 ? 0.45 : 1));
      });
    }
  }
  if (u2 && (u2.items.length || u2.gear || u2.tuVi)) {
    let e3 = m2.add(new R(i2, { dir: `col`, align: `stretch`, pad: [a2(30, 44), 0, a2(14, 30), 0] }));
    B(e3, D(`ui.codex.act.gifts`), void 0, { px: o2(27, 44.6), pip: a2(17, 30) });
    let t3 = u2.items.length + +!!u2.gear + (u2.tuVi || u2.tuViRun ? 1 : 0), n3 = J() ? Math.min(a2(0, 181), (p2 - a2(0, 15) * 4) / 5) : a2(83, 0), r3 = J() ? (p2 - a2(0, 15) * (Math.min(t3, 5) - 1)) / Math.min(t3, 5) : a2(145, 0), s3 = m2.add(new Et(i2, { pad: [0, 0, 0, J() ? 0 : a2(40, 0)] }, J() ? a2(0, 15) : 0, a2(10, 16))), c3 = (e4, t4) => {
      let n4 = s3.add(new R(i2, { dir: `col`, align: `center`, gap: a2(10, 16), w: r3 }));
      n4.add(e4), n4.add(new H(i2, {}, { px: o2(17.6, 31), weight: 800, color: z.title, align: `center` }, t4, 1.2)).lay.maxW = r3;
    }, l3 = (e4) => (J() || Bt(e4 instanceof Vt ? e4.cells : [e4]), e4);
    for (let e4 of u2.items) c3(l3(new Vt(i2, {}, { items: [{ id: e4, qty: 1 }] }, n3, { exact: true })), M.item(e4));
    let d3 = (e4, t4) => {
      let r4 = new tt(i2, {}, n3);
      r4.setIcon(e4), r4.onTap(() => Qe(r4.scene, it(r4), t4)), c3(l3(r4), t4);
    };
    u2.gear && d3(u2.gearIcon, D(`ui.kind.gear`)), u2.tuViRun ? c3(l3(new Vt(i2, {}, { tuVi: u2.tuViRun.n }, n3, { exact: true })), D(`ui.money.tuVi`)) : u2.tuVi && d3(`lightning-helix`, D(`ui.money.tuVi`));
  }
  m2.add(new R(i2, { h: a2(14, 34) })), m2.add(Q(i2));
  let y2 = a2(38, 72), b2 = a2(16, 30), x2 = m2.add(new R(i2, { dir: `row`, align: `start`, gap: b2, pad: [a2(16, 34), 0, a2(16, 20), 0] }));
  x2.add(Jn(i2, y2, `?`, o2(24, 44))), x2.add(new H(i2, { grow: 1 }, { px: o2(17.6, 35), weight: 500, color: z.title }, D(`ui.codex.act.${t2.id}.d`), J() ? 1.48 : 1.62)).lay.maxW = p2 - y2 - b2, r2 || m2.add(Q(i2));
}
function $n(e2, t2, n2) {
  let r2 = new I(e2, { h: t2, dir: `row`, align: `center`, pad: [0, t2 * 0.62] }, `cx-mine-${Math.round(t2)}`, { ...We.green, r: qe.pill, lip: [Math.max(2, t2 * 0.07), We.green.lip[1]] });
  return r2.add(new L(e2, {}, { px: n2, weight: 800, color: P.jade900 }, D(`ui.codex.sect.mine`))), r2;
}
function er(e2) {
  let t2 = 36;
  for (; t2 < 64 && Ke(F(e2.base, t2, `#ffffff`), e2.paper) < 1.12; ) t2 += 4;
  return { ...e2, lo: F(e2.base, t2, `#ffffff`), mid: F(e2.base, t2 + 14, `#ffffff`) };
}
function tr(e2, t2, n2, i2 = false) {
  let l2 = e2.root, u2 = (e3, t3) => X(l2, Z(e3, t3)), d2 = (e3, t3) => Y(l2, Z(e3, t3)), f2 = s[t2], p2 = U(t2), m2 = i2 ? u2(0, 40) : 0, h2 = n2 - m2 * 2 - (i2 ? 10 : 12), g2 = u2(14, 0), _2 = Math.round((h2 - g2) * 0.49), v2 = h2 - g2 - _2, y2 = !i2 && v2 >= u2(310, 0), b2 = y2 ? _2 : h2, x2 = e2.add(new en(l2, { dir: `col`, align: `stretch`, pad: [i2 ? 26 : u2(14, 0), m2, 0, m2] }, { edge: () => [0, 0, 0, 0], tint: p2, clouds: [i2 ? `tr` : `bl`], cloudW: u2(170, 150), cloudY: u2(0, 110) }));
  x2.paperOn = false;
  let te2 = y2 ? x2.add(new R(l2, { dir: `row`, align: `start`, gap: g2 })) : null, S2 = te2 ? te2.add(new R(l2, { dir: `col`, align: `stretch`, w: _2, shrink: 0 })) : x2, ne2 = te2 ? te2.add(new R(l2, { dir: `col`, align: `stretch`, w: v2, shrink: 0 })) : x2, re2 = i2 ? Math.max(0, 44 - m2) : 0, ie2 = u2(70, 160), C2 = d2(42, 70), ae2 = new L(l2, {}, { px: C2, weight: 900, color: p2.ink }, M.sect(t2));
  ae2.measure();
  let oe2 = b2 - 2 * re2 - 2 * (Math.round(ie2 * 0.48) + C2 * 0.3) - 4, se2 = ae2.mw > oe2 ? Math.max(C2 * 0.6, C2 * oe2 / ae2.mw) : C2;
  ae2.destroy(), tn(l2, re2 ? S2.add(new R(l2, { dir: `col`, align: `stretch`, pad: [0, re2, 0, re2] })) : S2, M.sect(t2), p2, se2, { orn: `plaque`, knot: ie2 });
  let ce2 = _e(`content.sect.${t2}.motto`, f2.motto), le2 = { px: d2(22, 37), weight: i2 ? 700 : 500, color: z.sub, italic: !i2, align: `center` }, ue2 = b2 - u2(12, 80), de2 = new L(l2, {}, le2, i2 ? ce2 : `“${ce2}”`);
  de2.measure();
  let fe2 = de2.mw > ue2 ? ce2.replace(/([,，、;；])\s*/, `$1
`) : ce2;
  de2.destroy(), S2.add(new R(l2, { dir: `col`, align: `center`, pad: [u2(2, 0), 0, 0, 0] })).add(new H(l2, {}, le2, i2 ? fe2 : `“${fe2}”`, 1.2)).lay.maxW = ue2;
  let pe2 = (e3, n3, a2) => {
    e3.add(new H(l2, {}, { px: d2(19, 36), weight: i2 ? 500 : 700, color: i2 ? z.title : z.body, align: a2 ? `center` : `left` }, `${_e(`content.sect.${t2}.role`, f2.role)}
${_e(`content.faction.${f2.faction}.name`, r[f2.faction])} · ${M.element(f2.element)}`, 1.3)).lay.maxW = n3;
    let o2 = f2.dmgType === `phys` ? `patk` : `matk`, s2 = { h: u2(38, 68), px: d2(19, 31), icon: u2(28, 48), gap: u2(8, 14), pad: [0, u2(18, 32), 0, u2(10, 16)] }, c2 = e3.add(new jt(l2, {}, { width: () => n3, gap: u2(12, 18), rowGap: u2(8, 12), justify: a2 ? `center` : `start` })), p3 = c2.add(bt(l2, o2 === `patk` ? `broadsword` : `concentration-orb`, D(`ui.mod.${o2}`), {}, `md`, s2));
    p3.onTap(() => Qe(p3.scene, it(p3), ``, D(`ui.statTip.${o2}`))), p3.sound = false, c2.add(bt(l2, `crossed-swords`, `${D(`ui.create.weapon`)}${ye()}${_e(`content.sect.${t2}.weapon`, f2.weapon)}`, {}, `md`, s2));
  };
  i2 || pe2(S2.add(new R(l2, { dir: `col`, align: `center`, gap: u2(8, 0), pad: [u2(10, 0), 0, 0, 0] })), b2, true);
  let w2 = Math.min(u2(390, 704), b2), me2 = new $t(l2, w2, er(p2), w2 * 0.05), he2 = A.sect === t2;
  me2.body.add(new Jt(l2, {}, { sect: t2, gender: A.appearance?.gender ?? `nam`, realm: 0, layer: 1 }, w2)), he2 && (me2.add($n(l2, u2(46, 70), d2(24, 40))).lay.abs = { r: i2 ? -Math.min(u2(0, 105), (b2 - w2) / 2 + m2 / 2) : u2(8, 0), y: w2 - u2(30, 110) }), S2.add(new R(l2, { dir: `row`, justify: `center`, pad: [u2(16, 34), 0, he2 && !i2 ? u2(16, 0) : 0, 0] })).add(me2);
  let ge2 = { ...p2, mid: er(p2).lo }, T2 = (e3) => nn(l2, e3, ge2, { px: d2(25, 40), h: u2(44, 70), rule: !i2 }), E2 = d2(22, 36), O2 = i2 ? 1.25 : 1.36, ve2 = (e3, t3, n3, r2) => {
    let a2 = e3.add(new R(l2, { dir: `col`, align: `stretch`, gap: u2(0, 8), pad: [i2 ? 0 : u2(8, 0), 0, 0, i2 ? 0 : u2(6, 0)] }));
    for (let e4 of t3) {
      let t4 = a2.add(new R(l2, { dir: `row`, align: `start`, gap: u2(12, 16) }));
      t4.add(new R(l2, { pad: [E2 * (O2 - 0.75) / 2 / l2.k, 0, 0, 2] })).add(new yt(l2, {}, n3 ? `success` : `danger`)), t4.add(new H(l2, { shrink: 1 }, { px: E2, weight: 500, color: z.title }, e4, O2)).lay.maxW = r2 - u2(12, 16) - 12 - (i2 ? 0 : u2(6, 0));
    }
  };
  if (i2) {
    let e3 = [D(`ui.create.tab.overview`), D(`ui.sectTraits.good`), D(`ui.sectTraits.bad`)].map(T2);
    for (let t3 of e3) t3.measure();
    let n3 = u2(0, 40), r2 = Math.max(...e3.map((e4) => e4.mw)), i3 = h2 - r2 - n3;
    e3.forEach((e4, a2) => {
      let o2 = x2.add(new R(l2, { dir: `row`, align: `start`, gap: n3, pad: [u2(0, a2 ? 50 : 40), 0, 0, 0] }));
      o2.add(new R(l2, { w: r2, shrink: 0 })).add(e4);
      let s2 = o2.add(new R(l2, { dir: `col`, align: `stretch`, gap: u2(0, 14), w: i3, shrink: 0, pad: [u2(0, 12), 0, 0, 0] }));
      a2 ? ve2(s2, a2 === 1 ? M.sectStrengths(t2) : M.sectWeaknesses(t2), a2 === 1, i3) : pe2(s2, i3, false);
    });
  } else for (let e3 of [true, false]) ne2.add(new R(l2, { dir: `col`, align: `stretch`, pad: [e3 ? y2 ? 0 : u2(30, 0) : u2(16, 0), 0, 0, 0] })).add(T2(D(e3 ? `ui.sectTraits.good` : `ui.sectTraits.bad`))), ve2(ne2, e3 ? M.sectStrengths(t2) : M.sectWeaknesses(t2), e3, y2 ? v2 : h2);
  let k2 = ln(), be2 = y2 ? v2 : h2, xe2 = u2(205, 330), Se2 = Math.min(u2(95, 170), (be2 - xe2) / 2 - 2), Ce2 = ne2.add(new R(l2, { dir: `col`, align: `stretch`, pad: [u2(16, 50), 0, 0, 0] }));
  Ce2.add(T2(D(`ui.create.playstyle`))), Ce2.add(new R(l2, { dir: `row`, justify: `center`, pad: [u2(2, 10), 0, 0, 0] })).add(new Wt(l2, {}, k2.map(([e3]) => f2.profile[e3]), k2.map(([, e3]) => e3), p2.base, xe2, { px: d2(20, 30), side: Se2 }));
  let we2 = x2.add(new R(l2, { dir: `col`, align: `center`, gap: u2(14, 22), pad: [u2(24, 36), 0, 0, 0] })), Te2 = we2.add(new jt(l2, {}, { width: () => h2, gap: u2(27, 20), rowGap: u2(8, 12), size: `fit` }));
  for (let e3 of Qt(t2)) {
    let t3 = ee[e3.effect].color, n3 = u2(42, 75), r2 = Te2.add(new I(l2, { h: n3, dir: `row`, align: `center`, pad: [0, u2(26, 44)] }, `cx-mark${t3}${Math.round(n3)}`, { r: qe.md, fill: [[0, F(t3, 12, `#ffffff`)], [1, F(t3, 24, `#ffffff`)]], lip: [2, F(t3, 40, `#ffffff`)], drop: [[1.5, 3, `rgba(60,75,110,0.14)`]] }));
    r2.add(new L(l2, {}, { px: d2(23, 31), weight: 800, color: z.title }, `${M.mark(e3)} ${zt(e3.chance)}`)), r2.onTap(() => Qe(r2.scene, it(r2), ``, M.markDesc(e3))), r2.sound = false;
  }
  we2.add(new H(l2, {}, { px: d2(24, 33), weight: 500, color: z.sub, align: `center` }, D(`ui.sectTraits.cycle`, { a: M.element(f2.element), b: M.element(o(f2.element)), c: M.element(a(f2.element)) }), 1.3)).lay.maxW = h2;
  let j2 = e2.add(new R(l2, { dir: `col`, align: `stretch`, gap: u2(14, 24), pad: [u2(30, 50), m2, i2 ? u2(0, 30) : u2(10, 0), m2] }));
  j2.add(T2(D(`ui.win.skills`)));
  let Ee2 = (e3) => e3.basic ? 0 : e3.type === `active` ? 1 : e3.type === `ultimate` ? 2 : 3, De2 = i2 ? 4 : 8, N2 = u2(10, 20), Oe2 = Math.floor((h2 - N2 * (De2 - 1)) / De2), ke2 = i2 ? Math.min(Oe2, u2(0, 150)) : Oe2, Ae2 = j2.add(new jt(l2, {}, { width: () => h2, gap: N2, rowGap: u2(10, 24), size: `fit`, align: `start` }));
  for (let e3 of [...c(t2)].sort((e4, t3) => Ee2(e4) - Ee2(t3))) {
    let t3 = Ae2.add(new R(l2, { dir: `col`, align: `center`, gap: u2(0, 12), w: Oe2 })), n3 = t3.add(new Je(l2, ke2, e3.icon, void 0, false, true));
    i2 && (t3.add(Object.assign(new H(l2, {}, { px: d2(0, 30), weight: 800, color: z.title, align: `center` }, M.skill(e3.id), 1.15), { fit: 0.8 })).lay.maxW = Oe2);
    let r2 = () => {
      let t4 = Lt(e3.id);
      t4 && et(n3.scene, it(n3), t4);
    };
    t3.onTap(r2, r2);
  }
}
var nr = [[`#fff1d4`, `#fde3bb`], [`#dcf3f1`, `#c2e6e8`], [`#ebe4fe`, `#dcd2fc`], [`#dcecfe`, `#c6e0fd`], [`#fde8ea`, `#fad2d6`]], rr = (e2, t2) => ({ px: e2, weight: 900, color: `#ffffff`, halo: P.navy900, stroke: t2, shadowY: 1 }), ir = (e2, ...t2) => [e2, ...t2].find((e3) => T(e3));
function ar(e2, t2, n2, r2, i2, a2) {
  let [o2, s2] = nr[t2 % nr.length], c2 = { r: Math.round(i2 * 0.18), fill: [[0, o2], [1, s2]] }, l2 = new I(e2, { w: r2, h: i2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `cx-tile-${t2 % nr.length}-${Math.round(i2)}`, c2);
  return l2.add(new St(e2, n2, a2)), l2;
}
function or(e2, t2, n2, r2) {
  let i2 = new I(e2, { w: t2, h: t2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `cx-step-n-${Math.round(t2)}`, { r: qe.pill, fill: P.navy800, border: [1.5, `#ffffff`] });
  return i2.add(new L(e2, {}, { px: r2, weight: 900, color: `#ffffff` }, String(n2))), i2;
}
function sr(e2, t2) {
  if (J()) return cr(e2, t2);
  let n2 = e2.root, r2 = (e3) => X(n2, Z(e3, 0)), i2 = (e3) => Y(n2, Z(e3, 0)), a2 = n2.scene.scale.height / n2.k, o2 = t2.add(new Zt(n2, { dir: `row`, align: `stretch`, gap: r2(17), grow: 1 }, (n3) => k.short ? n3 : Math.max(320, Math.min(a2 - 230, e2.roomBelow(t2))))), s2 = r2(450), c2 = o2.add(new Gt(n2, { w: s2, shrink: 0, dir: `col`, align: `center`, gap: r2(8), pad: [r2(30), r2(18), r2(42), r2(18)] })), l2 = ir(`art/codex-hero-tam-d`, `art/codex-hero`);
  c2.add(new rt(n2, { abs: { x: 0, y: 0 } }, l2 ? ge(l2) : ``, { focus: l2 === `art/codex-hero` ? [0.7, 0.5] : [0.5, 0.5] })), c2.add(new H(n2, {}, { ...rr(i2(44.6), 5), align: `center` }, D(`ui.codex.start.welcome`), 1.2)).lay.maxW = s2 - r2(36), c2.add(new H(n2, {}, { ...rr(i2(20), 2.5), weight: 800, align: `center` }, D(`ui.codex.start.tagline`), 1.3)).lay.maxW = s2 - r2(36), c2.add(new R(n2, { grow: 1 }));
  let u2 = vn[0].go[0][1], d2 = W(u2);
  c2.add(new ft(n2, { h: r2(68) }, { size: `lg`, variant: `gold`, text: mn(u2), dims: { h: r2(68), w: r2(266) }, disabled: !!d2, reason: d2 || void 0 }, () => un(u2)));
  let f2 = e2.inner() - s2 - r2(17) - r2(10), p2;
  if (k.short) p2 = o2.add(new R(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0, pad: [r2(4), r2(10), r2(10), 0] }));
  else {
    let e3 = o2.add(new at(n2, { grow: 1, shrink: 1, w: 0 }, { fade: false, content: { dir: `col`, align: `stretch`, pad: [r2(4), r2(10), r2(20), 0] } })), t3 = on(e3, 0, 20, sn);
    e3.c.once(`destroy`, t3), p2 = e3.content;
  }
  B(p2, D(`ui.codex.start.loopT`), void 0, { px: i2(23), pip: r2(14) });
  let m2 = p2.add(new R(n2, { dir: `col`, align: `stretch`, pad: [r2(8), 0, r2(10), 0] })), h2 = r2(196), g2 = f2 - r2(81) - r2(12) - h2 - r2(8);
  if (vn.forEach((e3, t3) => {
    t3 && m2.add(new R(n2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, r2(93)] })).add(Q(n2));
    let a3 = m2.add(new R(n2, { dir: `row`, align: `center`, gap: r2(12), pad: [r2(2), 0, r2(2), 0] }));
    a3.add(ar(n2, t3, e3.glyph, r2(81), r2(58), r2(50)));
    let o3 = a3.add(new R(n2, { w: h2, shrink: 0, dir: `row`, align: `center`, gap: r2(12) }));
    o3.add(or(n2, r2(34), t3 + 1, i2(20))), o3.add(Object.assign(new H(n2, { shrink: 1 }, { px: i2(24.3), weight: 900, color: z.title }, D(e3.cap), 1.15), { fit: 0.7 })).lay.maxW = h2 - r2(46), a3.add(new H(n2, { shrink: 1 }, { px: i2(20.3), weight: 500, color: z.title }, Pn(e3.line), 1.25)).lay.maxW = g2;
  }), k.touch) return;
  B(p2, D(`ui.codex.start.keysT`), void 0, { px: i2(23), pip: r2(14) });
  let _2 = zn(), ee2 = p2.add(new R(n2, { dir: `col`, align: `stretch`, gap: r2(8), pad: [r2(14), 0, 0, 0] })), v2 = [0.42, 0.26, 0.32].map((e3) => (f2 - r2(14) * 2 - 8) * e3), y2 = null;
  for (let [e3, [t3, a3]] of _2.entries()) {
    e3 % 3 == 0 && (y2 = ee2.add(new R(n2, { dir: `row`, align: `center`, gap: r2(14) })));
    let o3 = y2.add(new R(n2, { dir: `row`, align: `center`, gap: r2(10), w: v2[e3 % 3], shrink: 0 })), s3 = o3.add(new R(n2, { dir: `row`, align: `center`, gap: 3, shrink: 0 })), c3 = o3.add(new R(n2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 }));
    c3.add(Object.assign(new H(n2, {}, { px: i2(20.3), weight: 600, color: z.title }, a3, 1.2), { fit: 0.8 }));
    for (let e4 of t3) e4.kbd ? s3.add(new rn(n2, e4.text)) : c3.add(new H(n2, {}, { px: i2(16), weight: 500, color: z.sub }, e4.text, 1.25));
  }
}
function cr(e2, t2) {
  let n2 = e2.root, r2 = (e3) => X(n2, Z(0, e3)), i2 = (e3) => Y(n2, Z(0, e3)), a2 = t2.add(new Gt(n2, { h: r2(320), dir: `col`, justify: `end`, align: `start`, gap: r2(4), pad: [0, r2(30), r2(28), r2(28)] })), o2 = ir(`art/codex-hero-tam-m`, `art/codex-hero-banner`, `art/codex-hero`);
  a2.add(new rt(n2, { abs: { x: 0, y: 0 } }, o2 ? ge(o2) : ``, { focus: o2 === `art/codex-hero-tam-m` ? [0.5, 0.5] : [0.75, 0.5] })), a2.add(new Xe(n2, { shrink: 1 }, rr(i2(43), 3.5), 1.1, 2, D(`ui.codex.start.welcome`))).setWrap(e2.inner() * 0.42), a2.add(new Xe(n2, { shrink: 1 }, { ...rr(i2(25.7), 2.5), weight: 800 }, 1.25, 2, D(`ui.codex.start.tagline`))).setWrap(e2.inner() * 0.62);
  let s2 = t2.add(new R(n2, { dir: `col`, align: `stretch`, pad: [r2(36), r2(26), 0, r2(32)] }));
  B(s2, D(`ui.codex.start.loopT`), void 0, { px: i2(40.5), pip: r2(30) });
  let c2 = s2.add(new R(n2, { dir: `col`, align: `stretch`, pad: [r2(30), 0, 0, 0] })), l2 = e2.inner() - r2(26) - r2(32), u2 = r2(280), d2 = l2 - r2(145) - r2(18) - u2 - r2(36) * 2 - 2;
  vn.forEach((e3, t3) => {
    t3 && c2.add(Q(n2));
    let a3 = c2.add(new R(n2, { dir: `row`, align: `center`, gap: r2(18), minH: r2(170), pad: [r2(18), 0, r2(18), 0] }));
    a3.add(ar(n2, t3, e3.glyph, r2(145), r2(130), r2(105)));
    let o3 = a3.add(new R(n2, { w: u2, shrink: 0, dir: `row`, align: `center`, gap: r2(16) }));
    o3.add(or(n2, r2(50), t3 + 1, i2(30))), o3.add(Object.assign(new H(n2, { shrink: 1 }, { px: i2(37.8), weight: 900, color: z.title }, D(e3.cap), 1.1), { fit: 0.7 })).lay.maxW = u2 - r2(66), a3.add(new I(n2, { w: 1.5, h: r2(50), shrink: 0 }, `cx-vsep`, { r: 0, fill: P.sky300 })), a3.add(new R(n2, { w: r2(18), shrink: 0 })), a3.add(new H(n2, { shrink: 1 }, { px: i2(29.7), weight: 600, color: z.title }, Pn(e3.line), 1.55)).lay.maxW = d2;
  }), s2.add(new R(n2, { h: r2(24) }));
}
function lr(e2, t2, n2, r2) {
  if (Ye(`900 ${t2}px "M PLUS Rounded 1c", system-ui, sans-serif`, e2) / n2 <= r2) return e2;
  let i2 = e2.length / 2, a2 = [...e2.matchAll(/ /g)].map((e3) => e3.index).sort((e3, t3) => Math.abs(e3 - i2) - Math.abs(t3 - i2))[0];
  return a2 === void 0 ? e2 : `${e2.slice(0, a2)}
${e2.slice(a2 + 1)}`;
}
function ur(e2, t2) {
  let n2 = e2.root, r2 = J(), i2 = (e3, t3) => X(n2, Z(e3, t3)), a2 = (e3, t3) => Y(n2, Z(e3, t3)), o2 = t2.add(new lt(n2, {}, { bare: true }));
  Bn.forEach((t3, s2) => {
    let c2 = r2 ? ar(n2, [0, 2, 3, 1, 3, 2, 0][s2], s2 === 0 ? `crossed-swords` : Vn[s2], i2(0, 148), i2(0, 140), i2(0, 100)) : new mt(n2, {}, { size: i2(75, 0), icon: Vn[s2], glyph: true }), l2 = o2.rows.add(new gt(n2, { minH: i2(90, 190), gap: i2(16, 30), pad: [i2(8, 22), 0] }, { lead: c2, wrap: true, title: D(`ui.codex.tipT.${t3}`), subNode: new H(n2, {}, { px: a2(17.6, 27), weight: 500, color: z.body }, Ln(t3), r2 ? 1.3 : 1.4) })), u2 = dr(t3), d2 = a2(19, 36.5), f2 = e2.inner() - i2(0, 148) - (u2 ? i2(0, 312) + i2(0, 30) : 0) - i2(0, 30) - 4, p2 = r2 ? Ye(`900 ${d2}px ${Re}`, D(`ui.codex.tipT.${t3}`)) / n2.k : 0;
    if (l2.ti.style({ px: p2 > f2 ? Math.max(d2 * 0.8, d2 * f2 / p2) : d2, weight: 900 }), !u2) return;
    if (!r2) {
      l2.add(Wn(n2, u2[1], u2[0], s2 === 0 ? `gold` : `line`, void 0, false, { h: i2(44, 0) }));
      return;
    }
    let m2 = i2(0, 312), h2 = a2(0, 30), g2 = W(u2[1]);
    l2.add(new ft(n2, { h: i2(0, 111) }, { size: `md`, variant: s2 === 0 ? `gold` : `line`, icon: Vn[s2], rect: true, text: lr(u2[0], h2, n2.k, m2 - i2(0, 90)), px: h2, dims: { h: i2(0, 111), w: m2 }, disabled: !!g2, reason: g2 || void 0 }, () => un(u2[1])));
  });
}
function dr(e2) {
  let t2 = (e3) => vn[e3].go[0][1], n2 = (e3) => e3 ? [mn(e3), e3] : void 0, r2 = K.find((e3) => e3.id === `forge`)?.go;
  return e2 === `auto` ? [D(`ui.codex.goAuto`), t2(1)] : e2 === `meditate` ? [D(`ui.codex.goMeditate`), t2(2)] : e2 === `breakthrough` ? n2(t2(3)) : e2 === `guild` ? n2(t2(4)) : e2 === `daily` ? n2(q.find((e3) => e3.id === `daily`)?.go) : e2 === `gear` && r2 ? [D(`ui.codex.walkTo`, { name: D(`ui.codex.sys.forge.t`) }), r2] : void 0;
}
function fr(e2) {
  return t({ tab: `start`, sys: K[0].id, act: q[0].id, sect: e2, q: `` });
}
var pr = { id: `codex`, title: () => D(`ui.win.codex`), icon: `open-book`, width: 920, phoneFrame: 634, make: gr }, $ = J, mr = (e2) => k.short ? 232 : X(e2, Z(385, 0)), hr = (e2) => k.short ? 14 : X(e2, Z(37, 0));
function gr(e2) {
  let t2 = e2.root, r2 = fr(A.sect ?? `thaiHu`), i2 = (t3) => e2.crash(t3), a2 = e2.body.content.add(new R(t2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 })), o2 = a2.add(new Ut(e2)), s2 = qt(o2, {}, { items: cn(), rule: false }, () => r2.tab, (e3) => {
    r2.tab = e3;
  }, i2);
  e2.watch(() => {
    s2.items = cn();
  }), e2.watch(() => {
    let e3 = j.codexTab;
    e3 && n(() => {
      r2.tab = e3, j.codexTab = ``;
    });
  }), e2.body.pin(o2);
  let c2 = a2.add(new R(t2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 })), l2, u2 = xt();
  V(c2, () => {
    let i3 = r2.tab;
    l2 !== i3 && n($e), l2 = i3;
    let s3 = i3 === `start`, c3 = $();
    e2.body.content.lay.pad = s3 ? c3 ? [u2[0], 0, u2[2], 0] : [u2[0], u2[1], 0, 0] : u2, o2.lay.pad = s3 ? c3 ? [0, u2[1], 0, u2[3]] : [0, 0, 0, u2[3]] : 0, a2.lay.gap = s3 ? X(t2, Z(16, 20)) : 10, t2.dirty();
  }, i2), ht(c2, () => r2.tab, (t3, n2) => {
    n2 === `start` ? sr(e2, t3) : n2 === `tips` ? ur(e2, t3) : _r(e2, t3, r2, n2);
  }, { sc: e2.body, fail: i2 }), e2.watch(() => {
    xe.epoch, r2.tab === `act` && n(On);
  }), Tr(e2, r2), Ht(e2), e2.scene.data.set(`codex`, { cur: () => r2.tab, tab: (e3) => {
    r2.tab = e3;
  }, pick: (e3, t3) => {
    e3 === `sect` ? r2.sect = t3 : r2[e3] = t3;
  }, sheet: (t3, n2) => vr(e2, t3, n2) });
}
function _r(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = $(), o2 = i2.scene.scale.height / i2.k, s2 = () => Math.max(160, !k.touch && !k.narrow ? e2.roomBelow(t2) : Math.min(560, o2 - 300, e2.roomBelow(t2))), c2 = xt(), l2 = r2 === `sect` && !a2 ? t2.add(new en(i2, { dir: `col`, align: `stretch`, grow: 1 }, { tint: U(n2.sect), edge: () => [c2[3], e2.body.offsetOf(l2), c2[1], c2[2]], fill: () => e2.roomBelow(l2) })) : null;
  l2 && V(l2, () => {
    l2.setTint(U(n2.sect));
  }, (t3) => e2.crash(t3));
  let u2 = l2 ? () => U(n2.sect).paper : sn, d2 = (l2 ?? t2).add(a2 ? new R(i2, { dir: `col`, align: `stretch` }) : new Zt(i2, { dir: `row`, align: `stretch`, gap: hr(i2), grow: 1 }, s2, true)), f2, p2;
  if (a2) f2 = d2.add(new R(i2, { dir: `col`, align: `stretch`, gap: 0 }));
  else {
    let e3 = d2.add(new at(i2, { w: mr(i2), shrink: 1 }, { fade: false, content: { dir: `col`, align: `stretch`, gap: 0, pad: [0, 2, 20, 0] } }));
    p2 = e3;
    let t3 = on(e3, 0, 20, u2);
    e3.c.once(`destroy`, t3), f2 = e3.content;
  }
  if (r2 === `sys` ? Sr(e2, f2, n2) : r2 === `act` ? Cr(e2, f2, n2) : wr(e2, f2, n2), a2) return;
  l2 && d2.add(new Ze(i2, { abs: { x: mr(i2) + hr(i2) / 2 - 1, y: 0 }, w: 2, h: s2() }, (e3, t3, n3, r3) => {
    e3.fillStyle = `rgba(170,195,232,0.75)`, e3.fillRect(0, 0, n3, r3);
  }));
  let m2 = d2.add(new R(i2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 })).add(new at(i2, { grow: 1, shrink: 1 }, { fade: false, content: { dir: `col`, align: `stretch`, gap: 0, pad: [0, 0, 20, 0] } })), h2 = m2.content, g2 = on(m2, 0, 20, u2);
  m2.c.once(`destroy`, g2);
  let _2 = be(() => {
    p2?.restore(p2.pos), m2.restore(m2.pos);
  });
  d2.c.once(`destroy`, _2);
  let ee2 = () => e2.inner() - hr(i2) - mr(i2);
  pt(h2, () => {
    let e3 = r2 === `act` ? q.find((e4) => e4.id === n2.act) : null;
    return JSON.stringify([E.locale, r2 === `sys` ? n2.sys : r2 === `act` ? n2.act : n2.sect, e3 && [W(e3.go), An(e3), A.realm, A.layer, A.root?.elements, Ct(N.sec)]]);
  }, () => {
    let e3 = ee2();
    r2 === `sys` ? Yn(h2, K.find((e4) => e4.id === n2.sys), e3) : r2 === `act` ? Qn(h2, q.find((e4) => e4.id === n2.act), e3) : tr(h2, n2.sect, e3), m2.keyed(r2 === `sys` ? n2.sys : r2 === `act` ? n2.act : n2.sect);
  }, (t3) => e2.crash(t3));
}
function vr(e2, t2, n2) {
  let r2 = e2.root.scene, i2 = r2.scale.height / Be(), a2 = t2 === `sys` ? K.find((e3) => e3.id === n2)?.go : t2 === `act` ? q.find((e3) => e3.id === n2)?.go : void 0;
  st(r2, { x: r2.scale.width / 2, y: r2.scale.height, w: 0, h: 0 }, (i3, o2, s2) => {
    let c2 = ct(r2, 460), l2 = i3.add(new R(s2, { dir: `col`, align: `stretch`, gap: 0 }));
    pt(l2, () => E.locale, () => {
      t2 === `sys` ? Yn(l2, K.find((e3) => e3.id === n2), c2, true) : t2 === `act` ? Qn(l2, q.find((e3) => e3.id === n2), c2, true) : tr(l2, n2, c2, true), o2.clear(), a2 && o2.add(Wn(s2, a2, mn(a2), `gold`, $e, false, { h: X(s2, Z(0, 126)), w: X(s2, Z(0, 660)) }, ``)), o2.shown = !!a2;
    }, (t3) => e2.crash(t3)), o2.lay.justify = `center`, o2.lay.pad = [X(s2, Z(0, 20)), 14, X(s2, Z(0, 50)), 14];
  }, { width: 460, bleed: true, cloud: false, maxH: i2 * 0.8, closeSize: 30, closeAt: { r: 8, y: 8 }, ...t2 === `sect` && { face: { key: `pop-face-so-${U(n2).paper}`, spec: { ...nt, fill: U(n2).paper, cloud: 0 } } } });
}
function yr(e2, t2, n2, r2) {
  let i2 = (t3, n3) => X(e2, Z(t3, n3)), a2 = (t3, n3) => Y(e2, Z(t3, n3)), o2 = $(), s2 = new gt(e2, { minH: i2(...t2.h), pad: [i2(4, 6), i2(8, 16)], gap: i2(14, 28) }, { icon: t2.glyph, iconSize: i2(...t2.icon), title: t2.title, sub: t2.sub, wrap: true, muted: !!t2.muted, highlight: t2.highlight, chevron: o2 }, n2);
  return s2.ti.style({ px: a2(...t2.tf), weight: 800 }), s2.sb && (s2.sb.style({ px: a2(...t2.sf), weight: 500 }), br(s2.sb, t2.sub, a2(...t2.sf), xr(e2, r2, t2.icon))), s2;
}
function br(e2, t2, n2, r2) {
  let i2 = t2.split(/(?= · | — )/);
  e2.style({ px: n2 });
  for (let t3 = i2.length; t3 > 1 && e2.boxW / e2.k > r2; t3--) e2.text = i2.slice(0, t3 - 1).join(``);
  e2.boxW / e2.k > r2 && e2.style({ px: Math.max(n2 * 0.8, n2 * r2 / (e2.boxW / e2.k)) });
}
var xr = (e2, t2, n2) => t2 - X(e2, Z(...n2)) - X(e2, Z(14, 28)) - X(e2, Z(16, 32)) - ($() ? X(e2, Z(0, 90)) : X(e2, Z(8, 0)));
function Sr(e2, t2, n2) {
  let r2 = e2.root, i2 = $(), a2 = (t3) => e2.crash(t3), o2 = (e3, t3) => X(r2, Z(e3, t3)), s2 = (e3, t3) => Y(r2, Z(e3, t3)), c2 = t2.add(new Mt(r2, { h: o2(34, 72) }, { value: n2.q, placeholder: D(`ui.codex.sys.search`), icon: `magnifying-glass`, size: `sm`, onInput: (e3) => {
    n2.q = e3;
  } }));
  V(c2, () => {
    c2.placeholder = D(`ui.codex.sys.search`);
  }, a2);
  let l2 = t2.add(new R(r2, { dir: `col`, align: `stretch`, gap: 0, pad: [o2(2, 4), 0, 0, 0] })), u2 = () => i2 ? e2.inner() : mr(r2) - 4;
  pt(l2, () => `${n2.q}|${E.locale}`, () => {
    let t3 = wn(n2.q);
    if (!t3.length) {
      l2.add(new ut(r2, {}, { icon: `magnifying-glass`, title: D(`ui.codex.sys.none`) }));
      return;
    }
    for (let c3 of t3) {
      let t4 = l2.add(new R(r2, { dir: `col`, align: `stretch`, pad: [o2(14, 26), o2(0, 6), o2(4, 6), o2(6, 10)] })), d2 = B(t4, D(`ui.codex.sys.g.${c3.id}`), void 0, { px: s2(17.6, 34), pip: o2(14, 26) });
      i2 || (d2.kids[2].shown = false), c3.items.forEach((t5, o3) => {
        o3 && l2.add(Q(r2));
        let s3 = l2.add(yr(r2, { glyph: t5.glyph, title: Fn(t5.id), sub: In(t5.id), highlight: !i2 && n2.sys === t5.id, icon: [38, 70], h: [44.5, 85.5], tf: [16.2, 30], sf: [12.2, 24] }, () => {
          i2 ? vr(e2, `sys`, t5.id) : n2.sys = t5.id;
        }, u2()));
        V(s3, () => s3.set({ highlight: !i2 && n2.sys === t5.id }), a2);
      });
    }
  }, a2);
}
function Cr(e2, t2, n2) {
  let r2 = e2.root, i2 = $(), a2 = (t3) => e2.crash(t3), o2 = i2 ? e2.inner() : mr(r2) - 4;
  q.forEach((s2, c2) => {
    c2 && t2.add(Q(r2));
    let l2 = t2.add(yr(r2, { glyph: s2.glyph, title: D(`ui.codex.act.${s2.id}.t`), sub: kn(s2, N.sec), muted: !!W(s2.go), highlight: !i2 && n2.act === s2.id, icon: [48, 95], h: [65, 104], tf: [19, 32], sf: [17, 28] }, () => {
      i2 ? vr(e2, `act`, s2.id) : n2.act = s2.id;
    }, o2)), u2 = ``;
    V(l2, () => {
      let e3 = kn(s2, N.sec);
      l2.set({ title: D(`ui.codex.act.${s2.id}.t`), muted: !!W(s2.go), highlight: !i2 && n2.act === s2.id }), e3 !== u2 && l2.sb && (u2 = e3, l2.set({ sub: e3 }), br(l2.sb, e3, Y(r2, Z(17, 28)), xr(r2, o2, [48, 95])));
    }, a2);
  });
}
function wr(e2, t2, n2) {
  let r2 = e2.root, i2 = $(), a2 = (t3) => e2.crash(t3), o2 = (e3, t3) => X(r2, Z(e3, t3)), c2 = (e3, t3) => Y(r2, Z(e3, t3));
  pt(t2, () => `${A.sect}|${E.locale}`, () => {
    let l2 = k.short, u2 = t2.add(new _t(r2, {}, { cols: i2 ? 4 : l2 ? 1 : 3, gap: o2(8, 10), rowGap: o2(8, 15), width: i2 ? () => e2.inner() : () => mr(r2) - 6 }));
    for (let t3 of Rn()) {
      let d2 = () => i2 ? t3 === A.sect : n2.sect === t3, f2 = u2.add(new Kt(r2, { minH: l2 ? 0 : o2(108, 250), ...i2 ? {} : { pad: [o2(10, 0), o2(6, 0)] } }, { selected: d2(), rim: true }));
      V(f2, () => f2.set({ selected: d2() }), a2), f2.onTap(() => {
        i2 ? vr(e2, `sect`, t3) : n2.sect = t3;
      });
      let p2 = f2.body.add(new R(r2, { dir: l2 ? `row` : `col`, align: l2 ? `center` : `stretch`, justify: `center`, gap: o2(4, 10), grow: 1 })), m2 = p2.add(new R(r2, { dir: `row`, justify: `center`, shrink: 0 })), h2 = l2 ? 40 : o2(56, 115);
      T(`sect/crest-${t3}`) && m2.add(new Ge(r2, { w: h2, h: h2 }).src(`crest:${t3}`, ge(`sect/crest-${t3}`)));
      let g2 = p2.add(new H(r2, l2 ? { grow: 1, shrink: 1, w: 0 } : {}, { px: c2(17.6, 32), weight: 800, color: i2 ? z.title : F(s[t3].colors.trim, 55, P.ink900), align: l2 ? `left` : `center` }, M.sect(t3), 1.1));
      l2 || (g2.fit = 0.7);
    }
  }, a2);
}
function Tr(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.foot.add(new R(n2, { dir: `row`, align: `center`, justify: `end`, gap: 6, grow: 1 })), a2 = () => vn[0].go[0][1];
  pt(i2, () => {
    if ($()) return t2.tab === `start` ? `start|${W(a2())}|${E.locale}` : ``;
    let e3 = t2.tab === `sys` ? K.find((e4) => e4.id === t2.sys) : t2.tab === `act` ? q.find((e4) => e4.id === t2.act) : void 0;
    return e3?.go ? `${t2.tab}|${e3.id}|${W(e3.go)}|${E.locale}` : ``;
  }, () => {
    if ($()) {
      i2.shown = t2.tab === `start`, i2.lay.justify = `center`, i2.shown && i2.add(Wn(n2, a2(), mn(a2()), `gold`, void 0, true, { h: X(n2, Z(0, 124)), w: X(n2, Z(0, 611)) }, ``));
      return;
    }
    i2.lay.justify = `end`;
    let e3 = t2.tab === `sys` ? K.find((e4) => e4.id === t2.sys) : t2.tab === `act` ? q.find((e4) => e4.id === t2.act) : void 0;
    i2.shown = !!e3?.go, e3?.go && i2.add(Wn(n2, e3.go, mn(e3.go), `gold`, void 0, true, k.short ? void 0 : { h: X(n2, Z(58, 0)) }));
  }, r2);
}
export { pr as win };
