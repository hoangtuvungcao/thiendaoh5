// Thiên Kiếp Lục — src/game/core/map.js
import { r as e } from "./rolldownRuntime.js";
import { $ as t } from "./client.js";
import { u as n } from "./toastNoticeStore.js";
import { m as r, t as i } from "../data/maps.js";
import { I as a, g as o, k as s, t as c, u as l } from "../data/tongVan.js";
import { Rl as u, li as d } from "../data/tinhVuc.js";
import { Mt as f, Nt as p } from "../data/activityDrops.js";
import { _ as m, g as h } from "../network/track.js";
import { n as g, o as _, x as v } from "../data/artIndex.js";
import { _ as y, l as b, v as x } from "./i18nTranslator.js";
import { r as S } from "./gameSessionStore.js";
import { a as C, o as w } from "./phaserSceneBridge.js";
import { h as T } from "../engine/tex.js";
import { t as E } from "./art.v2.js";
import { f as D } from "./windowManagerStore.js";
import { Z as O, rt as k } from "../hud/BossDamageRankingHud.js";
import { t as A } from "../data/vietnameseDisplayNames.js";
import { o as j } from "../data/shared.js";
import { ft as M, ht as N, o as P, st as F, vo as I } from "../network/net.js";
import { n as ee } from "../engine/motion.js";
import { I as te, L as ne, P as re } from "./assets.js";
import { t as ie } from "../engine/phaser.js";
import { t as L } from "../ui/font.js";
import { t as ae } from "../hud/MinimapNpcMarkersHud.js";
import { Q as R, dt as oe, i as z, r as se, rt as B } from "../ui/canvasFlexLayoutNode.js";
import { r as ce } from "../ui/parts.js";
import { v as le } from "../ui/layout.js";
import { C as ue, M as de, S as V, b as fe } from "../ui/pop.js";
import { C as pe } from "../data/cultivationFormulasCatalog.js";
var H = e(ie(), 1), me = (e2) => {
  a[e2] && P(`bossList`, {});
};
function he(e2) {
  if (!e2) return [];
  let t2 = [];
  for (let [n3, r2] of d(e2, S.sect).entries()) {
    let a3 = r2.x + r2.w / 2, o3 = r2.y + r2.h / 2, s2 = i[r2.to] ? A.map(r2.to) : r2.label, c2 = !N(r2), l2 = M(r2.to), u2 = c2 && !l2 && r2.requireQuest ? y(`ui.map.areaQuest`, { quest: A.quest(r2.requireQuest) }) : ``;
    t2.push({ key: `p${n3}`, kind: `portal`, x: a3, y: o3, name: s2, sub: l2 ? y(`ui.map.needLevel`, { level: l2 }) : u2 || (c2 ? y(`ui.map.areaLocked`) : A.mapLevelRange(r2.to)), mark: ``, boss: false, locked: c2, target: { map: e2.id, x: a3, y: o3, label: s2 } });
  }
  for (let n3 of e2.npcs) {
    let r2 = n3.id === `envoy` ? u(n3.id, S.sect) : null, i2 = r2 ? j(`envoy`, S.sect) : A.npc(n3.id);
    t2.push({ key: `n${n3.id}`, kind: `npc`, x: n3.x, y: n3.y, name: i2, sub: r2 ? b(`content.sect.${S.sect}.envoy.title`, r2.title) : A.npcTitle(n3.id), mark: ae(n3.id), boss: false, locked: false, target: { map: e2.id, x: n3.x, y: n3.y, npc: n3.id, label: i2 } });
  }
  let n2 = /* @__PURE__ */ new Set();
  for (let i2 of e2.spawns) {
    let a3 = r[i2.monster], o3 = i2.nv ? `${i2.monster}#${i2.nv}` : i2.monster;
    if (!a3 || n2.has(o3)) continue;
    n2.add(o3);
    let s2 = i2.x + i2.w / 2, c2 = i2.y + i2.h / 2, l2 = i2.nv ? y(`ui.map.nvCamp`, { name: A.monster(i2.monster), k: i2.nv }) : A.monster(i2.monster), u2 = i2.nv ? y(`ui.map.nvTag`, { k: i2.nv, n: k(f(i2.nv, a3.level)) }) : a3.level > 0 ? y(`ui.map.areaLv`, { level: A.level(a3.level) }) : ``;
    t2.push({ key: `m${o3}`, kind: `camp`, mob: i2.monster, x: s2, y: c2, name: l2, sub: u2, mark: ``, boss: !!a3.boss, locked: false, target: { map: e2.id, x: s2, y: c2, label: l2, fight: true, hunt: i2.monster }, ...i2.nv ? { nv: i2.nv, over: (S.power ?? 0) < f(i2.nv, a3.level), easy: !p(S.power ?? 0, i2.nv, a3.level) } : {} });
  }
  let a2 = I.list.find((t3) => t3.map === e2.id && t3.fieldLeader);
  for (let [n3, [i2, o3]] of (a2?.fieldLeader?.up ?? []).entries()) {
    let s2 = A.monster(a2.id), c2 = r[a2.id]?.level ?? 0;
    t2.push({ key: `m${a2.id}~${n3}`, kind: `camp`, mob: a2.id, x: i2, y: o3, name: s2, sub: y(`ui.map.areaLv`, { level: A.level(c2) }), mark: ``, boss: true, locked: false, target: { map: e2.id, x: i2, y: o3, label: s2 }, ends: a2.endsAt });
  }
  let o2 = O();
  if (o2) {
    let n3 = l[o2.tier].cart, r2 = `${A.monster(n3)} «${o2.guild}»`;
    t2.unshift({ key: `tv${o2.gid}`, kind: `camp`, mob: n3, x: o2.x, y: o2.y, name: r2, sub: o2.phase === `rally` ? y(`ui.tongVan.stateRally`) : y(`ui.tongVan.hp`, { pct: Math.round(o2.hp * 100) }), mark: ``, boss: true, locked: false, target: { map: e2.id, x: o2.x, y: o2.y, cart: o2.gid, labelKey: `ui.tongVan.cartLabel` } });
  }
  return t2;
}
var ge = (e2) => e2.filter((e3) => e3.kind === `portal`), _e = (e2) => [...e2.filter((e3) => e3.kind === `npc`)].sort((e3, t2) => Number(!!t2.mark) - Number(!!e3.mark) || e3.name.localeCompare(t2.name)), U = (e2) => e2.boss ? 0 : e2.over ? 2 : e2.easy ? 3 : 1, ve = (e2, t2) => e2.nv && t2.nv ? U(e2) - U(t2) || (U(e2) === 3 ? t2.nv - e2.nv : e2.nv - t2.nv) : 0, ye = (e2) => [...e2.filter((e3) => e3.kind === `camp`)].sort((e3, t2) => ve(e3, t2) || Number(t2.boss) - Number(e3.boss) || (r[e3.mob]?.level ?? 0) - (r[t2.mob]?.level ?? 0) || (e3.nv ?? 0) - (t2.nv ?? 0)), be = (e2) => e2.reduce((e3, t2) => {
  let n2 = t2.ends ? e3.find((e4) => e4.ends && e4.mob === t2.mob) : void 0;
  return n2 ? n2.n++ : e3.push({ ...t2, n: 1 }), e3;
}, []), xe = (e2, t2) => {
  let n2 = C.me;
  return !e2.ends || !n2 ? e2 : t2.filter((t3) => t3.ends && t3.mob === e2.mob).reduce((e3, t3) => Math.hypot(t3.x - n2.x, t3.y - n2.y) < Math.hypot(e3.x - n2.x, e3.y - n2.y) ? t3 : e3);
}, Se = (e2, t2, n2, r2) => [[`all`, y(`ui.kind.all`), e2.length], [`npc`, y(`ui.map.npcs`), t2], [`camp`, y(`ui.map.campsShort`), n2], [`portal`, y(`ui.map.portals`), r2]], Ce = (e2, t2, n2, r2 = false) => {
  if (!e2 || !t2 || !n2) return null;
  let i2 = (r2 ? Math.max : Math.min)(t2 / e2.w, n2 / e2.h);
  return { s: i2, ox: (t2 - e2.w * i2) / 2, oy: (n2 - e2.h * i2) / 2 };
}, W = (e2, t2) => t2 ? t2.pin * X(e2) / 11 : X(e2), G = { portal: `#3f8fe0`, npc: `#2fa866`, quest: `#d99a00`, camp: `#c8503a`, boss: `#e0302e`, ink: `#1d2a48`, route: `#f2a25c`, passed: `#9aa3b5`, zone: `rgba(242, 128, 92, 0.12)`, zoneLine: `rgba(217, 85, 58, 0.75)` }, K = /* @__PURE__ */ new Map(), q = t({ loaded: 0 });
function J(e2, t2 = E.sticker(e2)) {
  let n2 = K.get(e2);
  if (!n2) {
    if (!t2) return;
    n2 = new Image(), n2.crossOrigin = `anonymous`, n2.onload = () => {
      q.loaded++;
    }, n2.src = v(t2), K.set(e2, n2);
  }
  return n2.complete && n2.naturalWidth ? n2 : void 0;
}
var Y = /* @__PURE__ */ new Set(), we = (e2) => {
  if (!_(`area/${e2}`)) return;
  let t2 = g(`area/${e2}`), n2 = m(t2);
  return !n2 && !Y.has(t2) && (Y.add(t2), h(t2).then((e3) => {
    Y.delete(t2), e3 && q.loaded++;
  })), n2 ?? void 0;
}, X = (e2) => e2.kind === `npc` ? 11 : e2.kind === `portal` ? 12 : e2.boss ? 15 : 13, Z = (e2) => e2.nv && e2.boss ? A.monster(e2.mob) : e2.nv ? y(`ui.map.nvTag`, { k: e2.nv, n: k(f(e2.nv, r[e2.mob]?.level)) }) : e2.name, Q = 18, Te = 7;
function $(e2, t2, n2, r2, i2, a2) {
  let o2 = a2?.plateH ?? Q, s2 = a2 ? o2 * 0.5 : Te, c2 = e2.measureText(n2).width + s2 * 2, l2 = r2 - c2 / 2, u2 = i2 - o2 / 2;
  e2.save(), e2.shadowColor = `rgba(29, 42, 72, 0.22)`, e2.shadowBlur = a2 ? 4 : 2, e2.shadowOffsetY = a2 ? 1.5 : 1, e2.fillStyle = a2 ? `#ffffff` : `#fff6dc`, e2.beginPath(), e2.roundRect(l2, u2, c2, o2, o2 / 2), e2.fill(), e2.restore(), a2 || (e2.lineWidth = 1, e2.strokeStyle = `#d8b878`, e2.beginPath(), e2.roundRect(l2 + 0.5, u2 + 0.5, c2 - 1, 17, Q / 2), e2.stroke()), e2.fillStyle = t2.over || t2.boss ? `#b8322a` : t2.nv || t2.mark === `!` || t2.mark === `?` ? `#8a5a00` : t2.kind === `portal` && !a2 ? `#1f5a9e` : G.ink, e2.fillText(n2, r2, i2 + 0.5);
}
function Ee(e2, t2, n2, i2, a2, l2, u2, f2) {
  q.loaded;
  let { s: p2, ox: m2, oy: h2 } = i2;
  e2.clearRect(0, 0, a2, l2), e2.imageSmoothingEnabled = true, e2.imageSmoothingQuality = `high`, e2.drawImage(n2, m2, h2, t2.w * p2, t2.h * p2);
  let _2 = (e3) => m2 + e3 * p2, v2 = (e3) => h2 + e3 * p2, y2 = (e3) => W(e3, f2), b2 = f2 ? 6 : 2, C2 = (e3) => Math.min(a2 - y2(e3) - b2, Math.max(y2(e3) + b2, _2(e3.x))), w2 = (e3) => Math.min(l2 - y2(e3) - b2, Math.max(y2(e3) + b2, v2(e3.y)));
  for (let n3 of t2.spawns) {
    let t3 = !!r[n3.monster]?.boss, i3 = _2(n3.x + n3.w / 2), a3 = v2(n3.y + n3.h / 2), o2 = Math.max(18, Math.max(n3.w, n3.h) * p2 / 2 + 8), s2 = e2.createRadialGradient(i3, a3, 0, i3, a3, o2);
    s2.addColorStop(0, t3 ? `rgba(224, 48, 46, 0.42)` : `rgba(200, 80, 58, 0.3)`), s2.addColorStop(0.65, t3 ? `rgba(224, 48, 46, 0.2)` : `rgba(200, 80, 58, 0.14)`), s2.addColorStop(1, `rgba(200, 80, 58, 0)`), e2.fillStyle = s2, e2.beginPath(), e2.arc(i3, a3, o2, 0, Math.PI * 2), e2.fill();
  }
  let T2 = O(), E2 = T2 && T2.map === t2.id ? s(t2.id) : null;
  if (T2 && E2) {
    e2.save(), e2.lineCap = `round`, e2.lineJoin = `round`, e2.setLineDash([7, 6]), e2.lineWidth = 3, e2.strokeStyle = G.route, e2.beginPath(), E2.pts.forEach(([t4, n4], r3) => r3 ? e2.lineTo(_2(t4), v2(n4)) : e2.moveTo(_2(t4), v2(n4))), e2.stroke(), e2.setLineDash([]), T2.phase === `go` && (e2.fillStyle = G.zone, e2.strokeStyle = G.zoneLine, e2.lineWidth = 1.5, e2.beginPath(), e2.arc(_2(T2.x), v2(T2.y), c.zoneR * p2, 0, Math.PI * 2), e2.fill(), e2.stroke()), e2.font = `900 10px ${L()}`, e2.textAlign = `center`, e2.textBaseline = `middle`, e2.lineJoin = `round`, E2.stations.forEach((t4, n4) => {
      let r3 = o(E2, t4), i4 = _2(r3.x), a3 = v2(r3.y);
      e2.fillStyle = n4 < T2.st ? G.passed : G.route, e2.strokeStyle = G.ink, e2.lineWidth = 2, e2.beginPath(), e2.arc(i4, a3, 7, 0, Math.PI * 2), e2.fill(), e2.stroke(), e2.fillStyle = `#ffffff`, e2.fillText(String(n4 + 1), i4, a3 + 0.5);
    });
    let t3 = o(E2, E2.len), n3 = _2(t3.x), r2 = v2(t3.y), i3 = J(`an-tong-van`);
    e2.fillStyle = `#fff6e0`, e2.strokeStyle = G.ink, e2.lineWidth = 2, e2.beginPath(), e2.arc(n3, r2, 10, 0, Math.PI * 2), e2.fill(), e2.stroke(), i3 && e2.drawImage(i3, n3 - 8, r2 - 8, 16, 16), e2.restore();
  }
  for (let n3 of d(t2, S.sect)) {
    let t3 = _2(n3.x), r2 = v2(n3.y), i3 = Math.max(10, n3.w * p2), a3 = Math.max(10, n3.h * p2);
    e2.save(), e2.shadowColor = `rgba(63, 143, 224, 0.9)`, e2.shadowBlur = 10, e2.fillStyle = `rgba(160, 214, 255, 0.8)`, e2.fillRect(t3, r2, i3, a3), e2.restore();
  }
  let D2 = (t3) => {
    let n3 = C2(t3), r2 = w2(t3), i3 = y2(t3), a3 = !!f2 && t3.kind === `portal` && t3.locked, o2 = a3 ? G.portal : t3.locked ? `#7a869a` : t3.kind === `portal` ? G.portal : t3.kind === `npc` ? G.npc : t3.boss ? G.boss : G.camp, s2 = a3 ? `padlock` : t3.kind === `portal` ? `portal` : t3.kind === `npc` ? `chat-bubble` : t3.boss ? `crowned-skull` : `crossed-swords`;
    e2.save(), e2.shadowColor = `rgba(29, 42, 72, 0.5)`, e2.shadowBlur = 4, e2.shadowOffsetY = 2, e2.fillStyle = `#fff`, e2.beginPath(), e2.arc(n3, r2, i3 + 2, 0, Math.PI * 2), e2.fill(), e2.restore();
    let c2 = t3.kind === `npc` ? t3.target.npc : void 0, l3 = c2 ? ne(c2, S.sect) : ``, u3 = t3.mob ? J(`mob:${t3.mob}`, g(re(t3.mob))) : c2 ? J(`npc:${c2}`, g(l3)) : void 0, d2 = f2 && u3 ? i3 * 0.84 : i3;
    if (e2.fillStyle = f2 && u3 ? `#3a4a6b` : o2, e2.beginPath(), e2.arc(n3, r2, d2, 0, Math.PI * 2), e2.fill(), u3) {
      let i4 = u3.naturalWidth / te(l3), a4 = u3.naturalHeight, o3 = c2 ? Math.min(i4, a4) * 0.58 : Math.min(i4, a4 * 0.9), s3 = c2 ? a4 * 0.03 : 0;
      e2.save(), e2.beginPath(), e2.arc(n3, r2, d2 - 1, 0, Math.PI * 2), e2.clip(), e2.fillStyle = f2 && c2 ? `#eef3f9` : c2 ? `#dff3e8` : t3.boss ? `#ffd9d4` : `#f3e3d0`, e2.fillRect(n3 - d2, r2 - d2, d2 * 2, d2 * 2), e2.drawImage(u3, (i4 - o3) / 2, s3, o3, o3, n3 - d2, r2 - d2, d2 * 2, d2 * 2), e2.restore();
    } else {
      let o3 = J(s2), c3 = f2 && t3.kind === `portal` && !a3 ? 0.9 : 0.72;
      o3 && e2.drawImage(o3, n3 - i3 * c3, r2 - i3 * c3, i3 * c3 * 2, i3 * c3 * 2);
    }
    if (t3.mark === `!` || t3.mark === `?`) {
      let a4 = f2 ? Math.max(7.5, i3 * 0.42) : 7.5;
      e2.fillStyle = G.quest, e2.beginPath(), e2.arc(n3 + i3 * 0.85, r2 - i3 * 0.85, a4, 0, Math.PI * 2), e2.fill(), e2.strokeStyle = `#fff`, e2.lineWidth = 1.5, e2.stroke(), e2.font = `900 ${Math.round(a4 * 1.45)}px ${L()}`, e2.textAlign = `center`, e2.textBaseline = `middle`, e2.fillStyle = `#fff`, e2.fillText(t3.mark, n3 + i3 * 0.85, r2 - i3 * 0.85 + 0.5);
    }
  }, k2 = u2.map((e3) => {
    let t3 = y2(e3) + 2;
    return [C2(e3) - t3, w2(e3) - t3, t3 * 2, t3 * 2];
  }), A2 = (e3) => k2.some((t3) => e3[0] < t3[0] + t3[2] + 3 && e3[0] + e3[2] + 3 > t3[0] && e3[1] < t3[1] + t3[3] + 3 && e3[1] + e3[3] + 3 > t3[1]), j2 = (e3) => e3.kind === `portal` ? 0 : e3.mark === `!` || e3.mark === `?` ? 1 : e3.boss ? 2 : e3.kind === `npc` ? 3 : 4;
  f2?.avoid && k2.push(f2.avoid);
  let M2 = /* @__PURE__ */ new Set(), N2 = f2?.plateH ?? Q, P2 = f2 ? N2 * 0.5 : Te;
  e2.font = `800 ${f2?.font ?? 12}px ${L()}`, e2.textAlign = `center`, e2.textBaseline = `middle`, e2.lineJoin = `round`;
  let F2 = (e3) => !f2 && x.narrow && j2(e3) === 3 && u2.some((t3) => t3 !== e3 && Math.hypot((t3.x - e3.x) * p2, (t3.y - e3.y) * p2) < y2(e3) * 3), I2 = /* @__PURE__ */ new Set();
  for (let t3 of [...u2].sort((e3, t4) => j2(e3) - j2(t4))) {
    if (F2(t3) || I2.has(Z(t3))) continue;
    let n3 = Z(t3), r2 = y2(t3), i3 = e2.measureText(n3).width + P2 * 2, o2 = N2, s2 = C2(t3), c2 = w2(t3), d2 = u2.indexOf(t3), p3 = r2 + 2 + i3 / 2 - 3, m3 = r2 + 2 + o2 / 2 - 3, h3 = f2 ? f2.side ? [[p3, 0], [-p3, 0], [0, m3], [0, -m3]] : [[0, m3], [p3, 0], [-p3, 0], [0, -m3], [i3 / 2 - r2, m3], [r2 - i3 / 2, m3], [i3 / 2 - r2, -m3], [r2 - i3 / 2, -m3]] : [[0, r2 + 13], [0, -(r2 + 13)], [r2 + 6 + i3 / 2, 0], [-(r2 + 6 + i3 / 2), 0], [0, r2 + 32], [0, -(r2 + 32)]];
    for (let [r3, u3] of h3) {
      let p4 = Math.min(a2 - i3 / 2 - 2, Math.max(i3 / 2 + 2, s2 + r3)), m4 = c2 + u3, h4 = [p4 - i3 / 2, m4 - o2 / 2, i3, o2];
      if (!(f2 && r3 && Math.abs(p4 - (s2 + r3)) > 1) && !(h4[1] < 0 || h4[1] + o2 > l2 || (f2 ? k2.some((e3, t4) => t4 !== d2 && h4[0] < e3[0] + e3[2] + 3 && h4[0] + h4[2] + 3 > e3[0] && h4[1] < e3[1] + e3[3] + 3 && h4[1] + h4[3] + 3 > e3[1]) : A2(h4)))) {
        k2.push(h4), M2.add(t3.key), I2.add(n3), $(e2, t3, n3, p4, m4, f2);
        break;
      }
    }
  }
  for (let e3 of u2) D2(e3);
  return Object.assign(M2, { boxes: k2 });
}
function De(e2, t2, n2, r2, i2, a2, o2, s2, c2 = true, l2) {
  let { s: u2, ox: d2, oy: f2 } = t2;
  e2.clearRect(0, 0, n2, r2);
  let p2 = (e3) => d2 + e3 * u2, m2 = (e3) => f2 + e3 * u2, h2 = (e3) => W(e3, l2), g2 = l2 ? 6 : 2, _2 = (e3) => Math.min(n2 - h2(e3) - g2, Math.max(h2(e3) + g2, p2(e3.x))), v2 = (e3) => Math.min(r2 - h2(e3) - g2, Math.max(h2(e3) + g2, m2(e3.y))), b2 = (t3, n3, r3, i3) => {
    e2.fillStyle = r3, e2.beginPath(), e2.arc(p2(t3), m2(n3), i3, 0, Math.PI * 2), e2.fill();
  };
  for (let e3 of C.monsters) b2(e3.x, e3.y, e3.boss ? G.boss : e3.rare ? `#fff27a` : e3.elite ? `#f5a30a` : G.camp, e3.boss || e3.rare ? 3.5 : e3.elite ? 3 : 2);
  for (let e3 of C.players) b2(e3.x, e3.y, `#fff`, e3.mate ? 5 : 4), b2(e3.x, e3.y, e3.mate ? `#1fbf6a` : `#2f6fd6`, e3.mate ? 3.6 : 2.8);
  let x2 = a2 ? i2.find((e3) => e3.key === a2) : void 0;
  if (x2) {
    let t3 = h2(x2), r3 = _2(x2), i3 = v2(x2);
    e2.strokeStyle = `#ffd23a`, e2.lineWidth = 3, e2.beginPath(), e2.arc(r3, i3, t3 + 4, 0, Math.PI * 2), e2.stroke();
    let a3 = x2.kind === `camp` && x2.sub ? `${x2.nv ? A.monster(x2.mob) : x2.name} · ${x2.sub}` : Z(x2), u3 = s2 && c2 ? y(`ui.map.tapAgain`) : ``;
    if (e2.textAlign = `center`, e2.textBaseline = `middle`, e2.lineJoin = `round`, u3) {
      e2.font = `900 13px ${L()}`;
      let o3 = e2.measureText(a3).width;
      e2.font = `800 11px ${L()}`;
      let s3 = e2.measureText(u3).width + 18, c3 = Math.max(o3, s3) + 20, l3 = i3 - t3 - 6 - 7 - 40 > 2, d3 = Math.min(n2 - c3 - 2, Math.max(2, r3 - c3 / 2)), f3 = l3 ? i3 - t3 - 6 - 7 - 40 : i3 + t3 + 6 + 7, p3 = Math.min(d3 + c3 - 14, Math.max(d3 + 14, r3));
      e2.save(), e2.shadowColor = `rgba(29, 42, 72, 0.28)`, e2.shadowBlur = 6, e2.shadowOffsetY = 2, e2.fillStyle = `#ffffff`, e2.beginPath(), e2.roundRect(d3, f3, c3, 40, 10), l3 ? (e2.moveTo(p3 - 7, f3 + 40), e2.lineTo(p3, f3 + 40 + 7), e2.lineTo(p3 + 7, f3 + 40)) : (e2.moveTo(p3 - 7, f3), e2.lineTo(p3, f3 - 7), e2.lineTo(p3 + 7, f3)), e2.fill(), e2.restore();
      let m3 = d3 + c3 / 2;
      e2.font = `900 13px ${L()}`, e2.fillStyle = G.ink, e2.fillText(a3, m3, f3 + 13), e2.font = `800 11px ${L()}`, e2.fillStyle = `#1f5a9e`;
      let h3 = m3 - s3 / 2, g3 = J(`sprint`);
      g3 && e2.drawImage(g3, h3, f3 + 21, 14, 14), e2.textAlign = `left`, e2.fillText(u3, h3 + 18, f3 + 28.5), e2.textAlign = `center`;
    } else if (!o2.has(x2.key)) {
      e2.font = `800 ${l2?.font ?? 12}px ${L()}`;
      let o3 = l2?.plateH ?? Q, s3 = t3 + 4 + o3 / 2, c3 = e2.measureText(a3).width + (l2 ? o3 : 14), u4 = i3 - s3 > o3 / 2 + 2;
      $(e2, x2, a3, Math.min(n2 - c3 / 2 - 2, Math.max(c3 / 2 + 2, r3)), u4 ? i3 - s3 : i3 + s3, l2);
    }
  }
  if (C.dest && C.me && (e2.setLineDash([5, 5]), e2.strokeStyle = `rgba(255, 210, 58, 0.95)`, e2.lineWidth = 2.5, e2.beginPath(), e2.moveTo(p2(C.me.x), m2(C.me.y)), e2.lineTo(p2(C.dest.x), m2(C.dest.y)), e2.stroke(), e2.setLineDash([]), b2(C.dest.x, C.dest.y, `#ffd23a`, 6), e2.strokeStyle = `#7a4a00`, e2.lineWidth = 2, e2.stroke()), C.me && (b2(C.me.x, C.me.y, `rgba(255, 226, 122, 0.45)`, 13), b2(C.me.x, C.me.y, `#ffe27a`, 6.5), e2.strokeStyle = G.ink, e2.lineWidth = 2, e2.stroke(), l2?.me)) {
    e2.font = `800 ${l2.font}px ${L()}`, e2.textAlign = `center`, e2.textBaseline = `middle`;
    let t3 = l2.plateH, i3 = e2.measureText(l2.me).width + t3, a3 = p2(C.me.x), s3 = m2(C.me.y), c3 = 9 + t3 / 2, u3 = 9 + i3 / 2, d3 = [[a3, s3 + c3], [a3, s3 - c3], [a3 + u3, s3], [a3 - u3, s3]].map(([e3, a4]) => [Math.min(n2 - i3 / 2 - 2, Math.max(i3 / 2 + 2, e3)), Math.min(r2 - t3 / 2 - 2, Math.max(t3 / 2 + 2, a4))]), f3 = ([e3, n3]) => (o2.boxes ?? []).reduce((r3, a4) => r3 + Math.max(0, Math.min(e3 + i3 / 2, a4[0] + a4[2]) - Math.max(e3 - i3 / 2, a4[0])) * Math.max(0, Math.min(n3 + t3 / 2, a4[1] + a4[3]) - Math.max(n3 - t3 / 2, a4[1])), 0), [h3, g3] = d3.reduce((e3, t4) => f3(t4) < f3(e3) ? t4 : e3);
    $(e2, { kind: `npc`, mark: `` }, l2.me, h3, g3, l2);
  }
}
function Oe(e2, t2, n2, r2, i2 = 22) {
  if (!t2) return;
  let a2, o2 = i2;
  for (let i3 of e2) {
    let e3 = Math.hypot(t2.ox + i3.x * t2.s - n2, t2.oy + i3.y * t2.s - r2);
    e3 < o2 && (o2 = e3, a2 = i3);
  }
  return a2;
}
var ke = () => {
  D.windows.map = false;
};
function Ae(e2) {
  if (e2.kind === `portal` && e2.locked) {
    n(e2.sub, `info`);
    return;
  }
  F(e2.target), ke();
}
function je(e2, t2, n2, r2) {
  let i2 = (n2 - t2.ox) / t2.s, a2 = (r2 - t2.oy) / t2.s;
  i2 < 0 || a2 < 0 || i2 >= e2.w || a2 >= e2.h || (w.scene?.ctrl.moveTo(i2, a2), ke());
}
var Me = class extends se {
  face;
  bg;
  fg;
  fit = new fe();
  d;
  base = null;
  spots = [];
  named = /* @__PURE__ */ new Set();
  hover = null;
  focus = null;
  n = 0;
  baseSig = ``;
  o;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2, this.face = this.add(new z(e2, { abs: { x: 0, y: 0 } }, `map-well`, { r: B.md, fill: `rgba(255,255,255,0.6)`, inset: [[1, `rgba(20,30,60,0.05)`]] })), this.face.shown = !n2.flat;
    let r2 = (e3, t3, r3, i3) => {
      e3.beginPath(), e3.roundRect(0, 0, r3, i3, n2.flat ? 0 : B.md * t3), e3.clip(), e3.scale(t3, t3);
    };
    this.bg = this.add(new V(e2, { abs: { x: 0, y: 0 } }, (e3, t3, i3, a2) => {
      let o2 = this.geo(), s2 = this.d, c2 = this.base;
      if (!o2 || !s2 || !c2) return;
      let l2 = c2 instanceof HTMLImageElement ? this.fit.get(c2, Math.max(s2.w * o2.s * t3 / c2.width, s2.h * o2.s * t3 / c2.height), () => {
        this.c.active && this.bg.update(`${this.baseSig}|fit:${i3}x${a2}`);
      }) : c2;
      if (!l2) {
        ue.miss = true;
        return;
      }
      r2(e3, t3, i3, a2), this.named = Ee(e3, s2, l2, o2, i3 / t3, a2 / t3, this.spots, n2.look?.()), this.live();
    })), this.fg = this.add(new V(e2, { abs: { x: 0, y: 0 } }, (e3, t3, i3, a2) => {
      let o2 = this.geo();
      o2 && this.d && (r2(e3, t3, i3, a2), De(e3, o2, i3 / t3, a2 / t3, this.spots, this.hover ?? this.focus, this.named, this.o.touch, this.hover !== null, n2.look?.()));
    })), this.c.setInteractive(new H.Geom.Rectangle(0, 0, 1, 1), H.Geom.Rectangle.Contains), n2.touch || (this.c.input.cursor = `crosshair`);
    let i2 = false;
    this.c.on(`pointerdown`, (e3, t3, n3, r3) => {
      this.root.onPointerDown?.(), r3.stopPropagation(), i2 = true;
    }), this.c.on(`pointerup`, (e3, t3, r3) => {
      if (!i2) return;
      i2 = false;
      let a2 = t3 / this.k, o2 = r3 / this.k;
      n2.onTap(n2.pick(a2, o2) ?? null, a2, o2);
    }), this.c.on(`pointerout`, () => {
      i2 = false, !n2.touch && this.hover && (this.hover = null, n2.onHover?.(null), this.live());
    }), n2.touch || this.c.on(`pointermove`, (e3, t3, r3) => {
      let i3 = n2.pick(t3 / this.k, r3 / this.k) ?? null, a2 = i3?.key ?? null;
      a2 !== this.hover && (this.hover = a2, n2.onHover?.(i3), this.c.input && (this.c.input.cursor = a2 ? `pointer` : `crosshair`), this.live());
    });
  }
  geo() {
    return Ce(this.d, this.w, this.h, this.o.cover);
  }
  data(e2, t2, n2, r2) {
    this.d = e2, this.base = t2, this.spots = n2, this.baseSig = r2, this.bg.update(r2), this.live();
  }
  live() {
    this.fg.update(String(++this.n));
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of [this.face, this.bg, this.fg]) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2), this.c.input?.hitArea?.setTo(0, 0, Math.max(1, n2 * this.k), Math.max(1, r2 * this.k));
  }
  destroy() {
    this.fit.destroy(), super.destroy();
  }
}, Ne = class extends V {
  im = null;
  o;
  lock;
  constructor(e2, t2, n2) {
    super(e2, { w: n2.size, h: n2.size, ...t2 }, (e3, t3, n3) => {
      let r2 = this.o, i2 = r2.sel ? r2.glow ? 1.12 : 1.08 : 1, a2 = n3 / 2, o2 = n3 / 2 * i2, s2 = (t4, n4 = 0) => {
        e3.beginPath(), e3.arc(a2, a2 + n4, Math.max(0, t4), 0, Math.PI * 2);
      };
      if (r2.sel && r2.glow) {
        let n4 = e3.createRadialGradient(a2, a2, o2, a2, a2, o2 + 18 * t3);
        n4.addColorStop(0, `rgba(255, 210, 80, 0.95)`), n4.addColorStop(0.6, `rgba(255, 218, 100, 0.6)`), n4.addColorStop(1, `rgba(255, 228, 130, 0)`), e3.fillStyle = n4, s2(o2 + 18 * t3), e3.fill(), e3.fillStyle = `#ffe9a8`, s2(o2 + 2.5 * t3), e3.fill();
      } else r2.sel || r2.here ? pe(e3, a2, a2, o2, t3) : (e3.fillStyle = oe(0.3), s2(o2 + t3, 3 * t3), e3.fill(), e3.fillStyle = R.navy800, s2(o2 + t3), e3.fill());
      e3.fillStyle = `#ffffff`, s2(o2), e3.fill();
      let c2 = o2 - 2 * t3;
      e3.save(), s2(c2), e3.clip(), e3.fillStyle = R.sky200, e3.fillRect(a2 - c2, a2 - c2, c2 * 2, c2 * 2);
      let l2 = this.im;
      if (l2) {
        let n4 = Math.max(c2 * 2 / l2.width, c2 * 2 / l2.height), i3 = l2.width * n4, o3 = l2.height * n4;
        if (r2.seen) e3.drawImage(l2, a2 - i3 / 2, a2 - o3 / 2, i3, o3);
        else {
          let n5 = Math.max(2, Math.round(c2 * 2)), r3 = document.createElement(`canvas`);
          r3.width = r3.height = Math.max(2, Math.round(n5 / (1.5 * t3 + 1)));
          let s3 = r3.getContext(`2d`);
          s3.drawImage(l2, (r3.width - i3 / (n5 / r3.width)) / 2, (r3.height - o3 / (n5 / r3.width)) / 2, i3 / (n5 / r3.width), o3 / (n5 / r3.width)), s3.globalCompositeOperation = `saturation`, s3.fillStyle = `#808080`, s3.fillRect(0, 0, r3.width, r3.height), s3.globalCompositeOperation = `source-atop`, s3.fillStyle = `rgba(0,0,0,0.1)`, s3.fillRect(0, 0, r3.width, r3.height), e3.save(), e3.imageSmoothingQuality = `high`, e3.drawImage(r3, a2 - c2, a2 - c2, c2 * 2, c2 * 2), e3.restore();
        }
      }
      if (!r2.seen) {
        let t4 = a2 - c2 + c2 * 2 * 0.35, n4 = e3.createRadialGradient(t4, t4, 0, t4, t4, c2 * 2 * 0.92);
        n4.addColorStop(0, `rgba(255,255,255,0.75)`), n4.addColorStop(0.6, `rgba(212,222,240,0.55)`), n4.addColorStop(1, `rgba(111,136,184,0.6)`), e3.fillStyle = n4, e3.fillRect(a2 - c2, a2 - c2, c2 * 2, c2 * 2);
      }
      e3.restore();
    }, n2.glow ? 24 : 8), this.o = n2, this.lock = this.add(new ce(e2, n2.lock ?? le(16), `padlock`, n2.lock ? void 0 : `#ffffff`)), this.lock.shown = !n2.seen, n2.art && T(n2.art, (e3) => {
      this.c.active && (this.im = e3, this.update(this.medalSig()));
    }), this.update(this.medalSig());
  }
  medalSig() {
    let e2 = this.o;
    return `${!!this.im}|${e2.seen}|${!!e2.sel}|${!!e2.here}`;
  }
  set(e2) {
    this.o = { ...this.o, ...e2 }, this.update(this.medalSig());
  }
  arrange(e2, t2, n2, r2) {
    this.lock.measure();
    let i2 = this.lock.mw;
    this.lock.lay.abs = { x: (n2 - i2) / 2, y: (r2 - i2) / 2 }, super.arrange(e2, t2, n2, r2);
  }
}, Pe = { "": { fill: `#ffffff`, ink: R.ink900 }, gold: { fill: R.gold100, ink: R.gold900 }, dim: { fill: `rgba(244, 247, 253, 0.8)`, ink: R.ink500 } }, Fe = class extends z {
  constructor(e2, t2, n2, r2 = ``, i2, a2) {
    let o2 = Pe[r2];
    super(e2, { dir: `row`, align: `center`, justify: `center`, pad: i2 ? [2, 6, 3, 6] : [2, 9, 3, 9], ...i2 ? { maxW: i2 } : {}, ...t2 }, `nameplate-${r2}`, { r: B.sm, fill: o2.fill, drop: [[2, 0, oe(0.25)]] });
    let s2 = a2 ?? e2.fs(`xs`), c2 = this.add(new de(e2, { shrink: 1 }, { px: s2, weight: 800, color: o2.ink, align: `center` }, i2 ? 1.15 : 1.3, 0, n2));
    i2 && c2.setWrap(i2 - 12);
  }
};
function Ie(e2, t2) {
  if (ee()) return;
  let n2 = e2.k, r2 = Math.ceil((t2 + 12) * n2), i2 = `ui:ping@${r2}`, a2 = e2.scene;
  if (!a2.textures.exists(i2)) {
    let e3 = a2.textures.createCanvas(i2, r2 + 4, r2 + 4), t3 = e3.context;
    t3.strokeStyle = R.gold400, t3.lineWidth = 3 * n2, t3.beginPath(), t3.arc((r2 + 4) / 2, (r2 + 4) / 2, r2 / 2 - 1.5 * n2, 0, Math.PI * 2), t3.stroke(), e3.refresh();
  }
  let o2 = a2.add.image(Math.round(t2 / 2 * n2), Math.round(t2 / 2 * n2), i2).setOrigin(0.5);
  e2.c.add(o2), a2.tweens.add({ targets: o2, scale: { from: 0.85, to: 1.6 }, alpha: { from: 1, to: 0 }, duration: 1600, ease: `Quad.easeOut`, repeat: 2, onComplete: () => o2.destroy() });
}
export { Oe as _, G as a, he as c, ye as d, Ae as f, ge as g, _e as h, Ie as i, me as l, xe as m, Ne as n, q as o, Se as p, Fe as r, we as s, Me as t, be as u, je as v };
