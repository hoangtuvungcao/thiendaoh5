// One index for locale catalog entrypoints used by current and compatibility clients.
// Keep historical variants here until every consumer can be migrated together.
const catalog = (load, exportName) => Object.freeze({ load, exportName });

export const screenCatalogEntries = Object.freeze({
  vi: catalog(() => import("../data/vi.v2.js"), "VI_CATALOG"),
  en: catalog(() => import("./en.v3.js"), "SCREEN_CATALOG"),
  "zh-Hans": catalog(() => import("./zhHans.v3.js"), "SCREEN_CATALOG"),
  "zh-Hant": catalog(() => import("./zhHant.v2.js"), "SCREEN_CATALOG"),
  ja: catalog(() => import("./ja.v5.js"), "SCREEN_CATALOG"),
  ko: catalog(() => import("./ko.v5.js"), "SCREEN_CATALOG"),
  th: catalog(() => import("./th.v5.js"), "SCREEN_CATALOG"),
  id: catalog(() => import("./id.v2.js"), "SCREEN_CATALOG"),
});

export const contentCatalogEntries = Object.freeze({
  vi: null,
  en: catalog(() => import("./en.js"), "EN_CONTENT"),
  "zh-Hans": catalog(() => import("./zhHans.v5.js"), "ZH_HANS_CONTENT"),
  "zh-Hant": catalog(() => import("./zhHant.v4.js"), "ZH_HANT_CONTENT"),
  ja: catalog(() => import("./ja.v6.js"), "JA_CONTENT"),
  ko: catalog(() => import("./ko.v3.js"), "KO_CONTENT"),
  th: catalog(() => import("./th.js"), "TH_CONTENT"),
  id: catalog(() => import("./id.v6.js"), "ID_CONTENT"),
});

export const legacyCatalogEntries = Object.freeze({
  vi: catalog(() => import("./vi.v2.js"), "VI_CATALOG"),
  en: catalog(() => import("./en.v5.js"), "EN_CATALOG"),
  "zh-Hans": catalog(() => import("./zhHans.js"), "ZH_HANS_CATALOG"),
  "zh-Hant": catalog(() => import("./zhHant.v5.js"), "ZH_HANT_CATALOG"),
  ja: catalog(() => import("./ja.js"), "JA_CATALOG"),
  ko: catalog(() => import("./ko.v2.js"), "KO_CATALOG"),
  th: catalog(() => import("./th.v4.js"), "TH_CATALOG"),
  id: catalog(() => import("./id.v5.js"), "ID_CATALOG"),
});

export const alternateLegacyCatalogEntries = Object.freeze({
  vi: catalog(() => import("./vi.v3.js"), "VI_CATALOG"),
  en: catalog(() => import("./en.v2.js"), "EN_CATALOG"),
  "zh-Hans": catalog(() => import("./zhHans.v6.js"), "ZH_HANS_CATALOG"),
  "zh-Hant": catalog(() => import("./zhHant.v6.js"), "ZH_HANT_CATALOG"),
  ja: catalog(() => import("./ja.v2.js"), "JA_CATALOG"),
  ko: catalog(() => import("./ko.js"), "KO_CATALOG"),
  th: catalog(() => import("./th.v2.js"), "TH_CATALOG"),
  id: catalog(() => import("./id.v3.js"), "ID_CATALOG"),
});

export const createCatalogLoaders = (preload, entries) =>
  Object.freeze(
    Object.fromEntries(
      Object.entries(entries).map(([locale, entry]) => [
        locale,
        entry === null
          ? () => Promise.resolve(null)
          : () => preload(() => entry.load().then((module) => module[entry.exportName]), []),
      ]),
    ),
  );
