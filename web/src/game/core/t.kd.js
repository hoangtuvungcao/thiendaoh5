// Thiên Kiếp Lục — src/game/core/t.kd.js
export * from "./i18nTranslator.js";
import { _ as translate, S as state } from "./i18nTranslator.js";
import referenceLabels from "./characterLabels.js";
const labels = { ...referenceLabels, "ui.kd.tierPeak": "Tuyệt Phẩm", "ui.kd.tierNormal": "Thường" };
export const _ = (key, args) => {
  if (state.locale === "vi" && state.catalog[key] === void 0 && labels[key] !== void 0) state.catalog[key] = labels[key];
  return translate(key, args);
};
