// Thiên Kiếp Lục — src/game/plugins/adminEquipment.js
import { adminItemQuantity } from "../../admin/adminUtils.js";
const slotNames = { weapon: "Vũ khí", head: "Mũ", robe: "Áo", belt: "Đai", boots: "Giày", wrist: "Hộ uyển", pendant: "Dây chuyền", ring: "Nhẫn", earring: "Khuyên tai", artifact: "Pháp bảo" };
const kindNames = { gear: "Trang bị", material: "Nguyên liệu", consumable: "Vật phẩm sử dụng", quest: "Vật phẩm nhiệm vụ" };
const fold = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
export function filterEquipment(items, { kind = "gear", slot = "", sect = "", query = "" } = {}) {
  const needle = fold(query).trim();
  return items.filter((i) => (!kind || i.kind === kind) && (!slot || i.slot === slot) && (!sect || (sect === "shared" ? !i.sect : i.sect === sect)) && fold(i.name + " " + i.id).includes(needle));
}
export async function renderEquipment(ctx, state) {
  const { api, content, clear, text, row, input, button, message, items, catalog, root, ItemReward, dead } = ctx;
  if (!state.ready) {
    Object.assign(state, { ready: true, kind: "", slot: "", sect: "", query: "", page: 0, recipientQuery: "", recipient: null });
  }
  const redraw = () => renderEquipment(ctx, state);
  if (dead()) return;
  clear();
  text(content, "Trang bị và vật phẩm");
  text(content, "Lọc trang bị, nguyên liệu, vật phẩm sử dụng hoặc nhiệm vụ; tìm theo tên hoặc mã. Chọn nhân vật bên dưới để cấp đồ.", true);
  const search = row(content), query = input(search, "Tên hoặc mã vật phẩm", state.query);
  const find = async () => {
    state.query = query.value;
    state.page = 0;
    await redraw();
  };
  query.o.onEnter = () => ctx.run(find);
  button(search, "Tìm vật phẩm", find);
  function choices(label, options, key) {
    const current = options.find(([id]) => id === state[key]);
    let menu;
    button(content, label + ": " + (current?.[1] || "Tất cả") + " ▾", async () => {
      menu.shown = !menu.shown;
      message("");
    });
    menu = content.add(new ctx.Column(root, { dir: "col", align: "stretch", gap: 4 }));
    menu.shown = false;
    let r;
    options.forEach(([id, name], index) => {
      if (index % 2 === 0) r = row(menu);
      button(r, (state[key] === id ? "✓ " : "") + name, async () => {
        state.query = query.value;
        state[key] = id;
        if (key === "kind" && id !== "gear") {
          state.slot = "";
          state.sect = "";
        }
        if (key === "slot" && id) state.kind = "gear";
        state.page = 0;
        await redraw();
        message("");
      });
    });
  }
  choices("Nhóm vật phẩm", [["", "Tất cả"], ...Object.entries(kindNames)], "kind");
  choices("Loại trang bị", [["", "Tất cả"], ...Object.entries(slotNames)], "slot");
  choices("Môn phái", [["", "Tất cả"], ["shared", "Dùng chung"], ...(catalog.sects || []).map((s) => [s.id, s.name])], "sect");
  text(content, "Nhân vật nhận: " + (state.recipient ? state.recipient.name + " · ID " + state.recipient.account_id : "Chưa chọn"));
  const recipientRow = row(content), recipientQuery = input(recipientRow, "Tên nhân vật hoặc tài khoản", state.recipientQuery);
  const recipients = content.add(new ctx.Column(root, { dir: "col", align: "stretch", gap: 4 }));
  const findRecipient = async () => {
    state.recipientQuery = recipientQuery.value;
    const d = await api("characters?q=" + encodeURIComponent(state.recipientQuery));
    if (dead()) return;
    recipients.clear();
    if (!d.characters.length) text(recipients, "Không tìm thấy nhân vật.", true);
    for (const c of d.characters.slice(0, 10)) button(recipients, c.name + " · " + c.username + " · " + (c.online ? "Online" : "Offline"), async () => {
      state.recipient = { account_id: c.account_id, name: c.name };
      state.query = query.value;
      await redraw();
      message("Đã chọn " + c.name + ".");
    });
    if (d.characters.length > 10) text(recipients, "Có nhiều kết quả, nhập tên cụ thể hơn để tìm.", true);
  };
  button(recipientRow, "Tìm nhân vật", findRecipient);
  recipientQuery.o.onEnter = () => ctx.run(findRecipient);
  const found = filterEquipment(items, state), total = Math.max(1, Math.ceil(found.length / 6));
  state.page = Math.max(0, Math.min(total - 1, state.page));
  text(content, found.length + " vật phẩm · Trang " + (state.page + 1) + " / " + total, true);
  if (!found.length) text(content, "Không có vật phẩm phù hợp bộ lọc.");
  const sectName = (id) => (catalog.sects || []).find((s) => s.id === id)?.name || id || "Dùng chung";
  for (const item of found.slice(state.page * 6, state.page * 6 + 6)) {
    const r = row(content);
    if (ItemReward) r.add(new ItemReward(root, {}, { id: item.id, qty: 1 }, 36));
    text(r, item.name);
    text(content, (item.kind === "gear" ? (slotNames[item.slot] || "Trang bị") + " · " + sectName(item.sect) + " · Bậc " + (item.tier ?? "—") : kindNames[item.kind] || "Vật phẩm") + " · " + item.id, true);
    const actions = row(content), amount = input(actions, "Số lượng (1–10.000)", 1);
    amount.o.numeric = true;
    amount.o.selectAll = true;
    button(actions, item.kind === "gear" ? "Cấp trang bị" : "Cấp vật phẩm", async () => {
      if (!state.recipient) throw Error("Hãy tìm và chọn nhân vật nhận trước.");
      const qty = adminItemQuantity(amount.value);
      const recipient = { ...state.recipient };
      const result = await api("characters/" + recipient.account_id, { action: "item", itemId: item.id, amount: qty });
      message("Đã cấp " + qty + " " + item.name + " cho " + recipient.name + (result.online ? " qua Hộp thư." : " vào túi đồ."));
    });
  }
  const pages = row(content);
  button(pages, "‹ Trang", async () => {
    state.page--;
    await redraw();
    message("");
  });
  text(pages, state.page + 1 + " / " + total);
  button(pages, "Trang ›", async () => {
    state.page++;
    await redraw();
    message("");
  });
}
