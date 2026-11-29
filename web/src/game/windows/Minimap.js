// Thiên Kiếp Lục — src/game/windows/Minimap.js
import { a as pingConnection } from "../network/net.js";
import { startPing } from "../plugins/wsPing.js";
import { developerToolsEnabled } from "../plugins/customHooks.js";
import "../core/rolldownRuntime.js";
import { $ as e } from "../core/client.js";
import { t } from "../data/maps.js";
import { li as n } from "../data/tinhVuc.js";
import { c as r, f as i, i as a } from "../ui/lines.js";
import { o, s, t as c } from "../core/settings.js";
import { _ as l, v as u } from "../core/i18nTranslator.js";
import { r as d, t as f } from "../core/gameSessionStore.js";
import { a as p, n as m, o as h } from "../core/phaserSceneBridge.js";
import { c as ee } from "../core/responsiveUiScaler.js";
import { a as te } from "../screens/LoginAndServerGateScreen.js";
import { t as g } from "../core/art.v2.js";
import { t as _ } from "../hud/lines.js";
import { d as v, f as ne } from "../core/windowManagerStore.js";
import { Z as y, f as re, m as ie } from "../hud/BossDamageRankingHud.js";
import { t as ae } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as oe } from "../core/indexClient.js";
import { Ot as se, go as ce, o as b } from "../network/net.js";
import { n as le } from "../engine/motion.js";
import { t as x } from "../engine/phaser.js";
import { t as S } from "../ui/font.js";
import { t as C } from "../hud/MinimapNpcMarkersHud.js";
import { Q as w, X as ue, a as de, ct as fe, dt as T, i as E, n as D, r as O, rt as k } from "../ui/canvasFlexLayoutNode.js";
import { r as A } from "../ui/parts.js";
import { I as j, M as pe, _ as me, v as M } from "../ui/layout.js";
import { _ as N, i as P, m as he } from "../ui/pop.js";
import { c as ge } from "../ui/portrait.js";
import { i as _e, s as ve } from "../core/hudSurface.js";
import { a as ye } from "../core/hubSurface.js";
import { t as be } from "../core/coach.js";
import { i as xe } from "../core/nav.js";
import { n as Se } from "../core/overlays.js";
x();
function F(e2, t2, n2) {
  let r2 = Math.max(e2 / t2.w, e2 / t2.h) * (n2 ? 1.9 : 1.35), i2 = p.me ?? { x: t2.w / 2, y: t2.h / 2 }, a2 = (e3, t3, n3) => Math.min(n3, Math.max(t3, e3));
  return { s: r2, ox: a2(e2 / 2 - i2.x * r2, e2 - t2.w * r2, 0), oy: a2(e2 / 2 - i2.y * r2, e2 - t2.h * r2, 0) };
}
var Ce = e({ ok: false }), I = null, L = () => {
  if (!I) {
    let e2 = g.sticker(`an-tong-van`);
    e2 && (I = new Image(), I.onload = () => Ce.ok = true, I.src = e2);
  }
  return Ce.ok ? I : null;
}, we = () => ({ face: Math.PI / 2, prev: null });
function Te(e2, t2, r2, i2, a2, o2, s2) {
  let { s: c2, ox: l2, oy: u2 } = F(t2, i2, o2);
  e2.imageSmoothingEnabled = true, e2.fillStyle = `#cfe0fa`, e2.fillRect(0, 0, t2, t2), e2.drawImage(a2, l2, u2, i2.w * c2, i2.h * c2);
  let f2 = (t3, n2, i3, a3) => {
    e2.fillStyle = i3, e2.beginPath(), e2.arc(l2 + t3 * c2, u2 + n2 * c2, a3 * r2, 0, Math.PI * 2), e2.fill();
  };
  for (let t3 of n(i2, d.sect)) e2.fillStyle = `#8ac8ff`, e2.fillRect(l2 + t3.x * c2, u2 + t3.y * c2, Math.max(3 * r2, t3.w * c2), Math.max(3 * r2, t3.h * c2));
  for (let e3 of p.monsters) f2(e3.x, e3.y, e3.boss ? `#ff3a3a` : e3.rare ? `#fff27a` : e3.elite ? `#f5a30a` : `#c8503a`, e3.boss || e3.rare ? 4 : e3.elite ? 3 : 1.6);
  e2.font = `900 ${11 * r2}px ${S()}`, e2.textAlign = `center`, e2.textBaseline = `bottom`, e2.lineJoin = `round`;
  for (let t3 of i2.npcs) {
    let n2 = C(t3.id), i3 = n2 === `!` || n2 === `?`;
    if (f2(t3.x, t3.y, i3 ? `#b87400` : `#2fa866`, n2 ? 3.2 : 2.2), !i3) continue;
    let a3 = l2 + t3.x * c2, o3 = u2 + t3.y * c2 - 2.5 * r2;
    e2.lineWidth = 3.5 * r2, e2.strokeStyle = `#1d2a48`, e2.strokeText(n2, a3, o3), e2.fillStyle = n2 === `?` ? `#ffd23a` : `#fff1b8`, e2.fillText(n2, a3, o3);
  }
  for (let e3 of p.players) f2(e3.x, e3.y, e3.mate ? `#1fbf6a` : `#2f6fd6`, e3.mate ? 3 : 2);
  let m2 = y();
  if (m2 && m2.map === i2.id) {
    let n2 = l2 + m2.x * c2, i3 = u2 + m2.y * c2, a3 = 6.5 * r2, o3 = a3 + 2;
    if (n2 >= o3 && n2 <= t2 - o3 && i3 >= o3 && i3 <= t2 - o3) {
      e2.fillStyle = `#fff6e0`, e2.strokeStyle = `#1d2a48`, e2.lineWidth = 1.5 * r2, e2.beginPath(), e2.arc(n2, i3, a3, 0, Math.PI * 2), e2.fill(), e2.stroke();
      let t3 = L();
      t3 && e2.drawImage(t3, n2 - a3 * 0.85, i3 - a3 * 0.85, a3 * 1.7, a3 * 1.7);
    } else {
      let s3 = Math.atan2(i3 - t2 / 2, n2 - t2 / 2), c3 = Math.min(t2 - o3, Math.max(o3, n2)), l3 = Math.min(t2 - o3 - 16 * r2, Math.max(o3, i3));
      e2.save(), e2.translate(c3, l3), e2.rotate(s3), e2.fillStyle = `#f2a25c`, e2.strokeStyle = `#1d2a48`, e2.lineWidth = 1.5 * r2, e2.beginPath(), e2.moveTo(a3, 0), e2.lineTo(-a3 * 0.7, -a3 * 0.75), e2.lineTo(-a3 * 0.7, a3 * 0.75), e2.closePath(), e2.fill(), e2.stroke(), e2.restore();
    }
  }
  p.dest && p.me && (e2.setLineDash([3 * r2, 3 * r2]), e2.strokeStyle = `rgba(255, 200, 40, 0.9)`, e2.lineWidth = 1.5 * r2, e2.beginPath(), e2.moveTo(l2 + p.me.x * c2, u2 + p.me.y * c2), e2.lineTo(l2 + p.dest.x * c2, u2 + p.dest.y * c2), e2.stroke(), e2.setLineDash([]), f2(p.dest.x, p.dest.y, `#ffd23a`, 3.5), e2.strokeStyle = `#7a4a00`, e2.lineWidth = r2, e2.stroke());
  let h2 = p.me;
  if (!h2) return ``;
  s2.prev && Math.hypot(h2.x - s2.prev.x, h2.y - s2.prev.y) > 0.05 && (s2.face = Math.atan2(h2.y - s2.prev.y, h2.x - s2.prev.x)), s2.prev = { x: h2.x, y: h2.y };
  let ee2 = l2 + h2.x * c2, te2 = u2 + h2.y * c2, g2 = 6 * r2, _2 = s2.face, v2 = (e3, t3) => [ee2 + Math.cos(_2 + e3) * g2 * t3, te2 + Math.sin(_2 + e3) * g2 * t3];
  return e2.beginPath(), e2.moveTo(...v2(0, 1)), e2.lineTo(...v2(2.45, 0.8)), e2.lineTo(...v2(Math.PI, 0.35)), e2.lineTo(...v2(-2.45, 0.8)), e2.closePath(), e2.fillStyle = `#ffe27a`, e2.fill(), e2.strokeStyle = `#1d2a48`, e2.lineWidth = 1.2 * r2, e2.lineJoin = `round`, e2.stroke(), `${Math.floor(h2.x)}, ${Math.floor(h2.y)}`;
}
var Ee = () => Math.max(0, c.indexOf(s.camZoom));
function De(e2) {
  let t2 = c[Ee() + e2];
  t2 !== void 0 && (s.camZoom = t2, o(), h.scene?.fitCamera());
}
function Oe() {
  _.list = null, b(`lineList`, {});
}
function ke(e2, t2) {
  let n2 = [l(`ui.line.load.${r(e2)}`), l(`ui.line.count`, { n: e2.n, cap: e2.cap })];
  return t2 && e2.line === 1 && n2.push(l(`ui.line.boss`)), n2.join(` · `);
}
function Ae(e2) {
  e2.line !== _.line && b(`lineGo`, { line: e2.line });
}
var je = 45e3;
function Me(e2, t2, n2, r2, i2) {
  if (!e2.textures.exists(t2)) {
    let a2 = e2.textures.createCanvas(t2, n2, r2);
    i2(a2.context), a2.refresh();
  }
  return t2;
}
function touchControlLayout(size, scale) {
  // Reserve separate CSS-sized cells so zoom and line switching cannot steal
  // each other's taps when the HUD is scaled down on a phone.
  const hit = 44 / scale, gap = 6 / scale, edge = 2, x = size - edge - hit, y = (size - hit * 2 - gap) / 2;
  return {
    button: 32 / scale,
    glyph: 14 / scale,
    zoom: [{ x, y, w: hit, h: hit }, { x, y: y + hit + gap, w: hit, h: hit }],
    line: { x: edge, y: size - edge - hit, w: x - gap - edge, h: hit },
    north: { x: edge, y: size - edge - hit - gap - 24 },
  };
}
function R(e2) {
  const networkPing = startPing(() => {
    We.text = developerToolsEnabled ? `${m.fps} FPS  ${networkPing.text}` : networkPing.text;
    d2.dirty();
  }, pingConnection);
  let n2 = u.narrow, r2 = u.touch, o2 = r2 ? Math.max(me().minimapW, 104 / ee() + 6) : me().minimapW, s2 = o2 - 6, touchControls = r2 ? touchControlLayout(s2, ee()) : null, d2 = new pe(e2, { depth: 30, place: (e3, t2, n3) => [e3 - me().cornerR - n3, me().edgeTop] }), h2 = d2.k, g2 = d2.top, y2 = (e3) => d2.fs(e3) / h2;
  g2.add(new E(d2, { abs: { x: 0, y: 0 }, w: o2, h: o2 }, ye() ? `mm-mist-frame` : `mm-paper-frame`, ye() ? { ..._e, r: k.sm + 3 } : { r: k.sm + 1, fill: `#ffffff`, drop: [[2, 0, T(0.2)], [4, 10, T(0.14)]] }));
  let b2 = g2.add(new O(d2, { abs: { x: 3, y: 3 }, w: s2, h: s2 })), x2 = Math.round(s2 * h2), S2 = `ui:minimap@${x2}`, C2 = e2.textures.exists(S2) ? e2.textures.get(S2) : e2.textures.createCanvas(S2, x2, x2);
  C2.context.fillStyle = w.sky300, C2.context.fillRect(0, 0, x2, x2), C2.refresh();
  let F2 = e2.add.image(0, 0, S2).setOrigin(0, 0).setDisplaySize(s2 * h2, s2 * h2);
  b2.c.add(F2);
  let Ce2 = Me(e2, `ui:mm-vig@${x2}`, x2, x2, (e3) => {
    e3.save(), e3.beginPath(), e3.roundRect(0, 0, x2, x2, k.sm * h2), e3.clip(), e3.shadowColor = T(0.45), e3.shadowBlur = 14 * h2, e3.fillStyle = `#000`, e3.beginPath(), e3.rect(-x2, -x2, x2 * 3, x2 * 3), e3.roundRect(0, 0, x2, x2, k.sm * h2), e3.fill(`evenodd`), e3.restore();
  });
  b2.c.add(e2.add.image(0, 0, Ce2).setOrigin(0, 0).setDisplaySize(s2 * h2, s2 * h2)), F2.setInteractive({ useHandCursor: true });
  let I2 = 0;
  F2.on(`pointerdown`, (e3, t2, n3, r3) => {
    r3.stopPropagation(), I2 = performance.now();
  }), F2.on(`pointerup`, (e3, t2, n3, r3) => {
    r3.stopPropagation(), I2 && (I2 = 0, v(`map`));
  }), F2.on(`pointerout`, () => I2 = 0);
  let L2 = r2 ? 32 : 24, R2 = r2 ? Math.max(0, (44 / ee() - L2) / 2) : 0, z2 = b2.add(new O(d2, { abs: { x: 4 - R2, y: 4 - R2 }, pad: R2 })), Ne = z2.add(new E(d2, { w: L2, h: L2, dir: `row`, justify: `center`, align: `center` }, `mm-stick`, ue(k.sm)));
  Ne.add(new A(d2, M(14), `treasure-map`, w.navy800, true)), z2.tapMin = 26, z2.onTap(() => v(`map`), () => N(e2, P(Ne), l(`ui.map.expand`))), z2.shown = !n2;
  let Pe = b2.add(new E(d2, { abs: touchControls ? { x: 30, y: touchControls.north.y + 4 } : { r: 4, b: 4 }, ...(touchControls ? { w: touchControls.zoom[0].x - 6 / ee() - 30 } : {}), dir: `row`, align: `center`, gap: 2, pad: [0, 6], h: y2(`xs`) * 1.5 }, `mm-xy-dark`, { r: k.md, fill: T(0.55) })), Fe = Pe.add(new D(d2, {}, { px: d2.fs(`xs`), weight: 800, color: `#ffffff` }));
  Pe.shown = false;
  let Le = n2 ? 2 : 4, B = b2.add(new O(d2, touchControls ? { abs: { x: touchControls.line.x, y: touchControls.line.y }, w: touchControls.line.w, h: touchControls.line.h, justify: `center` } : { abs: { x: Le, b: Le } })), V = B.add(new E(d2, { dir: `row`, align: `center`, gap: 3, pad: n2 ? [2, 4] : [2, 5], ...(touchControls ? { w: touchControls.line.w, h: touchControls.button, justify: `center` } : {}) }, `mm-stick-pill`, ue(k.pill))), Re = V.add(new D(d2, { h: y2(`xs`) }, { px: d2.fs(`xs`), weight: 800, color: w.ink900 }));
  V.add(new A(d2, M(10), `cycle`, w.ink900, true)).shown = !(r2 && n2), B.shown = false;
  let H = touchControls?.button ?? 22, U = n2 ? 2 : 4, W = n2 ? 8 : 3, G = (s2 - (H * 2 + W)) / 2, ze = (t2, n3) => Me(e2, `ui:mm-zoomg-${t2 ? `in` : `out`}${n3 ? `-off` : ``}@${H}x${h2.toFixed(3)}`, Math.round(H * h2), Math.round(H * h2), (e3) => {
    let r3 = Math.round(H * h2);
    e3.fillStyle = n3 ? fe(w.navy800, 35, `#ffffff`) : w.navy800;
    let i2 = (touchControls?.glyph ?? 10) * h2, a2 = 2.5 * h2, o3 = r3 / 2 - h2;
    e3.fillRect((r3 - i2) / 2, o3 - a2 / 2, i2, a2), t2 && e3.fillRect((r3 - a2) / 2, o3 - i2 / 2, a2, i2);
  }), Be = (t2) => {
    let i2 = touchControls?.zoom[t2 ? 0 : 1], a2 = b2.add(new O(d2, i2 ? { abs: { x: i2.x, y: i2.y }, w: i2.w, h: i2.h, align: `center`, justify: `center` } : { abs: { r: U, y: t2 ? G : G + H + W } }));
    a2.tapFloor = !touchControls;
    let o3 = a2.add(new E(d2, { w: H, h: H }, `mm-stick`, ue(k.sm))).add(new de(d2, { abs: { x: 0, y: 0 }, w: H, h: H }));
    return a2.tapMin = touchControls ? 44 : 26, a2.onTap(() => De(t2 ? 1 : -1), () => N(e2, P(o3), l(t2 ? `ui.map.zoomIn` : `ui.map.zoomOut`))), o3;
  }, Ve = Be(true), He = Be(false), Ue = b2.add(new E(d2, { abs: touchControls?.north ?? (n2 ? { r: 2, b: 2 } : { r: 2, y: 2 }), w: 24, h: 24, dir: `row`, justify: `center`, align: `center` }, `mm-north`, { r: k.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#6f98dc`], [1, fe(w.navy900, 74, `#6f98dc`)]] }, drop: [[3, 0, T(0.3)]] })).add(new D(d2, {}, { px: d2.fs(`xs`), weight: 700, color: `#ffffff` }, l(`ui.map.northShort`))), We = b2.add(new E(d2, { abs: { x: n2 ? 2 : 4 + L2 + 3, y: n2 ? 2 : 4 }, dir: `row`, align: `center`, pad: [0, n2 ? 3 : 4], h: y2(`xs`) * 1.5, ...(touchControls ? { w: touchControls.zoom[0].x - 6 / ee() - (n2 ? 2 : 4 + L2 + 3) } : {}) }, `mm-xy-dark`, { r: k.md, fill: T(0.55) })).add(new D(d2, {}, { px: d2.fs(u.short ? `microSm` : `xs`), weight: 800, color: `#ffffff` })), Ge = s2 - 4 - (U + H + 3), K = (n2 ? g2 : b2).add(new E(d2, n2 ? { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: 4, pad: [2, 9, 2, 6] } : { abs: { x: 2, y: 0 }, w: Ge, dir: `col`, align: `center`, gap: 2, pad: [5, 4] }, n2 ? `mm-conn-plate` : `mm-conn-mist`, n2 ? { r: k.sm, fill: `rgba(23,40,63,0.85)`, drop: [[2, 0, w.navy950]] } : { ..._e, fill: `rgba(23,40,63,0.85)` })), Ke = K.add(new A(d2, M(n2 ? 16 : 14), `cycle`)), qe = K.add(new D(d2, {}, n2 ? { px: d2.fs(`sm`), weight: 800, ...ve } : { px: d2.fs(`xs`), weight: 700, ...ve, align: `center`, wrap: Ge - 8 }));
  K.shown = false;
  let Je = 0, q = false, Ye = ``;
  K.onTap(() => {
    q && Se();
  });
  let Xe = y2(n2 ? `xs` : `sm`), J = M(n2 ? 14 : 17);
  ye() || g2.add(new ge(d2, `ui/hud-a-mm`, [o2, o2], [21, 37, 400, 359], [120, 300, 120, 270], 16, 0.18));
  let Y = g2.add(new E(d2, { abs: { x: 0, y: o2 + (n2 ? 1 : 3) }, dir: `row`, align: `end`, gap: 5, h: Xe * 1.25 + 4, pad: [0, 4, 0, 4] }, `mm-plate-b`, null)), X = Y.add(new D(d2, {}, { px: d2.fs(n2 ? `xs` : `sm`), weight: 900, color: w.rose200, halo: w.navy900, stroke: 3 }, l(`ui.xwar.tag`)));
  X.onTap(() => N(e2, P(X), l(`ui.cross.backTip`, { srv: te.xinfo.home })));
  let Ze = Y.add(new D(d2, {}, { px: d2.fs(n2 ? `xs` : `md`), weight: 900, color: w.gold200, halo: w.navy900, stroke: 3.5 })), Qe = Y.add(new D(d2, {}, { px: d2.fs(n2 ? `xs` : `md`), weight: 900, color: w.gold200, halo: w.navy900, stroke: 3.5 })), Z = Y.add(new O(d2, { w: J + 1, h: J - 6, dy: -(Xe * 1.25 - (J - 6)) / 2 }));
  Z.add(new A(d2, J, `crossed-swords`)).lay.abs = { x: 1, y: -3 }, Z.onTap(() => N(e2, P(Z), l(`ui.pk.zone.pk`))), Z.sound = false, g2.lay = { w: o2, h: o2 };
  let Q = null, $e = () => {
    let t2 = i(f.mapId);
    Q = xe(e2, P(V), (_.list ?? []).map((e3) => ({ icon: t2 && e3.line === 1 ? `crowned-skull` : `three-friends`, label: l(`ui.line.n`, { line: e3.line }), sub: ke(e3, t2), checked: e3.line === _.line, onTap: () => Ae(e3) })), 270, { title: l(`ui.line.title`), help: [l(`ui.line.about`), ...t2 ? [l(`ui.line.bossNote`)] : [], l(`ui.line.rules`, { secs: a / 1e3 })], loading: !_.list });
  };
  B.tapFloor = !touchControls, B.tapMin = touchControls ? 44 : 0, B.onTap(() => {
    Oe(), $e();
  }, () => N(e2, P(V), l(`ui.line.tip`, { line: _.line })));
  let et = we(), $ = null, tt = 0, nt = null, rt = false, it = () => {
    nt = null, tt = performance.now(), rt || C2.refresh();
  }, at = [networkPing.stop, j(() => {
    let e3 = f.mapId ? t[f.mapId] : void 0, r3 = p.base;
    if (p.players.length, p.monsters.length, !e3 || !r3) return;
    let i2 = C2.context, a2 = Te(i2, x2, h2, e3, r3, n2, et);
    i2.save(), i2.globalCompositeOperation = `destination-in`, i2.beginPath(), i2.roundRect(0, 0, x2, x2, k.sm * h2), i2.fill(), i2.restore();
    let o3 = 250 - (performance.now() - tt);
    o3 <= 0 ? it() : nt ||= setTimeout(it, o3), !n2 && a2 && (Fe.text = `(${a2.replace(/\s/g, ``)})`, Pe.shown = true);
  }), j(() => {
    Ue.text = l(`ui.map.northShort`), X.text = l(`ui.xwar.tag`);
    let e3 = f.mapId, r3 = e3 ? t[e3] : void 0, i2 = e3 ? re(e3) : ``;
    Y.shown = !!e3 && !(n2 && ne.connection === `lost`), X.shown = ce() && e3 !== `chienTruong`, Ze.text = i2;
    let a2 = e3 && r3?.levelRange ? ae.mapLevelRange(e3) : ``, s3 = !n2 && !ce() && !!a2 && i2.length + a2.length <= 24;
    Qe.text = s3 ? `· ${a2}` : ``, Qe.shown = s3, Z.shown = !!ie();
    let c2 = n2 ? -10 : -8, u2 = o2 - c2 * 2;
    Y.lay.maxW = u2 + 60, Y.measure(), Y.lay.abs = { x: Y.mw <= u2 ? c2 + (u2 - Y.mw) / 2 : c2 + u2 - Y.mw, y: o2 + (n2 ? 1 : 3) }, d2.dirty();
  }), j(() => {
    We.text = developerToolsEnabled ? `${m.fps} FPS  ${networkPing.text}` : networkPing.text, d2.dirty();
  }), j(() => {
    B.shown = !!_.line, Re.text = _.line ? l(`ui.line.n`, { line: _.line }) : ``;
  }), j(() => {
    _.list, _.line, Q && he() === Q ? $e() : Q = null;
  }), j(() => {
    let e3 = Ee();
    Ve.src(ze(true, e3 >= c.length - 1)), He.src(ze(false, e3 <= 0));
  }), j(() => {
    let t2 = ne.connection === `lost`;
    t2 ? Je ||= oe.sec : Je = 0, q = t2 && oe.sec - Je >= je, K.shown = t2, qe.text = t2 ? q ? l(n2 ? `ui.conn.tapRejoin` : `ui.conn.lostLong`) : n2 ? l(`ui.conn.reconnecting`) : ne.connectionMsg || l(`ui.conn.retrying`) : ``, t2 && (K.measure(), K.lay.abs = n2 ? { x: Math.min((o2 - K.mw) / 2, o2 + 10 - K.mw), y: o2 + 1 } : { x: 2, y: (s2 - K.mh) / 2 });
    let r3 = t2 && !q && !le();
    !r3 && $ && ($.remove(), $ = null, Ke.img.setAngle(0)), r3 && !$ && ($ = e2.tweens.add({ targets: Ke.img, angle: 360, duration: 1600, repeat: -1 }));
    let i2 = `${t2}|${qe.text}`;
    i2 !== Ye && (Ye = i2, d2.dirty());
  })];
  return se.set(`minimap`, () => be(e2, d2.top)), { root: d2, hideIn: [`story`, `decor`, `covered`], destroy: () => {
    for (let e3 of at) e3();
    rt = true, nt && clearTimeout(nt), $?.remove(), se.delete(`minimap`), d2.destroy();
    for (let t2 of [S2]) e2.textures.exists(t2) && e2.textures.remove(t2);
  } };
}
var z = { id: `minimap`, make: R, mist: true };
export { z as block, R as minimap };
