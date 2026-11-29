import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { ambientAudioInventory, assetVariantInventory, headMotionInventory, screenArtInventory, screenArtPlugin } from './tooling/screen-art-plugin.mjs';
import { frontendReleasePlugin } from './tooling/frontend-release.mjs';

// Thiên Kiếp Lục — Vite + React 18
//   web/index.html  -> game (src/main.jsx nạp src/game/** + lớp React)
//   web/admin.html  -> trang quản trị React (src/admin/adminMain.jsx)
//   web/public/     -> icons, manifests, sw.js, styles (copy nguyên vào dist/)
//   web/assets/     -> ảnh/âm thanh (~4.8 GB) KHÔNG copy vào dist; máy chủ Rust phục vụ trực tiếp
const backend = process.env.TKL_BACKEND || "http://127.0.0.1:3000";
const screenArtKeys = screenArtInventory(import.meta.dirname);
const assetVariantKeys = assetVariantInventory(import.meta.dirname);
const headMotionKeys = headMotionInventory(import.meta.dirname);
const ambientAudioKeys = ambientAudioInventory(import.meta.dirname);

export default defineConfig({
  root: ".",
  cacheDir: ".cache/vite",
  publicDir: "public",
  plugins: [react({ include: /\.jsx$/ }), screenArtPlugin(screenArtKeys), frontendReleasePlugin({
    extraPaths: ['styles', 'sw.js', 'manifests', 'icons'],
    stableAliases: [
      { name: 'windowManagerStore', fileName: 'app/chunks/windowManagerStore.js' },
      { name: 'phaserSceneBridge', fileName: 'app/chunks/phaserSceneBridge.js' },
    ],
  })],
  define: {
    __TKL_SCREEN_ART__: JSON.stringify(screenArtKeys),
    __TKL_ASSET_VARIANTS__: JSON.stringify(assetVariantKeys),
    __TKL_HEAD_MOTION__: JSON.stringify(headMotionKeys),
    __TKL_AMBIENT_AUDIO__: JSON.stringify(ambientAudioKeys),
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    proxy: {
      "/api": { target: backend, changeOrigin: true },
      "/ws": { target: backend.replace(/^http/, "ws"), ws: true },
      "/readyz": { target: backend, changeOrigin: true },
      "/admin": { target: backend, changeOrigin: true, bypass: (req) => (req.url === "/admin.html" ? req.url : undefined) },
    },
  },
  worker: {
    format: "es",
    rollupOptions: { output: { hashCharacters: "hex", entryFileNames: "app/workers/[name]-[hash].js", chunkFileNames: "app/workers/[name]-[hash].js" } },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
    // Make the release intent explicit; Vite already defaults to minifying
    // production builds, and source maps must not be shipped with the client.
    minify: true,
    sourcemap: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 20000,
    modulePreload: { polyfill: false },
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        admin: resolve(import.meta.dirname, "admin.html"),
      },
      // Public entrypoints stay compatible with Rust and native wrappers.
      // Internal URLs pin one build's bytes even across a release switch.
      output: {
        hashCharacters: "hex",
        entryFileNames: "app/[name].js",
        chunkFileNames: "app/chunks/[name]-[hash].js",
        assetFileNames: "app/media/[name]-[hash][extname]",
      },
      onwarn(warning, warn) {
        if (warning.code === "EVAL" || warning.code === "CIRCULAR_DEPENDENCY") return;
        warn(warning);
      },
    },
  },
});
