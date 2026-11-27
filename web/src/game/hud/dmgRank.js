// Thiên Kiếp Lục — src/game/hud/dmgRank.js
import "../core/client.js";
import { wt as e } from "../data/nguyenThan.js";
import { n as t } from "../engine/geometry.js";
import { m as n, t as r } from "../data/maps.v2.js";
import { Ga as i, N as a, nn as o, q as s, sn as c, t as l, un as u } from "../data/tongVan.v2.js";
import { O as ee, Xr as te, ei as d, i as ne, s as re } from "../core/preloadHelper.js";
import "../data/thiDau.v2.js";
import { G as ie } from "../data/hoangLang.v2.js";
import { y as f } from "./PkModeSelectorHud.js";
import { S as p, _ as m, d as ae } from "../core/t.js";
import { l as h, r as g, s as oe, t as _, u as v } from "../core/gameSessionStore.js";
import { a as y } from "../screens/gate.js";
import { t as b } from "./ChannelLineSelectorHud.js";
import { o as se, y as x } from "./social.v2.js";
import { d as ce, f as le } from "../core/windows.js";
import { t as ue } from "../data/names.js";
import "../data/shared.v2.js";
import { a as S } from "../core/indexClient.js";
var C = h(() => ({ msg: null, hold: { tags: [] }, result: null })), w = 0;
function de(e2) {
  let t2 = C.msg;
  C.msg = e2, e2.last?.mine && e2.last.id !== w && (t2?.room || t2?.phase === `live`) && e2.phase !== `live` && (C.result = e2.last), e2.last && (w = e2.last.id), _e();
}
var fe = (e2) => {
  C.hold = e2;
}, T = () => c(_.mapId), E = (e2) => T() && !!e2 && e2 !== (x.guild?.name ?? ``), pe = (e2) => e2 ? C.hold.tags.find((t2) => t2.guild === e2) : void 0, me = (e2) => !!e2 && C.hold.lord === e2, D = (e2) => e2 === 0 ? `npc` : e2 === x.guild?.id ? `ally` : `foe`;
function he(e2, t2) {
  if (e2.kind === `pillar`) {
    let n2 = D(e2.owner);
    return `mob/${t2}${n2 === `npc` ? `` : `-${n2}`}`;
  }
  return e2.kind === `flag` ? `mob/siegeFlag${D(e2.owner) === `foe` ? `-foe` : ``}` : e2.kind === `gate` ? `mob/siegeGate${O(e2.key) ? `-side` : ``}${e2.hp < 0.5 ? `-crack` : ``}` : `mob/${t2}`;
}
function O(e2) {
  let t2 = r[_.mapId]?.siege?.gates.find((t3) => t3.key === e2);
  return !t2 || t2.block.w >= t2.block.h ? null : t2.x > r[_.mapId].siege.keep[0] ? `e` : `w`;
}
var k = null;
oe(() => {
  w = 0, k = null;
});
function ge(e2) {
  if (!c(e2)) return te(e2);
  if (k?.id !== e2) {
    let t2 = te(e2);
    k = { id: e2, base: t2, map: o(t2) }, _e();
  }
  return k.map;
}
function _e() {
  if (!k || k.id !== _.mapId) return;
  let e2 = r[k.id]?.siege, t2 = C.msg?.room;
  if (e2) for (let n2 of e2.gates) {
    let e3 = t2?.structs.find((e4) => e4.kind === `gate` && e4.key === n2.key);
    u(k.map, k.base, n2.block, !e3 || e3.hp > 0 && !e3.open);
  }
}
var A = /* @__PURE__ */ new Map();
function ve(e2) {
  if (Math.abs(e2) < 1e4) return ae(e2);
  let t2 = A.get(p.locale);
  return t2 || A.set(p.locale, t2 = new Intl.NumberFormat(p.locale, { notation: `compact`, maximumFractionDigits: 1 })), t2.format(e2);
}
function ye(e2) {
  let t2 = A.get(p.locale);
  return t2 || A.set(p.locale, t2 = new Intl.NumberFormat(p.locale, { notation: `compact`, maximumFractionDigits: 1 })), t2.format(e2);
}
var be = /* @__PURE__ */ new Map();
function xe(e2) {
  if (e2 < 1e3) return String(e2);
  let t2 = be.get(p.locale);
  t2 || be.set(p.locale, t2 = [0, 1].map((e3) => new Intl.NumberFormat(p.locale, { notation: `compact`, maximumFractionDigits: e3 })));
  let n2 = e2 / 10 ** (3 * Math.floor(Math.log10(e2) / 3));
  return t2[n2 >= 10 ? 0 : 1].format(e2).replace(/\s/g, ``);
}
var j = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2));
  return `${Math.floor(t2 / 3600)}:${String(Math.floor(t2 % 3600 / 60)).padStart(2, `0`)}:${String(t2 % 60).padStart(2, `0`)}`;
}, Se = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2));
  return t2 >= 3600 ? j(t2) : `${Math.floor(t2 / 60)}:${String(t2 % 60).padStart(2, `0`)}`;
}, Ce = (e2, t2) => Math.max(0, Math.ceil((e2 - t2) / 1e3)), we = ie, Te = (e2) => e2.toLocaleString(p.locale, { maximumFractionDigits: 1 }), Ee = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1), M = h(() => ({ list: { runs: [] }, listAt: 0, hud: null, hudAt: 0, result: null, resultAt: 0 })), De = (e2) => {
  M.list = e2, M.listAt = Date.now();
}, Oe = (e2) => {
  M.hud = e2, M.hudAt = v();
}, ke = (e2) => {
  M.result = e2, M.resultAt = v();
}, Ae = () => {
  let e2 = M.result;
  return e2 && S.sec - M.resultAt < (e2.mine ? 6e4 : 2e4) ? e2 : null;
}, N = () => M.hud && S.sec - M.hudAt < 8e3 ? M.hud : null, je = () => {
  let e2 = N();
  return e2 && x.guild && e2.gid === x.guild.id ? e2 : null;
}, P = () => {
  let e2 = N();
  return e2 && e2.map === _.mapId && b.line <= 1 ? e2 : null;
}, F = (e2, n2) => {
  let r2 = P();
  return !!r2 && !!e2 && r2.phase === `go` && !a(n2, r2.map) && t(e2, r2) <= l.zoneR;
};
function Me(e2) {
  let t2 = N();
  if (t2 && t2.gid === e2) return { map: t2.map, x: t2.x, y: t2.y };
  let n2 = M.list.runs.find((t3) => t3.gid === e2);
  return n2 ? { map: n2.map, x: n2.x, y: n2.y } : null;
}
var I = h(() => ({ msg: null, end: null, seen: 0, hall: null, mem: null, memTotal: 0, rank: null })), Ne = (e2) => {
  I.msg = e2;
}, Pe = (e2) => {
  I.end = e2;
};
function Fe(e2) {
  if (I.hall = e2, e2.rows) {
    if (e2.tab === `mem`) {
      let t2 = e2.page > 0 ? I.mem ?? [] : [], n2 = new Set(t2.map((e3) => e3.aid));
      I.mem = [...t2, ...e2.rows.filter((e3) => !n2.has(e3.aid))], I.memTotal = e2.total ?? I.mem.length;
    } else e2.tab === `rank` && (I.rank = e2.rows);
  }
}
var Ie = (e2) => {
  e2 && (le.tinhVucTab = e2), ce(`tinhVuc`, true);
}, Le = (e2) => m(`ui.vuc.${e2}`), Re = (e2) => re.tag ? m(`ui.vucTag.${e2}`) : ``, ze = (e2) => ne[e2].color, Be = () => g.tinhVuc?.v, Ve = () => re.on, He = (e2 = _.mapId) => !!r[e2]?.war, Ue = `#DA251D`, We = `#FFDD00`, Ge = `#BC002D`, Ke = `#CD2E3A`, L = `#0047A0`, R = `#A51931`, qe = `#2D2A4A`, Je = `#CE1126`, z = `#FFFFFF`, B = `#f4c430`, V = `#c8261c`;
function Ye(e2, t2, n2, r2) {
  e2.beginPath();
  for (let i2 = 0; i2 < 10; i2++) {
    let a2 = -Math.PI / 2 + i2 * Math.PI / 5, o2 = i2 % 2 ? r2 * 0.382 : r2;
    e2.lineTo(t2 + o2 * Math.cos(a2), n2 + o2 * Math.sin(a2));
  }
  e2.closePath(), e2.fill();
}
function H(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.translate(t2, n2), e2.rotate(r2), e2.fillStyle = `#000`;
  let o2 = i2, s2 = i2 * 0.16, c2 = i2 * 0.1;
  a2.forEach((t3, n3) => {
    let r3 = (n3 - 1) * (s2 + c2) - s2 / 2;
    t3 ? (e2.fillRect(-o2 / 2, r3, o2 * 0.45, s2), e2.fillRect(o2 * 0.05, r3, o2 * 0.45, s2)) : e2.fillRect(-o2 / 2, r3, o2, s2);
  }), e2.restore();
}
function Xe(e2, t2, n2, r2, i2, a2) {
  let o2 = Math.min(i2, a2) * 0.12;
  e2.save(), e2.beginPath(), e2.roundRect(n2, r2, i2, a2, o2), e2.clip();
  let s2 = n2 + i2 / 2, c2 = r2 + a2 / 2;
  switch (t2) {
    case `daoQuang`:
      e2.fillStyle = Ue, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = We, Ye(e2, s2, c2 + a2 * 0.02, a2 * 0.32);
      break;
    case `thienTuyen`:
      e2.fillStyle = z, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = Ge, e2.beginPath(), e2.arc(s2, c2, a2 * 0.3, 0, Math.PI * 2), e2.fill();
      break;
    case `khaiDuong`: {
      e2.fillStyle = z, e2.fillRect(n2, r2, i2, a2);
      let t3 = a2 * 0.25, o3 = Math.atan2(2, 3);
      e2.save(), e2.translate(s2, c2), e2.rotate(o3), e2.fillStyle = L, e2.beginPath(), e2.arc(0, 0, t3, 0, Math.PI * 2), e2.fill(), e2.fillStyle = Ke, e2.beginPath(), e2.arc(0, 0, t3, Math.PI, 0), e2.fill(), e2.beginPath(), e2.arc(-t3 / 2, 0, t3 / 2, 0, Math.PI * 2), e2.fill(), e2.fillStyle = L, e2.beginPath(), e2.arc(t3 / 2, 0, t3 / 2, 0, Math.PI * 2), e2.fill(), e2.restore();
      let l2 = a2 * 0.43, u2 = a2 * 0.2;
      H(e2, s2 - l2 * Math.cos(o3) * 1.25, c2 - l2 * Math.sin(o3) * 1.25, -Math.PI / 2 + o3, u2, [false, false, false]), H(e2, s2 + l2 * Math.cos(o3) * 1.25, c2 + l2 * Math.sin(o3) * 1.25, -Math.PI / 2 + o3, u2, [true, true, true]), H(e2, s2 + l2 * Math.cos(o3) * 1.25, c2 - l2 * Math.sin(o3) * 1.25, Math.PI / 2 - o3, u2, [true, false, true]), H(e2, s2 - l2 * Math.cos(o3) * 1.25, c2 + l2 * Math.sin(o3) * 1.25, Math.PI / 2 - o3, u2, [false, true, false]);
      break;
    }
    case `thienQuyen`: {
      let t3 = a2 / 6, o3 = [[R, 1], [z, 1], [qe, 2], [z, 1], [R, 1]], s3 = r2;
      for (let [r3, a3] of o3) e2.fillStyle = r3, e2.fillRect(n2, s3, i2, t3 * a3 + 0.5), s3 += t3 * a3;
      break;
    }
    case `thienKhu`:
      e2.fillStyle = z, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = Je, e2.fillRect(n2, r2, i2, a2 / 2);
      break;
    case `ngocHanh`: {
      e2.fillStyle = B, e2.fillRect(n2, r2, i2, a2);
      let t3 = Math.max(1, a2 * 0.06), o3 = s2 - a2 * 0.4, l2 = c2 - a2 * 0.4, u2 = a2 * 0.4;
      e2.strokeStyle = V, e2.lineWidth = t3, e2.beginPath(), e2.roundRect(o3, l2, a2 * 0.8, a2 * 0.8, a2 * 0.08), e2.stroke(), e2.lineCap = `round`, e2.lineWidth = Math.max(1.2, a2 * 0.12), e2.beginPath(), e2.moveTo(s2 - u2 * 0.62, c2 + u2 * 0.55), e2.bezierCurveTo(s2 - u2 * 1.05, c2 - u2 * 0.15, s2 + u2 * 0.05, c2 + u2 * 0.35, s2 - u2 * 0.05, c2 - u2 * 0.15), e2.bezierCurveTo(s2 - u2 * 0.12, c2 - u2 * 0.55, s2 + u2 * 0.35, c2 - u2 * 0.62, s2 + u2 * 0.42, c2 - u2 * 0.32), e2.stroke(), e2.fillStyle = V, e2.beginPath(), e2.arc(s2 + u2 * 0.46, c2 - u2 * 0.3, a2 * 0.1, 0, Math.PI * 2), e2.fill(), e2.beginPath(), e2.moveTo(s2 + u2 * 0.4, c2 - u2 * 0.45), e2.lineTo(s2 + u2 * 0.3, c2 - u2 * 0.72), e2.lineTo(s2 + u2 * 0.55, c2 - u2 * 0.5), e2.fill(), e2.fillStyle = B, e2.beginPath(), e2.arc(s2 + u2 * 0.5, c2 - u2 * 0.32, Math.max(0.6, a2 * 0.025), 0, Math.PI * 2), e2.fill(), e2.fillStyle = V;
      for (let [t4, n3, r3] of [[-0.62, 0.05, -2.2], [-0.38, -0.05, -1.4], [0.02, -0.42, -1.9]]) {
        let i3 = s2 + u2 * t4, o4 = c2 + u2 * n3, l3 = a2 * 0.13;
        e2.beginPath(), e2.moveTo(i3 - Math.cos(r3 + 1.2) * l3 * 0.4, o4 - Math.sin(r3 + 1.2) * l3 * 0.4), e2.lineTo(i3 + Math.cos(r3) * l3, o4 + Math.sin(r3) * l3), e2.lineTo(i3 + Math.cos(r3 + 1.2) * l3 * 0.4, o4 + Math.sin(r3 + 1.2) * l3 * 0.4), e2.fill();
      }
      e2.strokeStyle = V, e2.lineWidth = Math.max(0.8, a2 * 0.04), e2.beginPath(), e2.moveTo(s2 + u2 * 0.62, c2 - u2 * 0.24), e2.quadraticCurveTo(s2 + u2 * 0.85, c2 - u2 * 0.1, s2 + u2 * 0.72, c2 + u2 * 0.12), e2.stroke(), e2.strokeStyle = V, e2.lineWidth = Math.max(1, a2 * 0.06), e2.beginPath(), e2.arc(s2 + u2 * 0.42, c2 + u2 * 0.45, a2 * 0.09, Math.PI, Math.PI * 2.6), e2.stroke(), e2.beginPath(), e2.arc(s2 + u2 * 0.15, c2 + u2 * 0.52, a2 * 0.07, Math.PI * 1.1, Math.PI * 2.5), e2.stroke();
      break;
    }
    case `dongMinh`: {
      e2.fillStyle = ne.dongMinh.color, e2.fillRect(n2, r2, i2, a2);
      let t3 = a2 * 0.32;
      e2.strokeStyle = z, e2.lineWidth = Math.max(1, a2 * 0.07), e2.beginPath(), e2.arc(s2, c2, t3, 0, Math.PI * 2), e2.stroke(), e2.beginPath(), e2.ellipse(s2, c2, t3 * 0.45, t3, 0, 0, Math.PI * 2), e2.stroke(), e2.beginPath(), e2.moveTo(s2 - t3, c2), e2.lineTo(s2 + t3, c2), e2.stroke();
      break;
    }
  }
  e2.restore(), e2.save(), e2.strokeStyle = `rgba(20,30,60,0.45)`, e2.lineWidth = Math.max(1, a2 * 0.06), e2.beginPath(), e2.roundRect(n2 + e2.lineWidth / 2, r2 + e2.lineWidth / 2, i2 - e2.lineWidth, a2 - e2.lineWidth, o2), e2.stroke(), e2.restore();
}
var Ze = (e2) => `vflag/${e2}`;
function Qe(e2, t2) {
  let n2 = Ze(t2);
  if (e2.exists(n2)) return n2;
  let r2 = document.createElement(`canvas`);
  r2.width = 60, r2.height = 40;
  let i2 = r2.getContext(`2d`);
  return i2 && Xe(i2, t2, 0, 0, 60, 40), e2.addCanvas(n2, r2), n2;
}
var U = h(() => ({ msg: null })), $e = (e2) => {
  U.msg = e2;
}, et = () => !!U.msg && S.now >= U.msg.startsAt, tt = (e2) => e2 === `dienVoTruong` ? U.msg : null, W = h(() => ({ msg: null })), nt = (e2) => {
  W.msg = e2;
}, rt = 4e3, it = 4, G = h(() => ({ rows: [] })), at = 0, ot = (e2) => e2 === 1 || e2 === 2;
function st(e2, t2 = Date.now()) {
  let n2 = G.rows.filter((e3) => t2 - e3.at < rt), r2 = e2.a.n ? n2.find((t3) => t3.k === `kill` && t3.a.n === e2.a.n && ot(t3.r) === ot(e2.r)) : void 0;
  if (r2 && e2.k === `kill`) {
    r2.b = e2.b, r2.r = e2.r, r2.n++, r2.at = t2, G.rows = n2;
    return;
  }
  let i2 = r2 && (e2.k === `streak` || e2.k === `shutdown` || e2.k === `leadSlain`) ? r2 : void 0;
  G.rows = [{ ...e2, key: ++at, n: 1, at: t2 }, ...n2.filter((e3) => e3 !== i2)].slice(0, it);
}
var ct = (e2) => {
  let t2 = W.msg?.vuc?.sides[e2];
  return t2 ? m(`ui.vuc.${t2}`) : ue.faction(e2);
}, lt = () => !!W.msg?.vuc, ut = (e2, t2) => e2.vuc ? e2.vuc.heads[t2] : e2.scores[t2], dt = (e2) => e2 === `chienTruong` && y.xinfo.home ? m(`ui.xwar.title`) : ue.map(e2), ft = () => !!W.msg && !W.msg.vuc && !!y.xinfo.home, pt = (t2) => t2 ? e[t2]?.faction : void 0, K = () => W.msg?.side ?? pt(g.sect), mt = (e2) => e2.ws === 1 ? `chinh` : e2.ws === 2 ? `ta` : pt(e2.sect), q = () => !!r[_.mapId]?.war && W.msg?.phase === `live`, ht = (e2, n2) => {
  let i2 = r[_.mapId]?.war?.bases;
  return !!i2 && (n2 ? [n2] : [`chinh`, `ta`]).some((n3) => t(e2, i2[n3]) <= i2[n3].r);
}, gt = (e2) => q() && ht(e2, K()), _t = (e2) => {
  let t2 = mt(e2);
  return q() && !!t2 && t2 !== K();
}, vt = (e2) => {
  let t2 = n[e2]?.warSide;
  return t2 ? t2 === K() ? `ally` : `foe` : void 0;
}, yt = { warKyThien: `thien`, warKyDia: `dia`, warKyNhan: `nhan`, tvNhanThien: `thien`, tvNhanDia: `dia`, tvNhanNhan: `nhan` }, bt = (e2) => {
  let t2 = yt[e2];
  return t2 ? W.msg?.flags?.find((e3) => e3.key === t2) ?? { key: t2, owner: null, hp: 1 } : void 0;
}, xt = (e2) => e2.owner ? e2.owner === K() ? `ally` : `foe` : `npc`, St = (e2, t2) => {
  let r2 = xt(t2);
  return `mob/${n[e2]?.art ?? e2}${r2 === `npc` ? `` : `-${r2}`}`;
}, J = () => !!r[_.mapId]?.contest, Y = (e2) => J() && !!e2 && e2 !== (x.guild?.name ?? ``), X = () => r[_.mapId]?.pkMode ?? (_.instance ? void 0 : s(_.mapId, b.line, v())), Z = () => !!X(), Ct = (e2, t2 = se(g.name), n2 = Z()) => n2 && e2.name !== g.name && !t2.has(e2.name) && e2.name !== g.partner && (!e2.guild || e2.guild !== (x.guild?.name ?? ``)), wt = () => (g.pk?.mode ?? `peace`) !== `peace` || !!U.msg || _.mapId === `dienVoTruong` || !!r[_.mapId]?.duel || q() || Z() || T() || J(), Tt = () => {
  let e2 = r[_.mapId];
  return !!e2 && !e2.safe && !e2.peace && !e2.war && (!_.instance || !!e2.pkMode);
}, Et = (e2) => {
  let t2 = v();
  return !!e2 && !!x.guild?.wars.some((n2) => n2.enemy === e2 && i(n2, t2));
}, Q = 3.5;
function Dt(e2, n2, i2, a2 = se(g.name)) {
  if (n2.hp <= 0 || n2.name === g.name) return false;
  let o2 = (e3, t2 = 0) => ({ name: g.name ?? ``, level: d(g), mode: e3, color: t2, guild: x.guild?.name ?? ``, party: a2.size ? `p` : void 0, partner: g.partner || void 0 }), s2 = (e3 = 0) => ({ name: n2.name, level: d(n2), mode: `peace`, color: e3, guild: n2.guild, party: a2.has(n2.name) ? `p` : void 0 });
  if (U.msg) return n2.name === U.msg.foe && et();
  if (r[_.mapId]?.duel) return true;
  if (q()) return _t(n2) && !ht(n2);
  let c2 = X();
  if (c2) {
    let e3 = r[_.mapId], a3 = { x: e3.spawn[0], y: e3.spawn[1] };
    return !i2 || (e3.hoangLang || e3.outland) && (t(a3, i2) <= 6 || t(a3, n2) <= 6) || e3.npcs.some((e4) => t(e4, i2) <= Q || t(e4, n2) <= Q) ? false : f(o2(c2), s2(), { defend: false, war: false });
  }
  if (T()) {
    let e3 = r[_.mapId].siege, o3 = (n3) => t(n3, { x: e3.keep[0], y: e3.keep[1] }) <= 3.5 || e3.camps.some(([e4, r2]) => t(n3, { x: e4, y: r2 }) <= 3.5);
    return !i2 || o3(i2) || o3(n2) ? false : E(n2.guild) && !a2.has(n2.name);
  }
  if (J()) {
    let e3 = r[_.mapId], o3 = { x: e3.spawn[0], y: e3.spawn[1] };
    return !i2 || t(o3, i2) <= 6 || t(o3, n2) <= 6 ? false : Y(n2.guild) && !a2.has(n2.name);
  }
  if (!Tt() || !i2 || r[_.mapId].npcs.some((e3) => t(e3, i2) <= Q || t(e3, n2) <= Q)) return false;
  if (F(i2, d(g)) && F(n2, d(n2))) return f(o2(`guild`), s2(), { defend: false, war: false });
  let l2 = ee(g);
  return f(o2(g.pk?.mode ?? `peace`, g.pkColor ?? 0), s2(n2.pk ?? 0), { defend: !!g.foes?.includes(e2), war: Et(n2.guild), vuc: !!l2 && !!n2.vt && n2.vt !== l2 });
}
var $ = h(() => ({ msg: null, at: 0 })), Ot = (e2) => {
  $.msg = e2, $.at = v();
};
export { je as $, $e as A, Fe as B, bt as C, q as D, Et as E, Qe as F, Re as G, Ve as H, Be as I, De as J, Me as K, Ie as L, tt as M, He as N, vt as O, Xe as P, N as Q, Ne as R, G as S, St as T, ze as U, I as V, Le as W, M as X, ke as Y, P as Z, nt as _, T as _t, Y as a, Se as at, lt as b, ge as bt, X as c, we as ct, _t as d, me as dt, Ae as et, dt as f, D as ft, wt as g, E as gt, st as h, C as ht, Dt as i, j as it, U as j, ft as k, Z as l, xe as lt, Tt as m, fe as mt, Ot as n, ve as nt, J as o, Te as ot, K as p, de as pt, Oe as q, rt as r, ye as rt, Ct as s, Ce as st, $ as t, Ee as tt, gt as u, O as ut, ct as v, pe as vt, xt as w, W as x, ut as y, he as yt, Pe as z };
