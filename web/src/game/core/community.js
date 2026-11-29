// Thiên Kiếp Lục — src/game/core/community.js
import { $ as createStore } from "./client.js";
import { S as locale } from "./i18nTranslator.js";
import { fetchCommunityLinks, safeCommunityUrl } from "./communityLinks.js";

const links = createStore({ zalo: "", discord: "" });

const hasZalo = () => Boolean(links.zalo) && locale.locale === "vi";
const hasDiscord = () => Boolean(links.discord);
const getZaloUrl = () => links.zalo;
const getDiscordUrl = () => links.discord;
const openCommunity = (target) => {
  const safeUrl = safeCommunityUrl(target);
  if (safeUrl && typeof window !== "undefined") window.open(safeUrl, "_blank", "noopener,noreferrer");
};

async function loadCommunityLinks() {
  if (typeof fetch !== "function") return;
  const config = await fetchCommunityLinks(fetch);
  links.zalo = config.zalo;
  links.discord = config.discord;
  if (typeof window !== "undefined") window.dispatchEvent(new Event("tkl-community-config-updated"));
}

void loadCommunityLinks();

export { hasZalo as i, getZaloUrl as n, openCommunity as r, getDiscordUrl as t, hasDiscord as a };
