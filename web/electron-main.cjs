// Thiên Kiếp Lục — vỏ Desktop (Electron).
// Game và tài nguyên được tải từ máy chủ; bản cài đặt chỉ đóng gói vỏ ứng dụng.
// npm run desktop:start/build chuẩn bị cấu hình; có thể đổi máy chủ bằng TKL_SERVER_URL.
const { app, BrowserWindow, shell } = require("electron");
const path = require("path");

function createWindow() {
  const serverUrl = new URL(process.env.TKL_SERVER_URL || process.env.GAME_SERVER_URL || require("./server-config.json").serverUrl);
  if (!["http:", "https:"].includes(serverUrl.protocol) || serverUrl.username || serverUrl.password) {
    throw new Error("TKL_SERVER_URL must be an HTTP(S) game server URL without credentials.");
  }
  const win = new BrowserWindow({
    width: 1440,
    height: 860,
    minWidth: 960,
    minHeight: 540,
    title: "Thiên Kiếp Lục — Thế giới tu tiên",
    icon: path.join(__dirname, "native-shell/icon-512.png"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, webviewTag: false },
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      if (["http:", "https:"].includes(target.protocol) && !target.username && !target.password) {
        void shell.openExternal(target.href).catch(() => {});
      }
    } catch {}
    return { action: "deny" };
  });
  const guardNavigation = (event, url) => {
    try {
      const target = new URL(url);
      if (["http:", "https:"].includes(target.protocol) && target.origin === serverUrl.origin && !target.username && !target.password) return;
    } catch {}
    event.preventDefault();
  };
  win.webContents.on("will-navigate", guardNavigation);
  win.webContents.on("will-redirect", guardNavigation);
  win.webContents.on("will-attach-webview", (event) => event.preventDefault());
  win.webContents.session.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  win.webContents.session.setPermissionCheckHandler(() => false);
  win.webContents.on("did-fail-load", (_event, code, _description, failedUrl, isMainFrame) => {
    if (!isMainFrame || code === -3) return;
    try {
      if (new URL(failedUrl).origin !== serverUrl.origin) return;
    } catch { return; }
    void win.loadFile(path.join(__dirname, "native-shell/index.html"), {
      query: { server: serverUrl.href },
    }).catch(() => {});
  });
  void win.loadURL(serverUrl.href).catch(() => {});
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
