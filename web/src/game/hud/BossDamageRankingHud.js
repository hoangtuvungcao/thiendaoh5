// Thiên Kiếp Lục — src/game/hud/BossDamageRankingHud.js
import "../core/client.js";
import { wt as e } from "../data/nguyenThan.js";
import { n as t } from "../engine/geometry.js";
import { m as n, t as r } from "../data/maps.js";
import { N as i, Xa as a, nn as o, q as s, sn as c, t as l, un as u } from "../data/tongVan.js";
import { $r as d, D as ee, Yr as te, o as f, r as ne } from "../data/tinhVuc.js";
import "../data/thiDau.js";
import { G as re } from "../data/hoangLang.js";
import { y as p } from "./PkModeSelectorHud.js";
import { S as m, _ as h, d as ie } from "../core/i18nTranslator.js";
import { l as g, r as _, s as ae, t as v, u as y } from "../core/gameSessionStore.js";
import { a as b } from "../screens/LoginAndServerGateScreen.js";
import { t as x } from "./lines.js";
import { o as oe, y as S } from "./social.js";
import { d as se, f as ce } from "../core/windowManagerStore.js";
import { t as le } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as C } from "../core/indexClient.js";
var w = g(() => ({ msg: null, hold: { tags: [] }, result: null })), T = 0;
function ue(e2) {
  let t2 = w.msg;
  w.msg = e2, e2.last?.mine && e2.last.id !== T && (t2?.room || t2?.phase === `live`) && e2.phase !== `live` && (w.result = e2.last), e2.last && (T = e2.last.id), k();
}
var de = (e2) => {
  w.hold = e2;
}, E = () => c(v.mapId), fe = (e2) => E() && !!e2 && e2 !== (S.guild?.name ?? ``), pe = (e2) => e2 ? w.hold.tags.find((t2) => t2.guild === e2) : void 0, me = (e2) => !!e2 && w.hold.lord === e2, D = (e2) => e2 === 0 ? `npc` : e2 === S.guild?.id ? `ally` : `foe`;
function he(e2, t2) {
  if (e2.kind === `pillar`) {
    let n2 = D(e2.owner);
    return `mob/${t2}${n2 === `npc` ? `` : `-${n2}`}`;
  }
  return e2.kind === `flag` ? `mob/siegeFlag${D(e2.owner) === `foe` ? `-foe` : ``}` : e2.kind === `gate` ? `mob/siegeGate${ge(e2.key) ? `-side` : ``}${e2.hp < 0.5 ? `-crack` : ``}` : `mob/${t2}`;
}
function ge(e2) {
  let t2 = r[v.mapId]?.siege?.gates.find((t3) => t3.key === e2);
  return !t2 || t2.block.w >= t2.block.h ? null : t2.x > r[v.mapId].siege.keep[0] ? `e` : `w`;
}
var O = null;
ae(() => {
  T = 0, O = null;
});
function _e(e2) {
  if (!c(e2)) return te(e2);
  if (O?.id !== e2) {
    let t2 = te(e2);
    O = { id: e2, base: t2, map: o(t2) }, k();
  }
  return O.map;
}
function k() {
  if (!O || O.id !== v.mapId) return;
  let e2 = r[O.id]?.siege, t2 = w.msg?.room;
  if (e2) for (let n2 of e2.gates) {
    let e3 = t2?.structs.find((e4) => e4.kind === `gate` && e4.key === n2.key);
    u(O.map, O.base, n2.block, !e3 || e3.hp > 0 && !e3.open);
  }
}
var A = /* @__PURE__ */ new Map();
function ve(e2) {
  if (Math.abs(e2) < 1e4) return ie(e2);
  let t2 = A.get(m.locale);
  return t2 || A.set(m.locale, t2 = new Intl.NumberFormat(m.locale, { notation: `compact`, maximumFractionDigits: 1 })), t2.format(e2);
}
function ye(e2) {
  let t2 = A.get(m.locale);
  return t2 || A.set(m.locale, t2 = new Intl.NumberFormat(m.locale, { notation: `compact`, maximumFractionDigits: 1 })), t2.format(e2);
}
var j = /* @__PURE__ */ new Map();
function be(e2) {
  if (e2 < 1e3) return String(e2);
  let t2 = j.get(m.locale);
  t2 || j.set(m.locale, t2 = [0, 1].map((e3) => new Intl.NumberFormat(m.locale, { notation: `compact`, maximumFractionDigits: e3 })));
  let n2 = e2 / 10 ** (3 * Math.floor(Math.log10(e2) / 3));
  return t2[n2 >= 10 ? 0 : 1].format(e2).replace(/\s/g, ``);
}
var M = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2));
  return `${Math.floor(t2 / 3600)}:${String(Math.floor(t2 % 3600 / 60)).padStart(2, `0`)}:${String(t2 % 60).padStart(2, `0`)}`;
}, xe = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2));
  return t2 >= 3600 ? M(t2) : `${Math.floor(t2 / 60)}:${String(t2 % 60).padStart(2, `0`)}`;
}, Se = (e2, t2) => Math.max(0, Math.ceil((e2 - t2) / 1e3)), Ce = re, we = (e2) => e2.toLocaleString(m.locale, { maximumFractionDigits: 1 }), Te = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1), N = g(() => ({ list: { runs: [] }, listAt: 0, hud: null, hudAt: 0, result: null, resultAt: 0 })), Ee = (e2) => {
  N.list = e2, N.listAt = Date.now();
}, De = (e2) => {
  N.hud = e2, N.hudAt = y();
}, Oe = (e2) => {
  N.result = e2, N.resultAt = y();
}, ke = () => {
  let e2 = N.result;
  return e2 && C.sec - N.resultAt < (e2.mine ? 6e4 : 2e4) ? e2 : null;
}, P = () => N.hud && C.sec - N.hudAt < 8e3 ? N.hud : null, Ae = () => {
  let e2 = P();
  return e2 && S.guild && e2.gid === S.guild.id ? e2 : null;
}, F = () => {
  let e2 = P();
  return e2 && e2.map === v.mapId && x.line <= 1 ? e2 : null;
}, I = (e2, n2) => {
  let r2 = F();
  return !!r2 && !!e2 && r2.phase === `go` && !i(n2, r2.map) && t(e2, r2) <= l.zoneR;
};
function je(e2) {
  let t2 = P();
  if (t2 && t2.gid === e2) return { map: t2.map, x: t2.x, y: t2.y };
  let n2 = N.list.runs.find((t3) => t3.gid === e2);
  return n2 ? { map: n2.map, x: n2.x, y: n2.y } : null;
}
var L = g(() => ({ msg: null, end: null, seen: 0, hall: null, mem: null, memTotal: 0, rank: null })), Me = (e2) => {
  L.msg = e2;
}, Ne = (e2) => {
  L.end = e2;
};
function Pe(e2) {
  if (L.hall = e2, e2.rows) {
    if (e2.tab === `mem`) {
      let t2 = e2.page > 0 ? L.mem ?? [] : [], n2 = new Set(t2.map((e3) => e3.aid));
      L.mem = [...t2, ...e2.rows.filter((e3) => !n2.has(e3.aid))], L.memTotal = e2.total ?? L.mem.length;
    } else e2.tab === `rank` && (L.rank = e2.rows);
  }
}
var Fe = (e2) => {
  e2 && (ce.tinhVucTab = e2), se(`tinhVuc`, true);
}, Ie = (e2) => h(`ui.vuc.${e2}`), Le = (e2) => f.tag ? h(`ui.vucTag.${e2}`) : ``, Re = (e2) => ne[e2].color, ze = () => _.tinhVuc?.v, Be = () => f.on, Ve = (e2 = v.mapId) => !!r[e2]?.war, He = `#DA251D`, Ue = `#FFDD00`, We = `#BC002D`, Ge = `#CD2E3A`, R = `#0047A0`, z = `#A51931`, Ke = `#2D2A4A`, qe = `#CE1126`, B = `#FFFFFF`, V = `#f4c430`, H = `#c8261c`;
function Je(e2, t2, n2, r2) {
  e2.beginPath();
  for (let i2 = 0; i2 < 10; i2++) {
    let a2 = -Math.PI / 2 + i2 * Math.PI / 5, o2 = i2 % 2 ? r2 * 0.382 : r2;
    e2.lineTo(t2 + o2 * Math.cos(a2), n2 + o2 * Math.sin(a2));
  }
  e2.closePath(), e2.fill();
}
function U(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.translate(t2, n2), e2.rotate(r2), e2.fillStyle = `#000`;
  let o2 = i2, s2 = i2 * 0.16, c2 = i2 * 0.1;
  a2.forEach((t3, n3) => {
    let r3 = (n3 - 1) * (s2 + c2) - s2 / 2;
    t3 ? (e2.fillRect(-o2 / 2, r3, o2 * 0.45, s2), e2.fillRect(o2 * 0.05, r3, o2 * 0.45, s2)) : e2.fillRect(-o2 / 2, r3, o2, s2);
  }), e2.restore();
}
function Ye(e2, t2, n2, r2, i2, a2) {
  let o2 = Math.min(i2, a2) * 0.12;
  e2.save(), e2.beginPath(), e2.roundRect(n2, r2, i2, a2, o2), e2.clip();
  let s2 = n2 + i2 / 2, c2 = r2 + a2 / 2;
  switch (t2) {
    case `daoQuang`:
      e2.fillStyle = He, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = Ue, Je(e2, s2, c2 + a2 * 0.02, a2 * 0.32);
      break;
    case `thienTuyen`:
      e2.fillStyle = B, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = We, e2.beginPath(), e2.arc(s2, c2, a2 * 0.3, 0, Math.PI * 2), e2.fill();
      break;
    case `khaiDuong`: {
      e2.fillStyle = B, e2.fillRect(n2, r2, i2, a2);
      let t3 = a2 * 0.25, o3 = Math.atan2(2, 3);
      e2.save(), e2.translate(s2, c2), e2.rotate(o3), e2.fillStyle = R, e2.beginPath(), e2.arc(0, 0, t3, 0, Math.PI * 2), e2.fill(), e2.fillStyle = Ge, e2.beginPath(), e2.arc(0, 0, t3, Math.PI, 0), e2.fill(), e2.beginPath(), e2.arc(-t3 / 2, 0, t3 / 2, 0, Math.PI * 2), e2.fill(), e2.fillStyle = R, e2.beginPath(), e2.arc(t3 / 2, 0, t3 / 2, 0, Math.PI * 2), e2.fill(), e2.restore();
      let l2 = a2 * 0.43, u2 = a2 * 0.2;
      U(e2, s2 - l2 * Math.cos(o3) * 1.25, c2 - l2 * Math.sin(o3) * 1.25, -Math.PI / 2 + o3, u2, [false, false, false]), U(e2, s2 + l2 * Math.cos(o3) * 1.25, c2 + l2 * Math.sin(o3) * 1.25, -Math.PI / 2 + o3, u2, [true, true, true]), U(e2, s2 + l2 * Math.cos(o3) * 1.25, c2 - l2 * Math.sin(o3) * 1.25, Math.PI / 2 - o3, u2, [true, false, true]), U(e2, s2 - l2 * Math.cos(o3) * 1.25, c2 + l2 * Math.sin(o3) * 1.25, Math.PI / 2 - o3, u2, [false, true, false]);
      break;
    }
    case `thienQuyen`: {
      let t3 = a2 / 6, o3 = [[z, 1], [B, 1], [Ke, 2], [B, 1], [z, 1]], s3 = r2;
      for (let [r3, a3] of o3) e2.fillStyle = r3, e2.fillRect(n2, s3, i2, t3 * a3 + 0.5), s3 += t3 * a3;
      break;
    }
    case `thienKhu`:
      e2.fillStyle = B, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = qe, e2.fillRect(n2, r2, i2, a2 / 2);
      break;
    case `ngocHanh`: {
      e2.fillStyle = V, e2.fillRect(n2, r2, i2, a2);
      let t3 = Math.max(1, a2 * 0.06), o3 = s2 - a2 * 0.4, l2 = c2 - a2 * 0.4, u2 = a2 * 0.4;
      e2.strokeStyle = H, e2.lineWidth = t3, e2.beginPath(), e2.roundRect(o3, l2, a2 * 0.8, a2 * 0.8, a2 * 0.08), e2.stroke(), e2.lineCap = `round`, e2.lineWidth = Math.max(1.2, a2 * 0.12), e2.beginPath(), e2.moveTo(s2 - u2 * 0.62, c2 + u2 * 0.55), e2.bezierCurveTo(s2 - u2 * 1.05, c2 - u2 * 0.15, s2 + u2 * 0.05, c2 + u2 * 0.35, s2 - u2 * 0.05, c2 - u2 * 0.15), e2.bezierCurveTo(s2 - u2 * 0.12, c2 - u2 * 0.55, s2 + u2 * 0.35, c2 - u2 * 0.62, s2 + u2 * 0.42, c2 - u2 * 0.32), e2.stroke(), e2.fillStyle = H, e2.beginPath(), e2.arc(s2 + u2 * 0.46, c2 - u2 * 0.3, a2 * 0.1, 0, Math.PI * 2), e2.fill(), e2.beginPath(), e2.moveTo(s2 + u2 * 0.4, c2 - u2 * 0.45), e2.lineTo(s2 + u2 * 0.3, c2 - u2 * 0.72), e2.lineTo(s2 + u2 * 0.55, c2 - u2 * 0.5), e2.fill(), e2.fillStyle = V, e2.beginPath(), e2.arc(s2 + u2 * 0.5, c2 - u2 * 0.32, Math.max(0.6, a2 * 0.025), 0, Math.PI * 2), e2.fill(), e2.fillStyle = H;
      for (let [t4, n3, r3] of [[-0.62, 0.05, -2.2], [-0.38, -0.05, -1.4], [0.02, -0.42, -1.9]]) {
        let i3 = s2 + u2 * t4, o4 = c2 + u2 * n3, l3 = a2 * 0.13;
        e2.beginPath(), e2.moveTo(i3 - Math.cos(r3 + 1.2) * l3 * 0.4, o4 - Math.sin(r3 + 1.2) * l3 * 0.4), e2.lineTo(i3 + Math.cos(r3) * l3, o4 + Math.sin(r3) * l3), e2.lineTo(i3 + Math.cos(r3 + 1.2) * l3 * 0.4, o4 + Math.sin(r3 + 1.2) * l3 * 0.4), e2.fill();
      }
      e2.strokeStyle = H, e2.lineWidth = Math.max(0.8, a2 * 0.04), e2.beginPath(), e2.moveTo(s2 + u2 * 0.62, c2 - u2 * 0.24), e2.quadraticCurveTo(s2 + u2 * 0.85, c2 - u2 * 0.1, s2 + u2 * 0.72, c2 + u2 * 0.12), e2.stroke(), e2.strokeStyle = H, e2.lineWidth = Math.max(1, a2 * 0.06), e2.beginPath(), e2.arc(s2 + u2 * 0.42, c2 + u2 * 0.45, a2 * 0.09, Math.PI, Math.PI * 2.6), e2.stroke(), e2.beginPath(), e2.arc(s2 + u2 * 0.15, c2 + u2 * 0.52, a2 * 0.07, Math.PI * 1.1, Math.PI * 2.5), e2.stroke();
      break;
    }
    case `dongMinh`: {
      e2.fillStyle = ne.dongMinh.color, e2.fillRect(n2, r2, i2, a2);
      let t3 = a2 * 0.32;
      e2.strokeStyle = B, e2.lineWidth = Math.max(1, a2 * 0.07), e2.beginPath(), e2.arc(s2, c2, t3, 0, Math.PI * 2), e2.stroke(), e2.beginPath(), e2.ellipse(s2, c2, t3 * 0.45, t3, 0, 0, Math.PI * 2), e2.stroke(), e2.beginPath(), e2.moveTo(s2 - t3, c2), e2.lineTo(s2 + t3, c2), e2.stroke();
      break;
    }
  }
  e2.restore(), e2.save(), e2.strokeStyle = `rgba(20,30,60,0.45)`, e2.lineWidth = Math.max(1, a2 * 0.06), e2.beginPath(), e2.roundRect(n2 + e2.lineWidth / 2, r2 + e2.lineWidth / 2, i2 - e2.lineWidth, a2 - e2.lineWidth, o2), e2.stroke(), e2.restore();
}
var Xe = (e2) => `vflag/${e2}`;
function Ze(e2, t2) {
  let n2 = Xe(t2);
  if (e2.exists(n2)) return n2;
  let r2 = document.createElement(`canvas`);
  r2.width = 60, r2.height = 40;
  let i2 = r2.getContext(`2d`);
  return i2 && Ye(i2, t2, 0, 0, 60, 40), e2.addCanvas(n2, r2), n2;
}
var W = g(() => ({ msg: null })), Qe = (e2) => {
  W.msg = e2;
}, $e = () => !!W.msg && C.now >= W.msg.startsAt, et = (e2) => e2 === `dienVoTruong` ? W.msg : null, G = g(() => ({ msg: null })), tt = (e2) => {
  G.msg = e2;
}, nt = 4e3, rt = 4, K = g(() => ({ rows: [] })), it = 0, at = (e2) => e2 === 1 || e2 === 2;
function ot(e2, t2 = Date.now()) {
  let n2 = K.rows.filter((e3) => t2 - e3.at < nt), r2 = e2.a.n ? n2.find((t3) => t3.k === `kill` && t3.a.n === e2.a.n && at(t3.r) === at(e2.r)) : void 0;
  if (r2 && e2.k === `kill`) {
    r2.b = e2.b, r2.r = e2.r, r2.n++, r2.at = t2, K.rows = n2;
    return;
  }
  let i2 = r2 && (e2.k === `streak` || e2.k === `shutdown` || e2.k === `leadSlain`) ? r2 : void 0;
  K.rows = [{ ...e2, key: ++it, n: 1, at: t2 }, ...n2.filter((e3) => e3 !== i2)].slice(0, rt);
}
var st = (e2) => {
  let t2 = G.msg?.vuc?.sides[e2];
  return t2 ? h(`ui.vuc.${t2}`) : le.faction(e2);
}, ct = () => !!G.msg?.vuc, lt = (e2, t2) => e2.vuc ? e2.vuc.heads[t2] : e2.scores[t2], ut = (e2) => e2 === `chienTruong` && b.xinfo.home ? h(`ui.xwar.title`) : le.map(e2), dt = () => !!G.msg && !G.msg.vuc && !!b.xinfo.home, ft = (t2) => t2 ? e[t2]?.faction : void 0, q = () => G.msg?.side ?? ft(_.sect), pt = (e2) => e2.ws === 1 ? `chinh` : e2.ws === 2 ? `ta` : ft(e2.sect), J = () => !!r[v.mapId]?.war && G.msg?.phase === `live`, mt = (e2, n2) => {
  let i2 = r[v.mapId]?.war?.bases;
  return !!i2 && (n2 ? [n2] : [`chinh`, `ta`]).some((n3) => t(e2, i2[n3]) <= i2[n3].r);
}, ht = (e2) => J() && mt(e2, q()), gt = (e2) => {
  let t2 = pt(e2);
  return J() && !!t2 && t2 !== q();
}, _t = (e2) => {
  let t2 = n[e2]?.warSide;
  return t2 ? t2 === q() ? `ally` : `foe` : void 0;
}, vt = { warKyThien: `thien`, warKyDia: `dia`, warKyNhan: `nhan`, tvNhanThien: `thien`, tvNhanDia: `dia`, tvNhanNhan: `nhan` }, yt = (e2) => {
  let t2 = vt[e2];
  return t2 ? G.msg?.flags?.find((e3) => e3.key === t2) ?? { key: t2, owner: null, hp: 1 } : void 0;
}, bt = (e2) => e2.owner ? e2.owner === q() ? `ally` : `foe` : `npc`, xt = (e2, t2) => {
  let r2 = bt(t2);
  return `mob/${n[e2]?.art ?? e2}${r2 === `npc` ? `` : `-${r2}`}`;
}, Y = () => !!r[v.mapId]?.contest, St = (e2) => Y() && !!e2 && e2 !== (S.guild?.name ?? ``), X = () => r[v.mapId]?.pkMode ?? (v.instance ? void 0 : s(v.mapId, x.line, y())), Z = () => !!X(), Ct = (e2, t2 = oe(_.name), n2 = Z()) => n2 && e2.name !== _.name && !t2.has(e2.name) && e2.name !== _.partner && (!e2.guild || e2.guild !== (S.guild?.name ?? ``)), wt = () => (_.pk?.mode ?? `peace`) !== `peace` || !!W.msg || v.mapId === `dienVoTruong` || !!r[v.mapId]?.duel || J() || Z() || E() || Y(), Tt = () => {
  let e2 = r[v.mapId];
  return !!e2 && !e2.safe && !e2.peace && !e2.war && (!v.instance || !!e2.pkMode);
}, Et = (e2) => {
  let t2 = y();
  return !!e2 && !!S.guild?.wars.some((n2) => n2.enemy === e2 && a(n2, t2));
}, Q = 3.5;
function Dt(e2, n2, i2, a2 = oe(_.name)) {
  if (n2.hp <= 0 || n2.name === _.name) return false;
  let o2 = (e3, t2 = 0) => ({ name: _.name ?? ``, level: d(_), mode: e3, color: t2, guild: S.guild?.name ?? ``, party: a2.size ? `p` : void 0, partner: _.partner || void 0 }), s2 = (e3 = 0) => ({ name: n2.name, level: d(n2), mode: `peace`, color: e3, guild: n2.guild, party: a2.has(n2.name) ? `p` : void 0 });
  if (W.msg) return n2.name === W.msg.foe && $e();
  if (r[v.mapId]?.duel) return true;
  if (J()) return gt(n2) && !mt(n2);
  let c2 = X();
  if (c2) {
    let e3 = r[v.mapId], a3 = { x: e3.spawn[0], y: e3.spawn[1] }, l3 = e3.id === `tranMon` || e3.hoangLang || e3.outland ? 6 : 0;
    return !i2 || l3 > 0 && (t(a3, i2) <= l3 || t(a3, n2) <= l3) || e3.npcs.some((e4) => t(e4, i2) <= Q || t(e4, n2) <= Q) ? false : p(o2(c2), s2(), { defend: false, war: false });
  }
  if (E()) {
    let e3 = r[v.mapId].siege, o3 = (n3) => t(n3, { x: e3.keep[0], y: e3.keep[1] }) <= 3.5 || e3.camps.some(([e4, r2]) => t(n3, { x: e4, y: r2 }) <= 3.5);
    return !i2 || o3(i2) || o3(n2) ? false : fe(n2.guild) && !a2.has(n2.name);
  }
  if (Y()) {
    let e3 = r[v.mapId], o3 = { x: e3.spawn[0], y: e3.spawn[1] };
    return !i2 || t(o3, i2) <= 6 || t(o3, n2) <= 6 ? false : St(n2.guild) && !a2.has(n2.name);
  }
  if (!Tt() || !i2 || r[v.mapId].npcs.some((e3) => t(e3, i2) <= Q || t(e3, n2) <= Q)) return false;
  if (I(i2, d(_)) && I(n2, d(n2))) return p(o2(`guild`), s2(), { defend: false, war: false });
  let l2 = ee(_);
  return p(o2(_.pk?.mode ?? `peace`, _.pkColor ?? 0), s2(n2.pk ?? 0), { defend: !!_.foes?.includes(e2), war: Et(n2.guild), vuc: !!l2 && !!n2.vt && n2.vt !== l2 });
}
var $ = g(() => ({ msg: null, at: 0 })), Ot = (e2) => {
  $.msg = e2, $.at = y();
};
export { Ae as $, Qe as A, Pe as B, yt as C, J as D, Et as E, Ze as F, Le as G, Be as H, ze as I, Ee as J, je as K, Fe as L, et as M, Ve as N, _t as O, Ye as P, P as Q, Me as R, K as S, xt as T, Re as U, L as V, Ie as W, N as X, Oe as Y, F as Z, tt as _, E as _t, St as a, xe as at, ct as b, _e as bt, X as c, Ce as ct, gt as d, me as dt, ke as et, ut as f, D as ft, wt as g, fe as gt, ot as h, w as ht, Dt as i, M as it, W as j, dt as k, Z as l, be as lt, Tt as m, de as mt, Ot as n, ve as nt, Y as o, we as ot, q as p, ue as pt, De as q, nt as r, ye as rt, Ct as s, Se as st, $ as t, Te as tt, ht as u, ge as ut, st as v, pe as vt, bt as w, G as x, lt as y, he as yt, Ne as z };
