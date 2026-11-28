// Thiên Kiếp Lục — src/game/windows/BuffBar.js
import "../core/rolldownRuntime.js";
import { fm as e, ph as t } from "../data/maps.js";
import { h as n, x as r } from "../data/farm.js";
import { _ as i, v as a } from "../core/i18nTranslator.js";
import { r as o, u as s } from "../core/gameSessionStore.js";
import { t as c } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as l } from "../core/indexClient.js";
import { l as u, t as d } from "../ui/copy.js";
import { t as f } from "../engine/phaser.js";
import { Q as p, n as m, r as h, z as g } from "../ui/canvasFlexLayoutNode.js";
import { I as _, M as v, _ as y, l as b } from "../ui/layout.js";
import { _ as x, i as S, k as C } from "../ui/pop.js";
f();
function w(e2, t2) {
  let r2 = Math.max(0, (e2?.until ?? 0) - t2), i2 = r2 / n;
  return { n: r2 > 0 ? e2?.streak ?? 0 : 0, frac: i2, low: i2 < 0.25 };
}
var T = (e2) => e2 >= 86400 ? i(`ui.buff.daysShort`, { n: Math.floor(e2 / 86400) }) : e2 >= 36e3 ? i(`ui.buff.hoursShort`, { n: Math.floor(e2 / 3600) }) : e2 >= 3600 ? ((e3) => {
  let t2 = Math.ceil(e3 / 60), n2 = Math.floor(t2 / 60), r2 = t2 % 60;
  return i(`ui.buff.hoursShort`, { n: n2 }) + (r2 ? i(`ui.buff.minutes`, { n: r2 }) : ``);
})(e2) : e2 >= 60 ? i(`ui.buff.minutes`, { n: Math.ceil(e2 / 60) }) : String(Math.ceil(e2)), E = `#streak`, D = `#a86a00`;
function O(f2) {
  let O2 = a.narrow, k2 = !O2 && !a.touch, A = k2 ? 38 : O2 || a.touch ? 26 : 30, j = O2 ? y().sideW : k2 ? 400 : 300, M = 11 + (k2 ? 6 : 0), N = new v(f2, { depth: 29, place: () => [y().cornerL, b()], lay: { dir: `row`, gap: 4, align: `start`, maxW: j } }), P = N.top, F = [], I = [], L = P.add(new h(N, { dir: `col`, gap: 4 })), R = new C(N, {}, A, true);
  R.measure();
  let z = Math.max(R.mw, a.touch ? 26 * g() / N.k : 0), B = (z - R.mw) / 2, V = Math.max(18, Math.ceil(N.fs(`xs`) / N.k * 1.6) + 8), H = Math.max(1, Math.min(6, Math.floor((j - V - z) / (z + 4)))), U = O2 ? 1 : 2, W = H * U;
  for (let e2 = 0; e2 < U; e2++) I.push(L.add(new h(N, { dir: `row`, gap: 4 })));
  for (let t2 = 0; t2 < W; t2++) {
    let l2 = I[Math.floor(t2 / H)].add(new h(N, { w: z, h: z + M })), _2 = l2.add(t2 ? new C(N, {}, A, true) : R);
    _2.lightSweep = true, _2.lay.abs = { x: B, y: B }, _2.footW = z + 2, _2.tapFloor = false, _2.tapMin = z * N.k / g(), _2.slotFont(N.fs(`xs`));
    let v2 = { box: l2, v: _2, count: _2.add(new m(N, { abs: { r: -1, y: -3 } }, { px: N.fs(a.short ? `microSm` : `micro`), weight: 800, color: `#ffffff`, halo: p.navy900, stroke: 2 })), id: ``, ends: 0 };
    _2.onTap(() => {
      if (v2.id === E) {
        x(f2, S(_2), () => {
          let e2 = w(o.farm, s());
          return i(`ui.streak.live`, { n: e2.n, pct: Math.round(r(e2.n) * 100), s: Math.ceil(e2.frac * n / 1e3) });
        }, i(`ui.streak.what`));
        return;
      }
      let t3 = e[v2.id];
      if (!t3) return;
      let a2 = o.effects?.find((e2) => e2.id === v2.id)?.stacks ?? 1, l3 = v2.id, p2 = v2.ends, m2 = `${c.effect(l3)}${a2 > 1 ? ` ×${a2}` : ``}`, h2 = t3.mods ? Object.entries(t3.mods).map(([e2, n2]) => u(e2, n2 * (t3.perStack ? a2 : 1))) : [];
      x(f2, S(_2), t3.aura ? m2 : () => `${m2} · ${d((o.effects?.find((e2) => e2.id === l3)?.ends ?? p2) - s()).replaceAll(` `, ` `)}`, [c.effectDesc(l3), ...h2].filter(Boolean).join(`
`));
    }), _2.sound = false, F.push(v2);
  }
  const soulBox = P.add(new h(N, { w: z, h: z + M })), soulIcon = soulBox.add(new C(N, {}, A, true));
  soulIcon.lay.abs = { x: B, y: B };
  soulIcon.footW = z + 2;
  soulIcon.setIcon(`skx-nt_phienPhap`);
  soulIcon.onTap(() => import("../core/windowManagerStore.js").then(({ d: open }) => open("soul", true)));
  const soulRefresh = () => {
    const d2 = window.__tklSoulInfo ?? {}, token = d2.wait ?? d2.jail ?? d2.punishment, near = (d2.markers ?? []).some((m2) => m2.near && (m2.canCapture || m2.canRescue));
    soulBox.shown = soulIcon.shown = !!(token || near || d2.channel || d2.bannerUntil > d2.at);
    const until = token?.until ?? token?.next ?? d2.channel?.until ?? d2.bannerUntil;
    soulIcon.corner = until ? T(Math.max(0, (until - (d2.at ?? Date.now())) / 1e3)) : near ? `!` : ``;
    N.dirty();
  };
  soulRefresh();
  window.addEventListener("tkl-soul-status", soulRefresh);
  let G = P.add(new h(N, { h: z, dir: `row`, align: `center`, pad: [0, 0, 0, 3] })).add(new m(N, {}, { px: N.fs(`xs`), weight: 700, color: `#ffffff`, halo: p.navy900 }));
  G.tapFloor = false, G.tapMin = 26;
  let K = [];
  G.onTap(() => x(f2, S(G), i(`ui.buff.title`), K.map((t2) => t2 === null ? i(`ui.streak.count`, { n: w(o.farm, s()).n }) : `${c.effect(t2.id)}${t2.stacks > 1 ? ` ×${t2.stacks}` : ``}${e[t2.id].aura ? `` : ` · ${d(t2.ends - s()).replaceAll(` `, ` `)}`}`).join(`
`)));
  let q = (n2) => t.includes(n2) ? 0 : n2 === `tmAn` ? 1 : e[n2].kind === `debuff` ? 2 : 3, J = /* @__PURE__ */ new Map(), Y = /* @__PURE__ */ new Set(), X = [], Z = ``, Q = _(() => {
    let t2 = [...o.effects ?? []].filter((t3) => e[t3.id].aura || t3.ends > l.sec).sort((e2, t3) => q(e2.id) - q(t3.id)), n2 = w(o.farm, s()), i2 = [...t2];
    n2.n >= 3 && i2.splice(t2.filter((e2) => q(e2.id) < 3).length, 0, null);
    let a2 = i2.slice(0, W);
    K = i2.slice(W), X = a2.map((e2) => e2?.id ?? E), F.forEach((t3, i3) => {
      let o2 = a2[i3];
      if (t3.box.shown = t3.v.shown = o2 !== void 0, o2 === void 0) {
        t3.id = ``;
        return;
      }
      if (o2 === null) {
        let e2 = n2.n >= 30;
        t3.v.setIcon(e2 ? `flame` : `crossed-swords`, e2 ? p.gold400 : D), t3.id = E, t3.ends = 0, t3.v.tint = n2.low ? p.rose500 : e2 ? p.gold400 : void 0, t3.count.text = String(n2.n), t3.v.corner = `${Math.round(r(n2.n) * 100)}%`, Y.delete(E);
        return;
      }
      let c3 = e[o2.id];
      t3.id !== o2.id && (t3.v.setIcon(c3.icon, c3.color), t3.v.tint = c3.kind === `debuff` ? p.rose500 : void 0), t3.id = o2.id, t3.ends = o2.ends;
      let u2 = Math.max(0, o2.ends - l.sec) / 1e3;
      t3.v.corner = c3.aura ? `` : T(u2), t3.count.text = o2.stacks > 1 ? String(o2.stacks) : ``;
      let d2 = J.get(o2.id);
      (!d2 || d2.ends !== o2.ends) && (d2 = { ends: o2.ends, ms: Math.max(1, o2.ends - s()) }, J.set(o2.id, d2));
      let f3 = !c3.aura && u2 < 5 && d2.ms > 8e3;
      f3 !== Y.has(o2.id) && (f3 ? Y.add(o2.id) : Y.delete(o2.id));
    }), G.text = i2.length > a2.length ? `+${i2.length - a2.length}` : ``, G.shown = i2.length > a2.length;
    let c2 = `${X.join()}|${G.text}`;
    c2 !== Z && (Z = c2, N.dirty());
  }), $ = -1;
  return { root: N, hideIn: [`story`, `decor`, `covered`], tick: () => {
    let t2 = s();
    for (let n3 of F) {
      if (!n3.id) continue;
      if (n3.id === E) {
        n3.v.sweep = 1 - w(o.farm, t2).frac, n3.v.c.setAlpha(1);
        continue;
      }
      let r2 = J.get(n3.id), i2 = e[n3.id];
      n3.v.sweep = i2?.aura || !r2 || r2.ms > 864e5 ? 0 : 1 - Math.max(0, n3.ends - t2) / r2.ms, n3.v.c.setAlpha(Y.has(n3.id) && Math.floor(t2 / 500) % 2 ? 0.45 : 1);
    }
    Math.round(b()) !== Math.round(N.top.y) && N.dirty();
    let n2 = X.length || soulBox.shown ? Math.round(N.top.mh) : 0;
    n2 !== $ && ($ = n2, document.documentElement.style.setProperty(`--buffs-h`, `${n2}px`));
  }, destroy: () => {
    window.removeEventListener("tkl-soul-status", soulRefresh);
    Q(), document.documentElement.style.removeProperty(`--buffs-h`), N.destroy();
  } };
}
var k = { id: `pf`, make: O };
export { k as block, O as buffBar };
