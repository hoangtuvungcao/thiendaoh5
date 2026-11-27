// Thiên Kiếp Lục — src/game/plugins/topupProclaim.js
export function makeTopupProclaim(scene, root, { Column, Text, Button, loadTexture, inspect, region, reduceMotion }) {
  let active = null, expires = 0, dead = false, revision = 0;
  let artwork = null;
  function clear() {
    revision++;
    if (active) {
      root.top.remove(active);
      active = null;
    }
    artwork = null;
  }
  function image(parent, file, x, y, w, h, rev) {
    const key = `topup-hail:${file}`;
    loadTexture(scene, key, `/assets/${file}.webp`).then((ok) => {
      if (!ok || dead || revision !== rev || !parent.c.active) return;
      const img = scene.add.image(x * root.k, y * root.k, key).setOrigin(0).setDisplaySize(w * root.k, h * root.k);
      img.setDepth(file.includes("medal-") ? 3 : file.includes("aura") ? -1 : 0);
      artwork.add(img);
      artwork.sort("depth");
    }).catch((error) => console.warn("Topup artwork:", error.message));
  }
  return {
    get active() {
      return !!active;
    },
    show(message, now) {
      const rank = message.topupRank, name = message.names?.[0];
      if (![1, 2, 3].includes(rank) || !name) return false;
      clear();
      const rev = revision;
      const available = region(), phone = innerWidth < 760;
      const width = Math.min([0, 750, 490, 410][rank], Math.max(180, available - (rank === 1 ? 80 : 0)));
      const height = rank === 1 ? 130 : rank === 2 ? 108 : phone ? 108 : 86;
      const medal = phone ? rank === 1 ? 60 : 46 : rank === 1 ? 108 : rank === 2 ? 73 : 54;
      const left = phone ? rank === 1 ? width * 103 / 830 - medal / 2 : 14 : rank === 1 ? 40 : rank === 2 ? 23 : 21;
      const right = rank === 1 ? phone ? 12 : 35 : rank === 2 ? phone ? 45 : 78 : phone ? 40 : 66;
      const color = rank === 1 ? "#fff0ae" : rank === 2 ? "#30475e" : "#76503b";
      active = root.top.add(new Column(root, { w: width, h: height, dir: "row", align: "center", gap: phone ? 7 : 16, pad: [12, right, 12, left + medal + (phone ? 8 : 20)] }));
      artwork = scene.add.container(0, 0);
      active.c.addAt(artwork, 0);
      const text = active.add(new Column(root, { dir: "col", align: "start", gap: phone ? 4 : 7, grow: 1, shrink: 1 }));
      const title = rank === 1 ? phone ? "ĐỆ NHẤT PHÚ HÀO" : "TOP 1 · ĐỆ NHẤT PHÚ HÀO" : `TOP ${rank} NẠP · ${name.toLocaleUpperCase("vi")}`;
      const titleSize = phone ? 17 : rank === 1 ? 22 : rank === 2 ? 16 : 13;
      const bodySize = phone ? 16 : rank === 1 ? 14 : rank === 2 ? 14 : 12;
      const maxText = width - (left + medal + (phone ? 8 : 20)) - right - (phone ? 58 : 76) - (phone ? 7 : 16);
      text.add(new Text(root, { shrink: 1 }, { px: titleSize * root.k, weight: 900, color, wrap: maxText, maxLines: 2 }, title));
      const subtitle = rank === 1 && phone ? `${name} đã giáng lâm Tiên Giới!` : rank === 1 ? `${name} · Uy chấn Tiên Giới, vạn người kính ngưỡng!` : "Đã giáng lâm Tiên Giới!";
      text.add(new Text(root, { shrink: 1 }, { px: bodySize * root.k, weight: 700, wrap: maxText, maxLines: 2, color: rank === 1 ? "#ffffff" : color }, subtitle));
      active.add(new Button(root, { shrink: 0 }, { variant: "line", size: "xs", icon: "magnifying-glass", text: "Xem" }, () => inspect(name)));
      image(active, rank === 1 ? "proclaim/scroll" : `rank/row-chibi-${rank}`, 0, 0, width, height, rev);
      if (rank === 1) {
        const wingW = phone ? 75 : 150, wingH = wingW * 240 / 277;
        const key = "topup-hail:vfx/phoenixWings";
        loadTexture(scene, key, "/assets/vfx/phoenixWings.webp").then((ok) => {
          if (!ok || dead || revision !== rev || !active?.c.active) return;
          const texture = scene.textures.get(key), source = texture.getSourceImage();
          for (const [side, x] of [[0, -wingW * 0.46], [1, width - wingW * 0.04]]) {
            const frame = `half-${side}`;
            if (!texture.has(frame)) texture.add(frame, 0, side * source.width / 2, 0, source.width / 2, source.height);
            const wing = scene.add.image(x * root.k, (height / 2 - wingH * 0.58) * root.k, key, frame).setOrigin(0).setDisplaySize(wingW / 2 * root.k, wingH * root.k);
            wing.setDepth(-2);
            artwork.add(wing);
            artwork.sort("depth");
          }
        }).catch((error) => console.warn("Topup wings:", error.message));
        image(active, "vfx/realm-aura-gold", -12, height - 25, width + 24, 55, rev);
      }
      image(active, `rank/medal-${rank}`, left, (height - medal * 1.18) / 2, medal, medal * 1.18, rev);
      expires = now + 8e3;
      root.dirty();
      root.layout();
      if (!reduceMotion()) scene.tweens.add({ targets: active.c, alpha: { from: 0, to: 1 }, duration: 250 });
      return true;
    },
    tick(now) {
      if (active && now >= expires) clear();
    },
    destroy() {
      dead = true;
      clear();
    }
  };
}
