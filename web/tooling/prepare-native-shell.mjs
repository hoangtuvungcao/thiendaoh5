import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const baseConfig = require("../capacitor.config.json");
const { createCapacitorConfig } = require("../mobile-server-config.cjs");
const webRoot = fileURLToPath(new URL("../", import.meta.url));

export async function prepareNativeShell(platform, { env = process.env, outputRoot = path.join(webRoot, "build/native-shell") } = {}) {
  if (!["desktop", "mobile"].includes(platform)) throw new Error("Expected native shell platform: desktop or mobile.");
  // Reuse the mobile production URL guard so both shells require an explicit HTTPS server.
  const config = createCapacitorConfig(
    platform === "desktop" ? { ...baseConfig, server: { url: "http://127.0.0.1:3000" } } : baseConfig,
    platform === "desktop" ? { ...env, GAME_SERVER_URL: env.TKL_SERVER_URL || env.GAME_SERVER_URL } : env,
  );
  const serverUrl = new URL(config.server.url).href;
  const output = path.join(outputRoot, platform);
  const shellDirectory = platform === "desktop" ? path.join(output, "native-shell") : output;
  await mkdir(shellDirectory, { recursive: true });
  for (const file of ["index.html", "launcher.js"]) {
    await copyFile(path.join(webRoot, "native-shell", file), path.join(shellDirectory, file));
  }
  await copyFile(path.join(webRoot, "public/icons/icon-512.png"), path.join(shellDirectory, "icon-512.png"));
  await writeFile(path.join(shellDirectory, "server-config.js"), `globalThis.TKL_NATIVE_SERVER_URL = ${JSON.stringify(serverUrl)};\n`);
  if (platform === "desktop") {
    const metadata = JSON.parse(await readFile(path.join(webRoot, "package.json"), "utf8"));
    // A separate app manifest prevents electron-builder from shipping web/build dependencies.
    await writeFile(path.join(output, "package.json"), `${JSON.stringify({
      name: metadata.name,
      version: metadata.version,
      description: metadata.description,
      private: true,
      main: "electron-main.cjs",
    }, null, 2)}\n`);
    await writeFile(path.join(output, "server-config.json"), `${JSON.stringify({ serverUrl }, null, 2)}\n`);
    await copyFile(path.join(webRoot, "electron-main.cjs"), path.join(output, "electron-main.cjs"));
  }
  return { platform, output, serverUrl };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await prepareNativeShell(process.argv[2]);
  console.log(`Prepared ${result.platform} online shell: ${path.relative(webRoot, result.output)}`);
}
