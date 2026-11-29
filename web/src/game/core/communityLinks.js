// Allow only explicit HTTPS destinations without embedded credentials.
// This validation is repeated client-side because public configuration is
// intentionally unauthenticated and can change independently of the bundle.
export function safeCommunityUrl(value) {
  if (typeof value !== "string" || !value || value !== value.trim() || value.length > 2048) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !url.hostname || url.username || url.password) return "";
    return url.href;
  } catch {
    return "";
  }
}

// Include link visibility in UI cache keys so a view created before the
// asynchronous public config arrives rebuilds its optional community rows.
export function communityVisibilityKey(zaloVisible, discordVisible) {
  return `${zaloVisible ? 1 : 0}|${discordVisible ? 1 : 0}`;
}

export async function fetchCommunityLinks(fetcher = globalThis.fetch) {
  if (typeof fetcher !== "function") return { zalo: "", discord: "" };
  try {
    const response = await fetcher("/api/community-config", {
      cache: "no-store",
      credentials: "same-origin",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return { zalo: "", discord: "" };
    const config = await response.json();
    return {
      zalo: safeCommunityUrl(config?.zalo_url),
      discord: safeCommunityUrl(config?.discord_url),
    };
  } catch {
    return { zalo: "", discord: "" };
  }
}
