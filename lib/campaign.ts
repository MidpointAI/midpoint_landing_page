const KEY = "midpoint-campaign";

/** Partner pages with their own address. Other partners can use ?ref=name. */
const LANDING_PAGES = ["olive-and-vine"];

function clean(value: string | null) {
  return (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Reads the partner from the address: /olive-and-vine, ?ref= or ?utm_source=. */
export function campaignFrom({ pathname, search }: { pathname: string; search: string }) {
  const page = pathname.replace(/\/+$/, "").slice(1);
  if (LANDING_PAGES.includes(page)) return page;
  const params = new URLSearchParams(search);
  return clean(params.get("ref")) || clean(params.get("utm_source"));
}

/**
 * Keeps the partner's name for this browser tab only. Nothing is stored for
 * visitors who ask not to be tracked.
 */
export function rememberCampaign(location: { pathname: string; search: string }) {
  const signal = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  if (signal || navigator.doNotTrack === "1") return;
  const campaign = campaignFrom(location);
  if (!campaign) return;
  try {
    sessionStorage.setItem(KEY, campaign);
  } catch {
    // Storage is blocked. The request still sends without a source.
  }
}

export function currentCampaign() {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
