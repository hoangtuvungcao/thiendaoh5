// Thiên Kiếp Lục — src/game/engine/cast.js
import "../core/rolldownRuntime.js";
import { wt as e } from "../data/nguyenThan.js";
import { n as t, o as n } from "../data/artIndex.js";
import { a as r, p as i, u as a } from "./tex.js";
import { n as o } from "./motion.js";
import { t as s } from "./phaser.js";
import { Q as c, h as l, ut as u } from "../ui/canvasFlexLayoutNode.js";
import { T as d, w as f } from "../ui/pop.js";
s();
var p = /* @__PURE__ */ new Map(), m = class {
  scene;
  depth;
  cur = null;
  box = null;
  gender = `nam`;
  br = { t: 0 };
  brTw = null;
  gone = false;
  uploadFrame = -1;
  constructor(e2, t2) {
    this.scene = e2, this.depth = t2, o() || (this.brTw = e2.tweens.add({ targets: this.br, t: 1, duration: 5600, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => this.layout() }));
  }
  want = null;
  set(e2, t2) {
    if (!this.box) {
      this.want = [e2, t2];
      return;
    }
    if (this.cur?.sect !== e2) {
      this.gender = t2, this.cur && this.cur !== this.vis && this.drop(this.cur, true);
      let n2 = this.cur = this.make(e2);
      n2.c.setAlpha(+!this.vis), this.layout(), n2.pts.length >= n2.need && this.reveal(n2);
      return;
    }
    if (t2 !== this.gender) {
      this.gender = t2;
      for (let e3 of this.cur.pts) this.swap(e3);
    }
  }
  k = 1;
  place(e2, t2) {
    if (this.box = e2, this.k = t2, this.want) {
      let [e3, t3] = this.want;
      this.want = null, this.set(e3, t3);
    }
    this.layout();
  }
  vis = null;
  reveal(e2) {
    if (e2 !== this.cur || e2 === this.vis) return;
    let t2 = this.vis;
    if (this.vis = e2, this.layout(), !t2 || o()) {
      e2.c.setAlpha(1).setX(0), t2 && this.drop(t2, true);
      return;
    }
    let n2 = 28 * this.k, r2 = this.scene.tweens;
    r2.killTweensOf([e2.c, t2.c]), e2.c.setX(n2), r2.add({ targets: e2.c, alpha: 1, x: 0, duration: 450, ease: `Cubic.easeOut` }), r2.add({ targets: t2.c, alpha: 0, x: -n2 * 0.6, duration: 450, ease: `Sine.easeIn`, onComplete: () => this.drop(t2, true) });
  }
  prep = null;
  prepare(r2) {
    if (this.gone || this.cur?.sect === r2) return;
    let a2 = this.prep;
    if (a2 && a2 !== r2 && a2 !== this.cur?.sect && a2 !== this.vis?.sect) for (let e2 of [`nam`, `nu`]) for (let t2 of [`front`, `back`]) i(this.scene, `cast:create/portrait-${a2}-${e2}:${t2}`);
    this.prep = r2;
    let o2 = e[r2].colors.accent;
    for (let e2 of [`nam`, `nu`]) {
      let i2 = `create/portrait-${r2}-${e2}`;
      n(i2) && this.tex(`cast:${i2}`, t(i2), o2, () => {
      });
    }
  }
  make(r2) {
    let i2 = this.scene, a2 = e[r2].colors.accent, o2 = i2.add.container(0, 0).setDepth(this.depth), s2 = { sect: r2, c: o2, pts: [], alive: true, need: [`nam`, `nu`].filter((e2) => n(`create/portrait-${r2}-${e2}`)).length };
    for (let e2 of [`nam`, `nu`]) {
      let c2 = `create/portrait-${r2}-${e2}`;
      n(c2) && this.tex(`cast:${c2}`, t(c2), a2, (t2, n2, r3) => {
        if (!s2.alive) return;
        let a3 = i2.add.image(0, 0, `${t2}:front`), c3 = i2.add.image(0, 0, `${t2}:back`), l2 = { g: e2, front: a3, back: c3, f: +(e2 === this.gender), tw: null, bottom: n2, nh: r3 };
        s2.pts.push(l2), o2.add([c3, a3]), this.order(s2), this.layout(), s2.pts.length >= s2.need && this.reveal(s2);
      });
    }
    return s2.need || this.scene.time.delayedCall(0, () => this.reveal(s2)), s2;
  }
  order(e2) {
    for (let t2 of [...e2.pts].sort((e3, t3) => +(e3.g === this.gender) - (t3.g === this.gender))) e2.c.bringToTop(t2.back), e2.c.bringToTop(t2.front);
  }
  swap(e2) {
    e2.tw?.remove();
    let t2 = +(e2.g === this.gender);
    if (this.cur && this.order(this.cur), o()) {
      e2.f = t2, this.layout();
      return;
    }
    e2.tw = this.scene.tweens.add({ targets: e2, f: t2, duration: 600, ease: `Cubic.easeOut`, onUpdate: () => this.layout() });
  }
  drop(e2, t2 = false) {
    e2.alive = false;
    for (let t3 of e2.pts) t3.tw?.remove();
    let n2 = e2.pts.flatMap((e3) => [e3.front.texture.key, e3.back.texture.key]).filter((e3) => /:(front|back)$/.test(e3)), r2 = () => {
      e2.c.destroy();
      for (let e3 of n2) i(this.scene, e3);
    };
    if (t2 || o()) {
      r2();
      return;
    }
    this.scene.tweens.add({ targets: e2.c, alpha: 0, duration: 160, onComplete: r2 });
  }
  layout() {
    this.vis && this.layoutGroup(this.vis), this.cur && this.cur !== this.vis && this.layoutGroup(this.cur);
  }
  layoutGroup(e2) {
    let t2 = this.box;
    if (!t2 || this.gone) return;
    let n2 = t2.h, r2 = t2.y + t2.h;
    for (let i2 of e2.pts) {
      let e3 = i2.f, a2 = n2 * (t2.hb + (t2.hf - t2.hb) * e3), o2 = (0.86 + 0.14 * e3) * (a2 / i2.nh), s2 = t2.x + t2.w * (t2.bx + (t2.fx - t2.bx) * e3), c2 = r2 - (i2.g === this.gender && e3 > 0.99 ? this.br.t * 0.014 * a2 : 0);
      for (let e4 of [i2.back, i2.front]) e4.setOrigin(0.5, i2.bottom).setScale(o2).setPosition(s2, c2);
      i2.front.setAlpha(e3);
    }
  }
  wanted(e2) {
    return [this.cur?.sect, this.vis?.sect, this.prep].some((t2) => t2 && e2.includes(`-${t2}-`));
  }
  tex(e2, t2, n2, o2) {
    let s2 = this.scene, m2 = d(t2), h = () => {
      if (this.gone) return;
      if (!n2) {
        s2.textures.exists(e2) || s2.textures.addImage(e2, m2), o2(e2, 0, m2.naturalHeight);
        return;
      }
      let d2 = this.box && this.box.h > 0 && m2.naturalHeight > 0 ? this.box.h * this.box.hf / m2.naturalHeight : 1, f2 = Number.isFinite(d2) && d2 > 0 ? d2 : 1, h2 = Math.min(1, f2), g = Math.max(1, Math.round(m2.naturalWidth * h2)), _ = Math.max(1, Math.round(m2.naturalHeight * h2)), v = f2 / h2, y = 22 * this.k / v, b = 5 * this.k / v, x = Math.ceil(y * 1.6 + b), S = g + x * 2, C = _ + x * 2, w = s2.textures.exists(`${e2}:front`) ? p.get(e2) : void 0;
      if (w) {
        o2(e2, w[0], w[1]);
        return;
      }
      r(t2, g, _).then((t3) => {
        if (!t3 || this.gone || !this.wanted(e2)) {
          t3 instanceof ImageBitmap && t3.close();
          return;
        }
        let r2 = s2.textures.exists(`${e2}:front`) && s2.textures.exists(`${e2}:back`) ? p.get(e2) : void 0;
        if (r2) {
          t3 instanceof ImageBitmap && t3.close(), o2(e2, r2[0], r2[1]);
          return;
        }
        let d3 = document.createElement(`canvas`);
        d3.width = g, d3.height = _;
        let f3 = d3.getContext(`2d`);
        f3.imageSmoothingQuality = `high`, f3.drawImage(t3, 0, 0, g, _), t3 instanceof ImageBitmap && t3.close(), f3.globalCompositeOperation = `destination-in`;
        let m3 = f3.createLinearGradient(0, 0, 0, _);
        m3.addColorStop(0.92, `#000`), m3.addColorStop(1, `rgba(0,0,0,0)`), f3.fillStyle = m3, f3.fillRect(0, 0, g, _);
        let h3 = (e3) => {
          e3.shadowColor = u(c.navy900, 0.22), e3.shadowOffsetY = b;
        }, v2 = (e3, t4, r3) => {
          if (!r3) {
            a(s2, e3, S, C, (e4) => {
              h3(e4), e4.drawImage(t4, x, x);
            });
            return;
          }
          let i2 = document.createElement(`canvas`);
          i2.width = S, i2.height = C;
          let o3 = i2.getContext(`2d`);
          o3.shadowColor = u(n2, 0.45), o3.shadowBlur = y, o3.drawImage(t4, x, x), a(s2, e3, S, C, (e4) => {
            h3(e4), e4.drawImage(i2, 0, 0);
          }), i2.width = i2.height = 0;
        }, w2 = true;
        l({ scene: s2, flushPend: () => {
          if (this.gone || !this.wanted(e2)) return d3.width = d3.height = 0, i(s2, `${e2}:front`), i(s2, `${e2}:back`), true;
          let t4 = s2.textures.exists(`${e2}:front`) && s2.textures.exists(`${e2}:back`) ? p.get(e2) : void 0;
          if (t4) return d3.width = d3.height = 0, o2(e2, t4[0], t4[1]), true;
          let n3 = s2.game.loop.frame;
          return this.uploadFrame !== n3 && (this.uploadFrame = n3, w2 ? (w2 = false, v2(`${e2}:front`, d3, true), false) : (v2(`${e2}:back`, d3, false), d3.width = d3.height = 0, p.set(e2, [(x + _) / C, _]), o2(e2, (x + _) / C, _), true));
        } });
      });
    };
    f(m2) ? h() : m2.addEventListener(`load`, h, { once: true });
  }
  destroy() {
    this.gone = true, this.brTw?.remove();
    for (let e2 of /* @__PURE__ */ new Set([this.cur, this.vis])) if (e2) {
      e2.alive = false;
      for (let t2 of e2.pts) t2.tw?.remove();
      e2.c.destroy();
    }
    this.cur = null, this.vis = null;
  }
};
export { m as t };
