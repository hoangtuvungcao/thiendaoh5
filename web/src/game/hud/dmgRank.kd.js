// Thiên Kiếp Lục — src/game/hud/dmgRank.kd.js
import "../core/client.kd.js";
import { wt as e } from "../data/nguyenThan.kd.js";
import { n as t } from "../engine/geometry.kd.js";
import { m as n, t as r } from "../data/maps.kd.js";
import { Dt as i, Ft as a, Mt as o, N as s, jl as c, q as l, t as u } from "../data/tongVan.kd.js";
import { $r as d, D as ee, Yr as te, o as f, r as ne } from "../data/tinhVuc.kd.js";
import "../data/thiDau.kd.js";
import { G as re } from "../data/hoangLang.kd.js";
import { I as p, s as ie } from "../ui/lines.kd.js";
import { S as m, _ as h, d as ae } from "../core/t.kd.js";
import { l as g, r as _, s as oe, t as v, u as y } from "../core/session.js";
import { a as b } from "../screens/gate.kd.js";
import { t as x } from "./lines.kd.js";
import { o as S, y as C } from "./social.kd.js";
import { f as se, p as ce } from "../core/windows.kd.js";
import { t as le } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { a as w } from "../core/indexClient.kd.js";
var T = g(() => ({ msg: null, hold: { tags: [] }, result: null })), E = 0;
function ue(e2) {
  let t2 = T.msg;
  T.msg = e2, e2.last?.mine && e2.last.id !== E && (t2?.room || t2?.phase === `live`) && e2.phase !== `live` && (T.result = e2.last), e2.last && (E = e2.last.id), A();
}
var de = (e2) => {
  T.hold = e2;
}, D = () => o(v.mapId), fe = (e2) => D() && !!e2 && e2 !== (C.guild?.name ?? ``), pe = (e2) => e2 ? T.hold.tags.find((t2) => t2.guild === e2) : void 0, me = (e2) => !!e2 && T.hold.lord === e2, O = (e2) => e2 === 0 ? `npc` : e2 === C.guild?.id ? `ally` : `foe`;
function he(e2, t2) {
  if (e2.kind === `pillar`) {
    let n2 = O(e2.owner);
    return `mob/${t2}${n2 === `npc` ? `` : `-${n2}`}`;
  }
  return e2.kind === `flag` ? `mob/siegeFlag${O(e2.owner) === `foe` ? `-foe` : ``}` : e2.kind === `gate` ? `mob/siegeGate${ge(e2.key) ? `-side` : ``}${e2.hp < 0.5 ? `-crack` : ``}` : `mob/${t2}`;
}
function ge(e2) {
  let t2 = r[v.mapId]?.siege?.gates.find((t3) => t3.key === e2);
  return !t2 || t2.block.w >= t2.block.h ? null : t2.x > r[v.mapId].siege.keep[0] ? `e` : `w`;
}
var k = null;
oe(() => {
  E = 0, k = null;
});
function _e(e2) {
  if (!o(e2)) return te(e2);
  if (k?.id !== e2) {
    let t2 = te(e2);
    k = { id: e2, base: t2, map: i(t2) }, A();
  }
  return k.map;
}
function A() {
  if (!k || k.id !== v.mapId) return;
  let e2 = r[k.id]?.siege, t2 = T.msg?.room;
  if (e2) for (let n2 of e2.gates) {
    let e3 = t2?.structs.find((e4) => e4.kind === `gate` && e4.key === n2.key);
    a(k.map, k.base, n2.block, !e3 || e3.hp > 0 && !e3.open);
  }
}
var j = /* @__PURE__ */ new Map();
function ve(e2) {
  if (Math.abs(e2) < 1e4) return ae(e2);
  let t2 = j.get(m.locale);
  return t2 || j.set(m.locale, t2 = new Intl.NumberFormat(m.locale, { notation: `compact`, maximumFractionDigits: 1 })), t2.format(e2);
}
function ye(e2) {
  let t2 = j.get(m.locale);
  return t2 || j.set(m.locale, t2 = new Intl.NumberFormat(m.locale, { notation: `compact`, maximumFractionDigits: 1 })), t2.format(e2);
}
var M = /* @__PURE__ */ new Map();
function be(e2) {
  if (e2 < 1e3) return String(e2);
  let t2 = M.get(m.locale);
  t2 || M.set(m.locale, t2 = [0, 1].map((e3) => new Intl.NumberFormat(m.locale, { notation: `compact`, maximumFractionDigits: e3 })));
  let n2 = e2 / 10 ** (3 * Math.floor(Math.log10(e2) / 3));
  return t2[n2 >= 10 ? 0 : 1].format(e2).replace(/\s/g, ``);
}
var N = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2));
  return `${Math.floor(t2 / 3600)}:${String(Math.floor(t2 % 3600 / 60)).padStart(2, `0`)}:${String(t2 % 60).padStart(2, `0`)}`;
}, xe = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2));
  return t2 >= 3600 ? N(t2) : `${Math.floor(t2 / 60)}:${String(t2 % 60).padStart(2, `0`)}`;
}, Se = (e2, t2) => Math.max(0, Math.ceil((e2 - t2) / 1e3)), Ce = re, we = (e2) => e2.toLocaleString(m.locale, { maximumFractionDigits: 1 }), Te = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1), P = g(() => ({ list: { runs: [] }, listAt: 0, hud: null, hudAt: 0, result: null, resultAt: 0 })), Ee = (e2) => {
  P.list = e2, P.listAt = Date.now();
}, De = (e2) => {
  P.hud = e2, P.hudAt = y();
}, Oe = (e2) => {
  P.result = e2, P.resultAt = y();
}, ke = () => {
  let e2 = P.result;
  return e2 && w.sec - P.resultAt < (e2.mine ? 6e4 : 2e4) ? e2 : null;
}, F = () => P.hud && w.sec - P.hudAt < 8e3 ? P.hud : null, Ae = () => {
  let e2 = F();
  return e2 && C.guild && e2.gid === C.guild.id ? e2 : null;
}, I = () => {
  let e2 = F();
  return e2 && e2.map === v.mapId && x.line <= 1 ? e2 : null;
}, L = (e2, n2) => {
  let r2 = I();
  return !!r2 && !!e2 && r2.phase === `go` && !s(n2, r2.map) && t(e2, r2) <= u.zoneR;
};
function je(e2) {
  let t2 = F();
  if (t2 && t2.gid === e2) return { map: t2.map, x: t2.x, y: t2.y };
  let n2 = P.list.runs.find((t3) => t3.gid === e2);
  return n2 ? { map: n2.map, x: n2.x, y: n2.y } : null;
}
var R = g(() => ({ msg: null, end: null, seen: 0, hall: null, mem: null, memTotal: 0, rank: null })), Me = (e2) => {
  R.msg = e2;
}, Ne = (e2) => {
  R.end = e2;
};
function Pe(e2) {
  if (R.hall = e2, e2.rows) {
    if (e2.tab === `mem`) {
      let t2 = e2.page > 0 ? R.mem ?? [] : [], n2 = new Set(t2.map((e3) => e3.aid));
      R.mem = [...t2, ...e2.rows.filter((e3) => !n2.has(e3.aid))], R.memTotal = e2.total ?? R.mem.length;
    } else e2.tab === `rank` && (R.rank = e2.rows);
  }
}
var Fe = (e2) => {
  e2 && (ce.tinhVucTab = e2), se(`tinhVuc`, true);
}, Ie = (e2) => h(`ui.vuc.${e2}`), Le = (e2) => f.tag ? h(`ui.vucTag.${e2}`) : ``, Re = (e2) => ne[e2].color, ze = () => _.tinhVuc?.v, Be = () => f.on, Ve = (e2 = v.mapId) => !!r[e2]?.war, He = `#DA251D`, Ue = `#FFDD00`, We = `#BC002D`, Ge = `#CD2E3A`, Ke = `#0047A0`, qe = `#A51931`, Je = `#2D2A4A`, Ye = `#CE1126`, z = `#FFFFFF`, Xe = `#f4c430`, B = `#c8261c`;
function Ze(e2, t2, n2, r2) {
  e2.beginPath();
  for (let i2 = 0; i2 < 10; i2++) {
    let a2 = -Math.PI / 2 + i2 * Math.PI / 5, o2 = i2 % 2 ? r2 * 0.382 : r2;
    e2.lineTo(t2 + o2 * Math.cos(a2), n2 + o2 * Math.sin(a2));
  }
  e2.closePath(), e2.fill();
}
function V(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.translate(t2, n2), e2.rotate(r2), e2.fillStyle = `#000`;
  let o2 = i2, s2 = i2 * 0.16, c2 = i2 * 0.1;
  a2.forEach((t3, n3) => {
    let r3 = (n3 - 1) * (s2 + c2) - s2 / 2;
    t3 ? (e2.fillRect(-o2 / 2, r3, o2 * 0.45, s2), e2.fillRect(o2 * 0.05, r3, o2 * 0.45, s2)) : e2.fillRect(-o2 / 2, r3, o2, s2);
  }), e2.restore();
}
function Qe(e2, t2, n2, r2, i2, a2) {
  let o2 = Math.min(i2, a2) * 0.12;
  e2.save(), e2.beginPath(), e2.roundRect(n2, r2, i2, a2, o2), e2.clip();
  let s2 = n2 + i2 / 2, c2 = r2 + a2 / 2;
  switch (t2) {
    case `daoQuang`:
      e2.fillStyle = He, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = Ue, Ze(e2, s2, c2 + a2 * 0.02, a2 * 0.32);
      break;
    case `thienTuyen`:
      e2.fillStyle = z, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = We, e2.beginPath(), e2.arc(s2, c2, a2 * 0.3, 0, Math.PI * 2), e2.fill();
      break;
    case `khaiDuong`: {
      e2.fillStyle = z, e2.fillRect(n2, r2, i2, a2);
      let t3 = a2 * 0.25, o3 = Math.atan2(2, 3);
      e2.save(), e2.translate(s2, c2), e2.rotate(o3), e2.fillStyle = Ke, e2.beginPath(), e2.arc(0, 0, t3, 0, Math.PI * 2), e2.fill(), e2.fillStyle = Ge, e2.beginPath(), e2.arc(0, 0, t3, Math.PI, 0), e2.fill(), e2.beginPath(), e2.arc(-t3 / 2, 0, t3 / 2, 0, Math.PI * 2), e2.fill(), e2.fillStyle = Ke, e2.beginPath(), e2.arc(t3 / 2, 0, t3 / 2, 0, Math.PI * 2), e2.fill(), e2.restore();
      let l2 = a2 * 0.43, u2 = a2 * 0.2;
      V(e2, s2 - l2 * Math.cos(o3) * 1.25, c2 - l2 * Math.sin(o3) * 1.25, -Math.PI / 2 + o3, u2, [false, false, false]), V(e2, s2 + l2 * Math.cos(o3) * 1.25, c2 + l2 * Math.sin(o3) * 1.25, -Math.PI / 2 + o3, u2, [true, true, true]), V(e2, s2 + l2 * Math.cos(o3) * 1.25, c2 - l2 * Math.sin(o3) * 1.25, Math.PI / 2 - o3, u2, [true, false, true]), V(e2, s2 - l2 * Math.cos(o3) * 1.25, c2 + l2 * Math.sin(o3) * 1.25, Math.PI / 2 - o3, u2, [false, true, false]);
      break;
    }
    case `thienQuyen`: {
      let t3 = a2 / 6, o3 = [[qe, 1], [z, 1], [Je, 2], [z, 1], [qe, 1]], s3 = r2;
      for (let [r3, a3] of o3) e2.fillStyle = r3, e2.fillRect(n2, s3, i2, t3 * a3 + 0.5), s3 += t3 * a3;
      break;
    }
    case `thienKhu`:
      e2.fillStyle = z, e2.fillRect(n2, r2, i2, a2), e2.fillStyle = Ye, e2.fillRect(n2, r2, i2, a2 / 2);
      break;
    case `ngocHanh`: {
      e2.fillStyle = Xe, e2.fillRect(n2, r2, i2, a2);
      let t3 = Math.max(1, a2 * 0.06), o3 = s2 - a2 * 0.4, l2 = c2 - a2 * 0.4, u2 = a2 * 0.4;
      e2.strokeStyle = B, e2.lineWidth = t3, e2.beginPath(), e2.roundRect(o3, l2, a2 * 0.8, a2 * 0.8, a2 * 0.08), e2.stroke(), e2.lineCap = `round`, e2.lineWidth = Math.max(1.2, a2 * 0.12), e2.beginPath(), e2.moveTo(s2 - u2 * 0.62, c2 + u2 * 0.55), e2.bezierCurveTo(s2 - u2 * 1.05, c2 - u2 * 0.15, s2 + u2 * 0.05, c2 + u2 * 0.35, s2 - u2 * 0.05, c2 - u2 * 0.15), e2.bezierCurveTo(s2 - u2 * 0.12, c2 - u2 * 0.55, s2 + u2 * 0.35, c2 - u2 * 0.62, s2 + u2 * 0.42, c2 - u2 * 0.32), e2.stroke(), e2.fillStyle = B, e2.beginPath(), e2.arc(s2 + u2 * 0.46, c2 - u2 * 0.3, a2 * 0.1, 0, Math.PI * 2), e2.fill(), e2.beginPath(), e2.moveTo(s2 + u2 * 0.4, c2 - u2 * 0.45), e2.lineTo(s2 + u2 * 0.3, c2 - u2 * 0.72), e2.lineTo(s2 + u2 * 0.55, c2 - u2 * 0.5), e2.fill(), e2.fillStyle = Xe, e2.beginPath(), e2.arc(s2 + u2 * 0.5, c2 - u2 * 0.32, Math.max(0.6, a2 * 0.025), 0, Math.PI * 2), e2.fill(), e2.fillStyle = B;
      for (let [t4, n3, r3] of [[-0.62, 0.05, -2.2], [-0.38, -0.05, -1.4], [0.02, -0.42, -1.9]]) {
        let i3 = s2 + u2 * t4, o4 = c2 + u2 * n3, l3 = a2 * 0.13;
        e2.beginPath(), e2.moveTo(i3 - Math.cos(r3 + 1.2) * l3 * 0.4, o4 - Math.sin(r3 + 1.2) * l3 * 0.4), e2.lineTo(i3 + Math.cos(r3) * l3, o4 + Math.sin(r3) * l3), e2.lineTo(i3 + Math.cos(r3 + 1.2) * l3 * 0.4, o4 + Math.sin(r3 + 1.2) * l3 * 0.4), e2.fill();
      }
      e2.strokeStyle = B, e2.lineWidth = Math.max(0.8, a2 * 0.04), e2.beginPath(), e2.moveTo(s2 + u2 * 0.62, c2 - u2 * 0.24), e2.quadraticCurveTo(s2 + u2 * 0.85, c2 - u2 * 0.1, s2 + u2 * 0.72, c2 + u2 * 0.12), e2.stroke(), e2.strokeStyle = B, e2.lineWidth = Math.max(1, a2 * 0.06), e2.beginPath(), e2.arc(s2 + u2 * 0.42, c2 + u2 * 0.45, a2 * 0.09, Math.PI, Math.PI * 2.6), e2.stroke(), e2.beginPath(), e2.arc(s2 + u2 * 0.15, c2 + u2 * 0.52, a2 * 0.07, Math.PI * 1.1, Math.PI * 2.5), e2.stroke();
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
var $e = (e2) => `vflag/${e2}`;
function et(e2, t2) {
  let n2 = $e(t2);
  if (e2.exists(n2)) return n2;
  let r2 = document.createElement(`canvas`);
  r2.width = 60, r2.height = 40;
  let i2 = r2.getContext(`2d`);
  return i2 && Qe(i2, t2, 0, 0, 60, 40), e2.addCanvas(n2, r2), n2;
}
var H = g(() => ({ msg: null })), tt = (e2) => {
  H.msg = e2;
}, nt = () => !!H.msg && w.now >= H.msg.startsAt, rt = (e2) => e2 === `dienVoTruong` ? H.msg : null, U = g(() => ({ msg: null })), it = (e2) => {
  U.msg = e2;
}, at = 4e3, ot = 4, W = g(() => ({ rows: [] })), st = 0, ct = (e2) => e2 === 1 || e2 === 2;
function lt(e2, t2 = Date.now()) {
  let n2 = W.rows.filter((e3) => t2 - e3.at < at), r2 = e2.a.n ? n2.find((t3) => t3.k === `kill` && t3.a.n === e2.a.n && ct(t3.r) === ct(e2.r)) : void 0;
  if (r2 && e2.k === `kill`) {
    r2.b = e2.b, r2.r = e2.r, r2.n++, r2.at = t2, W.rows = n2;
    return;
  }
  let i2 = r2 && (e2.k === `streak` || e2.k === `shutdown` || e2.k === `leadSlain`) ? r2 : void 0;
  W.rows = [{ ...e2, key: ++st, n: 1, at: t2 }, ...n2.filter((e3) => e3 !== i2)].slice(0, ot);
}
var ut = (e2) => {
  let t2 = U.msg?.vuc?.sides[e2];
  return t2 ? h(`ui.vuc.${t2}`) : le.faction(e2);
}, dt = () => !!U.msg?.vuc, ft = (e2, t2) => e2.vuc ? e2.vuc.heads[t2] : e2.scores[t2], pt = (e2) => e2 === `chienTruong` && b.xinfo.home ? h(`ui.xwar.title`) : le.map(e2), mt = () => !!U.msg && !U.msg.vuc && !!b.xinfo.home, ht = (t2) => t2 ? e[t2]?.faction : void 0, G = () => U.msg?.side ?? ht(_.sect), gt = (e2) => e2.ws === 1 ? `chinh` : e2.ws === 2 ? `ta` : ht(e2.sect), K = () => !!r[v.mapId]?.war && U.msg?.phase === `live`, _t = (e2, n2) => {
  let i2 = r[v.mapId]?.war?.bases;
  return !!i2 && (n2 ? [n2] : [`chinh`, `ta`]).some((n3) => t(e2, i2[n3]) <= i2[n3].r);
}, vt = (e2) => K() && _t(e2, G()), yt = (e2) => {
  let t2 = gt(e2);
  return K() && !!t2 && t2 !== G();
}, bt = (e2) => {
  let t2 = n[e2]?.warSide;
  return t2 ? t2 === G() ? `ally` : `foe` : void 0;
}, xt = { warKyThien: `thien`, warKyDia: `dia`, warKyNhan: `nhan`, tvNhanThien: `thien`, tvNhanDia: `dia`, tvNhanNhan: `nhan` }, St = (e2) => {
  let t2 = xt[e2];
  return t2 ? U.msg?.flags?.find((e3) => e3.key === t2) ?? { key: t2, owner: null, hp: 1 } : void 0;
}, Ct = (e2) => e2.owner ? e2.owner === G() ? `ally` : `foe` : `npc`, wt = (e2, t2) => {
  let r2 = Ct(t2);
  return `mob/${n[e2]?.art ?? e2}${r2 === `npc` ? `` : `-${r2}`}`;
}, q = () => !!r[v.mapId]?.contest, J = (e2) => q() && !!e2 && e2 !== (C.guild?.name ?? ``), Y = () => !!b.xinfo.line && x.line > 0 && ie(r[v.mapId]), X = () => Y() ? `party` : r[v.mapId]?.pkMode ?? (v.instance ? void 0 : l(v.mapId, x.line, y())), Z = () => !!X(), Tt = (e2, t2 = S(_.name), n2 = Z()) => n2 && e2.name !== _.name && !t2.has(e2.name) && e2.name !== _.partner && (!e2.guild || e2.guild !== (C.guild?.name ?? ``)), Et = () => !!H.msg || v.mapId === `dienVoTruong` || !!r[v.mapId]?.duel || K() || Z() || D() || q(), Dt = () => {
  let e2 = r[v.mapId];
  return !!e2 && !e2.safe && (!e2.peace || Y()) && !e2.war && (!v.instance || !!e2.pkMode);
}, Ot = (e2) => {
  let t2 = y();
  return !!e2 && !!C.guild?.wars.some((n2) => n2.enemy === e2 && c(n2, t2));
}, Q = 3.5;
function kt(e2, n2, i2, a2 = S(_.name)) {
  if (n2.hp <= 0 || n2.name === _.name) return false;
  let o2 = (e3, t2 = 0) => ({ name: _.name ?? ``, level: d(_), mode: e3, color: t2, guild: C.guild?.name ?? ``, party: a2.size ? `p` : void 0, partner: _.partner || void 0 }), s2 = (e3 = 0) => ({ name: n2.name, level: d(n2), mode: `peace`, color: e3, guild: n2.guild, party: a2.has(n2.name) ? `p` : void 0 });
  if (H.msg) return n2.name === H.msg.foe && nt();
  if (r[v.mapId]?.duel) return true;
  if (K()) return yt(n2) && !_t(n2);
  let c2 = X();
  if (c2) {
    let e3 = r[v.mapId], a3 = { x: e3.spawn[0], y: e3.spawn[1] }, l3 = e3.id === `tranMon` || e3.hoangLang || e3.outland || Y() ? 6 : 0;
    return !i2 || l3 > 0 && (t(a3, i2) <= l3 || t(a3, n2) <= l3) || e3.npcs.some((e4) => t(e4, i2) <= Q || t(e4, n2) <= Q) ? false : p(o2(c2), s2(), { defend: false, war: false });
  }
  if (D()) {
    let e3 = r[v.mapId].siege, o3 = (n3) => t(n3, { x: e3.keep[0], y: e3.keep[1] }) <= 3.5 || e3.camps.some(([e4, r2]) => t(n3, { x: e4, y: r2 }) <= 3.5);
    return !i2 || o3(i2) || o3(n2) ? false : fe(n2.guild) && !a2.has(n2.name);
  }
  if (q()) {
    let e3 = r[v.mapId], o3 = { x: e3.spawn[0], y: e3.spawn[1] };
    return !i2 || t(o3, i2) <= 6 || t(o3, n2) <= 6 ? false : J(n2.guild) && !a2.has(n2.name);
  }
  if (!Dt() || !i2 || r[v.mapId].npcs.some((e3) => t(e3, i2) <= Q || t(e3, n2) <= Q)) return false;
  if (L(i2, d(_)) && L(n2, d(n2))) return p(o2(`guild`), s2(), { defend: false, war: false });
  let l2 = ee(_);
  return p(o2(_.pk?.mode ?? `peace`, _.pkColor ?? 0), s2(n2.pk ?? 0), { defend: !!_.foes?.includes(e2), war: Ot(n2.guild), vuc: !!l2 && !!n2.vt && n2.vt !== l2 });
}
var $ = g(() => ({ msg: null, at: 0 })), At = (e2) => {
  $.msg = e2, $.at = y();
};
export { Ae as $, tt as A, Pe as B, St as C, K as D, Ot as E, et as F, Le as G, Be as H, ze as I, Ee as J, je as K, Fe as L, rt as M, Ve as N, bt as O, Qe as P, F as Q, Me as R, W as S, wt as T, Re as U, R as V, Ie as W, P as X, Oe as Y, I as Z, it as _, D as _t, J as a, xe as at, dt as b, _e as bt, X as c, Ce as ct, yt as d, me as dt, ke as et, pt as f, O as ft, Et as g, fe as gt, lt as h, T as ht, kt as i, N as it, H as j, mt as k, Z as l, be as lt, Dt as m, de as mt, At as n, ve as nt, q as o, we as ot, G as p, ue as pt, De as q, at as r, ye as rt, Tt as s, Se as st, $ as t, Te as tt, vt as u, ge as ut, ut as v, pe as vt, Ct as w, U as x, ft as y, he as yt, Ne as z };
