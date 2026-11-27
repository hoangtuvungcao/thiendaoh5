// Thiên Kiếp Lục — src/game/core/inkScanWorker.js
(function() {
  function e(e2) {
    let t2 = [0, 0, 0], n = e2.length / 4, r = 0;
    for (let n2 = 0; n2 < e2.length; n2 += 4) {
      for (let r2 = 0; r2 < 3; r2++) t2[r2] += e2[n2 + r2];
      let i2 = Math.max(e2[n2], e2[n2 + 1], e2[n2 + 2]);
      i2 && (r += (i2 - Math.min(e2[n2], e2[n2 + 1], e2[n2 + 2])) / i2);
    }
    let i = t2.map((e3) => e3 / n);
    return { rgb: i, l: 0.2126 * i[0] + 0.7152 * i[1] + 0.0722 * i[2], s: r / n };
  }
  function t(e2, t2, n, r, i) {
    let a = Math.min(1, 600 / Math.max(r, i)), o = (n2, r2) => {
      let i2 = (r2 * t2 + n2) * 4;
      return e2[i2 + 3] > 200 && Math.min(e2[i2], e2[i2 + 1], e2[i2 + 2]) >= 245;
    }, s = (e3, t3) => {
      let n2 = 0;
      for (let r2 = 0; r2 < e3; r2++) t3(r2) && n2++;
      return n2 / e3;
    }, c = (e3, t3) => {
      let n2 = 0;
      for (; n2 < e3 * 0.08 && t3(n2) >= 0.6; ) n2++;
      return n2 ? n2 + 1 : 0;
    }, l = c(n, (e3) => s(t2, (t3) => o(t3, e3))), u = c(n, (e3) => s(t2, (t3) => o(t3, n - 1 - e3))), d = c(t2, (e3) => s(n, (t3) => o(e3, t3))), f = c(t2, (e3) => s(n, (n2) => o(t2 - 1 - e3, n2))), p = Math.ceil(d / a), m = Math.ceil(l / a);
    return [p, m, r - p - Math.ceil(f / a), i - m - Math.ceil(u / a)];
  }
  if (typeof self < `u` && !(`document` in self)) {
    let n = self;
    n.onmessage = ({ data: { id: r, bitmap: i, W: a, H: o } }) => {
      let s;
      try {
        let c = Math.min(1, 600 / Math.max(a, o)), l = Math.max(1, Math.round(a * c)), u = Math.max(1, Math.round(o * c));
        s = new OffscreenCanvas(l, u);
        let d = s.getContext(`2d`, { willReadFrequently: true });
        d.drawImage(i, 0, 0, l, u);
        let f = t(d.getImageData(0, 0, l, u).data, l, u, a, o);
        s.width = s.height = 16, d.drawImage(i, 0, 0, 16, 16), n.postMessage({ id: r, box: f, tone: e(d.getImageData(0, 0, 16, 16).data) });
      } catch (e2) {
        n.postMessage({ id: r, error: String(e2) });
      } finally {
        i.close(), s && (s.width = s.height = 0);
      }
    };
  }
})();
