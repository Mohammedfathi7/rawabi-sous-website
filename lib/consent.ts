export const CONSENT_STORAGE_KEY = "rawabi-sous-cookie-consent";
export const CONSENT_VERSION = 1;

export type ConsentPrefs = {
  version: number;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
};

export type TrackingPermission = {
  analytics: boolean;
  marketing: boolean;
};

const TRACKING_COOKIE_NAMES = [
  "_ga",
  "_gid",
  "_gat",
  "_gcl_au",
  "_gcl_aw",
  "_gcl_gs",
  "_gac",
  "_gat_gtag",
  "_fbp",
  "_fbc",
  "_ttp",
  "_tt_enable_cookie",
  "IDE",
  "NID",
];

export function parseConsent(raw: string | null): ConsentPrefs | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<ConsentPrefs>;
    if (value.version !== CONSENT_VERSION) return null;
    if (value.necessary !== true) return null;
    if (typeof value.analytics !== "boolean" || typeof value.marketing !== "boolean") return null;
    if (typeof value.timestamp !== "string" || !value.timestamp) return null;
    return {
      version: CONSENT_VERSION,
      necessary: true,
      analytics: value.analytics,
      marketing: value.marketing,
      timestamp: value.timestamp,
    };
  } catch {
    return null;
  }
}

export function createConsent(analytics: boolean, marketing: boolean, timestamp = new Date().toISOString()): ConsentPrefs {
  return {
    version: CONSENT_VERSION,
    necessary: true,
    analytics,
    marketing,
    timestamp,
  };
}

function browserWindow(): Window | null {
  const scoped = globalThis as typeof globalThis & { window?: Window };
  if (scoped.window) return scoped.window;
  return typeof window === "undefined" ? null : window;
}

export function readStoredConsent(): ConsentPrefs | null {
  const current = browserWindow();
  if (!current) return null;
  try {
    return parseConsent(current.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeStoredConsent(prefs: ConsentPrefs) {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
}

export function clearNonEssentialCookies() {
  if (typeof document === "undefined" || typeof location === "undefined") return;
  const host = location.hostname;
  const domains = ["", host, `.${host}`];
  const cookies = document.cookie ? document.cookie.split(";") : [];

  for (const part of cookies) {
    const name = part.split("=")[0]?.trim();
    if (!name) continue;
    const tracking = TRACKING_COOKIE_NAMES.some(
      (cookie) => name === cookie || name.startsWith(`${cookie}_`) || name.startsWith("_ga_"),
    );
    if (!tracking) continue;
    for (const domain of domains) {
      const domainPart = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
    }
  }
}
