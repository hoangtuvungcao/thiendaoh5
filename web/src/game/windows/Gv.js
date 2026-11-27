// Thiên Kiếp Lục — src/game/windows/Gv.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { Fr as n, Gn as r, Gr as i, Ia as a, Jn as o, Ki as s, Ni as c, Qs as l, Rr as u, Ui as d, Yn as f, bi as p, dr as ee, fi as m, fr as te, if as h, qi as g, qr as _, tf as ne, xi as re, yr as ie } from "../data/maps.js";
import { n as v, o as ae } from "../data/artIndex.js";
import { _ as y, d as b, n as oe, v as x } from "../core/i18nTranslator.js";
import { c as S, r as C, t as w } from "../core/gameSessionStore.js";
import { i as T, o as se } from "../core/phaserSceneBridge.js";
import { c as E } from "../core/responsiveUiScaler.js";
import { f as D } from "../core/windowManagerStore.js";
import { it as O, st as ce } from "../hud/BossDamageRankingHud.js";
import { t as k } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as A } from "../core/indexClient.js";
import { Bo as le, Co as ue, Do as j, Fo as de, Ho as fe, Mo as M, No as pe, Ro as N, So as me, Uo as he, Wo as ge, bo as _e, jo as P, o as F, qo as I, wo as L, xo as ve, zo as ye } from "../network/net.js";
import { h as be } from "../hud/PartyAndTargetFramesHud.js";
import { C as xe } from "../ui/copy.js";
import "../core/assets.js";
import { t as R } from "../engine/phaser.js";
import { Q as z, dt as Se, i as Ce, n as we, r as B, rt as Te, tt as V } from "../ui/canvasFlexLayoutNode.js";
import { I as H, M as U } from "../ui/layout.js";
import { D as Ee, _ as De, c as Oe, k as ke, m as W, n as Ae, t as je } from "../ui/pop.js";
import { a as Me, r as G } from "../ui/scroll.js";
import { T as Ne, _ as Pe, c as Fe, t as K } from "../ui/canvasButtonsAndInputs.js";
import { Bt as Ie, F as Le, Ht as Re, J as ze, Q as Be, U as Ve, rt as He, x as Ue, zt as We } from "../ui/window.js";
import { di as Ge, li as Ke } from "../data/itemsAndEquipmentCatalog.js";
import { t as q } from "../core/art.js";
import { t as qe } from "../ui/pct.js";
import { a as J } from "../data/reward.js";
import { t as Je } from "../ui/bar.js";
import { E as Y, a as Ye } from "../data/cultivationFormulasCatalog.js";
import { C as Xe } from "../ui/social.js";
import { a as Ze, i as Qe, s as X } from "../core/garden.js";
import { n as $e } from "../data/sectMartialSkillsCatalog.js";
var Z = e(R(), 1), et = (e2) => e2 ? e2.g.plots.map((t2, n2) => !t2 && ye(e2, n2) ? n2 : -1).filter((e3) => e3 >= 0) : [], tt = (e2, t2) => e2 ? e2.g.plots.filter((e3) => e3 && t2 >= e3.ripe).length : 0, nt = (e2, t2) => e2 ? e2.g.plots.filter((e3) => e3 && t2 < e3.ripe).length : 0, rt = (e2) => {
  let t2 = ee[e2].role, n2 = f.find((t3) => o[t3].herb === e2);
  return t2 === `main` && n2 ? y(`ui.gv.role.main`, { line: k.gvLine(n2) }) : y(t2 === `guide` ? `ui.gv.role.guide` : `ui.gv.role.sub`);
}, it = (e2, t2) => xe(i(e2, t2));
function at(e2) {
  let t2 = n(C.gv?.day, a(e2)).thuc ?? 0, r2 = re(t2), i2 = p(t2), o2 = S(`thucLinhPhu`), s2 = o2 ? `item` : i2 && I.wallet.khoa >= r2 ? `khoa` : `ngoc`;
  return { price: r2, bound: i2, phu: o2, pay: s2, purse: s2 === `khoa` ? I.wallet.khoa : I.wallet.ngoc };
}
var ot = (e2) => e2 >= 60 ? xe(e2 * 1e3) : y(`ui.span.seconds`, { n: e2 }), st = (e2, t2, n2, i2, a2) => y(`ui.gv.why.${i2}.${n2}`, { name: e2?.name ?? ``, t: ot(ce((t2?.ripe ?? 0) + r, a2)) }), ct = (e2, t2, n2) => y(`ui.gv.whyShort.${e2}`, { t: ot(ce((t2?.ripe ?? 0) + r, n2)) }), lt = (e2, t2) => e2 < 0 ? `` : t2 ? y(`ui.gv.plot.titleHerb`, { n: e2 + 1, herb: k.item(t2.herb) }) : y(`ui.gv.plot.title`, { n: e2 + 1 }), ut = (e2) => e2 < 0 ? `` : N(e2) === null ? y(e2 === 10 ? `ui.gv.wild.vip` : `ui.gv.wild.kh`) : y(`ui.gv.wild.ld`, { n: N(e2) }), dt = (e2, t2, n2) => e2 && e2.name !== C.name && t2 >= 0 ? j(e2, t2, n2) : { care: ``, steal: `` }, Q = (e2) => P()?.g.plots[e2] ?? null, $ = (e2) => {
  let [t2, n2] = _(w.mapId).spots.plots[e2];
  se.scene?.ctrl.moveTo(t2, n2 + 1.1);
};
function ft(e2, t2, n2, r2, i2, a2) {
  let o2 = n2 ? fe(a2).map((e3) => e3.plot === t2 ? { ...e3, herb: r2 } : e3) : [{ plot: t2, herb: r2, ...i2 ? { tien: true } : {} }];
  n2 || $(t2), e2.run(() => F(`gvPlant`, { list: o2 }), { key: n2 ? `sowAll` : `sow`, until: () => o2.every((e3) => !!Q(e3.plot)) });
}
function pt(e2, t2, n2, r2) {
  n2 || $(t2), e2.run(() => F(`gvHarvest`, { plot: n2 ? -1 : t2 }), { key: n2 ? `harvestAll` : `harvest`, until: () => n2 ? !P()?.g.plots.some((e3) => e3 && r2() >= e3.ripe) : !Q(t2) });
}
function mt(e2, t2) {
  $(t2), e2.run(() => F(`gvCare`, { plot: t2 }), { key: `care`, until: () => !!Q(t2)?.cared });
}
function ht(e2, t2, n2) {
  e2.run(() => F(`gvThuc`, { pay: t2 }), { key: `thuc`, until: () => !P()?.g.plots.some((e3) => e3 && n2() < e3.ripe) });
}
function gt(e2) {
  e2.run(() => F(`gvKhai`, {}), { until: () => !!C.gv?.kh });
}
function _t(e2, t2) {
  let n2 = se.scene?.ctrl;
  if (!n2) return e2;
  let [r2, i2] = _(w.mapId).spots.plots[e2.plot];
  return Math.hypot(n2.pos.x - r2, n2.pos.y - i2) <= 2 ? (t2.run(() => F(e2.kind === `care` ? `gvCare` : `gvSteal`, { plot: e2.plot }), { until: () => e2.kind === `care` ? !!Q(e2.plot)?.helped : !!Q(e2.plot)?.stolen || !Q(e2.plot) }), null) : performance.now() - e2.at > 8e3 ? (D.hint = y(`ui.gv.g.tooFar`), null) : e2;
}
var vt = (e2) => e2 ? m(e2.list, C.gv?.th) : 0, yt = (e2, t2) => JSON.stringify(e2) === JSON.stringify(t2), bt = (e2) => e2.list.map((e3) => ({ id: e3.id, x: e3.x, y: e3.y, ...e3.f ? { f: 1 } : {} }));
function xt(e2) {
  let t2 = L.edit;
  return !t2 || Object.values(D.windows).some(Boolean) ? false : t2.hold ? (t2.hold = null, t2.at = null, true) : !yt(t2.list, P()?.g.decor ?? []) && Date.now() - e2.escAt > 2e3 ? (e2.escAt = Date.now(), D.hint = y(`ui.gv.edit.escAgain`), true) : (L.edit = null, true);
}
var St = () => ae(`icon/mam-dat`) ? `mam-dat` : `herbs-bundle`, Ct = 8980, wt = () => !x.short, Tt = () => x.narrow ? 340 : wt() ? 390 : 320, Et = { muted: [`#e6ebf3`, z.ink700], success: [`#d6f3e1`, z.jade700], accent: [`#dcebfd`, z.blue500], warn: [`#fff0c7`, `#9a6400`] };
function Dt(e2) {
  let i2 = new be(), o2 = null, s2 = `huyetLinhChi`, f2 = false, p2 = ``, m2 = /* @__PURE__ */ new Map(), h2 = null, _2 = null, ne2 = null, re2 = [], v2 = ``, ae2 = () => {
    L.sel = -1, o2 = null, W() && Oe();
  }, w2 = new U(e2, { depth: Ct, lay: { dir: `col`, align: `stretch` }, place: (t2, n2, r2, i3) => {
    let a2 = T.gvAt;
    if (!a2) return [-9999, 0];
    let o3 = e2.game.canvas, s3 = o3.getBoundingClientRect(), c2 = o3.width / (s3.width || 1), l2 = w2.k, u2 = (a2.x - s3.left) * c2 / l2, d2 = (a2.y - s3.top) * c2 / l2, f3 = a2.w * c2 / l2, p3 = u2 + f3 + 8;
    return p3 + r2 > t2 - 8 && (p3 = u2 - r2 - 8), p3 < 8 && (p3 = Math.max(8, Math.min(t2 - r2 - 8, u2 + f3 / 2 - r2 / 2))), [p3, d2 + i3 > n2 - 8 ? Math.max(8, n2 - i3 - 8) : d2];
  } });
  w2.shown = false;
  function se2() {
    let t2 = w2;
    w2.top.clear(), w2.top.lay.w = Ne(e2, Tt()), h2 = w2.top.add(new Ce(t2, { dir: `col`, align: `stretch` }, `pop-face`, je)), h2.onTap(() => {
    }), h2.sound = false, _2 = h2.add(new B(t2, { dir: `col`, align: `stretch`, gap: 6, pad: [12, 14, 8, 14] })), ne2 = h2.add(new B(t2, { dir: `col`, align: `stretch`, pad: [8, 14, 12, 14] })), h2.add(new Ae(t2, { abs: { r: 4, y: 4 } }, ae2));
  }
  function E2() {
    let t2 = w2, p3 = P(), m3 = L.sel, h3 = p3.name === C.name, T2 = A.sec, E3 = p3.g.plots[m3] ?? null, j3 = ye(p3, m3), M3 = E3 ? d(_e(E3), T2) : null, N3 = E3 && u(_e(E3), T2) ? E3.ev : null, me2 = pe(p3), F2 = C.gv?.lv.ngocTuyen ?? p3.g.lv.ngocTuyen ?? 1, ve2 = et(p3), be2 = tt(p3, T2), xe2 = nt(p3, T2), R2 = dt(p3, m3, T2), Se2 = n(C.gv?.day, a(T2)), H2 = !h3 && le(p3, T2), U2 = at(T2), Ee2 = lt(m3, E3);
    se2();
    let W2 = _2, Ae2 = ne2;
    re2 = [];
    let je2 = Ne(e2, Tt()) - 28, G2 = wt(), q2;
    if (G2) {
      let e3 = W2.add(new B(t2, { dir: `row`, align: `center`, gap: 12, pad: [0, 26, 4, 0] })), n2 = x.narrow, r2 = e3.add(new ze(t2, { shrink: 0 }, { size: n2 ? 40 : 48, icon: E3 ? l[E3.herb]?.icon ?? `herbs-bundle` : !j3 && m3 === 11 && h3 ? `khai-hoang-lenh` : St(), glyph: !E3 }));
      E3 && Xe(r2, k.item(E3.herb));
      let i3 = e3.add(new B(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0 }));
      i3.add(Y(t2, Ee2, { w: 800, wrap: true, lh: 1.15 })).style({ px: t2.fs(Ee2.length > 14 ? `lg` : `xl`) }), q2 = i3.add(new Ke(t2, {}, 6, 4));
    } else Ue(W2, t2, je2, E3 ? { item: { uid: `gv-plot-${m3}`, id: E3.herb, qty: 1 }, noPin: true } : !j3 && m3 === 11 && h3 ? { icon: `khai-hoang-lenh` } : {}, Ee2, Ee2.length > 14 ? t2.fs(`x2`) : void 0), q2 = W2.add(new Ke(t2, {}, 6, 4));
    let J2 = (e3, n2, r2) => {
      if (G2 && !q2.kids.length && n2) {
        let [i3, a2] = Et[n2], o3 = q2.add(new Ce(t2, { dir: `row`, align: `center`, gap: 4, pad: [3, 14] }, `gv-st-${n2}`, { r: Te.pill, fill: i3 }));
        return r2 && o3.add(new We(t2, r2, 16)), o3.add(new we(t2, {}, { px: t2.fs(`xs`), weight: 800, color: a2 }, e3)), o3;
      }
      return q2.add(new Pe(t2, {}, { text: e3, tone: n2, icon: r2, sep: q2.kids.length > 1 || !G2 && q2.kids.length > 0 }));
    };
    j3 ? E3 ? M3 === `ripe` ? (J2(y(`ui.gv.st.ripe`), `success`), J2(y(`ui.gv.yield`, { n: ge(E3) })), E3.mut && J2(E3.px ? y(`ui.gv.mut`, { sub: k.item(E3.px) }) : y(`ui.gv.mutNoSub`), `warn`)) : (J2(y(M3 === `sprout` ? `ui.gv.st.sprout` : `ui.gv.st.grow`), `accent`), h3 || J2(y(`ui.gv.ripeAt`, { time: oe(E3.ripe) })), J2(y(`ui.gv.expect`, { n: ge(E3) })), E3.ev && E3.cared && J2(y(`ui.gv.st.cared`), `success`)) : J2(y(`ui.gv.st.empty`), `muted`) : J2(y(`ui.gv.st.wild`), `muted`, `padlock`);
    let Qe2 = (e3, n2, r2, i3, a2, o3) => {
      let s3 = W2.add(new B(t2, { dir: `row`, align: `center`, gap: 12, ...G2 && { justify: `center`, pad: [4, 0] } }));
      if (G2) {
        for (let [a3, o4, c2] of [[`calendar`, `${e3}/${n2}`, e3], [`gia-vien`, `${r2}/${i3}`, r2]]) {
          let e4 = s3.add(He(t2, a3, o4, { minW: 104 }));
          c2 || e4.kids.find((e5) => e5 instanceof we)?.style({ color: z.warn });
        }
        s3.add(new Ve(t2, {}, a2, o3, 30));
        return;
      }
      s3.add(new Pe(t2, {}, { icon: `calendar`, text: `${e3}/${n2}`, tone: e3 ? void 0 : `warn` })), s3.add(new Pe(t2, {}, { icon: `gia-vien`, text: `${r2}/${i3}`, tone: r2 ? void 0 : `warn` })), s3.add(new Fe(t2, {}, a2, o3));
    };
    if (!j3) W2.add(Ze(t2, ut(m3), `muted`, `sm`)), m3 === 11 && h3 && W2.add(new Ie(t2, {}, { cur: `ngoc`, have: I.wallet.ngoc, need: 980 }));
    else if (!E3) {
      G2 && Be(W2, y(`ui.gv.pick`), x.narrow ? 14.5 : void 0);
      let n2 = G2 && !x.narrow ? 6 : 5, r2 = G2 ? 8 : 6, i3 = W2.add(new Ke(t2, {}, r2, r2));
      for (let a3 of te) {
        let o4 = c(a3, me2), u3 = i3.add(new ke(t2, {}, G2 ? x.narrow ? Math.min(64, Math.floor((je2 - r2 * (n2 - 1)) / n2)) : 52 : 40));
        i3.lay.w = u3.px * n2 + r2 * (n2 - 1), u3.setIcon(l[a3]?.icon ?? ``), u3.tint = s2 === a3 ? z.gold200 : void 0, u3.dim = !o4, u3.mark = o4 ? `` : `padlock`, u3.count = o4 && S(a3) ? String(S(a3)) : ``, u3.onTap(() => {
          o4 ? (s2 = a3, v2 = ``, ue2()) : De(e2, Me(u3), k.item(a3), y(`ui.gv.herbLock`, { n: ee[a3].ld, herb: k.item(a3) }));
        });
      }
      let a2 = fe([m3])[0].herb, o3 = G2 ? W2.add(new B(t2, { dir: `row`, align: `center`, gap: 8, pad: [4, 0, 0, 0] })) : null;
      o3 && o3.add(new We(t2, l[s2]?.icon ?? `herbs-bundle`, 42));
      let u2 = (o3 ?? W2).add(new Ke(t2, G2 ? { grow: 1, shrink: 1 } : {}, 0, 0)), d2 = (e3, n3) => {
        for (let r3 of e3.match(/[^ ]* |[^ ]+$/g) ?? []) r3 && u2.add(Y(t2, r3.replace(/ $/, ` `), { fs: G2 ? `sm` : `xs`, w: n3, c: V.body, lay: { shrink: 0 } }));
      };
      d2(k.item(s2), 700), s2 === a2 && !o3 && (u2.add(new B(t2, { w: 4 })), u2.add(new Pe(t2, {}, { tone: `accent`, text: y(`ui.gv.suggest`) }))), d2(` · ${rt(s2)} · ${y(`ui.gv.growIn`, { t: it(s2, F2) })}`, 500), o3 && s2 === a2 && o3.add(new Pe(t2, { shrink: 0 }, { tone: `accent`, icon: `sparkles`, text: y(`ui.gv.suggest`) }));
      let p4 = S(ie);
      if (p4 > 0) {
        let e3 = W2.add(new B(t2, { dir: `row`, align: `center` })), n3 = e3.add(new Ge(t2, {}, { text: ``, checked: f2 }, (e4) => {
          f2 = e4;
        }));
        e3.add(Y(t2, y(`ui.gv.tien`, { n: b(p4) }), { fs: G2 ? `sm` : `xs`, wrap: true, lay: { shrink: 1 } })).onTap(() => {
          n3.checked = !n3.checked, f2 = n3.checked;
        });
      }
    } else if (!h3 && M3 !== `ripe`) {
      W2.add(Y(t2, y(`ui.gv.g.careGain`, { n: 1, herb: k.item(E3.herb), owner: p3.name, love: 2 }), { fs: `xs`, wrap: true })), N3 && W2.add(Y(t2, y(`ui.gv.g.evLine`, { ev: y(`ui.gv.ev.${N3.k}`), t: ot(ce(N3.end, T2)) }), { fs: `xs`, wrap: true }));
      let e3 = Math.max(0, 10 - Se2.care), n2 = Math.max(0, 3 - (Se2.gc[p3.aid] ?? 0));
      Qe2(e3, 10, n2, 3, y(`ui.gv.g.careBtn`), [[`calendar`, y(`ui.gv.g.careLeft`, { a: e3, max: 10, b: n2, per: 3 })]]);
      let i3 = E3.ripe + r;
      dt({ ...p3, home: false }, m3, i3).steal || W2.add(Y(t2, y(le(p3, i3) ? `ui.gv.g.revengeLater` : `ui.gv.g.stealLater`, { time: oe(i3), n: he(E3), herb: k.item(E3.herb) }), { fs: `xs`, c: V.body, wrap: true }));
    } else if (!h3) {
      if (R2.steal ? W2.add(Y(t2, st(p3, E3, R2.steal, `steal`, T2), { fs: `xs`, c: V.body, wrap: true })) : W2.add(Y(t2, y(H2 ? `ui.gv.g.revengeLine` : `ui.gv.g.stealGain`, { n: he(E3), herb: k.item(E3.herb) }), { fs: `xs`, wrap: true })), !H2) {
        let e3 = Math.max(0, 10 - Se2.steal), t3 = Math.max(0, 3 - (Se2.gs[p3.aid] ?? 0)), n2 = [[`calendar`, y(`ui.gv.g.stealLeft`, { a: e3, max: 10, b: t3, per: 3 })]];
        R2.steal || n2.push([`shield`, y(`ui.gv.g.repel`, { p: qe(g(p3.g.lv.hoVien)) })]), Qe2(e3, 10, t3, 3, y(`ui.gv.g.steal`), n2);
      }
    } else if (M3 !== `ripe`) {
      let e3 = G2 ? W2.add(new Je(t2, { pad: [4, 0, 0, 0] }, 14, [z.jade400, z.jade600])) : null, n2 = e3 ?? W2.add(new Ye(t2, {}, { value: 0 })), r2 = W2.add(Y(t2, ``, { fs: `xs`, c: V.body, wrap: true }));
      re2.push(() => {
        let t3 = A.sec, i3 = (t3 - E3.at) / Math.max(1, E3.ripe - E3.at);
        e3 ? e3.value = i3 : n2.set({ value: i3 });
        let a2 = ce(E3.ripe, t3);
        r2.text = [y(`ui.gv.left`, { t: a2 >= 3600 ? ot(a2) : O(a2) }), E3.helped ? y(`ui.gv.helped`, { name: E3.helped.name }) : ``].filter(Boolean).join(` · `);
      }), N3 && W2.add(Y(t2, y(`ui.gv.evLine`, { ev: y(`ui.gv.ev.${N3.k}`), t: ot(ce(N3.end, T2)), herb: k.item(E3.herb) }), { fs: `xs`, wrap: true })), E3.tien && W2.add(Y(t2, y(`ui.gv.tienTag`), { fs: `xs`, c: V.body }));
    } else E3.stolen && W2.add(Y(t2, y(`ui.gv.stolen`, { name: E3.stolen.name, n: E3.stolen.qty }), { fs: `xs`, c: V.body, wrap: true })), E3.tien && W2.add(Y(t2, y(`ui.gv.tienTag`), { fs: `xs`, c: V.body }));
    let X2 = Ae2.add(new Ke(t2, {}, 6, 6, `end`)), $e2 = i2.on || !!o2, Z2 = x.ctl;
    if (!j3 && m3 === 11 && h3) {
      let n2 = X2.add(new K(t2, {}, { size: Z2, variant: `gold`, icon: `khai-hoang-lenh`, busy: i2.on, text: y(`ui.gv.khai.go`) }, () => Le(e2, Me(n2), { title: y(`ui.gv.khai.title`), icon: `khai-hoang-lenh`, price: 980, cur: `ngoc`, have: I.wallet.ngoc, confirmLabel: y(`ui.gv.khai.go`), body: (e3, t3, n3, r2) => {
        e3.add(Y(t3, y(`ui.gv.khai.note`), { fs: `xs`, c: V.body, wrap: true, lay: { maxW: r2 } }));
      }, onconfirm: () => {
        Oe(), gt(i2);
      } })));
    } else if (!j3) X2.add(new K(t2, {}, { size: Z2, variant: `line`, icon: `gia-vien`, text: y(`ui.gv.wild.go`) }, () => {
      ae2(), de(`dongPhu`, `linhDien`);
    }));
    else if (!h3 && E3 && M3 === `ripe`) X2.add(new K(t2, {}, { size: Z2, variant: `gold`, icon: `footprint`, busy: $e2, disabled: !!R2.steal, reason: R2.steal ? st(p3, E3, R2.steal, `steal`, T2) : ``, text: R2.steal ? ct(R2.steal, E3, T2) : H2 ? y(`ui.gv.g.revenge`, { n: he(E3) }) : y(`ui.gv.g.steal`) }, () => D2(`steal`)));
    else if (!h3 && E3) X2.add(new K(t2, {}, { size: Z2, variant: `gold`, icon: `herbs-bundle`, busy: $e2, disabled: !!R2.care, reason: R2.care ? st(p3, E3, R2.care, `care`, T2) : ``, text: R2.care ? ct(R2.care, E3, T2) : y(N3 ? `ui.gv.g.care.${N3.k}` : `ui.gv.g.careBtn`) }, () => D2(`care`)));
    else if (!E3) ve2.length >= 2 && X2.add(new K(t2, {}, { size: Z2, variant: `soft`, busy: i2.at(`sowAll`), text: y(`ui.gv.sowAll`, { n: ve2.length }) }, () => ft(i2, m3, true, s2, f2, ve2))), X2.add(new K(t2, {}, { size: Z2, variant: `gold`, busy: i2.at(`sow`), text: y(`ui.gv.sow`, { herb: k.item(s2) }) }, () => ft(i2, m3, false, s2, f2, ve2)));
    else if (M3 === `ripe`) be2 >= 2 && X2.add(new K(t2, {}, { size: Z2, variant: `soft`, busy: i2.at(`harvestAll`), text: y(`ui.gv.harvestAll`, { n: be2 }) }, () => pt(i2, m3, true, () => A.sec))), X2.add(new K(t2, {}, { size: Z2, variant: `gold`, busy: i2.at(`harvest`), text: y(`ui.gv.harvest`) }, () => pt(i2, m3, false, () => A.sec)));
    else {
      let n2 = X2.add(new K(t2, {}, { size: Z2, variant: `soft`, icon: `thuc-linh-phu`, busy: i2.at(`thuc`), disabled: !xe2, reason: y(`ui.gv.thucNone`), text: U2.phu ? y(`ui.gv.thucFree`) : y(`ui.gv.thuc`) }, () => Le(e2, Me(n2), { title: y(`ui.gv.thucTitle`), icon: `thuc-linh-phu`, price: U2.phu ? void 0 : U2.price, cur: U2.pay === `khoa` ? `khoa` : `ngoc`, have: U2.phu ? void 0 : U2.purse, confirmLabel: y(`ui.gv.thucGo`), blocked: !xe2, why: y(`ui.gv.thucNone`), body: (e3, t3, n3, r2) => {
        e3.add(Y(t3, U2.phu ? y(`ui.gv.thucPhu`, { n: b(U2.phu) }) : U2.bound ? y(`ui.gv.thucBound`) : y(`ui.gv.thucNote`), { fs: `xs`, c: V.body, wrap: true, lay: { maxW: r2 } })), e3.add(Y(t3, y(`ui.gv.thucCount`, { n: xe2 }), { fs: `xs` }));
      }, onconfirm: () => {
        Oe(), ht(i2, U2.pay, () => A.sec);
      } })));
      U2.phu || n2.add(new Re(t2, {}, { amount: U2.price, cur: U2.pay === `khoa` ? `khoa` : `ngoc`, size: `sm`, have: U2.purse })), N3 && X2.add(new K(t2, {}, { size: Z2, variant: `gold`, busy: i2.at(`care`), text: y(`ui.gv.care.${N3.k}`) }, () => mt(i2, m3)));
    }
    let Q2 = X2.kids.filter((e3) => e3 instanceof K), $2 = Q2.length;
    for (let e3 of Q2) e3.variant === `soft` && e3.set({ variant: $2 === 1 ? `gold` : `line` });
    if (G2) {
      let e3 = Math.floor((je2 - 6 * ($2 - 1)) / Math.max(1, $2)) - ($2 > 1 ? 0 : 20);
      for (let t3 of Q2) t3.lay.minW = e3;
      X2.lay.justify = `center`;
    }
    w2.layout(true), re2.forEach((e3) => e3());
  }
  function D2(e3) {
    $(L.sel), o2 = { kind: e3, plot: L.sel, at: performance.now() }, v2 = ``, ue2();
  }
  function ue2() {
    let e3 = P(), n2 = L.sel, r2 = T.gvAt;
    if (!e3 || n2 < 0 || !r2) {
      w2.shown && (w2.shown = false, v2 = ``);
      return;
    }
    let a2 = A.sec, c2 = e3.g.plots[n2] ?? null;
    c2 && m2.set(n2, c2.herb);
    let l2 = `${n2}|${+!!c2}`;
    l2 !== p2 && (p2 = l2, c2 || (s2 = m2.get(n2) ?? fe([n2])[0].herb, f2 = false));
    let ee2 = c2 ? d(_e(c2), a2) : null, h3 = c2 && u(_e(c2), a2) ? c2.ev : null, g2 = dt(e3, n2, a2), _3 = X(e3.name, n2, c2, ee2, h3, ye(e3, n2), g2, tt(e3, a2), nt(e3, a2), et(e3), C.gv?.day, C.gv?.kh, C.gv?.lv, at(a2), I.wallet, te.map((e4) => S(e4)), S(ie), le(e3, a2), s2, i2.on, !!o2, x.dev, Math.floor(a2 / 1e3) * (g2.steal || g2.care || h3 ? 1 : 0));
    if (_3 !== v2) v2 = _3, t(E2), w2.shown = true;
    else for (let e4 of re2) e4();
  }
  let j2 = (e3) => {
    e3.key === `Escape` && w2.shown && !W() && (e3.stopPropagation(), ae2());
  };
  addEventListener(`keydown`, j2, { capture: true });
  let M2 = (e3) => {
    if (!w2.shown || W()) return;
    let t2 = w2.top, n2 = w2.k, r2 = e3.x / n2, i3 = e3.y / n2;
    (r2 < t2.x || i3 < t2.y || r2 > t2.x + t2.w || i3 > t2.y + t2.h) && (L.sel = -1, o2 = null);
  };
  e2.input.on(Z.Input.Events.POINTER_DOWN, M2);
  let N2 = [H(() => {
    A.sec, L.sel, T.gvAt, L.view, C.gv, C.inventory, I.wallet.ngoc, I.wallet.khoa, i2.on, ue2();
  }), H(() => {
    T.gvAt, w2.dirty();
  })];
  return { root: w2, tick: () => {
    if (o2) {
      let e3 = _t(o2, i2);
      e3 !== o2 && (o2 = e3, v2 = ``, ue2());
    }
  }, destroy: () => {
    N2.forEach((e3) => e3()), i2.done(), removeEventListener(`keydown`, j2, { capture: true }), e2.input?.off(Z.Input.Events.POINTER_DOWN, M2), w2.destroy();
  } };
}
var Ot = (e2, t2) => new ze(e2, { shrink: 0 }, ae(`prop/mossLantern`) ? { size: t2, node: new q(e2, { w: Math.round(t2 * 0.5), h: Math.round(t2 * 0.68) }, v(`prop/mossLantern`), { fit: `contain` }) } : { size: t2, icon: `gia-cu`, glyph: true }), kt = 56, At = { r: 16, fill: [[0, `#ffffff`], [1, `#e9f3fd`]], drop: [[2, 0, Se(0.2)], [4, 12, Se(0.14)]] };
function jt(e2) {
  let n2 = x.short, r2 = new be(), i2 = null, a2 = ``, o2 = { escAt: 0 }, c2 = new U(e2, { depth: kt, lay: { dir: `col`, align: `stretch` }, place: (e3, t2, r3, i3) => {
    let a3 = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--safe-bottom`)) || 0) / E();
    return [(e3 - r3) / 2, t2 - (n2 ? 6 : 12) - a3 - i3];
  } });
  c2.shown = false;
  let l2 = !n2, u2 = l2 && !x.narrow, d2 = c2.top.add(new Ce(c2, { dir: u2 ? `row` : `col`, align: u2 ? `center` : `stretch`, gap: n2 ? 4 : u2 ? 14 : 6, pad: n2 ? [6, 8] : l2 ? [10, 14] : [8, 10] }, `hud-face`, l2 ? At : $e));
  d2.onTap(() => {
  }), d2.sound = false, u2 && d2.add(Ot(c2, 76));
  let f2 = u2 ? d2.add(new B(c2, { dir: `col`, align: `stretch`, gap: 6, grow: 1, shrink: 1, w: 0 })) : d2, p2 = l2 && !u2 ? f2.add(new Ke(c2, {}, 8, 6)) : f2.add(new B(c2, { dir: `row`, align: `center`, gap: 10 })), ee2 = x.narrow && !n2, m2 = f2.add(new B(c2, { dir: `row`, align: `center`, gap: 8 }));
  m2.shown = false;
  let te2 = f2.add(new G(c2, {}, { axis: `x`, bar: false, content: { dir: `row`, gap: l2 ? 8 : 6, pad: [4, 4, 6, 4], align: `center` } })), g2 = d2.add(new B(c2, u2 || l2 ? { dir: `col`, align: `stretch`, gap: 8, shrink: 0 } : { dir: `row`, align: `center`, gap: 6 })), _2 = () => {
    let e3 = L.edit;
    e3 && (e3.court = (e3.court + 1) % ve(), e3.at = null);
  };
  function re2(e3) {
    let t2 = L.edit;
    !t2 || ue(e3) <= 0 || (t2.hold = { id: e3 }, t2.at = null, D.hint = y(`ui.gv.edit.placeHint`));
  }
  let ie2 = () => {
    let e3 = L.edit;
    e3?.hold && (e3.hold = e3.hold.f ? { id: e3.hold.id } : { id: e3.hold.id, f: 1 });
  }, ae2 = () => {
    let e3 = L.edit;
    e3 && (e3.hold = null, e3.at = null);
  }, oe2 = () => {
    L.edit = null;
  };
  function S2() {
    let e3 = L.edit;
    if (!e3) return;
    let t2 = bt(e3);
    i2 = t2, r2.run(() => F(`gvDecor`, { list: t2 }), { until: () => yt(P()?.g.decor ?? [], t2) });
  }
  function w2() {
    let t2 = c2, i3 = L.edit, a3 = me(), o3 = vt(i3), d3 = C.gv?.ps ?? 0, f3 = i3.hold ? ne[i3.hold.id] : void 0, w3 = ve();
    if (c2.top.lay.w = Math.min(u2 ? 1400 : 760, e2.scale.width / c2.k - (u2 ? 40 : 24)), p2.clear(), l2) {
      u2 || p2.add(Ot(t2, 52)), p2.add(Y(t2, y(`ui.gv.edit.title`), { w: 900, lay: { shrink: 0 } })).style({ px: t2.fs(`xl`) });
      let e3 = i3.list.length > a3, n3 = p2.add(He(t2, `gia-cu`, y(`ui.gv.edit.count`, { n: i3.list.length, max: a3 })));
      e3 && n3.kids.find((e4) => e4 instanceof we)?.style({ color: z.danger }), p2.add(He(t2, `yin-yang`, y(`ui.gv.edit.ps`, { ps: o3 === d3 ? b(o3) : `${b(d3)} → ${b(o3)}`, tier: y(`ui.gvPs.${s(o3)}`) })));
    } else p2.add(Y(t2, y(`ui.gv.edit.title`), { fs: `sm`, w: 900, lay: { shrink: 0 } })), p2.add(Y(t2, y(`ui.gv.edit.count`, { n: i3.list.length, max: a3 }), { fs: `xs`, w: 700, c: i3.list.length > a3 ? V.down : V.title, lay: { shrink: 0 } })), p2.add(Y(t2, y(`ui.gv.edit.ps`, { ps: o3 === d3 ? b(o3) : `${b(d3)} → ${b(o3)}`, tier: y(`ui.gvPs.${s(o3)}`) }), { fs: `xs`, w: 700, wrap: ee2, lay: { shrink: 1 } }));
    p2.add(new B(t2, { grow: 1 })), m2.clear();
    let T3 = ee2 || u2 && c2.top.lay.w < 1100;
    if (m2.shown = T3 && !!f3, f3) {
      let e3 = T3 ? m2 : p2;
      e3.add(Y(t2, y(`ui.gv.edit.holding`, { name: k.giaCu(f3.id) }), { fs: `xs`, c: V.body, wrap: T3, lay: T3 ? { shrink: 1, grow: 1 } : { shrink: 1, maxWPct: 0.4 } })), e3.add(new K(t2, { shrink: 0 }, { size: x.row, variant: l2 ? `line` : `soft`, icon: `cycle`, text: y(`ui.gv.edit.flip`) }, ie2)), e3.add(new K(t2, { shrink: 0 }, { size: x.row, variant: l2 ? `line` : `soft`, icon: `swap-bag`, text: y(`ui.gv.edit.stash`) }, ae2));
    }
    let E2 = te2.content;
    E2.clear();
    let D2 = h.filter((e3) => (C.gv?.gc?.[e3.id] ?? 0) > 0);
    for (let r3 of D2) {
      let a4 = ue(r3.id), o4 = E2.add(new ke(t2, {}, n2 ? 44 : l2 ? 60 : 52));
      l2 && J([o4]), Qe(o4, v(`prop/${r3.art}`), 0.8, a4 <= 0), o4.count = String(a4), o4.selected = i3.hold?.id === r3.id, a4 > 0 ? o4.onTap(() => re2(r3.id), () => De(e2, Me(o4), k.giaCu(r3.id), y(`ui.gv.edit.pickTip`, { name: k.giaCu(r3.id) }))) : Xe(o4, k.giaCu(r3.id), y(`ui.gv.edit.noneLeft`, { name: k.giaCu(r3.id) }));
    }
    D2.length || E2.add(Y(t2, y(`ui.gv.edit.empty`), { fs: `xs`, c: V.body })), g2.clear();
    let O3 = i3.hold ? y(`ui.gv.edit.holdFirst`) : i3.list.length > a3 ? y(`ui.gv.edit.why.cap`) : ``;
    if (l2) {
      let e3 = g2.add(new B(t2, { dir: `row`, align: `center`, gap: 8, justify: `end` }));
      e3.add(new K(t2, {}, { size: x.ctl, variant: `line`, icon: `mountains`, text: y(`ui.gv.edit.photo`) }, () => se.scene?.snapshotGarden())), w3 > 1 && e3.add(new K(t2, {}, { size: x.ctl, variant: `line`, icon: `gia-vien`, text: y(`ui.gv.edit.court`, { n: i3.court + 1, max: w3 }) }, _2));
      let n3 = g2.add(new B(t2, { dir: `row`, align: `center`, gap: 8, justify: `end` }));
      n3.add(new K(t2, { minW: 96 }, { size: x.ctl, variant: `line`, text: y(`ui.gv.edit.cancel`) }, oe2)), n3.add(new K(t2, { minW: u2 ? 170 : 150 }, { size: x.ctl, variant: `gold`, icon: `gia-cu`, busy: r2.on, disabled: !!O3, reason: O3, text: y(`ui.gv.edit.save`) }, S2));
      return;
    }
    g2.add(new K(t2, {}, { size: x.ctl, variant: `soft`, icon: `mountains` }, () => se.scene?.snapshotGarden())), w3 > 1 && g2.add(new K(t2, {}, { size: x.ctl, variant: `line`, text: y(`ui.gv.edit.court`, { n: i3.court + 1, max: w3 }) }, _2)), g2.add(new B(t2, { grow: 1 })), g2.add(new K(t2, {}, { size: x.ctl, variant: `line`, text: y(`ui.gv.edit.cancel`) }, oe2)), g2.add(new K(t2, {}, { size: x.ctl, variant: `gold`, busy: r2.on, disabled: !!O3, reason: O3, text: y(`ui.gv.edit.save`) }, S2));
  }
  let T2 = (e3) => {
    e3.key === `Escape` && xt(o2) && (e3.preventDefault(), e3.stopPropagation());
  };
  addEventListener(`keydown`, T2, { capture: true });
  let O2 = Ee(() => !!L.edit, false), ce2 = [H(() => {
    let e3 = L.edit, n3 = !!e3 && M(), o3 = P()?.g.decor ?? [];
    if (i2 && yt(o3, i2)) {
      i2 = null, t(() => {
        L.edit = null;
      });
      return;
    }
    if (i2 && !r2.on && (i2 = null), !n3) {
      c2.shown = false, a2 = ``;
      return;
    }
    let s2 = X(e3.list, e3.hold, e3.court, C.gv?.gc, C.gv?.ps, o3, P()?.g.theme, me(), r2.on, x.dev);
    s2 !== a2 && (a2 = s2, t(w2)), c2.shown = true;
  })];
  return { root: c2, destroy: () => {
    ce2.forEach((e3) => e3()), r2.done(), O2?.(), removeEventListener(`keydown`, T2, { capture: true }), c2.destroy();
  } };
}
var Mt = [{ id: `gv`, layer: `top`, make: Dt }, { id: `gv`, make: jt }];
export { Mt as blocks };
