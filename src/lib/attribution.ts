export interface LeadAttribution {
  referrer?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

const STORAGE_KEY = "lc_lead_attribution";
const MAX_URL_LEN = 180;
const MAX_UTM_LEN = 80;

function cleanText(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f<>"]/g, "")
    .trim()
    .slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : undefined;
}

function cleanPath(value: unknown): string | undefined {
  const raw = cleanText(value, MAX_URL_LEN);
  if (!raw || !raw.startsWith("/") || raw.startsWith("/admin")) return undefined;
  return raw.split("?")[0]?.split("#")[0]?.slice(0, MAX_URL_LEN) || undefined;
}

function cleanReferrer(value: unknown, ownHostname?: string): string | undefined {
  const raw = cleanText(value, 300);
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    if (ownHostname && parsed.hostname.toLowerCase() === ownHostname.toLowerCase()) {
      return undefined;
    }
    const stripped = parsed.pathname && parsed.pathname !== "/"
      ? `${parsed.origin}${parsed.pathname}`
      : parsed.origin;
    return cleanText(stripped, MAX_URL_LEN);
  } catch {
    return undefined;
  }
}

export function sanitizeAttribution(raw: unknown): LeadAttribution {
  if (!raw || typeof raw !== "object") return {};
  const input = raw as Record<string, unknown>;
  const out: LeadAttribution = {};
  const referrer = cleanReferrer(input.referrer);
  const landingPage = cleanPath(input.landingPage);
  const utmSource = cleanText(input.utmSource, MAX_UTM_LEN);
  const utmMedium = cleanText(input.utmMedium, MAX_UTM_LEN);
  const utmCampaign = cleanText(input.utmCampaign, MAX_UTM_LEN);

  if (referrer) out.referrer = referrer;
  if (landingPage) out.landingPage = landingPage;
  if (utmSource) out.utmSource = utmSource;
  if (utmMedium) out.utmMedium = utmMedium;
  if (utmCampaign) out.utmCampaign = utmCampaign;
  return out;
}

export function captureFirstTouchAttribution(): LeadAttribution {
  if (typeof window === "undefined") return {};
  if (window.location.pathname.startsWith("/admin")) return {};

  try {
    const existing = window.sessionStorage.getItem(STORAGE_KEY);
    if (existing) {
      return sanitizeAttribution(JSON.parse(existing));
    }

    const params = new URLSearchParams(window.location.search);
    const data: LeadAttribution = {};

    const referrer = cleanReferrer(document.referrer, window.location.hostname);
    const landingPage = cleanPath(window.location.pathname);
    const utmSource = cleanText(params.get("utm_source"), MAX_UTM_LEN);
    const utmMedium = cleanText(params.get("utm_medium"), MAX_UTM_LEN);
    const utmCampaign = cleanText(params.get("utm_campaign"), MAX_UTM_LEN);

    if (referrer) data.referrer = referrer;
    if (landingPage) data.landingPage = landingPage;
    if (utmSource) data.utmSource = utmSource;
    if (utmMedium) data.utmMedium = utmMedium;
    if (utmCampaign) data.utmCampaign = utmCampaign;

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return {};
  }
}

export function getLeadAttribution(): LeadAttribution {
  if (typeof window === "undefined") return {};
  try {
    const existing = window.sessionStorage.getItem(STORAGE_KEY);
    if (!existing) return {};
    return sanitizeAttribution(JSON.parse(existing));
  } catch {
    return {};
  }
}

export function formatAttributionHost(referrer?: string): string | undefined {
  if (!referrer) return undefined;
  try {
    const parsed = new URL(referrer);
    const host = parsed.hostname.replace(/^www\./i, "");
    return parsed.pathname && parsed.pathname !== "/" ? `${host}${parsed.pathname}` : host;
  } catch {
    return referrer;
  }
}

