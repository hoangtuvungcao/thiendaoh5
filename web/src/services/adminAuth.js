// Admin credentials are entered explicitly and kept only in this page's memory.
// A player session token never authorizes an administrator request.
const tokens = new Map();
const pending = new Map();

export function hasAdminToken(targetUrl = "") {
  try { return tokens.has(adminOrigin(targetUrl)); } catch { return false; }
}

export function setAdminToken(value, targetUrl = "") {
  const token = String(value || "").trim();
  if (!token || token.length > 512) throw Error("Vui lòng nhập khóa quản trị hợp lệ.");
  tokens.set(adminOrigin(targetUrl), token);
}

export function adminOrigin(targetUrl = "") {
  const url = new URL(targetUrl || window.location.origin, window.location.href);
  const local = ["localhost", "127.0.0.1", "[::1]", "10.0.2.2"].includes(url.hostname);
  if (url.username || url.password || (url.protocol !== "https:" && !(url.protocol === "http:" && local))) {
    throw Error("Quản trị cần HTTPS; HTTP chỉ được dùng trên máy cục bộ.");
  }
  return url.origin;
}

export function clearAdminToken(targetUrl = "") {
  // Clearing local memory must remain safe if a page was opened on an
  // unsupported/insecure origin; login can still display the HTTPS error.
  try { tokens.delete(adminOrigin(targetUrl)); } catch { /* no key could be stored */ }
}

export function requestAdminToken(targetUrl = "") {
  const origin = adminOrigin(targetUrl);
  if (tokens.has(origin)) return Promise.resolve(tokens.get(origin));
  if (pending.has(origin)) return pending.get(origin);
  const request = new Promise((resolve, reject) => {
    const dialog = document.createElement("dialog");
    dialog.style.cssText = "width:min(440px,90vw);box-sizing:border-box;border:1px solid #304a77;border-radius:10px;padding:22px;background:#fff;color:#25334b;font:15px sans-serif;z-index:2147483647";
    const form = document.createElement("form");
    form.method = "dialog";
    const title = document.createElement("h3");
    title.textContent = "Xác thực quản trị";
    const hint = document.createElement("p");
    hint.textContent = `Nhập ADMIN_TOKEN do người vận hành cấu hình cho ${origin}. Khóa chỉ được giữ đến khi đóng hoặc tải lại trang.`;
    const input = document.createElement("input");
    input.type = "password";
    input.autocomplete = "off";
    input.maxLength = 512;
    input.required = true;
    input.setAttribute("aria-label", "ADMIN_TOKEN");
    input.style.cssText = "width:100%;box-sizing:border-box;padding:12px;font-size:16px";
    const confirm = document.createElement("button");
    confirm.type = "submit";
    confirm.textContent = "Xác thực";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = "Hủy";
    cancel.onclick = () => dialog.close();
    let token = "";
    form.onsubmit = (event) => {
      event.preventDefault();
      token = input.value.trim();
      if (token) dialog.close();
    };
    dialog.onclose = () => {
      input.value = "";
      dialog.remove();
      if (!token) reject(Object.assign(Error("Chưa nhập khóa quản trị."), { status: 401 }));
      else {
        tokens.set(origin, token);
        resolve(token);
      }
    };
    form.append(title, hint, input, confirm, cancel);
    dialog.append(form);
    document.body.append(dialog);
    dialog.showModal();
    input.focus();
  }).finally(() => pending.delete(origin));
  pending.set(origin, request);
  return request;
}

export async function requestAdminApi(endpoint, payload = undefined, targetUrl = "") {
  const origin = adminOrigin(targetUrl);
  const url = new URL(`/api/admin/${endpoint.replace(/^\/+/, "")}`, origin);
  if (url.origin !== origin || !url.pathname.startsWith("/api/admin/")) {
    throw Error("Đường dẫn quản trị không hợp lệ.");
  }
  const token = await requestAdminToken(origin);
  const response = await fetch(url.href, {
    method: payload !== undefined ? "POST" : "GET",
    cache: "no-store",
    credentials: "omit",
    redirect: "error",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...(payload !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const data = await response.json().catch(() => ({}));
  if (tokens.get(origin) !== token) {
    throw new DOMException("Phiên quản trị đã thay đổi; bỏ qua phản hồi cũ.", "AbortError");
  }
  if (!response.ok || data.ok === false || data.error) {
    if ([401, 403].includes(response.status)) clearAdminToken(origin);
    throw Object.assign(Error(data.error || `Yêu cầu quản trị thất bại (${response.status}).`), { status: response.status });
  }
  return data;
}
