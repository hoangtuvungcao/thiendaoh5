// Thiên Kiếp Lục — src/game/windows/Invites.js
import { G as e, q as t } from "../core/client.js";
import { h as n } from "../core/toastNoticeStore.js";
import { Bi as r } from "../data/tinhVuc.js";
import { _ as i, v as a } from "../core/i18nTranslator.js";
import { l as o, u as s } from "../core/gameSessionStore.js";
import { a as c } from "../core/phaserSceneBridge.js";
import { t as l, y as u } from "../hud/social.js";
import { t as ee } from "../data/vietnameseDisplayNames.js";
import { u as te } from "../data/shared.js";
import { a as d } from "../core/indexClient.js";
import { o as f, s as p } from "../network/net.js";
import { n as ne } from "../engine/motion.js";
import { r as re } from "../hud/PartyAndTargetFramesHud.js";
import { Q as m, dt as h, i as ie, n as g, r as _, rt as v, tt as y, z as ae } from "../ui/canvasFlexLayoutNode.js";
import { r as b } from "../ui/parts.js";
import { I as oe, M as se, _ as x, j as ce, v as le } from "../ui/layout.js";
import { M as S, N as ue, d as de, x as fe } from "../ui/pop.js";
import { t as pe } from "../ui/portrait.js";
import { F as me, b as he, j as ge, t as C } from "../ui/canvasButtonsAndInputs.js";
import { z as _e } from "../ui/window.js";
import { t as w } from "../hud/SkillShortcutBarHud.js";
import { t as ve } from "../core/ornament.js";
import { t as ye } from "../core/ringed.js";
var be = { party: `three-friends`, guild: `pagoda`, friend: `heart-plus`, apply: `three-friends`, partner: `yin-yang`, mentor: `open-book`, summon: `footprint`, spar: `crossed-swords`, trade: `swap-bag` }, T = 3e4, E = o(() => ({ open: false, at: 0 })), xe = () => {
  let e2 = u.invites;
  return e2[Math.min(E.at, e2.length - 1)];
}, Se = () => u.invites.reduce((e2, t2) => !e2 || t2.expires < e2.expires ? t2 : e2, void 0), Ce = (e2) => e2 ? Math.max(0, Math.min(1, (e2.expires - d.sec - 1e3) / (e2.kind === `summon` ? r : T))) : 0;
function we(e2) {
  let t2 = u.invites.length;
  t2 && (E.at = (Math.min(E.at, t2 - 1) + e2 + t2) % t2);
}
function Te(e2, t2) {
  if (e2.kind === `summon`) {
    t2 && e2.expires > s() && u.party?.leader === e2.from && u.party.summon && u.invites.some((t3) => t3.kind === `summon` && t3.from === e2.from && t3.expires === e2.expires) ? (p(), l(e2.kind, e2.from)) : t2 || (E.open = false);
    return;
  }
  (e2.kind !== `friend` || t2) && f(`inviteReply`, { kind: e2.kind, from: e2.from, accept: t2 }), l(e2.kind, e2.from);
}
function Ee(e2) {
  let t2 = c.near.find((t3) => t3.name === e2);
  if (t2) return { sect: t2.sect, gender: t2.look?.split(`|`)[0] === `nu` ? `nu` : `nam`, realm: t2.realm, layer: t2.layer };
  let n2 = u.party?.members.find((t3) => t3.name === e2) ?? u.friends?.find((t3) => t3.name === e2);
  return n2 ? { sect: n2.sect, gender: n2.gender ?? `nam`, realm: n2.realm, layer: n2.layer } : null;
}
function De() {
  return e(() => {
    t(() => {
      for (let e2 of u.invites) d.sec >= e2.expires && l(e2.kind, e2.from);
    }), t(() => {
      let e2 = u.invites.length;
      e2 ? E.at >= e2 && (E.at = e2 - 1) : (E.open = false, E.at = 0);
    });
  });
}
var Oe = { r: v.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [0.72, m.sky300], [1, m.sky300]] }, drop: [[3, 0, h(0.3)]] }, ke = { r: v.pill, border: [2, `#ffffff`], fill: m.rose500 }, D = () => !a.narrow && !a.short, O = () => D() ? 66 : 50, k = () => D() ? 66 : 58, A = () => D() ? 50 : 44, Ae = class {
  now = -1;
  from = 0;
  to = 0;
  t = 0;
  set(e2) {
    e2 === this.to && this.now >= 0 || (this.from = this.now < 0 ? e2 : this.now, this.to = e2, this.t = 0, (this.now < 0 || ne()) && (this.now = e2));
  }
  step(e2) {
    this.now !== this.to && (this.t += e2, this.now = this.from + (this.to - this.from) * Math.min(1, this.t / 1e3));
  }
};
function j(e2) {
  let t2 = De(), o2 = a.narrow, s2 = a.short, c2 = a.dev === `tablet`, l2 = document.documentElement.style, f2 = (e3) => parseFloat(l2.getPropertyValue(e3)) || 0, p2 = () => Math.max(f2(`--hud-alert-h`), Math.max(f2(`--hud-dmg-h`), f2(`--hud-war-h`)) * (f2(`--hub-k`) || 1)), m2 = new se(e2, { depth: 70, lay: { dir: `row`, gap: 8, align: s2 ? `start` : `end` }, place: (e3, t3, n2, r2) => {
    let i2 = x();
    return s2 ? [e3 - i2.edge - n2, i2.edgeTop + 146 + p2() + 8] : o2 ? [i2.edge, t3 - Math.max(i2.chatBottom + (ce() ? 174 : 0) + 84, w.landTop + 12) - r2] : [i2.edge, t3 - Math.max(i2.chatBottom + 112, w.landTop + 24) - r2];
  } }), h2 = m2.top, T2 = new _(m2, { w: O(), h: s2 ? O() : O() + 5 }), j2 = T2.add(new _(m2, { abs: { x: 0, y: 0 }, w: O(), h: O() })), je2 = j2.add(new fe(m2, { abs: { x: 0, y: 0 }, w: O(), h: O() }));
  j2.add(new ye(m2, { abs: { x: 5, y: 5 }, w: O() - 10, h: O() - 10 }, `inv-face2`, Oe, 1));
  let M = D() ? 38 : le(26), Me = j2.add(new b(m2, M));
  Me.lay.abs = { x: (O() - M) / 2, y: (O() - M) / 2 };
  let Ne = j2.add(new ie(m2, { abs: { r: -5, y: -5 }, h: D() ? 24 : 20, minW: D() ? 24 : 20, pad: [0, 6], dir: `row`, align: `center`, justify: `center` }, `inv-count`, ke)).add(new g(m2, {}, { px: D() ? m2.fs(`sm`) : m2.fs(`microSm`), weight: 800, color: `#ffffff` }));
  T2.onTap(() => {
    E.open = !E.open;
  });
  let N = new ie(m2, { dir: `col`, align: `stretch`, gap: 10, pad: [12, 12, 12, 14] }, `inv-card`, ve(v.lg));
  N.onTap(() => {
  }), N.sound = false;
  let Pe = N.add(new _(m2, { dir: `row`, gap: 10, align: `start` })), P = Pe.add(new _(m2, { w: k(), h: k() })), Fe = P.add(new fe(m2, { abs: { x: 0, y: 0 }, w: k(), h: k() })), F = P.add(new pe(m2, { abs: { x: (k() - A()) / 2, y: (k() - A()) / 2 } }, { size: A(), ring: `none` })), I = P.add(new b(m2, Math.round(A() * 0.55), `person`));
  I.lay.abs = { x: (k() - I.lay.w) / 2, y: (k() - I.lay.w) / 2 }, I.c.setAlpha(0.45);
  let L = Pe.add(new _(m2, { dir: `col`, gap: 2, grow: 1, shrink: 1, align: `stretch` })), R = L.add(new _(m2, { dir: `row`, gap: 4, align: `center` })), Ie = R.add(new b(m2, o2 ? le(18) : 22)), Le = R.add(new S(m2, { grow: 1, shrink: 1 }, { px: m2.fs(`lg`), weight: 800, color: y.title }, 1.2)), z = R.add(new _(m2, { dir: `row`, align: `center`, justify: `center`, shrink: 0 })), B = z.add(new C(m2, {}, { variant: `soft`, size: a.row, round: true }, () => {
    E.open = false;
  }));
  B.add(de(m2));
  let V = L.add(new g(m2, {}, { px: m2.fs(`sm`), weight: 800, color: y.title })), Re = L.add(new S(m2, {}, { px: m2.fs(`sm`), weight: 600, color: y.body }, 1.35)), ze = L.add(new g(m2, {}, { px: m2.fs(`xs`), weight: 700, color: y.sub })), H = N.add(new _(m2, { dir: `col`, gap: 4, align: `stretch` })), U = H.add(new S(m2, {}, { px: m2.fs(`sm`), weight: 700, color: y.sub }, 1.3)), Be = H.add(new _(m2, { dir: `row`, gap: 8 })), Ve = { h: Math.max(he(m2, a.ctl), 28 * ae() / m2.k) }, He = Be.add(new C(m2, {}, { variant: `line`, size: a.ctl, dims: Ve, text: `Để sau` })), W = Be.add(new C(m2, {}, { variant: `gold`, size: a.ctl, dims: Ve, text: i(`ui.invite.accept`) })), G = H.add(new _(m2, { dir: `row`, gap: 10, align: `center`, justify: `center` }));
  G.add(new _e(m2, {}, `left`, () => we(-1), { size: o2 ? 26 : 28 }));
  let Ue = G.add(new g(m2, {}, { px: m2.fs(`sm`), weight: 800, color: y.title }));
  G.add(new _e(m2, {}, `right`, () => we(1), { size: o2 ? 26 : 28 })), s2 ? (h2.add(N), h2.add(T2)) : (h2.add(T2), h2.add(N));
  let We = -1, K = 0, Ge = () => {
    let t3 = e2.scale.width / m2.k;
    if (t3 === We) return;
    We = t3;
    let n2 = Math.min(c2 ? 340 : s2 ? 370 : o2 ? 290 : 350, t3 - x().edge - x().edgeR - 64);
    N.lay.w = n2;
    let r2 = n2 - 28;
    K = r2 - k() - 10, B.measure();
    let i2 = Math.max(26 * ae() / m2.k, a.touch ? ge(m2, `lg`) : 0);
    z.lay.w = Math.max(B.mw, i2), z.lay.h = Math.max(B.mh, i2), Le.setWrap(Math.max(1, K - z.lay.w - Ie.lay.w - 8)), Re.setWrap(K + 0.25 * m2.fs(`sm`) / m2.k), U.setWrap(r2), He.lay.w = W.lay.w = (r2 - 8) / 2, m2.dirty();
  }, q = new Ae(), J = new Ae(), Y = false, X = false, Z = { card: false, beat: false }, Ke = oe(() => {
    let e3 = u.invites.length, t3 = xe(), r2 = Se(), a2 = E.open && !!t3;
    if (m2.shown = !!t3, !t3) {
      X = false, Y = false;
      return;
    }
    if (Me.name(be[(r2 ?? t3).kind]), Ne.text = String(e3), q.set(Ce(r2)), (!X || Y && !a2) && (Z.beat = true), a2 && !Y && (Z.card = true), X = true, Y = a2, N.shown = a2, !a2) return;
    Ge();
    let o3 = Ee(t3.from);
    Ie.name(be[t3.kind]), Le.text = i(`ui.invite.${t3.kind}`);
    let s3 = n(t3) || `${t3.from} muốn kết nối với bạn.`, c3 = !!t3.from && s3.startsWith(t3.from);
    c3 &&= (V.text = t3.from, ue(V, m2.fs(`sm`), K), V.boxW / V.k <= K + 0.5), V.shown = c3, Re.text = c3 ? s3.slice(t3.from.length).trim() : t3.from && !s3.startsWith(t3.from) ? s3.replaceAll(t3.from, t3.from.replace(/ /g, ` `)) : s3, ze.text = o3 ? `${te(o3)} · ${ee.sect(o3.sect)}` : ``, ze.shown = !!o3, F.w = F.h = A(), F.set({ name: t3.from, sect: o3?.sect, gender: o3?.gender, realm: o3?.realm ?? 0, size: A(), ring: o3 ? `realm` : `none` }), I.shown = !o3 && !re(t3.from), J.set(Ce(t3));
    let l3 = t3.kind === `summon`;
    He.set({ text: i(l3 ? `ui.win.close` : t3.kind === `friend` ? `ui.invite.later` : `ui.invite.decline`) }).press(() => Te(t3, false)), W.set({ text: i(l3 ? `ui.invite.summonNow` : `ui.invite.accept`) }), W.press(() => Te(t3, true)), G.shown = e3 > 1, Ue.text = `${Math.min(E.at, e3 - 1) + 1} / ${e3}`;
  }), qe = oe(() => {
    let e3 = xe(), t3 = E.open && e3?.kind === `summon`;
    U.shown = t3, t3 && (U.text = i(`ui.invite.summonAfter`, { n: Math.max(1, Math.ceil(Math.min(r, e3.expires - d.sec) / 1e3)) }));
  }), Q = null, $ = () => {
    Q?.remove(), Q = null, j2.c.setScale(1), j2.lay.dx = j2.lay.dy = 0, m2.dirty();
  }, Je = () => {
    if ($(), ne()) return;
    let t3 = { s: 1 };
    Q = e2.tweens.add({ targets: t3, s: 1.08, duration: 600, yoyo: true, repeat: 5, ease: `Sine.easeInOut`, onUpdate: () => {
      j2.c.setScale(t3.s), j2.lay.dx = j2.lay.dy = -O() * (t3.s - 1) / 2, m2.dirty();
    }, onComplete: $ });
  }, Ye = ``;
  return { root: m2, tick: (e3) => {
    Ge();
    let t3 = s2 ? String(p2()) : o2 ? `${ce()}|${w.landTop}` : String(w.landTop);
    t3 !== Ye && (Ye = t3, m2.dirty()), m2.shown && (q.step(e3), je2.set(q.now, q.now < 0.3), N.shown && (J.step(e3), Fe.set(J.now, J.now < 0.3)), Z.card && N.shown && (Z.card = false, me(N, 0, 8, 180)), Z.beat && (Z.beat = false, N.shown ? $() : Je()), N.shown && Q && $());
  }, destroy: () => {
    Ke(), qe(), t2(), Q?.remove(), m2.destroy();
  } };
}
var je = { id: `invites`, layer: `top`, make: j };
export { je as block, j as invites };
