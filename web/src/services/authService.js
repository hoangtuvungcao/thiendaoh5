/**
 * ============================================================================
 * AUTHENTICATION & ACCOUNT SERVICE (frontend/src/services/authService.js)
 * ============================================================================
 * Chuẩn hóa toàn bộ các hàm xác thực, đăng nhập, đăng ký, chọn máy chủ và tạo nhân vật.
 */

export async function fetchServerStatus() {
  const response = await fetch("/api/status");
  return response.json();
}

export async function fetchServerList(authToken = "") {
  const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
  const response = await fetch("/api/servers", { headers });
  return response.json();
}

export async function loginWithPassword(username, password) {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return response.json();
}

export async function registerNewAccount(username, password) {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return response.json();
}

export async function issueServerTicket(serverId = "s1", authToken = "") {
  const response = await fetch("/api/ticket", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    body: JSON.stringify({ sid: serverId }),
  });
  return response.json();
}

export async function exchangeTicketForSession(ticket) {
  const response = await fetch("/api/gate-login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ticket }),
  });
  return response.json();
}

export async function fetchCurrentAccountProfile(authToken = "") {
  const response = await fetch("/api/me", {
    headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
  });
  return response.json();
}

export async function createNewCharacter({
  name,
  sect = "thaiHu",
  gender = "nam",
  rootElement = "kim",
  appearance = { gender: "nam", hair: 0, hairColor: 0, skin: 0 },
  authToken = "",
}) {
  const response = await fetch("/api/character", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    body: JSON.stringify({
      name,
      sect,
      root: rootElement,
      appearance: { ...appearance, gender },
    }),
  });
  return response.json();
}

export async function renamePlayerCharacter(newName, authToken = "") {
  const response = await fetch("/api/rename", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    body: JSON.stringify({ name: newName }),
  });
  return response.json();
}
