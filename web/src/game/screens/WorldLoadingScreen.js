// Thiên Kiếp Lục — src/game/screens/WorldLoadingScreen.js
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.js";
import { Tt as t, wt as n } from "../data/nguyenThan.js";
import { da as r } from "../data/maps.js";
import { a as i, d as a, n as o, o as s } from "../data/artIndex.js";
import { t as c } from "../core/preloadHelper.v3.js";
import { S as l, _ as u, l as d, v as ee, y as f } from "../core/i18nTranslator.js";
import { r as p, t as m } from "../core/gameSessionStore.js";
import { i as te, n as h } from "../core/store.js";
import { o as g } from "../network/api.js";
import { m as ne } from "../core/responsiveUiScaler.js";
import { n as re } from "../core/clientHotReload.js";
import { i as ie, n as ae, t as oe } from "../engine/warmArt.js";
import { l as _ } from "./SectShowcaseLoginScene.js";
import { l as se } from "../engine/tex.js";
import { r as v, s as ce, t as y } from "./bootSplash.js";
import { t as b } from "./handoff.js";
import { n as x } from "../engine/motion.js";
import { t as le } from "../engine/phaser.js";
import { Q as S, a as ue, n as C, r as w } from "../ui/canvasFlexLayoutNode.js";
import { r as de } from "../ui/parts.js";
import { I as fe, M as pe } from "../ui/layout.js";
import { I as me, M as he, S as T, T as ge, w as _e } from "../ui/pop.js";
import { t as ve } from "../ui/canvasButtonsAndInputs.js";
import { t as E } from "../ui/factionMark.js";
var D = e(le(), 1);
function ye(e2, t2, n2, r2) {
  let i2 = t2 < n2, a2 = e2.startsWith(`art/`) && !r2(e2) ? `art/login` : e2, o2 = t2 / Math.max(1, n2), s2 = i2 ? `${a2}-m` : !i2 && (o2 >= 1.95 || n2 <= 500) ? `${a2}-land` : a2, c2 = r2(s2) ? s2 : a2, l2 = c2.replace(/(?:\.s)?\.webp(?:\?.*)?$/, ``), u2 = /-(?:land|m)$/.test(l2), d2 = c2.includes(`art/load-`) ? u2 ? [0.5, 0.5] : [i2 && t2 <= 760 ? 0.64 : 0.42, 0.5] : [0.5, 0.3];
  if (/(?:^|\/)art\/load-([^/]+)-m$/.exec(l2) && o2 < 0.75) {
    let e3 = o2 / 0.75;
    d2[0] = Math.max(0, Math.min(1, 0.5 + (0.46 - 0.5) / (1 - e3)));
  }
  return { key: c2, focus: d2, still: u2 };
}
function be(e2, t2, n2, r2, i2 = 0.4) {
  if (t2 && t2 !== n2 && e2.includes(t2) && r2[0] < i2) return t2;
  let a2 = e2.filter((e3) => e3 !== n2), o2 = a2.length ? a2 : e2;
  return o2[Math.floor(r2[1] * o2.length)] ?? ``;
}
var xe = Math.floor(Math.random() * y.length), Se = (e2) => `art/load-${e2}`, Ce = (e2) => !!e2 && e2 in n && r(e2) && s(Se(e2)), we = (e2) => be(t.filter(Ce), p.sect, e2, [Math.random(), Math.random()]), O = ((e2) => Ce(e2) ? e2 : ``)(h(`tkl_loadSect`)), Te = (e2) => ye(e2, f.w, f.max, () => false).focus, Ee = (e2) => i(ye(Se(e2), f.w, f.max, s).key);
function De(e2) {
  let t2 = getComputedStyle(document.documentElement), n2 = (n3) => (parseFloat(t2.getPropertyValue(n3)) || 0) / e2;
  return { t: n2(`--safe-top`), b: n2(`--safe-bottom`), l: n2(`--safe-left`), r: n2(`--safe-right`) };
}
function Oe(e2, t2, n2, r2, [i2, a2]) {
  let o2 = Math.max(n2 / t2.naturalWidth, r2 / t2.naturalHeight), s2 = t2.naturalWidth * o2, c2 = t2.naturalHeight * o2;
  e2.drawImage(t2, (n2 - s2) * i2, (r2 - c2) * a2, s2, c2);
}
var k = _e, ke = ge;
function Ae(e2, t2, n2, r2, i2) {
  let a2 = r2 - i2;
  if (!(n2 >= 1 && a2 >= 1) || !t2 || !k(t2)) return;
  let o2 = e2.createLinearGradient(0, 0, 0, a2);
  o2.addColorStop(0, `rgba(24,20,46,0)`), o2.addColorStop(0.25, `rgba(24,20,46,0.42)`), o2.addColorStop(0.55, `rgba(24,20,46,0.72)`), o2.addColorStop(1, `rgba(24,20,46,0.9)`), e2.fillStyle = o2, e2.fillRect(0, 0, n2, a2);
  for (let t3 of [0, n2]) {
    let r3 = e2.createRadialGradient(t3, a2, 0, t3, a2, a2 * 1.1);
    r3.addColorStop(0, `rgba(14,12,30,0.45)`), r3.addColorStop(1, `rgba(14,12,30,0)`), e2.fillStyle = r3, e2.fillRect(0, 0, n2, a2);
  }
}
function je(e2, t2, n2, r2, i2, a2, o2) {
  e2.save(), e2.translate(t2, n2), e2.scale(a2, 1);
  let s2 = e2.createLinearGradient(0, -i2 / 2, 0, i2 / 2);
  s2.addColorStop(0, `#fff1b0`), s2.addColorStop(0.5, `#f2c14e`), s2.addColorStop(1, `#b8822a`), e2.fillStyle = s2, e2.strokeStyle = `#7a5418`, e2.lineWidth = Math.max(1, 0.8 * o2), e2.lineJoin = `round`, e2.beginPath(), e2.moveTo(r2 * 0.55, 0), e2.quadraticCurveTo(r2 * 0.28, -i2 * 0.16, r2 * 0.12, -i2 * 0.48), e2.quadraticCurveTo(-r2 * 0.08, -i2 * 0.24, -r2 * 0.48, -i2 * 0.13), e2.lineTo(-r2 * 0.48, i2 * 0.13), e2.quadraticCurveTo(-r2 * 0.08, i2 * 0.24, r2 * 0.12, i2 * 0.48), e2.quadraticCurveTo(r2 * 0.28, i2 * 0.16, r2 * 0.55, 0), e2.closePath(), e2.fill(), e2.stroke();
  let c2 = i2 * 0.24, l2 = e2.createRadialGradient(-c2 * 0.3, -c2 * 0.3, c2 * 0.1, 0, 0, c2);
  l2.addColorStop(0, `#c8fff0`), l2.addColorStop(0.5, `#2fbf94`), l2.addColorStop(1, `#14705a`), e2.fillStyle = l2, e2.beginPath(), e2.arc(0, 0, c2, 0, Math.PI * 2), e2.fill(), e2.stroke(), e2.restore();
}
function Me(e2, t2, r2, i2) {
  let a2 = ee.dev === `phone`, s2 = r2 ? 24 : e2.fs(`x3`) / e2.k, c2 = n[t2], l2 = r2 ? 40 : i2 ? 46 : Math.max(64, Math.round(s2 * 1.9)), u2 = new w(e2, { dir: `row`, align: `center`, gap: r2 ? 10 : 14 }), f2 = u2.add(new w(e2, { w: l2, h: l2, shrink: 0 }));
  f2.add(new ue(e2, { w: l2, h: l2 }).src(`load:crest:${t2}`, o(`sect/crest-${t2}`))), f2.add(new E(e2, { abs: { x: l2 * 0.68, y: l2 * 0.68 } }, c2.faction, Math.round(l2 * 0.36)));
  let p2 = u2.add(new w(e2, { dir: `col`, align: `start`, gap: r2 ? 0 : 2, shrink: 1 })), m2 = p2.add(new C(e2, {}, { px: s2 * e2.k, weight: 800, color: `#ffe9a8`, halo: S.navy950, stroke: 3, shadowY: 2 }, _(t2))), te2 = p2.add(new C(e2, {}, { px: e2.fs(a2 || r2 || i2 ? `sm` : `lg`), weight: 700, color: `#ffffff`, halo: S.navy950, stroke: 2.5, shadowY: 1 }, d(`content.sect.${t2}.role`, c2.role))), h2 = null;
  if (!i2) {
    let n2 = p2.add(new w(e2, { dir: `row`, align: `center`, gap: 6, pad: [r2 ? 1 : 4, 0, 0, 0] }));
    n2.add(new T(e2, { w: 8, h: 8 }, (e3, t3, n3) => {
      e3.fillStyle = S.jade400, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 - 0.5 * t3, 0, Math.PI * 2), e3.fill();
    }));
    let i3 = c2.strengths.slice(0, r2 || ee.dev === `tablet` ? 1 : 2).map((e3, n3) => d(`content.sect.${t2}.strength.${n3}`, e3));
    h2 = n2.add(new C(e2, {}, { px: e2.fs(r2 ? `xs` : `md`), weight: 700, color: `#f4f1ff`, halo: S.navy950, stroke: 2, shadowY: 1 }, i3.join(` · `)));
  }
  return { box: u2, fit(e3) {
    let t3 = Math.max(1, e3 - l2 - (r2 ? 10 : 14));
    m2.style({ wrap: t3 }), te2.style({ wrap: t3 }), h2?.style({ wrap: Math.max(1, t3 - 14) });
  } };
}
function A(e2, t2) {
  let n2 = ee.narrow, r2 = ee.short, d2 = n2 && !r2, p2 = new pe(e2, { screen: true, depth: 9500, place: () => [0, 0], lay: {} }), g2 = p2.fs(`sm`), _2 = p2.top, v2 = p2.k, b2 = ne(), le2 = () => e2.scale.width / v2, ue2 = () => e2.scale.height / v2, ge2 = !t2 && !!e2.game.config.transparent && !!document.querySelector(`#boot, #splash, #underlay`), _e2 = !t2 && !e2.game.config.transparent, E2 = !(t2 || ge2) || x(), be2 = E2;
  function Se2() {
    E2 || (E2 = true, e2.tweens.add({ targets: p2.holder, alpha: 1, duration: 200, ease: `Cubic.easeOut`, onComplete: () => {
      be2 = true, He();
    } }));
  }
  E2 || p2.holder.setAlpha(0);
  let Ce2 = E2 ? null : e2.time.delayedCall(t2 ? 250 : 1200, Se2), A2 = () => innerWidth / b2 / 100, Ne2 = () => innerHeight / b2 / 100, Pe2 = h(`tkl_lastMap`) ?? ``, Fe = () => m.mapId || (m.screen === `boot` ? Pe2 : ``), j = O || (m.screen === `boot` ? `` : O = we(``)), M = t2 ? `` : ae(), N = ``, Ie = ``, P = null, F = _2.add(new T(p2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    let i2 = e3.createLinearGradient(0, 0, 0, r3);
    i2.addColorStop(0, S.sky100), i2.addColorStop(1, S.navy200), e3.fillStyle = i2, e3.fillRect(0, 0, n3, r3);
    let a2 = M && M !== N ? ke(M) : null;
    a2 && k(a2) && Oe(e3, a2, n3, r3, Te(M));
  })), Le = false, Re = true, ze = false, I = () => {
  }, Be = new Promise((e3) => {
    I = e3;
  }), Ve = setTimeout(() => I(), 1500), He = () => {
    Le && Re && (Se2(), be2 && I());
  }, L = _2.add(new T(p2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    P && k(P) && Oe(e3, P, n3, r3, Te(Ie));
  }));
  L.c.setAlpha(0);
  let R = 0, z = _2.add(new T(p2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    let i2 = ue2() * (n3 / le2());
    Ae(e3, P, n3, i2, i2 - r3);
  }));
  z.c.setAlpha(0);
  let Ue = (t3) => {
    if (t3 === N) return;
    N = t3;
    let n3 = t3 ? ke(t3) : null;
    F.c.setVisible(true);
    let r3 = (r4) => {
      if (N !== t3 || !L.c.active) return;
      P = n3, Ie = t3, L.asset = t3, L.update(`${t3}|${Date.now()}`), F.update(`bg|${t3}`), z.update(`${t3}|${R}`), ie(t3), e2.tweens.killTweensOf([L.c, z.c]);
      let i2 = () => {
        N === t3 && L.c.active && (F.c.setVisible(false), Le = true, He());
      };
      x() || _e2 || r4 && t3 === M || !E2 ? (L.c.setAlpha(1), z.c.setAlpha(1), i2()) : e2.tweens.add({ targets: [L.c, z.c], alpha: 1, duration: M ? 450 : 350, ease: `Cubic.easeOut`, onComplete: i2 });
    };
    n3 && (k(n3) ? r3(true) : n3.addEventListener(`load`, () => r3(false), { once: true }));
  }, We = r2 ? 84 : n2 ? 120 : 180, B = ke(o(a(l.locale))), V = _2.add(new T(p2, { abs: { x: 0, y: 0 }, w: We, h: We * 0.5 }, (e3, t3, n3) => {
    if (!k(B)) return;
    let r3 = n3 * B.naturalHeight / B.naturalWidth;
    e3.save(), e3.shadowColor = `rgba(20,30,60,0.6)`, e3.shadowOffsetY = 4 * t3, e3.shadowBlur = 10 * t3, e3.drawImage(B, 0, 0, n3, r3), e3.restore();
  }, 14)), H = false, Ge = () => {
    !H && k(B) && (V.lay.h = We * B.naturalHeight / B.naturalWidth, V.update(`logo|${V.lay.h}`), p2.dirty());
  };
  k(B) ? Ge() : B.addEventListener(`load`, Ge, { once: true });
  let U = _2.add(new w(p2, { abs: { x: 0, b: 0 }, dir: `col`, align: `stretch`, gap: n2 ? 6 : 10 })), Ke = U.add(new w(p2, { dir: `row`, align: `end`, pad: [0, 0, r2 ? 0 : d2 ? 4 : 8, 0] })), W = null, qe = t2 ? xe = Math.floor(Math.random() * y.length) : xe, Je = U.add(new w(p2, { dir: `row`, align: `start`, gap: n2 ? 8 : 10, justify: `center` }));
  d2 || Je.add(new w(p2, { pad: [2, 0, 0, 0] })).add(new de(p2, 16, `light-bulb`, S.gold200));
  let Ye = Je.add(new he(p2, { shrink: 1 }, { px: g2, weight: 700, color: `#f4f1ff`, halo: S.navy950, stroke: 2.5, shadowY: 1, align: `center` }, 1.45)), G = 0, Xe = () => {
    let e3 = qe;
    if (r2 && G) for (let t3 = 0; t3 < y.length; t3++) {
      let n3 = (qe + t3) % y.length;
      if (me(`700 ${g2}px "M PLUS Rounded 1c", system-ui, sans-serif`, ce(n3)) <= G * v2) {
        e3 = n3;
        break;
      }
    }
    Ye.text = ce(e3);
  }, K = n2 || r2 ? 16 : 28, q = n2 || r2 ? 11 : 20, Ze = n2 || r2 ? 6 : 9, Qe = (q - Ze) / 2, J = Math.round(K * 0.8), $e = U.add(new w(p2, { h: q })), et = -1, Y = $e.add(new T(p2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    let i2 = J * t3, a2 = n3 - 2 * i2, o2 = Qe * t3, s2 = Ze * t3;
    e3.fillStyle = `rgba(12,14,36,0.82)`, e3.beginPath(), e3.roundRect(i2, o2, a2, s2, s2 / 2), e3.fill(), e3.strokeStyle = `rgba(214,176,92,0.9)`, e3.lineWidth = Math.max(1, 0.9 * t3), e3.stroke();
    let c2 = Math.max(0, Math.min(1, m.loadPct));
    if (c2 > 0) {
      let n4 = 1.5 * t3, r4 = Math.max(s2, a2 * c2) - n4 * 2, l2 = e3.createLinearGradient(0, o2, 0, o2 + s2);
      l2.addColorStop(0, `#fff0a0`), l2.addColorStop(0.45, `#ffd34a`), l2.addColorStop(1, `#e8a422`), e3.save(), e3.shadowColor = `rgba(255,196,84,0.9)`, e3.shadowBlur = 6 * t3, e3.fillStyle = l2, e3.beginPath(), e3.roundRect(i2 + n4, o2 + n4, Math.max(0, r4), s2 - n4 * 2, (s2 - n4 * 2) / 2), e3.fill(), e3.restore();
    }
    for (let [i3, a3] of [[K * 0.5 * t3, -1], [n3 - K * 0.5 * t3, 1]]) je(e3, i3, r3 / 2, K * t3, q * t3, a3, t3);
  })), X = $e.add(new T(p2, { abs: { x: J, y: Qe } }, (e3, t3, n3, r3) => {
    let i2 = e3.createLinearGradient(0, 0, n3, 0);
    i2.addColorStop(0, `rgba(255,227,154,0)`), i2.addColorStop(0.6, S.gold200), i2.addColorStop(1, S.gold400), e3.fillStyle = i2, e3.beginPath(), e3.roundRect(0, 0, n3, r3, r3 / 2), e3.fill();
  })), Z = $e.add(new T(p2, { w: q * 2.4, h: q * 1.3 }, (e3, t3, n3, r3) => {
    e3.save(), e3.translate(n3 * 0.55, r3 / 2), e3.scale(n3 * 0.5, r3 * 0.22);
    let i2 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
    i2.addColorStop(0, `#ffffff`), i2.addColorStop(0.3, `#ffffff`), i2.addColorStop(0.55, `rgba(255,246,216,0.8)`), i2.addColorStop(1, `rgba(255,246,216,0)`), e3.fillStyle = i2, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
  }));
  Z.c.setBlendMode(D.BlendModes.SCREEN);
  let tt = U.add(new w(p2, { dir: `row`, align: `center`, justify: `between`, gap: 12 })), nt = tt.add(new w(p2, { dir: n2 ? `col` : `row`, align: n2 ? `stretch` : `center`, gap: n2 ? 4 : 12, shrink: 1 })), rt = nt.add(new C(p2, { shrink: 1 }, { px: g2, weight: 700, color: `#f4f1ff`, halo: S.navy950, stroke: 2.5, shadowY: 1 })), it = tt.add(new C(p2, { shrink: 0 }, { px: p2.fs(r2 ? `lg` : `xl`), weight: 800, color: S.gold100, halo: S.navy950, stroke: 2.5, shadowY: 1 })), Q = n2 ? nt.add(new w(p2, { dir: `row`, align: `center`, gap: 8 })) : nt, at = Q.add(new C(p2, { shrink: 1 }, { px: p2.fs(n2 ? `xs` : `sm`), weight: 700, color: S.gold200, halo: S.navy950, stroke: 2.5, shadowY: 1 }, u(`ui.loading.slow`)));
  at.shown = false;
  let ot = e2.time.delayedCall(3e4, () => {
    Q.add(new ve(p2, { shrink: 0 }, { variant: `gold`, size: n2 ? `xs` : `sm`, icon: `cycle`, text: u(`ui.crash.reload`) }, () => re())), at.shown = Q.shown = true, st();
  });
  Q !== nt && (Q.shown = false);
  let $ = null;
  c(() => import("../core/loadingMaps.js"), []).then((e3) => {
    H || ($ = e3, ct());
  });
  function st() {
    let e3 = le2(), t3 = ue2(), i2 = Math.max(16, 4 * A2()), a2 = De(b2);
    _2.lay.w = e3, _2.lay.h = t3, F.lay.w = L.lay.w = e3, F.lay.h = L.lay.h = t3, V.lay.abs = { x: 28 + a2.l, y: (r2 ? 10 : 18) + a2.t }, U.lay.w = e3 - i2 * 2 - a2.l - a2.r, U.lay.abs = { x: i2 + a2.l, b: r2 ? 8 : Math.max(14, 3 * Ne2()) + a2.b }, G = Math.min(n2 ? 760 : 960, U.lay.w) - 26, Ye.setWrap(G), Xe(), Y.lay.w = U.lay.w, Y.lay.h = q, X.lay.w = (U.lay.w - 2 * J) * 0.34, X.lay.h = Ze, W?.fit(U.lay.w), U.measure(), R = Math.round(Math.min(t3 * 0.6, Math.max(t3 * (d2 ? 0.3 : 0.26), U.mh + (U.lay.abs.b ?? 0) + (r2 ? 36 : d2 ? 56 : 72)))), z.lay.abs = { x: 0, y: t3 - R }, z.lay.w = e3, z.lay.h = R, z.update(`${Ie}|${R}`), p2.dirty();
  }
  function ct() {
    let e3 = Fe(), t3 = $?.MAPS[e3];
    j ? (Ue(Ee(j)), W || (W = Me(p2, j, r2, d2), Ke.add(W.box), st(), Re = false, se(o(`sect/crest-${j}`)).then(() => {
      Re = true, He();
    }, () => {
    }))) : Ue(i(ye(`art/login`, f.w, f.max, s).key)), Xe();
    let n3 = t3 && $ ? u(`ui.loading.entering`, { name: $.T.map(t3.id) }) : ``;
    rt.text = !t3 || !$ ? u(`ui.loading.loading`) : d2 ? n3 : `${n3} · ${$.T.mapLevelRange(t3.id)}`;
  }
  function lt() {
    let e3 = Math.max(0, Math.min(1, m.loadPct)), t3 = Math.round(e3 * 100);
    Z.shown = it.shown = e3 > 0, X.shown = e3 <= 0, !(t3 === et && e3 > 0) && (et = t3, it.text = `${t3}%`, Y.update(e3.toFixed(3)), ft());
  }
  let ut = -1, dt = -1;
  function ft() {
    let e3 = Math.max(0, Math.min(1, m.loadPct)), t3 = Y.w - 2 * J, n3 = J;
    (t3 !== ut || e3 !== dt) && (ut = t3, dt = e3, Z.lay.abs = { x: n3 + t3 * e3 - Z.lay.w * 0.6, y: (q - Z.lay.h) / 2 }, p2.dirty());
  }
  st();
  let pt = [fe(() => {
    m.mapId, m.screen, l.locale, ct();
  }), fe(() => {
    m.loadPct, lt();
  })], mt = x() ? null : e2.tweens.add({ targets: Z.c, alpha: { from: 0.75, to: 1 }, scaleX: { from: 0.9, to: 1.1 }, duration: 1400, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), ht = { v: 0 }, gt = x() ? null : e2.tweens.add({ targets: ht, v: 1, duration: 1600, repeat: -1, yoyo: true, ease: `Sine.easeInOut`, onUpdate: () => {
    X.shown && (X.c.x = Math.round((J + Math.max(0, Y.w - 2 * J - X.w) * ht.v) * v2));
  } }), _t = () => {
    st(), ct();
  };
  e2.scale.on(`resize`, _t);
  let vt = () => {
    H || (p2.layout(), ft(), p2.layout());
  };
  e2.events.on(D.Scenes.Events.UPDATE, vt);
  let yt = () => document.documentElement.toggleAttribute(`data-loading`, true), bt = t2 ? setTimeout(yt, 220) : (yt(), 0);
  return { destroy: () => {
    H = true;
    for (let e3 of pt) e3();
    ot.remove(), Ce2?.remove(), mt?.remove(), gt?.remove(), e2.scale.off(`resize`, _t), e2.events.off(D.Scenes.Events.UPDATE, vt), clearTimeout(bt), clearTimeout(Ve), I(), document.documentElement.removeAttribute(`data-loading`), p2.destroy();
  }, fadeOut: (t3) => {
    if (ze = true, W && (O = we(j), O && (te(`tkl_loadSect`, O), oe(Ee(O)))), x()) {
      t3();
      return;
    }
    e2.tweens.add({ targets: p2.holder, alpha: 0, duration: 320, ease: `Cubic.easeIn`, onComplete: t3 });
  }, settled: Be, opaque: () => !ze && E2 && Le && L.c.alpha >= 1 && p2.holder.alpha >= 1 };
}
var Ne = { id: `boot`, make: (e2) => {
  if (!g.get()) return;
  let t2 = A(e2, false);
  return t2.settled.then(() => e2.game?.events.once(D.Core.Events.POST_RENDER, v)), t2.destroy;
} }, Pe = class extends D.Scene {
  ui = null;
  stop = null;
  leaving = false;
  constructor() {
    super({ key: `loading` });
  }
  create() {
    this.cameras.main.setScroll(0, 0);
    let e2 = () => m.screen === `loading` || m.screen === `game` && !m.worldReady && !m.quiet, t2 = 0, n2 = false, r2 = () => {
      ++t2 < 2 || (this.game.events.off(D.Core.Events.POST_RENDER, r2), b.game = true);
    }, i2 = () => {
      n2 || (n2 = true, (this.ui?.settled ?? Promise.resolve()).then(() => {
        this.sys.isActive() ? this.game.events.on(D.Core.Events.POST_RENDER, r2) : b.game = true;
      }));
    };
    this.stop = fe(() => {
      let t3 = e2();
      if (t3 && (!this.ui || this.leaving)) this.ui?.destroy(), this.leaving = false, this.ui = A(this, !!this.game.scene.getScene(`world`)?.sys.isActive());
      else if (!t3 && this.ui && !this.leaving) {
        this.leaving = true;
        let e3 = this.ui;
        e3.fadeOut(() => {
          this.ui === e3 && (e3.destroy(), this.ui = null, this.leaving = false);
        });
      }
      i2();
    });
    let a2 = [`world`, `hud`, `hudTop`], o2 = false, s2 = () => {
      let e3 = this.game.scene.scenes;
      this.ui && e3[e3.length - 1] !== this && this.game.scene.bringToTop(`loading`);
      let t3 = !!this.ui?.opaque();
      if (t3 || o2) for (let e4 of a2) this.game.scene.getScene(e4)?.sys.setVisible(!t3);
      o2 = t3;
    };
    this.game.events.on(D.Core.Events.POST_STEP, s2);
    let c2 = () => {
      if (o2) for (let e3 of a2) this.game.scene.getScene(e3)?.sys.setVisible(true);
      this.game.events.off(D.Core.Events.POST_STEP, s2), this.game.events.off(D.Core.Events.POST_RENDER, r2), this.stop?.(), this.stop = null, this.ui?.destroy(), this.ui = null;
    };
    this.events.once(D.Scenes.Events.SHUTDOWN, c2), this.events.once(D.Scenes.Events.DESTROY, c2);
  }
};
export { A as n, Ne as r, Pe as t };
