// Thiên Kiếp Lục — src/game/plugins/nov22Ui.js
import { syncUpdateCalendar } from "./nov22Content.js";
import { ii as sourceInfo, ri as sourceActions } from "../data/itemsAndEquipmentCatalog.js";
import { t as itemNames } from "../data/vietnameseDisplayNames.js";
import { r as Column, n as Text } from "../ui/canvasFlexLayoutNode.js";
import { t as Button } from "../ui/canvasButtonsAndInputs.js";
import { n as ink } from "../ui/theme.js";
import { r as me, u as now } from "../core/gameSessionStore.js";
import { o as send } from "../network/net.js";
import { u as cultivation, d as openWindow } from "../core/windowManagerStore.js";
import { Fs as prices, Ys as pageCount, Xs as currentPage, ro as week, Ua as goals, ao as reward } from "../data/tongVan.v5.js";
import { sn as level } from "../data/worldMapsAndMonstersCatalog.js";
import { m as recommendation, g as order, c as benchmark, d as band } from "../data/characterPowerGrowthAdvisor.js";
const row = (host, root) => host.add(new Column(root, { dir: "row", align: "center", gap: 6, pad: [4, 0], shrink: 0 }));
const text = (host, root, value) => host.add(new Text(root, { grow: 1, shrink: 1 }, { px: root.fs("sm"), color: ink.ink900, weight: 700 }, value));
export function artsPages(e) {
  const host = row(e.host, e.r), pending = e.pending(), buttons = [];
  for (let i = 0; i < 3; i++) buttons.push(host.add(new Button(e.r, { grow: 1 }, { size: "sm", text: `Trang ${i + 1}` }, () => {
    const n = pageCount(me.tuLuyen?.cp), before = currentPage(me.tuLuyen?.cp);
    if (i < n) pending.run(() => send("cpPage", { i }), { key: `page:${i}`, until: () => currentPage(me.tuLuyen?.cp) !== before });
    else if (i === n && confirm(`Mở Trang ${i + 1} Công Pháp với ${prices[n]} Tiên Ngọc?`)) pending.run(() => send("cpBuyPage", {}), { key: "buy", until: () => pageCount(me.tuLuyen?.cp) > n });
  })));
  e.w.watch(() => {
    const cp = me.tuLuyen?.cp, n = pageCount(cp), cur = currentPage(cp);
    host.shown = !!cp;
    buttons.forEach((b, i) => b.set({ text: `${i === cur ? "✓ " : ""}Trang ${i + 1}${i >= n ? ` · ${prices[i]} Ngọc` : ""}`, disabled: pending.on || i === cur || i > n, busy: pending.at(`page:${i}`) || i === n && pending.at("buy") }));
  });
}
export function meridianBatch(e, state) {
  const host = row(e.host, e.r), pending = e.pending();
  const button = host.add(new Button(e.r, { grow: 1 }, { size: "sm", text: "Xung ×n" }, () => {
    const s = state(), n = Math.max(1, 9 - s.n), before = JSON.stringify(me.tuLuyen?.km);
    pending.run(() => send("kmOpen", { k: s.k, top: s.top, n }), { key: "batch", until: () => JSON.stringify(me.tuLuyen?.km) !== before });
  }));
  e.w.watch(() => {
    const s = state(), n = Math.max(0, 9 - s.n);
    host.shown = n >= 2 && !s.block;
    button.set({ text: `Xung ×${n}`, disabled: pending.on || !s.can, busy: pending.on });
  });
}
export function worldBossWeek(win, host) {
  const root = win.root, block = host.add(new Column(root, { dir: "col", align: "stretch", gap: 5, pad: [4, 0] })), title = text(block, root, ""), buttons = row(block, root), pending = [];
  for (let i = 0; i < goals.length; i++) pending.push(buttons.add(new Button(root, { grow: 1 }, { size: "sm", text: `${goals[i].n} lượt` }, () => send("claim", { k: "wbWeek", i }))));
  win.watch(() => {
    syncUpdateCalendar();
    const s = week(me, now());
    title.text = `Yêu Vương thế giới · Mốc tuần: ${s.n} lượt`;
    pending.forEach((b, i) => {
      const got = !!(s.got >> i & 1), items = reward(level(me), i)?.items ?? [];
      b.set({ text: `${got ? "✓ " : ""}${goals[i].n} lượt`, disabled: got || s.n < goals[i].n, tip: items.map((x) => `${x.id} ×${x.qty}`).join(" · ") });
    });
  });
}
const names = { attr: "Tiềm năng", canhGioi: "Cảnh giới", congPhap: "Công Pháp", matTich: "Mật Tịch", kinhMach: "Kinh Mạch", luyenThe: "Luyện Thể", nguyenThan: "Nguyên Thần", linhCan: "Linh Căn", daoVuc: "Đạo Vực", loiKiep: "Lôi Kiếp", tinhTu: "Tinh Tú", daoQua: "Đạo Quả", tamPhap: "Tâm Pháp", linhNgo: "Lĩnh Ngộ", enhance: "Cường hóa", refine: "Tinh luyện", gem: "Ngọc", jade: "Danh Ngọc", pet: "Linh thú", nurture: "Bồi dưỡng linh thú", ring: "Nhẫn", thuCu: "Thú Cụ", sword: "Phi kiếm", menhLuan: "Mệnh Luân", giaVien: "Gia Viên", guildArt: "Tông môn", look: "Ngoại Quan" };
const windows = { enhance: "npc", refine: "npc", gem: "inventory", jade: "inventory", pet: "companion", nurture: "companion", ring: "character", thuCu: "thuCu", sword: "sword", menhLuan: "menhLuan", giaVien: "giaVien", guildArt: "guild", look: "avatar", tamPhap: "skills", linhNgo: "skills", attr: "character" };
export function stronger(win) {
  const root = win.root, host = win.body.content, heading = row(host, root), button = heading.add(new Button(root, { grow: 1 }, { size: "sm", text: "Mạnh lên" }, () => {
    block.shown = !block.shown;
    if (block.shown) render();
  })), block = host.add(new Column(root, { dir: "col", align: "stretch", gap: 6, pad: [4, 0] }));
  block.shown = false;
  const render = () => {
    block.clear();
    const character = { ...me }, power = me.power ?? 0;
    if (level(character) < 9) {
      text(block, root, "Mở từ Trúc Cơ.");
      return;
    }
    let entries = [];
    try {
      entries = order(Object.keys(names).map((sys) => {
        try {
          return recommendation(sys, character, power);
        } catch {
          return null;
        }
      }).filter(Boolean)).first;
    } catch {
    }
    if (!entries.length) {
      text(block, root, "Các hệ đã mở chưa có bước nâng khả dụng.");
      return;
    }
    const bench = globalThis.__tklGrowBench;
    for (const item of entries) {
      const line = row(block, root), category = bench?.n >= 30 && bench?.sys?.[item.sys] ? band(item.ratio, bench.sys[item.sys]) : null;
      text(line, root, `${names[item.sys] ?? item.sys} · +${Math.round(item.gain ?? 0).toLocaleString("vi-VN")} Lực chiến${category ? " · " + { low: "Thấp", mid: "Vừa", high: "Cao" }[category] : ""}`);
      line.add(new Button(root, {}, { size: "sm", text: item.ok ? "Tới" : "Kiếm" }, () => {
        if (!item.ok) {
          block.clear();
          text(block, root, `Nguyên liệu cho ${names[item.sys] ?? item.sys}`);
          for (const need of item.step?.needs ?? []) {
            if (need.have >= need.need) continue;
            const info = sourceInfo(need.id);
            text(block, root, `${itemNames.item(need.id)}: ${need.have}/${need.need}`);
            for (const src of info?.sources ?? []) text(block, root, src);
            const action = sourceActions(need.id).find((x) => x.icon === "crossed-swords");
            if (action) block.add(new Button(root, {}, { text: action.label, size: "sm" }, action.run));
          }
          if ((me.linhThach ?? 0) < (item.step?.lt ?? 0)) text(block, root, `Cần ${item.step.lt.toLocaleString("vi-VN")} linh thạch: săn quái, nhiệm vụ và hoạt động.`);
          block.add(new Button(root, {}, { text: "Quay lại", size: "sm" }, render));
          return;
        }
        if (windows[item.sys]) openWindow(windows[item.sys], true);
        else cultivation(item.sys);
      }));
    }
  };
  const listener = (event) => {
    globalThis.__tklGrowBench = event.detail;
    if (block.shown) render();
  };
  window.addEventListener("tkl-grow-bench", listener);
  win.onDispose(() => window.removeEventListener("tkl-grow-bench", listener));
  win.watch(() => {
    button.shown = level(me) >= 9;
  });
  send("growBench", {});
}
export function dayOneJourney(win) {
  const root = win.root, block = win.body.content.add(new Column(root, { dir: "col", align: "stretch", gap: 5, pad: [6, 0] }));
  text(block, root, "Hành trình ngày 1");
  const progress = text(block, root, ""), hint = text(block, root, "Lên Trúc Cơ nhận quà cảnh giới ở Phúc Lợi. Ngày mai đăng nhập nhận tiếp quà ngày 2.");
  const controls = row(block, root);
  controls.add(new Button(root, { grow: 1 }, { text: "Dẫn đường", size: "sm", icon: "compass" }, async () => {
    const { n: active, i: go } = await import("../data/mainAndSideQuestsCatalog.js");
    const quest = active().find((q) => q.type === "main");
    if (quest) go(quest);
  }));
  controls.add(new Button(root, { grow: 1 }, { text: "Xem quà", size: "sm" }, () => openWindow("welfare", true)));
  win.watch(() => {
    block.shown = (me.realm ?? 0) === 0;
    const done = me.quests?.done ?? [];
    progress.text = `Luyện Khí tầng ${me.layer ?? 1}/9 → Trúc Cơ · Đã hoàn thành ${done.filter((id) => id.startsWith("c1_")).length} nhiệm vụ chương 1`;
  });
}
