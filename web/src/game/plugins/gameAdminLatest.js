// Thiên Kiếp Lục — src/game/plugins/gameAdminLatest.js
import { adminItemQuantity } from "../../admin/adminUtils.js";
import { renderEquipment } from "./adminEquipment.js";
import { renderSepayOrders } from "./adminSepayOrders.js";
import { renderServerSettings } from "./adminServer.js";
import { o as serverHelpPopup } from "../data/sectMartialSkillsCatalog.js";
import { a as serverTarget } from "../network/api.js";
import { requestAdminApi, clearAdminToken } from "../../services/adminAuth.js";
import { r as Column, n as Text, i as Panel } from "../ui/canvasFlexLayoutNode.js";
import { n as ink } from "../ui/theme.js";
import { t as Button, n as Tab } from "../ui/canvasButtonsAndInputs.js";
import { xi as Input } from "../data/itemsAndEquipmentCatalog.js";
import { d as openWindow, f as gameUi } from "../core/windowManagerStore.js";
import { i as RewardStrip, t as CurrencyReward, r as ItemReward } from "../data/reward.js";
import { t as moneyIcons } from "../data/money.js";
import { v as viewport } from "../core/i18nTranslator.js";
const adminMoneyIcons = { ...moneyIcons, xu: "two-coins", tuVi: "lightning-helix", skillFree: "hud-skill-page", attrFree: "coins-pile" };
const currencies = { tuVi: "Tu vi", linhThach: "Linh thạch", xu: "Xu", phieu: "Kim Phiếu", ngoc: "Ngọc", khoa: "Ngọc khóa", skillFree: "Điểm kỹ năng", attrFree: "Điểm thuộc tính" };
async function api(path, body) {
  return requestAdminApi(path, body, serverTarget.url || "");
}
let openRevision = 0, requestedTab = "characters";
export const adminWindow = { id: "admin", sig: () => String(openRevision), title: () => "Quản trị tiên giới", icon: "crown", width: 960, tall: true, make(win) {
  const root = win.root, body = win.body.content;
  let dead = false, busy = false, selected = null, items = [], catalog = {}, tab = requestedTab, itemPage = 0, search = "", currency = "xu", characterPage = 0, onlineOnly = false, testSeconds = 60, activityGroup = "combat", activityPage = 0, activityQuery = "", activitySelected = null, activityDetail = false, characterDetail = false, characterPicked = false, characterSection = "gifts", characterItemQuery = "", giftQuery = "", giftFilter = "all", giftPage = 0;
  const equipmentState = {};
  const itemById = /* @__PURE__ */ new Map();
  async function loadCatalog() {
    if (items.length) return;
    [catalog, { items }] = await Promise.all([api("catalog"), api("items")]);
    for (const i of items) itemById.set(i.id, i);
  }
  win.onDispose(() => {
    dead = true;
  });
  const text = (parent, value, muted = false) => parent.add(new Text(root, { shrink: 1 }, { px: root.fs("sm"), weight: muted ? 500 : 700, color: muted ? ink.ink500 : ink.ink900 }, String(value)));
  const row = (parent) => parent.add(new Column(root, { dir: "row", align: "center", gap: 8 }));
  const button = (parent, label, fn) => parent.add(new Button(root, {}, { text: label, size: "sm" }, () => run(fn)));
  const input = (parent, placeholder, value = "") => parent.add(new Input(root, { grow: 1, shrink: 1, w: 120 }, { placeholder, value: String(value), size: "sm" }));
  const status = text(win.foot, "Đang xác thực tài khoản…");
  const tabs = body.add(new Column(root, { dir: "col", align: "stretch", gap: 6 })), tabControls = [], summary = text(body, ""), content = body.add(new Column(root, { dir: "col", align: "stretch", gap: 10 }));
  function clear() {
    content.clear();
  }
  function message(value) {
    if (!dead) status.text = value;
  }
  async function run(fn) {
    if (dead || busy) return;
    busy = true;
    message("Đang xử lý…");
    try {
      await fn();
    } catch (error) {
      if ([401, 403].includes(error.status)) {
        clear();
        tabs.shown = false;
        summary.text = "";
      }
      message(error.message);
    } finally {
      busy = false;
      if (status.text === "Đang xử lý…") message("");
    }
  }
  async function overview() {
    const d = await api("overview");
    if (!dead) summary.text = `${d.accounts} tài khoản · ${d.characters} nhân vật · ${d.online} trực tuyến`;
  }
  button(body, "Làm mới", async () => {
    await overview();
    if (tab === "characters") await list();
    if (tab === "equipment") await equipment();
    if (tab === "server") await server();
    if (tab === "sepay") await sepay();
    message("Đã cập nhật số người chơi và trực tuyến.");
  });
  button(body, "Quên khóa quản trị", async () => {
    clearAdminToken(serverTarget.url || "");
    clear();
    tabs.shown = false;
    summary.text = "";
    message("Đã xóa khóa quản trị khỏi bộ nhớ trang.");
  });
  async function list() {
    const d = await api("characters?q=" + encodeURIComponent(search) + "&online=" + (onlineOnly ? "1" : "0"));
    if (dead) return;
    await loadCatalog();
    if (dead) return;
    clear();
    const narrow = viewport.narrow;
    const controls = row(content), q = input(controls, "Tên nhân vật hoặc tài khoản", search);
    const find = async () => {
      search = q.value;
      characterPage = 0;
      selected = null;
      characterDetail = false;
      await list();
      message("Đã tải danh sách.");
    };
    q.o.onEnter = () => run(find);
    button(controls, "Tìm", find);
    const filters = row(content);
    for (const [value, label] of [[false, "Tất cả"], [true, "Chỉ online"]]) filters.add(new Tab(root, {}, { text: label, on: onlineOnly === value }, () => run(async () => {
      search = q.value;
      onlineOnly = value;
      characterPage = 0;
      selected = null;
      characterDetail = false;
      await list();
      message("Đã lọc danh sách.");
    })));
    button(filters, "Làm mới nhân vật", async () => {
      await overview();
      await list();
      message("Đã cập nhật nhân vật.");
    });
    if (!d.characters.length) {
      selected = null;
      characterDetail = false;
      text(content, "Không tìm thấy nhân vật.");
      return;
    }
    const total = Math.max(1, Math.ceil(d.characters.length / 8));
    characterPage = Math.min(characterPage, total - 1);
    const visible = d.characters.slice(characterPage * 8, characterPage * 8 + 8);
    if (!visible.some((c2) => Number(c2.account_id) === Number(selected))) characterPicked = false;
    const chosen = visible.find((c2) => Number(c2.account_id) === Number(selected)) || visible[0];
    if (!narrow || characterDetail) selected = chosen.account_id;
    const split = content.add(new Column(root, { dir: narrow ? "col" : "row", align: narrow ? "stretch" : "start", gap: 14 }));
    const table = split.add(new Panel(root, { dir: "col", align: "stretch", gap: 6, pad: 10, ...narrow ? {} : { w: 390, shrink: 0 } }, "admin-character-table", { r: 8, fill: "#ffffff", border: [1, "#d5deed"] }));
    table.shown = !narrow || !characterDetail;
    const columns = (parent) => {
      const r = row(parent);
      return [r.add(new Column(root, { dir: "col", align: "stretch", gap: 3, grow: 1, shrink: 1, w: 0 })), r.add(new Column(root, { dir: "col", align: "stretch", w: 88, shrink: 0 })), r.add(new Column(root, { dir: "col", align: "stretch", w: 80, shrink: 0 }))];
    };
    const headings = columns(table);
    ["Nhân vật", "Cảnh giới", "Trạng thái"].forEach((v, i) => text(headings[i], v, true));
    for (const c2 of visible) {
      const entry = table.add(new Panel(root, { dir: "col", align: "stretch", pad: 6 }, "admin-character-row-" + c2.account_id, { r: 6, fill: Number(c2.account_id) === Number(selected) ? "#fff3cc" : "#f7f9fd" }));
      const cells = columns(entry);
      button(cells[0], c2.name, () => detail(c2.account_id));
      text(cells[0], c2.username, true);
      text(cells[1], c2.realm + " · Tầng " + c2.layer, true);
      text(cells[2], c2.online ? "● Online" : "Offline", true);
    }
    const pages = row(table);
    button(pages, "‹ Trang", async () => {
      characterPage = Math.max(0, characterPage - 1);
      selected = null;
      characterDetail = false;
      await list();
      message("");
    });
    text(pages, `${characterPage + 1} / ${total}`);
    button(pages, "Trang ›", async () => {
      characterPage = Math.min(total - 1, characterPage + 1);
      selected = null;
      characterDetail = false;
      await list();
      message("");
    });
    if (narrow && !characterDetail) return;
    const { character: c, online, banReason } = await api("characters/" + selected);
    if (dead) return;
    const sheet = split.add(new Panel(root, { dir: "col", align: "stretch", gap: 10, pad: 12, ...narrow ? {} : { grow: 1, shrink: 1, w: 0 } }, "admin-character-sheet", { r: 8, fill: "#f4f7fc", border: [1, "#d5deed"] }));
    if (narrow) button(sheet, "‹ Danh sách nhân vật", async () => {
      characterDetail = false;
      await list();
      message("");
    });
    text(sheet, c.name + " · " + (online ? "● Online" : "Offline"));
    text(sheet, (chosen.username || "") + " · ID " + c.account_id + " · " + c.sect, true);
    text(sheet, `Cảnh giới ${c.realm} · Tầng ${c.layer} · ${catalog.maps?.find((m) => m.id === c.map)?.name || c.map}`, true);
    const wallet = sheet.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    let walletRow;
    ["linhThach", "ngoc", "khoa", "xu", "tuVi", "phieu"].forEach((key, index) => {
      if (index % 3 === 0) walletRow = row(wallet);
      const cell = walletRow.add(new Column(root, { dir: "col", align: "center", gap: 3, grow: 1, shrink: 1, w: 0 }));
      cell.add(new CurrencyReward(root, {}, { glyph: adminMoneyIcons[key], amount: c.data.wallet?.[key] ?? c.data[key] ?? 0, name: currencies[key] }, 30));
      text(cell, currencies[key], true);
    });
    const sections = [];
    function section(key, label) {
      const toggle = button(sheet, label, async () => {
        characterSection = characterSection === key ? null : key;
        for (const s of sections) {
          s.body.shown = characterSection === s.key;
          s.toggle.set({ text: s.label + (s.body.shown ? " ▾" : " ▸") });
        }
        message("");
      });
      const body2 = sheet.add(new Column(root, { dir: "col", align: "stretch", gap: 8, pad: 6 }));
      body2.shown = characterSection === key;
      sections.push({ key, label, body: body2, toggle });
      toggle.set({ text: label + (body2.shown ? " ▾" : " ▸") });
      return body2;
    }
    const gifts = section("gifts", "Cấp quà");
    text(gifts, "Cấp tài nguyên");
    const selectCurrency = button(gifts, currencies[currency] + " ▾", async () => {
      currencyChoices.shown = !currencyChoices.shown;
      message("");
    });
    const currencyChoices = gifts.add(new Column(root, { dir: "col", align: "stretch", gap: 4 }));
    currencyChoices.shown = false;
    const currencyPreview = row(gifts);
    let amount;
    function drawCurrency() {
      currencyPreview.clear();
      currencyPreview.add(new CurrencyReward(root, {}, { glyph: adminMoneyIcons[currency], amount: Number(amount?.value || 1), name: currencies[currency] }, 32));
    }
    drawCurrency();
    let currencyRow, grantButton;
    for (const [index, [key, name]] of Object.entries(currencies).entries()) {
      if (index % 2 === 0) currencyRow = row(currencyChoices);
      button(currencyRow, name, async () => {
        currency = key;
        selectCurrency.set({ text: name + " ▾" });
        grantButton.set({ text: "Cấp " + name });
        currencyChoices.shown = false;
        drawCurrency();
        message("");
      });
    }
    const grantRow = row(gifts);
    amount = input(grantRow, "Số lượng cần cộng", 1);
    amount.o.numeric = true;
    amount.o.selectAll = true;
    amount.o.onInput = () => drawCurrency();
    grantButton = button(grantRow, "Cấp " + currencies[currency], () => mutate({ action: "grant", currency, amount: Number(amount.value) }));
    text(gifts, "Nhập số lượng cần cộng vào ô bên trên (tối đa 100.000.000).", true);
    text(gifts, "Cấp vật phẩm · Số lượng nguyên từ 1 đến 10.000");
    const ir = row(gifts), iq = input(ir, "Lọc tên vật phẩm", characterItemQuery), matches = gifts.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    function renderItems() {
      matches.clear();
      const needle = characterItemQuery.toLocaleLowerCase("vi"), found = items.filter((i) => (i.name + " " + i.id).toLocaleLowerCase("vi").includes(needle));
      const total2 = Math.max(1, Math.ceil(found.length / 4));
      itemPage = Math.max(0, Math.min(itemPage, total2 - 1));
      if (!found.length) text(matches, "Không tìm thấy vật phẩm.", true);
      for (const item of found.slice(itemPage * 4, itemPage * 4 + 4)) {
        const entry = matches.add(new Column(root, { dir: "col", align: "stretch", gap: 4 })), r = row(entry);
        const icon = r.add(new ItemReward(root, {}, { id: item.id, qty: 1 }, 32));
        const name = text(r, item.name);
        name.lay.grow = 1;
        name.lay.w = 0;
        const n = input(r, "Số lượng " + item.id, 1);
        n.lay.w = 55;
        n.lay.grow = 0;
        n.o.onInput = () => {
          icon.slot.count = Number(n.value) > 1 ? n.value : "";
        };
        button(r, "Cấp", () => mutate({ action: "item", itemId: item.id, amount: adminItemQuantity(n.value) }));
      }
      const pages2 = row(matches);
      button(pages2, "‹ Vật phẩm", async () => {
        itemPage--;
        renderItems();
        message("");
      });
      text(pages2, `${itemPage + 1} / ${total2}`);
      button(pages2, "Vật phẩm ›", async () => {
        itemPage++;
        renderItems();
        message("");
      });
    }
    const filterItems = async () => {
      characterItemQuery = iq.value;
      itemPage = 0;
      renderItems();
      message("Đã lọc vật phẩm.");
    };
    button(ir, "Lọc", filterItems);
    iq.o.onEnter = () => run(filterItems);
    renderItems();
    text(gifts, online ? "Tài nguyên cộng trực tiếp. Vật phẩm gửi qua Hộp thư." : "Nhân vật offline nhận tài nguyên và vật phẩm trực tiếp.", true);
    const balances = section("balances", "Sửa số dư tài nguyên");
    text(balances, "Nhập số dư mới rồi bấm Lưu. Cho phép đặt về 0 (tối đa 1.000.000.000).", true);
    for (const [key, name] of Object.entries(currencies)) {
      text(balances, name);
      const r = row(balances), value = input(r, "Số dư " + name, c.data.wallet?.[key] ?? c.data[key] ?? 0);
      value.o.numeric = true;
      value.o.selectAll = true;
      button(r, "Lưu " + name, () => mutate({ action: "setCurrency", currency: key, amount: Number(value.value.trim() || NaN) }));
    }
    const bag = section("bag", "Túi đồ · " + c.data.inventory.length + " ô"), bagItems = bag.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    let bagPage = 0;
    function renderBag() {
      bagItems.clear();
      const per = 12, total2 = Math.max(1, Math.ceil(c.data.inventory.length / per));
      bagPage = Math.max(0, Math.min(bagPage, total2 - 1));
      let r;
      c.data.inventory.slice(bagPage * per, bagPage * per + per).forEach((item, index) => {
        if (index % 4 === 0) r = row(bagItems);
        r.add(new ItemReward(root, {}, item, 38));
      });
      if (!c.data.inventory.length) text(bagItems, "Túi đồ trống.", true);
      const pages2 = row(bagItems);
      button(pages2, "‹ Túi", async () => {
        bagPage--;
        renderBag();
        message("");
      });
      text(pages2, `${bagPage + 1} / ${total2}`);
      button(pages2, "Túi ›", async () => {
        bagPage++;
        renderBag();
        message("");
      });
    }
    renderBag();
    const growth = section("growth", "Cảnh giới & kỹ năng");
    const lr = row(growth), realm = input(lr, "Cảnh giới 0–9", c.realm), layer = input(lr, "Tầng 1–9", c.layer);
    button(lr, "Lưu", () => mutate({ action: "level", realm: Number(realm.value), layer: Number(layer.value) }));
    for (const [action, label] of [["heal", "Hồi HP / MP"], ["skills", "Học kỹ năng"], ["cooldowns", "Xóa hồi chiêu"]]) button(growth, label, () => mutate({ action }));
    const travel = section("travel", "Chuyển bản đồ"), mr = row(travel), map = input(mr, "Lọc tên hoặc mã bản đồ"), maps = travel.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    function renderMaps() {
      maps.clear();
      const needle = map.value.toLocaleLowerCase("vi");
      for (const m of (catalog.maps || []).filter((m2) => (m2.id + " " + m2.name).toLocaleLowerCase("vi").includes(needle)).slice(0, 6)) button(maps, m.name, () => mutate({ action: "teleport", mapId: m.id }));
    }
    button(mr, "Lọc bản đồ", async () => {
      renderMaps();
      message("");
    });
    renderMaps();
    const account = section("account", "Quản lý tài khoản");
    text(account, banReason != null ? "Đang bị ban: " + banReason : "Tài khoản hoạt động");
    const reason = input(account, "Lý do ban / unban");
    button(account, banReason != null ? "Unban tài khoản" : "Ban tài khoản", async () => {
      await api("characters/" + selected + "/moderation", { action: banReason != null ? "unban" : "ban", reason: reason.value });
      await detail(selected);
      await overview();
      message("Đã cập nhật trạng thái tài khoản.");
    });
    if (online) button(account, "Ngắt kết nối nhân vật", async () => {
      await api("characters/" + selected + "/kick", {});
      await detail(selected);
      await overview();
      message("Đã ngắt kết nối.");
    });
  }
  async function detail(id) {
    selected = id;
    characterPicked = true;
    characterDetail = true;
    await list();
  }
  async function mutate(body2) {
    await api("characters/" + selected, body2);
    await detail(selected);
    await overview();
    message("Đã lưu thay đổi cho nhân vật.");
  }
  async function equipment() {
    await loadCatalog();
    if (dead || tab !== "equipment") return;
    await renderEquipment({ run, api, content, clear, text, row, input, button, message, items, catalog, Column, root, ItemReward: typeof ItemReward === "undefined" ? null : ItemReward, dead: () => dead || tab !== "equipment" }, equipmentState);
  }
  async function sepay() {
    await renderSepayOrders({ Column, Panel, win, api, content, clear, text, row, input, button, message, dead: () => dead || tab !== "sepay" });
  }
  async function server() {
    await renderServerSettings({ win, content, api, dead: () => dead || tab !== "server", clear, text, row, button, input, message, Column, Panel, Text, popup: serverHelpPopup, origin: serverTarget.url || location.origin });
  }
  function rewardIcons(parent, reward, columns) {
    const entries = [...(reward.items || []).map((i) => ({ items: [i] })), ...["khoa", "tuVi", "linhThach"].filter((k) => reward[k] > 0).map((k) => ({ [k]: reward[k] }))];
    const extras = ["xu", "phieu", "ngoc", "ltThuong"].filter((k) => reward[k] > 0);
    const count = entries.length + extras.length, per = columns || (viewport.narrow ? 4 : 5);
    let r;
    entries.forEach((value, i) => {
      if (i % per === 0) r = row(parent);
      r.add(new RewardStrip(root, {}, value, 36, { exact: true }));
    });
    extras.forEach((key, i) => {
      if ((entries.length + i) % per === 0) r = row(parent);
      r.add(new CurrencyReward(root, {}, { glyph: adminMoneyIcons[key] || "two-coins", amount: reward[key], name: currencies[key] || key }, 36));
    });
    if (!count) text(parent, "Chưa có quà.", true);
  }
  async function editRewards(a, page = 0) {
    await loadCatalog();
    const { rewards } = await api("activity-rewards/" + encodeURIComponent(a.id));
    if (dead) return;
    clear();
    button(content, "‹ Hoạt động", activities);
    text(content, "Sửa quà · " + a.name);
    text(content, "Áp dụng cho lượt nhận/phát thưởng tiếp theo. Quà đã nhận hoặc đã gửi thư giữ nguyên.", true);
    if (!rewards.length) {
      text(content, "Hoạt động này chưa có mốc quà có thể chỉnh.");
      return;
    }
    page = Math.max(0, Math.min(page, rewards.length - 1));
    const slot = rewards[page], value = slot.reward;
    const nav = row(content);
    button(nav, "‹ Mốc", () => editRewards(a, page - 1));
    text(nav, `${page + 1} / ${rewards.length}`);
    button(nav, "Mốc ›", () => editRewards(a, page + 1));
    text(content, slot.label || "Mốc " + (page + 1));
    rewardIcons(content, value);
    const fields = {};
    for (const key of /* @__PURE__ */ new Set(["linhThach", "khoa", "tuVi", "xu", "phieu", "ngoc", ...Object.keys(value).filter((k) => typeof value[k] === "number")])) {
      const r = row(content);
      text(r, currencies[key] || key);
      fields[key] = input(r, "Số lượng " + key, value[key] || 0);
    }
    text(content, "Vật phẩm: mã × số lượng (mỗi dòng một món)");
    const itemRows = content.add(new Column(root, { dir: "col", align: "stretch", gap: 6 })), draft = (value.items || []).map((i) => ({ ...i }));
    function drawItems() {
      itemRows.clear();
      draft.forEach((i, index) => {
        const r = row(itemRows), id = input(r, "Mã vật phẩm", i.id), qty = input(r, "Số lượng vật phẩm", i.qty);
        i.read = () => ({ id: id.value.trim(), qty: Number(qty.value) });
        text(itemRows, itemById.get(i.id)?.name || i.id, true);
        button(r, "Xóa món " + (index + 1), async () => {
          draft.forEach((x) => Object.assign(x, x.read()));
          draft.splice(index, 1);
          drawItems();
          message("");
        });
      });
    }
    drawItems();
    button(content, "Thêm vật phẩm", async () => {
      draft.forEach((x) => Object.assign(x, x.read()));
      draft.push({ id: "", qty: 1 });
      drawItems();
      message("Nhập mã vật phẩm từ danh mục trong tab Nhân vật.");
    });
    button(content, "Lưu quà", async () => {
      const reward = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Number(v.value)]));
      reward.items = draft.map((i) => i.read());
      await api("activity-rewards/" + encodeURIComponent(a.id), { path: slot.path, reward });
      await (await import("./testCalendar.js")).refreshTestCalendar();
      await editRewards(a, page);
      message("Đã lưu quà. Người chơi được đồng bộ tự động.");
    });
    button(content, "Khôi phục quà gốc", async () => {
      await api("activity-rewards/" + encodeURIComponent(a.id), { path: slot.path, reset: true });
      await (await import("./testCalendar.js")).refreshTestCalendar();
      await editRewards(a, page);
      message("Đã khôi phục quà gốc.");
    });
  }
  async function activities() {
    const d = await api("activities");
    if (dead) return;
    clear();
    if (d.readOnly === true) {
      text(content, "Hoạt động game · Chỉ xem danh mục");
      text(content, "Máy chủ hiện chưa hỗ trợ mở / tắt test, tạo bot hoặc sửa thưởng hoạt động qua quản trị. Các công cụ này chỉ xuất hiện khi máy chủ có hỗ trợ.", true);
      for (const activity of [...(d.activities || []), ...(d.dungeons || [])]) {
        text(content, activity.name || activity.id);
        text(content, activity.minLevel != null ? "Phụ bản · Cấp yêu cầu " + activity.minLevel : activity.timed === false ? "Hoạt động thường trực" : "Hoạt động theo lịch máy chủ", true);
        if (activity.window) button(content, "Mở giao diện " + activity.name, async () => {
          openWindow(activity.window, true);
          message("Đã mở giao diện " + activity.name + ".");
        });
      }
      return;
    }
    const narrow = viewport.narrow, target = characterPicked && selected || d.accountId;
    let targetName = "Admin";
    if (target) {
      const c = await api("characters/" + target);
      targetName = c.character.name;
    }
    const groupDefinitions = [["all", "Tất cả"], ["combat", "Chiến đấu"], ["guild", "Tông môn"], ["events", "Event / Phúc lợi"], ["ranking", "Đua top"], ["festival", "Lễ hội tháng"], ["daily", "Hằng ngày"], ["dungeons", "Phó bản"], ["tools", "Bot / Công cụ"]];
    const filter = row(content), query = input(filter, "Tìm tên hoạt động hoặc mã event", activityQuery);
    const find = async () => {
      activityQuery = query.value;
      activityPage = 0;
      activityGroup = "all";
      activityDetail = false;
      await activities();
      message("Đã lọc hoạt động.");
    };
    query.o.onEnter = () => run(find);
    button(filter, "Tìm", find);
    button(filter, "↻", async () => {
      await activities();
      message("Đã tải trạng thái.");
    });
    const groups = content.add(new Column(root, { dir: "col", align: "stretch", gap: 5 }));
    let groupsOpen = !narrow;
    if (narrow) button(content, "Nhóm: " + groupDefinitions.find((g) => g[0] === activityGroup)[1] + " ▾", async () => {
      groupsOpen = !groupsOpen;
      groups.shown = groupsOpen;
      message("");
    });
    let groupRow;
    for (const [index, [id, label]] of groupDefinitions.entries()) {
      if (index % (narrow ? 3 : 5) === 0) groupRow = row(groups);
      groupRow.add(new Tab(root, {}, { text: label, on: activityGroup === id }, () => run(async () => {
        activityGroup = id;
        activityPage = 0;
        activityDetail = false;
        await activities();
        message("");
      })));
    }
    groups.shown = groupsOpen;
    const tools = row(content);
    text(tools, "Test", true);
    const duration = input(tools, "Thời lượng chạy test (giây)", testSeconds);
    duration.o.onInput = () => {
      testSeconds = Number(duration.value);
    };
    button(tools, "60s", async () => {
      testSeconds = 60;
      duration.value = "60";
      message("Thời lượng lượt test: 60 giây.");
    });
    button(tools, "30 giây", async () => {
      testSeconds = 30;
      duration.value = "30";
      message("Thời lượng lượt test: 30 giây.");
    });
    const more = content.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    more.shown = false;
    button(content, "Công cụ test ▾", async () => {
      more.shown = !more.shown;
      message("");
    });
    text(more, "Nhân vật test: " + targetName + " · Thời lượng 10–7200 giây.", true);
    button(more, "Tắt toàn bộ test, về lịch server", async () => {
      await api("test-stop-all", {});
      await (await import("./testCalendar.js")).refreshTestCalendar();
      await activities();
      message("Đã tắt toàn bộ phiên test và dọn bot.");
    });
    const entries = content.add(new Column(root, { dir: "col", align: "stretch", gap: 10 }));
    const normalize = (value) => String(value).toLocaleLowerCase("vi").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
    const showNative = async (a) => {
      const calendar = await import("./testCalendar.js");
      await calendar.refreshTestCalendar();
      if (a.eventId && a.window === "events") {
        const { ho: focus } = await import("../network/net.v2.js");
        focus.focus = a.eventId;
      }
      if (a.eventId && a.window === "race") {
        gameUi.raceTab = "race";
        gameUi.raceSel = a.eventId;
      }
      if (a.id === "daoHoa") gameUi.guildEventsTab = "daoHoa";
      if (["tienMinh", "thanTuong", "siege", "tongVan", "guildWar", "auction"].includes(a.id)) gameUi.guildEventsTab = a.id;
      openWindow(a.window || "activity", true);
      message("Đã mở giao diện " + a.name + ".");
    };
    async function renderEntries() {
      entries.clear();
      if (activityGroup === "tools") {
        text(entries, "Bot clone từ admin");
        const r = row(entries), count = input(r, "Số bot (1–5)", 1);
        button(r, "Tạo bot clone", async () => {
          const result = await api("bots", { action: "create", accountId: d.accountId || target, count: Number(count.value), durationSeconds: Number(duration.value) });
          message("Đã tạo bot: " + result.bots.map((b) => b.name).join(", "));
        });
        text(entries, "Test Diễn Võ tự chuẩn bị cấp mở hoạt động nếu thiếu và đưa admin/bot vào cùng phòng.", true);
        button(entries, "Test Diễn Võ cùng bot", async () => {
          await api("bots", { action: "tournament", accountId: d.accountId || target, count: Number(count.value), durationSeconds: Number(duration.value) });
          message("Đã đưa admin và bot vào Diễn Võ Trường. Bot tự ghép trận và đánh trả.");
        });
        text(entries, "Test Tiên Minh đưa admin và bot khác tông vào cùng sân; tông tạm được dọn khi kết thúc.", true);
        button(entries, "Test Tiên Minh cùng bot", async () => {
          await api("bots", { action: "tienMinh", accountId: d.accountId || target, count: Number(count.value), durationSeconds: Number(duration.value) });
          message("Đã đưa admin và bot khác tông vào Tiên Minh. Bot tự đánh và hết lượt sẽ tự dọn.");
        });
        button(entries, "Dọn bot test", async () => {
          await api("bots", { action: "clear", accountId: d.accountId || target });
          await renderEntries();
          message("Đã dọn bot test.");
        });
        for (const b of (await api("bots")).bots) text(entries, b.name + " · tự dọn " + new Date(b.expires).toLocaleTimeString("vi-VN"), true);
        return;
      }
      const needle = normalize(activityQuery), all = [...d.activities, ...d.dungeons.map((a2) => ({ ...a2, id: "dungeon:" + a2.id, dungeonId: a2.id, group: "dungeons" }))];
      const found = all.filter((a2) => (activityGroup === "all" || a2.group === activityGroup) && normalize(a2.name + " " + a2.id).includes(needle));
      const total = Math.max(1, Math.ceil(found.length / 6));
      activityPage = Math.min(activityPage, total - 1);
      if (!found.length) {
        text(entries, "Không tìm thấy hoạt động.");
        return;
      }
      const visible = found.slice(activityPage * 6, activityPage * 6 + 6);
      const a = visible.find((a2) => a2.id === activitySelected) || visible[0];
      activitySelected = a.id;
      const split = entries.add(new Column(root, { dir: narrow ? "col" : "row", align: narrow ? "stretch" : "start", gap: 14 }));
      const listing = split.add(new Column(root, { dir: "col", align: "stretch", gap: 6, ...narrow ? { grow: 1 } : { w: 245, shrink: 0 } }));
      listing.shown = !narrow || !activityDetail;
      text(listing, found.length + " hoạt động");
      for (const item of visible) {
        listing.add(new Tab(root, {}, { text: item.name, on: item.id === a.id }, () => run(async () => {
          testSeconds = Number(duration.value);
          activitySelected = item.id;
          activityDetail = true;
          await renderEntries();
          message("");
        })));
        text(listing, item.test ? "● Đang test" : item.dungeonId ? "Cấp " + item.minLevel : item.timed === false ? "Thường trực" : "Theo lịch server", true);
      }
      const pages = row(listing);
      button(pages, "‹", async () => {
        activityPage = Math.max(0, activityPage - 1);
        await renderEntries();
        message("");
      });
      text(pages, activityPage + 1 + " / " + total);
      button(pages, "›", async () => {
        activityPage = Math.min(total - 1, activityPage + 1);
        await renderEntries();
        message("");
      });
      if (narrow && !activityDetail) return;
      const detail2 = split.add(new Panel(root, { dir: "col", align: "stretch", gap: 10, pad: narrow ? 10 : 16, ...narrow ? {} : { grow: 1, shrink: 1, w: 0 } }, "admin-activity-detail", { r: 8, fill: "#f4f7fc", border: [1, "#d5deed"] }));
      if (narrow) button(detail2, "‹ Danh sách hoạt động", async () => {
        activityDetail = false;
        await renderEntries();
        message("");
      });
      text(detail2, a.name);
      text(detail2, a.test ? "● Đang test đến " + new Date(a.test.endsAt).toLocaleTimeString("vi-VN") : a.timed === false ? "Thường trực / mở theo điều kiện" : "Theo lịch server", true);
      if (a.note) text(detail2, a.note.slice(0, 260), true);
      if (a.eventId) {
        text(detail2, "Phần thưởng");
        const { rewards } = await api("activity-rewards/" + encodeURIComponent(a.id));
        if (dead) return;
        let rewardPage = 0;
        const rewardsBox = detail2.add(new Column(root, { dir: "col", align: "stretch", gap: 8 }));
        const draw = () => {
          rewardsBox.clear();
          for (const [i, slot] of rewards.slice(rewardPage * 4, rewardPage * 4 + 4).entries()) {
            text(rewardsBox, slot.label || "Mốc " + (rewardPage * 4 + i + 1));
            rewardIcons(rewardsBox, slot.reward);
          }
          if (rewards.length > 4) {
            const r = row(rewardsBox);
            button(r, "‹ Quà", async () => {
              rewardPage = Math.max(0, rewardPage - 1);
              draw();
              message("");
            });
            text(r, rewardPage + 1 + " / " + Math.ceil(rewards.length / 4));
            button(r, "Quà ›", async () => {
              rewardPage = Math.min(Math.ceil(rewards.length / 4) - 1, rewardPage + 1);
              draw();
              message("");
            });
          }
        };
        draw();
        if (rewards.length) button(detail2, "Sửa quà " + a.name, () => editRewards(a));
        else text(detail2, "Chưa có mốc quà có thể chỉnh.", true);
      }
      text(detail2, "Điều khiển hoạt động");
      if (a.dungeonId) {
        if (!a.guild) button(detail2, "Chuẩn bị " + a.name, async () => {
          await api("characters/" + target, { action: "prepareDungeon", dungeonId: a.dungeonId });
          message("Đã chuẩn bị " + targetName + " để test " + a.name + ".");
        });
        button(detail2, "Vào " + a.name, async () => {
          await api("activity-enter", { accountId: target, type: a.guild ? "guildBoss" : "dungeon", dungeonId: a.dungeonId, durationSeconds: Number(duration.value) });
          message("Đã chuyển nhân vật vào " + a.name + ".");
        });
        button(detail2, "Kết thúc phó bản test", async () => {
          await api("activity-exit", { accountId: target });
          message("Đã rời phó bản test và dọn bot.");
        });
      } else {
        if (a.timed !== false) {
          button(detail2, "Mở test " + a.name, async () => {
            const seconds = Number(duration.value);
            testSeconds = seconds;
            await api("activities/" + encodeURIComponent(a.id), { action: "open", durationSeconds: seconds });
            await (await import("./testCalendar.js")).refreshTestCalendar();
            activityDetail = true;
            await activities();
            message("Đã mở " + a.name + " trong " + seconds + " giây.");
          });
          button(detail2, "Tắt test " + a.name, async () => {
            await api("activities/" + encodeURIComponent(a.id), { action: "stop" });
            await (await import("./testCalendar.js")).refreshTestCalendar();
            await activities();
            message("Đã tắt test, dọn bot và trở về lịch server.");
          });
        }
        button(detail2, "Mở giao diện " + a.name, () => showNative(a));
        if (a.entry && a.id !== "siege") button(detail2, "Vào " + a.name, async () => {
          await api("activity-enter", { accountId: target, type: a.id });
          message("Đã chuyển nhân vật vào " + a.name + ".");
        });
      }
    }
    await renderEntries();
  }
  async function history() {
    const d = await api("history");
    if (dead) return;
    clear();
    button(content, "Làm mới", async () => {
      await history();
      message("Đã tải lịch sử.");
    });
    let page = 0;
    const rows = content.add(new Column(root, { dir: "col", align: "stretch", gap: 8 }));
    function render() {
      rows.clear();
      if (!d.history.length) text(rows, "Chưa có thao tác quản trị.");
      for (const entry of d.history.slice(page * 10, page * 10 + 10)) {
        text(rows, `${new Date(entry.at).toLocaleString("vi-VN")} · ${entry.action}`);
        text(rows, JSON.stringify(Object.fromEntries(Object.entries(entry).filter(([k]) => !["at", "action"].includes(k)))), true);
      }
      const r = row(rows), total = Math.max(1, Math.ceil(d.history.length / 10));
      button(r, "‹ Lịch sử", async () => {
        page = Math.max(0, page - 1);
        render();
        message("");
      });
      text(r, `${page + 1} / ${total}`);
      button(r, "Lịch sử ›", async () => {
        page = Math.min(total - 1, page + 1);
        render();
        message("");
      });
    }
    render();
  }
  const giftLabels = { all: "Tất cả", live: "Đang mở", soon: "Sắp mở", expired: "Hết hạn" };
  const giftState = (g, now = Date.now()) => g.expires && Date.parse(g.expires) <= now ? "expired" : g.starts && Date.parse(g.starts) > now ? "soon" : "live";
  const giftTime = (value) => new Date(value).toLocaleString("vi-VN", { timeZone: "Asia/Bangkok", hour12: false });
  async function giftcodes() {
    const { giftcodes: codes } = await api("giftcodes");
    if (dead) return;
    clear();
    const top = row(content);
    text(top, "Quản lý Giftcode");
    button(top, "Tạo giftcode", async () => {
      await loadCatalog();
      editGiftcode();
      message("");
    });
    const searchRow = row(content), q = input(searchRow, "Tìm mã quà", giftQuery);
    const find = () => {
      giftQuery = q.value;
      giftPage = 0;
      render();
      message("Đã lọc giftcode.");
    };
    button(searchRow, "Tìm mã", find);
    q.o.onEnter = () => run(find);
    button(searchRow, "↻", async () => {
      await giftcodes();
      message("Đã tải giftcode.");
    });
    const filters = content.add(new Column(root, { dir: "col", align: "stretch", gap: 5 }));
    let filterRow;
    const controls = [];
    Object.entries(giftLabels).forEach(([key, label], i) => {
      if (i % (viewport.narrow ? 2 : 4) === 0) filterRow = row(filters);
      const count = key === "all" ? codes.length : codes.filter((g) => giftState(g) === key).length;
      controls.push([key, filterRow.add(new Tab(root, {}, { text: label + " · " + count, on: giftFilter === key }, () => run(async () => {
        giftFilter = key;
        giftPage = 0;
        controls.forEach(([k, t]) => t.set({ on: k === key }));
        render();
        message("");
      })))]);
    });
    const cards = content.add(new Column(root, { dir: "col", align: "stretch", gap: 12 }));
    function render() {
      cards.clear();
      const needle = giftQuery.trim().toLocaleLowerCase("vi"), found = codes.filter((g) => (g.code + " " + g.subject).toLocaleLowerCase("vi").includes(needle) && (giftFilter === "all" || giftState(g) === giftFilter));
      const total = Math.max(1, Math.ceil(found.length / 6));
      giftPage = Math.max(0, Math.min(giftPage, total - 1));
      if (!found.length) text(cards, "Không có giftcode phù hợp.");
      const columns = viewport.narrow ? 1 : 3;
      let cardRow;
      const visible = found.slice(giftPage * 6, giftPage * 6 + 6);
      visible.forEach((g, i) => {
        if (i % columns === 0) cardRow = cards.add(new Column(root, { dir: columns === 1 ? "col" : "row", align: "stretch", gap: 10 }));
        const card = cardRow.add(new Panel(root, { dir: "col", align: "stretch", gap: 8, pad: 12, ...columns === 1 ? {} : { grow: 1, shrink: 1, w: 0 } }, "admin-gift-card-" + g.code, { r: 8, fill: "#f4f7fc", border: [1, "#d5deed"] }));
        text(card, (giftState(g) === "live" ? "● " : "") + giftLabels[giftState(g)], true);
        text(card, g.code);
        text(card, g.hidden ? "Ẩn khỏi danh sách công khai" : "Hiện công khai", true);
        text(card, g.subject, true);
        rewardIcons(card, g.reward, columns === 1 ? 4 : 3);
        text(card, g.starts ? "Từ " + giftTime(g.starts) : "Bắt đầu ngay", true);
        text(card, g.expires ? "Đến " + giftTime(g.expires) : "Không hết hạn", true);
        button(card, "Sửa " + g.code, async () => {
          await loadCatalog();
          editGiftcode(g);
          message("");
        });
        const actions = row(card);
        button(actions, "Sao chép", async () => {
          await navigator.clipboard.writeText(g.code);
          message("Đã sao chép mã " + g.code + ".");
        });
        button(actions, "Xóa", async () => {
          clear();
          text(content, "Xác nhận xóa giftcode " + g.code + "?");
          button(content, "Hủy xóa", giftcodes);
          button(content, "Xác nhận xóa", async () => {
            await api("giftcodes/" + encodeURIComponent(g.code) + "/delete", {});
            await giftcodes();
            message("Đã xóa giftcode.");
          });
          message("");
        });
      });
      if (columns > 1 && visible.length % columns) for (let i = visible.length % columns; i < columns; i++) cardRow.add(new Column(root, { grow: 1, shrink: 1, w: 0 }));
      const pages = row(cards);
      button(pages, "‹ Mã", async () => {
        giftPage--;
        render();
        message("");
      });
      text(pages, `${giftPage + 1} / ${total} · ${found.length} mã`);
      button(pages, "Mã ›", async () => {
        giftPage++;
        render();
        message("");
      });
    }
    render();
  }
  function editGiftcode(g = null) {
    clear();
    button(content, "‹ Danh sách giftcode", giftcodes);
    text(content, g ? "Sửa giftcode " + g.code : "Tạo giftcode");
    const split = content.add(new Column(root, { dir: viewport.narrow ? "col" : "row", align: "stretch", gap: 14 }));
    const form = split.add(new Column(root, { dir: "col", align: "stretch", gap: 8, ...viewport.narrow ? {} : { grow: 1, shrink: 1, w: 0 } }));
    const preview = split.add(new Panel(root, { dir: "col", align: "stretch", gap: 10, pad: 12, ...viewport.narrow ? {} : { w: 245, shrink: 0 } }, "admin-gift-preview", { r: 8, fill: "#f4f7fc", border: [1, "#d5deed"] }));
    text(preview, "Xem trước quà");
    const previewTitle = text(preview, g?.subject || "Quà mới"), previewItems = preview.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    const field = (label, value2 = "") => {
      text(form, label);
      return input(form, label, value2);
    };
    const code = field("Mã quà", g?.code || "");
    code.disabled = !!g;
    let hidden = g?.hidden === true;
    text(form, "Hiển thị tại Phúc lợi → Giftcode");
    const visibility = row(form), visibilityTabs = [];
    for (const [value2, label] of [[false, "Hiện công khai"], [true, "Ẩn"]]) visibilityTabs.push([value2, visibility.add(new Tab(root, {}, { text: label, on: hidden === value2 }, () => run(async () => {
      hidden = value2;
      visibilityTabs.forEach(([v, t]) => t.set({ on: hidden === v }));
      message("");
    })))]);
    text(form, "Mã ẩn vẫn có thể nhận quà khi nhập trực tiếp.", true);
    const recipients = new Map((g?.recipients || []).map((id) => [id, "ID " + id]));
    text(form, "Người được nhận giftcode");
    const selectedRecipients = form.add(new Column(root, { dir: "col", align: "stretch", gap: 5 }));
    function renderRecipients() {
      selectedRecipients.clear();
      text(selectedRecipients, recipients.size ? "Đã chọn " + recipients.size + " người" : "Không chọn ai: tất cả người chơi đều nhận được.", true);
      for (const [id, name] of recipients) {
        const r = row(selectedRecipients);
        text(r, name + " · #" + id);
        button(r, "Bỏ chọn", async () => {
          recipients.delete(id);
          renderRecipients();
          message("");
        });
      }
    }
    renderRecipients();
    const recipientSearch = row(form), recipientQuery = input(recipientSearch, "Tên nhân vật hoặc tài khoản");
    const recipientResults = form.add(new Column(root, { dir: "col", align: "stretch", gap: 5 }));
    button(recipientSearch, "Tìm người nhận", async () => {
      const d = await api("characters?q=" + encodeURIComponent(recipientQuery.value));
      if (dead) return;
      recipientResults.clear();
      if (!d.characters.length) text(recipientResults, "Không tìm thấy người chơi.");
      for (const c of d.characters) {
        const id = Number(c.account_id);
        button(recipientResults, c.name + " (" + c.username + ") · #" + id, async () => {
          if (recipients.size >= 100 && !recipients.has(id)) throw Error("Tối đa 100 người nhận.");
          recipients.set(id, c.name);
          renderRecipients();
          message("Đã chọn " + c.name + ".");
        });
      }
      message("Chọn người được nhận bên dưới.");
    });
    const subject = field("Tiêu đề quà", g?.subject || "");
    subject.o.onInput = () => {
      previewTitle.text = subject.value || "Quà mới";
    };
    text(form, "Thời gian theo giờ Việt Nam (UTC+7). Để trống nếu không giới hạn.", true);
    const localValue = (value2) => value2 ? new Date(Date.parse(value2) + 7 * 36e5).toISOString().slice(0, 16).replace("T", " ") : "";
    const starts = field("Bắt đầu YYYY-MM-DD HH:mm", localValue(g?.starts));
    const expires = field("Kết thúc YYYY-MM-DD HH:mm", localValue(g?.expires));
    const parseTime = (value2) => {
      if (!value2.trim()) return "";
      if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(value2.trim())) throw Error("Nhập thời gian dạng YYYY-MM-DD HH:mm.");
      const iso = value2.trim().replace(" ", "T") + ":00+07:00";
      if (!Number.isFinite(Date.parse(iso))) throw Error("Thời gian không hợp lệ.");
      return iso;
    };
    const rewards = {}, chosen = (g?.reward?.items || []).map((i) => ({ ...i }));
    function value() {
      return { items: chosen.map((i) => ({ ...i })), ...Object.fromEntries(Object.entries(rewards).map(([k, n]) => [k, Number(n.value)])) };
    }
    function drawPreview() {
      previewItems.clear();
      rewardIcons(previewItems, value(), 4);
    }
    const currencyRows = form.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    currencyRows.shown = false;
    button(form, "Tài nguyên ▾", async () => {
      currencyRows.shown = !currencyRows.shown;
      message("");
    });
    for (const [key, name] of Object.entries({ ...currencies, ltThuong: "Linh thạch thường" }).filter(([k]) => !["skillFree", "attrFree"].includes(k))) {
      const r = row(currencyRows);
      r.add(new CurrencyReward(root, {}, { glyph: adminMoneyIcons[key] || "two-coins", amount: 0, name }, 28));
      text(r, name);
      const n = input(r, name, g?.reward?.[key] || 0);
      n.lay.w = 100;
      rewards[key] = n;
      n.o.onInput = drawPreview;
    }
    text(form, "Vật phẩm thưởng (tối đa 20 loại, mỗi loại 1–10.000 món)");
    const itemRows = form.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    function renderChosen() {
      itemRows.clear();
      for (const item of chosen) {
        const r = row(itemRows), icon = r.add(new ItemReward(root, {}, item, 32));
        const label = text(r, itemById.get(item.id)?.name || item.id);
        label.lay.grow = 1;
        label.lay.w = 0;
        const qty = input(r, "Số lượng " + item.id, item.qty);
        qty.lay.w = 60;
        qty.lay.grow = 0;
        qty.o.onInput = () => {
          item.qty = Number(qty.value);
          icon.slot.count = qty.value;
          drawPreview();
        };
        button(r, "Bỏ " + item.id, async () => {
          chosen.splice(chosen.indexOf(item), 1);
          renderChosen();
          drawPreview();
          message("");
        });
      }
    }
    renderChosen();
    const searchRow = row(form), q = input(searchRow, "Tìm vật phẩm thưởng"), matches = form.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
    const searchItems = async () => {
      matches.clear();
      const needle = q.value.toLocaleLowerCase("vi"), found = items.filter((i) => (i.name + " " + i.id).toLocaleLowerCase("vi").includes(needle)).slice(0, 4);
      if (!found.length) text(matches, "Không tìm thấy vật phẩm.", true);
      for (const i of found) {
        const r = row(matches);
        r.add(new ItemReward(root, {}, { id: i.id, qty: 1 }, 30));
        button(r, "Thêm " + i.name, async () => {
          if (chosen.some((v) => v.id === i.id)) throw Error("Vật phẩm đã có trong quà.");
          if (chosen.length >= 20) throw Error("Tối đa 20 loại vật phẩm.");
          chosen.push({ id: i.id, qty: 1 });
          renderChosen();
          drawPreview();
          message("Đã thêm vật phẩm vào quà.");
        });
      }
      message("");
    };
    button(searchRow, "Tìm vật phẩm", searchItems);
    q.o.onEnter = () => run(searchItems);
    drawPreview();
    const actions = row(content);
    button(actions, "Hủy", giftcodes);
    button(actions, "Lưu giftcode", async () => {
      const reward = value();
      reward.items.forEach((item) => adminItemQuantity(item.qty, "Số lượng " + item.id));
      await api("giftcodes" + (g ? "/" + encodeURIComponent(g.code) : ""), { code: code.value, subject: subject.value, hidden, recipients: [...recipients.keys()], starts: parseTime(starts.value), expires: parseTime(expires.value), reward });
      await giftcodes();
      message("Đã lưu giftcode.");
    });
  }
  const tabDefinitions = [["characters", "Nhân vật"], ["equipment", "Trang bị"], ["giftcodes", "Giftcode"], ["server", "Máy chủ"], ["sepay", "Đơn nạp"], ["activities", "Hoạt động"], ["history", "Lịch sử"]];
  let tabRow;
  for (const [index, [id, label]] of tabDefinitions.entries()) {
    if (index % (viewport.narrow ? 3 : 6) === 0) tabRow = row(tabs);
    tabControls.push(tabRow.add(new Tab(root, {}, { text: label, on: tab === id }, () => run(async () => {
      tab = id;
      tabControls.forEach((t, i) => t.set({ on: tabDefinitions[i][0] === id }));
      await { characters: list, equipment, giftcodes, server, sepay, activities, history }[id]();
      message("");
    }))));
  }
  tabs.shown = false;
  run(async () => {
    await overview();
    await (tab === "sepay" ? sepay() : list());
    if (!dead) tabs.shown = true;
    message("Đã xác thực tài khoản admin.");
  });
} };
window.addEventListener("tkl-admin-open", () => {
  requestedTab = "characters";
  openRevision++;
  openWindow("admin", true);
});
window.addEventListener("tkl-sepay-open", () => {
  requestedTab = "sepay";
  openRevision++;
  openWindow("admin", true);
});
