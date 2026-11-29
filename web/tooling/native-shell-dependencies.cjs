const { readFileSync } = require("node:fs");
const path = require("node:path");

module.exports = ({ appDir }) => {
  const manifest = JSON.parse(readFileSync(path.join(appDir, "package.json"), "utf8"));
  if (Object.keys(manifest.dependencies || {}).length > 0) {
    throw new Error("The online desktop shell must not contain runtime npm dependencies.");
  }
  // electron-builder otherwise falls back to the web project's node_modules even
  // when the separate shell app has no dependencies. false marks them handled.
  return false;
};
