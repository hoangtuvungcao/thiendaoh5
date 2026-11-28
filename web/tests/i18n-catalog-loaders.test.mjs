import assert from "node:assert/strict";
import test from "node:test";
import {
  alternateLegacyCatalogEntries,
  contentCatalogEntries,
  createCatalogLoaders,
  legacyCatalogEntries,
  screenCatalogEntries,
} from "../src/game/i18n/catalogLoaders.js";

const supportedLocales = ["vi", "en", "zh-Hans", "zh-Hant", "ja", "ko", "th", "id"];
const passthroughPreload = (load) => load();
const catalogLoaders = {
  screenCatalogLoaders: createCatalogLoaders(passthroughPreload, screenCatalogEntries),
  contentCatalogLoaders: createCatalogLoaders(passthroughPreload, contentCatalogEntries),
  legacyCatalogLoaders: createCatalogLoaders(passthroughPreload, legacyCatalogEntries),
  alternateLegacyCatalogLoaders: createCatalogLoaders(passthroughPreload, alternateLegacyCatalogEntries),
};

test("each catalog loader has one entry for every supported locale", () => {
  for (const [name, loaders] of Object.entries(catalogLoaders)) {
    assert.deepEqual(Object.keys(loaders).sort(), [...supportedLocales].sort(), name);
    for (const [locale, load] of Object.entries(loaders)) {
      assert.equal(typeof load, "function", `${name}.${locale} should be a loader`);
    }
  }
});

test("catalog loaders resolve to a catalog or the deliberate Vietnamese content fallback", async () => {
  for (const [name, loaders] of Object.entries(catalogLoaders)) {
    for (const [locale, load] of Object.entries(loaders)) {
      const catalog = await load();
      if (name === "contentCatalogLoaders" && locale === "vi") {
        assert.equal(catalog, null);
      } else {
        assert.equal(typeof catalog, "object", `${name}.${locale} should resolve to a catalog`);
        assert.notEqual(catalog, null, `${name}.${locale} should not resolve to null`);
        assert.ok(Object.keys(catalog).length > 0, `${name}.${locale} should not be empty`);
      }
    }
  }
});

test("translation entrypoints initialize and the game translator loads screen and content catalogs", async () => {
  const [translator] = await Promise.all([
    import("../src/game/core/i18nTranslator.js"),
    import("../src/game/core/t.js"),
    import("../src/game/core/t.v2.js"),
  ]);

  await translator.E("vi");
  assert.equal(translator.S.locale, "vi");
  assert.equal(typeof translator.S.catalog["ui.game.title"], "string");

  await translator.E("en");
  const screenSize = Object.keys(translator.S.catalog).length;
  assert.equal(translator.S.locale, "en");
  assert.equal(typeof translator.S.catalog["ui.game.title"], "string");

  await translator.T();
  assert.ok(Object.keys(translator.S.catalog).length > screenSize,
    "loading translated game content adds entries to the screen catalog");
});
