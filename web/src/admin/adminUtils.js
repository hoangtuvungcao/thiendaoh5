export const number = (value) => new Intl.NumberFormat("vi-VN").format(Number(value) || 0);
export const dateTime = (value) => value ? new Date(Number(value)).toLocaleString("vi-VN") : "—";
export const rowKey = (row, index = 0) => String(row.id ?? row.account_id ?? row.code ?? row.key ?? index);

export function integer(value, label, min = 0, max = 1_000_000_000_000) {
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < min || parsed > max) {
    throw Error(`${label} phải là số nguyên từ ${number(min)} đến ${number(max)}.`);
  }
  return parsed;
}

export const ADMIN_ITEM_QUANTITY_MAX = 10_000;
export function adminItemQuantity(value, label = "Số lượng vật phẩm") {
  return integer(value, label, 1, ADMIN_ITEM_QUANTITY_MAX);
}

export function parseStarterItems(value, catalog = []) {
  let items;
  try { items = JSON.parse(value); }
  catch { throw Error("Quà tân thủ cần là mảng JSON hợp lệ."); }
  if (!Array.isArray(items)) throw Error("Quà tân thủ cần là mảng JSON.");
  for (const item of items) {
    if (!item || !catalog.some((entry) => entry.id === item.id) || !Number.isSafeInteger(item.qty)) throw Error("Quà tân thủ cần id hợp lệ và qty là số nguyên từ 1 đến 10.000.");
    adminItemQuantity(item.qty, `Số lượng ${item.id}`);
  }
  return items;
}

export function parseGiftItems(value, catalog = []) {
  if (!value.trim()) return [];
  return value.split(",").map((part) => {
    const [id, amount, ...extra] = part.trim().split(":");
    if (!id || extra.length || !catalog.some((item) => item.id === id.trim())) {
      throw Error(`Vật phẩm không hợp lệ: ${part.trim()}. Dùng mã có trong danh mục.`);
    }
    return { id: id.trim(), qty: adminItemQuantity(amount || 1, `Số lượng ${id}`) };
  });
}

export function orderState(order, now = Date.now()) {
  if (order.delivered) return "delivered";
  if (order.status === "expired" || Number(order.expires_at) <= now) return "expired";
  return order.status === "paid" ? "paid" : "pending";
}

export function communityUrl(value, label = "Liên kết cộng đồng") {
  const urlText = String(value ?? "").trim();
  if (!urlText) return "";
  if (urlText.length > 2048) throw Error(`${label} tối đa 2.048 ký tự.`);
  let url;
  try { url = new URL(urlText); }
  catch { throw Error(`${label} cần là URL HTTPS hợp lệ.`); }
  if (url.protocol !== "https:" || !url.hostname || url.username || url.password) {
    throw Error(`${label} chỉ chấp nhận HTTPS an toàn, không chứa thông tin đăng nhập.`);
  }
  return urlText;
}

export function communityConfigPayload(config = {}) {
  return {
    zalo_url: communityUrl(config.zalo_url, "Liên kết Zalo"),
    discord_url: communityUrl(config.discord_url, "Liên kết Discord"),
  };
}

// Copy only writable public fields into the form. Secrets are never read back.
export function sepayConfigDraft(config = {}) {
  return {
    enabled: Boolean(config.enabled),
    bank: String(config.bank ?? ""),
    account: String(config.account ?? ""),
    subAccount: String(config.subAccount ?? ""),
    prefix: String(config.prefix ?? "KP"),
    memoPrefix: String(config.memoPrefix ?? ""),
    topupMultiplier: config.topupMultiplier ?? 1,
    firstTopupMultiplier: config.firstTopupMultiplier ?? 2,
    authMode: config.authMode === "api_key" ? "api_key" : "hmac",
  };
}

export function sepayConfigPayload(draft, secret = "", hasSecret = false) {
  const config = sepayConfigDraft(draft);
  for (const key of ["bank", "account", "subAccount", "prefix", "memoPrefix"]) config[key] = config[key].trim();
  config.prefix = config.prefix.toUpperCase();
  if (!["hmac", "api_key"].includes(draft.authMode)) throw Error("Chọn cách xác thực webhook hợp lệ.");
  if (config.bank && !/^[A-Za-z0-9 ._-]{1,64}$/.test(config.bank)) throw Error("Mã ngân hàng cần 1–64 ký tự chữ không dấu, số, khoảng trắng hoặc . _ -.");
  for (const [key, label] of [["account", "Số tài khoản"], ["subAccount", "Tài khoản phụ"]]) {
    if (config[key] && !/^[A-Za-z0-9._-]{1,64}$/.test(config[key])) throw Error(`${label} cần tối đa 64 ký tự chữ không dấu, số hoặc . _ -.`);
  }
  if (!/^[A-Z]{1,8}$/.test(config.prefix)) throw Error("Tiền tố mã đơn cần 1–8 chữ cái không dấu.");
  if (config.memoPrefix.length > 64 || /[\u0000-\u001f\u007f]/.test(config.memoPrefix)) throw Error("Tiền tố nội dung tối đa 64 ký tự và không có ký tự điều khiển.");
  for (const [key, label] of [["topupMultiplier", "Hệ số nạp"], ["firstTopupMultiplier", "Hệ số nạp lần đầu"]]) {
    const value = String(config[key]).trim();
    if (!value || !Number.isSafeInteger(Number(value)) || Number(value) < 1 || Number(value) > 1000) throw Error(`${label} phải là số nguyên từ 1 đến 1.000.`);
    config[key] = Number(value);
  }
  const nextSecret = String(secret).trim();
  if (nextSecret && (nextSecret.length < 8 || nextSecret.length > 512 || /[\u0000-\u001f\u007f]/.test(nextSecret))) throw Error("Khóa xác thực cần 8–512 ký tự, không có ký tự điều khiển.");
  if (config.enabled && (!config.bank || !config.account || (!hasSecret && !nextSecret))) throw Error("Cần ngân hàng, số tài khoản và khóa xác thực trước khi bật SePay.");
  if (nextSecret) config.secret = nextSecret;
  return config;
}

export function sepayWebhookEndpoint(origin, webhookPath = "/api/payments/sepay/webhook") {
  const base = new URL(origin);
  const path = /^\/api\/payments\/[a-z0-9/_-]+$/i.test(webhookPath) ? webhookPath : "/api/payments/sepay/webhook";
  const url = new URL(path, base.origin);
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  const ipv6 = host.includes(":");
  const localIpv6 = ipv6 && (host === "::" || host === "::1" || /^(?:fc|fd|fe[89ab])/.test(host) || host.startsWith("::ffff:"));
  const privateHost = host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || (!ipv6 && !host.includes(".")) || /^(?:0|10|127)\./.test(host) || /^169\.254\./.test(host) || /^192\.168\./.test(host) || /^172\.(?:1[6-9]|2\d|3[01])\./.test(host) || /^100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(host) || localIpv6;
  return { url: url.href, publicHttps: url.protocol === "https:" && !privateHost };
}

export function csvText(rows, columns) {
  const escape = (value) => {
    let text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
    // Spreadsheet programs execute formulas even in quoted CSV cells.
    if (/^\s*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  };
  return "\uFEFF" + [columns.map((column) => escape(column.label)).join(","), ...rows.map((row) => columns.map((column) => escape(row[column.key])).join(","))].join("\r\n");
}

export function exportCsv(name, rows, columns) {
  const url = URL.createObjectURL(new Blob([csvText(rows, columns)], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
