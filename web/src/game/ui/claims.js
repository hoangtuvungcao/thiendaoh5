// Thiên Kiếp Lục — src/game/ui/claims.js
import { _ as e } from "../core/i18nTranslator.js";
import { Q as t, i as n, n as r, r as i, rt as a, ut as o } from "./canvasFlexLayoutNode.js";
import { a as s, r as c } from "./parts.js";
import { I as l } from "./layout.js";
import { M as u, P as d, S as f } from "./pop.js";
import { r as p } from "./scroll.js";
import { t as m } from "./canvasButtonsAndInputs.js";
import "./window.js";
import { a as h, i as g } from "../data/reward.js";
function _(e2, n2, r2 = t.gold300) {
  return new f(e2, { abs: { x: -10, y: -10 }, w: n2 + 20, h: n2 + 20 }, (e3, t2, n3, i2) => {
    let a2 = e3.createRadialGradient(n3 / 2, i2 / 2, 0, n3 / 2, i2 / 2, n3 / 2);
    a2.addColorStop(0, o(r2, 0.85)), a2.addColorStop(0.55, o(r2, 0.45)), a2.addColorStop(1, o(r2, 0)), e3.fillStyle = a2, e3.fillRect(0, 0, n3, i2);
  }, 0, () => `chestglow|${r2}`);
}
var v = (e2, t2) => !!(e2 >> t2 & 1), y = class extends f {
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, (t3, o2, s2, c2) => {
      i2 && (t3.beginPath(), t3.roundRect(0, 0, s2, c2, a.sm * o2), t3.fillStyle = i2, t3.fill());
      let l2 = e2.fs(`xs`);
      t3.save(), t3.translate(s2 / 2, c2 / 2), t3.rotate(-Math.PI / 2), t3.font = `700 ${l2}px "M PLUS Rounded 1c", system-ui, sans-serif`, t3.fillStyle = r2, t3.textAlign = `center`, t3.textBaseline = `middle`, t3.fillText(n2, 0, l2 * 0.05), t3.restore();
    }), this.update(n2);
  }
}, b = class extends i {
  sc;
  focus;
  cols = [];
  claimAt = [];
  constructor(_2, b2, x) {
    super(_2, { dir: `row`, align: `stretch`, gap: 6, ...b2 });
    let S = x.itemSize ?? 26, C = Math.round(S * 1.12 + 16), w = Math.max(30, Math.round(S * 0.8)), T = x.labelW, E = this.add(new i(_2, { dir: `col`, align: `stretch`, w: T ?? 22 })), D = (i2, s2, c2, l2, f2) => {
      if (!T) return new y(_2, { h: C }, i2, s2, c2);
      let p2 = new n(_2, { h: C, dir: `col`, align: `center`, justify: `center`, gap: 3, pad: [2, 4] }, `pass-side-${c2}`, { r: a.md, fill: [[0, `#ffffff`], [1, c2]], border: [1.5, l2], drop: [[2, 0, o(t.navy900, 0.12)]] }), m2 = _2.fs(T < 72 ? `sm` : `md`), h2 = p2.add(new u(_2, {}, { px: m2, weight: 800, color: s2, align: `center` }, 1.15, 2, i2));
      return d(h2, m2, T - 8, 0.7), h2.setWrap(T - 8), f2 && p2.add(new n(_2, { dir: `row`, align: `center`, pad: [0, 6] }, `pass-side-open`, { r: a.pill, fill: t.gold700 })).add(new r(_2, {}, { px: _2.fs(`xs`), weight: 800, color: `#ffffff` }, e(`ui.welfare.opened`))), p2;
    };
    E.add(D(e(`ui.activity.trackFree`), t.navy800, t.sky100, t.sky400)), E.add(new i(_2, { h: w })), x.premium && E.add(D(e(`ui.activity.trackPremium`), t.gold900, t.gold200, t.gold500, x.pass)), this.sc = this.add(new p(_2, { grow: 1, shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, gap: 0, pad: [0, 0, x.claimText && x.premium ? 18 : 4, 0], align: `stretch` } }));
    let O = false, k = x.tiers.findIndex((e2, t2) => x.have < e2.need || !v(x.got, t2) || !!(x.pass && x.premium?.[t2] && !v(x.pg, t2)));
    this.focus = k < 0 ? Math.max(0, x.tiers.length - 1) : k, x.tiers.forEach((e2, u2) => {
      let d2 = x.have >= e2.need, p2 = (u2 + 1) % 5 == 0, y2 = x.premium?.[u2], b3 = x.tiers[u2 - 1]?.need ?? 0, T2 = x.tiers[u2 + 1]?.need, E2 = this.sc.content.add(new i(_2, { dir: `col`, align: `stretch`, minW: x.columnMin ?? 76 }));
      this.cols.push(E2);
      let D2 = (r2) => {
        let o2 = (r2 ? y2 : e2).reward, d3 = v(r2 ? x.pg : x.got, u2), f2 = x.can(u2, r2), p3 = r2 && !x.pass, b4 = E2.add(r2 ? new n(_2, { h: C, dir: `row`, align: `center`, justify: `center` }, `pass-lane-p`, { r: 0, fill: t.gold100 }) : new i(_2, { h: C, dir: `row`, align: `center`, justify: `center` })), w2 = b4.add(new i(_2, { dir: `row`, align: `center`, justify: `center`, pad: [5, 6] })), T3 = w2.add(new g(_2, {}, o2, S, f2 ? { onclaim: () => x.onclaim(u2, r2) } : {}));
        if (h(T3.cells, 1.5), d3 && T3.c.setAlpha(0.7), d3 || p3 ? w2.add(new n(_2, { abs: { r: -2, y: 0 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `pass-mark${d3 ? `ok` : `lock`}`, { r: a.pill, border: [2, `#ffffff`], fill: d3 ? t.jade400 : t.gold200 })).add(new c(_2, 14, d3 ? `check-mark` : `padlock`, d3 ? `#ffffff` : t.gold900)) : f2 && w2.add(new s(_2, { abs: { r: -2, y: -2 } })), f2 && r2 && x.claimText && !O) {
          O = true;
          let e3 = b4.add(new i(_2, { abs: { x: 0, y: C - 15 }, w: x.columnMin ?? 76, dir: `row`, justify: `center` }));
          e3.add(new m(_2, {}, { size: `xs`, variant: `gold`, text: x.claimText, busy: x.busy?.(u2, r2) }, () => x.onclaim(u2, r2))), this.claimAt.push([E2, e3]);
        }
        if (f2 && (w2.onTap(() => x.onclaim(u2, r2)), x.busy)) {
          let e3 = w2.add(new c(_2, 18, `cycle`, t.gold800));
          e3.lay.abs = { r: 4, y: 4 };
          let n2 = l(() => {
            let t2 = !!x.busy?.(u2, r2);
            e3.shown = t2, w2.c.setAlpha(t2 ? 0.6 : 1);
          });
          w2.c.once(`destroy`, n2);
        }
      };
      D2(false);
      let k2 = (e3, t2) => Math.max(0, Math.min(1, (x.have - e3) / Math.max(1, t2 - e3))), A = u2 > 0 ? k2(b3, e2.need) : 0, j = T2 === void 0 ? 0 : k2(e2.need, T2), M = E2.add(new i(_2, { h: w, dir: `row`, align: `center`, justify: `center` }));
      M.add(new f(_2, { abs: { x: 0, y: 0 }, w: x.columnMin ?? 76, h: w }, (e3, n2, r2, i2) => {
        let a2 = i2 / 2, o2 = Math.max(8, w * 0.32) * n2;
        e3.lineWidth = o2;
        let s2 = (t2, n3, r3, i3) => {
          if (n3 <= t2) return;
          let s3 = e3.createLinearGradient(0, a2 - o2 / 2, 0, a2 + o2 / 2);
          s3.addColorStop(0, r3), s3.addColorStop(1, i3), e3.strokeStyle = s3, e3.beginPath(), e3.moveTo(t2, a2), e3.lineTo(n3, a2), e3.stroke();
        };
        u2 > 0 && (s2(0, r2 / 2, `#e3e8f0`, `#c3ccdb`), s2(0, r2 / 2 * Math.max(0, A * 2 - 1), `#8fe39a`, t.jade600)), T2 !== void 0 && (s2(r2 / 2, r2, `#e3e8f0`, `#c3ccdb`), s2(r2 / 2, r2 / 2 + r2 / 2 * Math.min(1, j * 2), `#8fe39a`, t.jade600));
      }, 0, () => `pass-rail|${u2}|${x.have}|${w}`));
      let N = Math.round(w * (p2 ? 1.02 : 0.94));
      M.add(new n(_2, { h: N, minW: N, dir: `row`, align: `center`, justify: `center`, pad: [0, 4] }, `pass-coin${d2 ? `r` : ``}${N}`, d2 ? { r: a.pill, radial: { cx: 0.38, cy: 0.32, stops: [[0, `#fff3b8`], [0.55, t.gold400], [1, t.gold600]] }, border: [1.5, t.gold800], inset: [[1.5, `rgba(255,255,255,0.6)`]], drop: [[2, 0, o(t.navy900, 0.2)]] } : { r: a.pill, radial: { cx: 0.38, cy: 0.32, stops: [[0, `#ffffff`], [0.6, `#d5dbe6`], [1, `#a9b3c5`]] }, border: [1.5, `#7f8aa0`], inset: [[1.5, `rgba(255,255,255,0.6)`]], drop: [[2, 0, o(t.navy900, 0.15)]] })).add(new r(_2, {}, { px: _2.fs(w >= 38 ? `md` : p2 ? `sm` : `xs`), weight: 900, color: d2 ? t.navy900 : t.ink700 }, x.label(e2.need))), y2 && D2(true);
    });
  }
  arrange(e2, t2, n2, r2) {
    let i2 = !this.sc.w;
    for (let e3 of this.cols) {
      let t3 = e3.kids[1]?.kids[0];
      t3 && (t3.lay.w = e3.w || e3.mw);
    }
    for (let [e3, t3] of this.claimAt) t3.lay.w = e3.w || e3.mw;
    if (super.arrange(e2, t2, n2, r2), i2 && this.sc.w) {
      let e3 = this.cols[this.focus];
      e3 && this.sc.scrollTo(e3.x - this.sc.w / 3);
    }
  }
};
export { _ as n, b as t };
