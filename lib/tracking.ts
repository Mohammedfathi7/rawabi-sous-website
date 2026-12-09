import { clearNonEssentialCookies, type TrackingPermission } from "./consent";

/**
 * Tracking IDs come only from public env vars. Do not hard-code IDs in UI.
 *
 * NEXT_PUBLIC_GTM_ID is required to load the client GTM container
 * (GTM-P85JXR3L). Set it in .env.local and in Hostinger, then rebuild.
 * GA4 / Google Ads tags belong inside that container — do not set
 * NEXT_PUBLIC_GA_MEASUREMENT_ID or NEXT_PUBLIC_GOOGLE_ADS_ID unless
 * separate IDs are supplied later.
 */
export const trackingConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "",
};

export const GTM_SCRIPT_ID = "rawabi-gtm";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __rawabiConsent?: TrackingPermission;
  }
}

function ensureGtagQueue() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };
  }
}

export function updateConsentMode(permission: TrackingPermission) {
  if (typeof window === "undefined") return;
  ensureGtagQueue();
  window.__rawabiConsent = permission;
  const consent = {
    analytics_storage: permission.analytics ? "granted" : "denied",
    ad_storage: permission.marketing ? "granted" : "denied",
    ad_user_data: permission.marketing ? "granted" : "denied",
    ad_personalization: permission.marketing ? "granted" : "denied",
  } as const;
  window.gtag?.("consent", "update", consent);
  window.dataLayer?.push({ event: "consent_update", ...consent });
  window.dispatchEvent(new CustomEvent("rawabi-consent-change", { detail: permission }));
}

function injectExternalScript(id: string, src: string) {
  if (document.getElementById(id)) return false;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  script.dataset.consentScript = "true";
  document.head.appendChild(script);
  return true;
}

let gtmLoadStarted = false;

function removeInjectedTracking() {
  gtmLoadStarted = false;
  document.querySelectorAll("[data-consent-script]").forEach((el) => el.remove());
  document.querySelectorAll('script[src*="googletagmanager.com/gtm.js"]').forEach((el) => el.remove());
}

function isSafeTrackingId(id: string) {
  return /^[A-Z0-9-]+$/i.test(id);
}

export function shouldLoadGtm(permission: TrackingPermission, gtmId = trackingConfig.gtmId) {
  return Boolean(gtmId) && isSafeTrackingId(gtmId) && (permission.analytics || permission.marketing);
}

function gtmAlreadyInDom(id: string) {
  return Boolean(
    document.getElementById(GTM_SCRIPT_ID) ||
      document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${id}"]`) ||
      document.querySelector('script[src*="googletagmanager.com/gtm.js"]'),
  );
}

function loadGtm(id: string) {
  if (!isSafeTrackingId(id)) return;
  if (gtmLoadStarted || gtmAlreadyInDom(id)) {
    gtmLoadStarted = true;
    return;
  }
  gtmLoadStarted = true;
  ensureGtagQueue();
  window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  injectExternalScript(GTM_SCRIPT_ID, `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`);
}

function loadGtagProperty(id: string) {
  if (!isSafeTrackingId(id)) return;
  ensureGtagQueue();
  injectExternalScript(`rawabi-gtag-${id}`, `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  window.gtag?.("js", new Date());
  window.gtag?.("config", id);
}

export function syncTrackingScripts(permission: TrackingPermission) {
  if (typeof window === "undefined") return;

  updateConsentMode(permission);

  const { gtmId, gaId, adsId } = trackingConfig;
  const needsGtm = shouldLoadGtm(permission, gtmId);
  const needsGa = Boolean(gaId) && permission.analytics && !gtmId;
  const needsAds = Boolean(adsId) && permission.marketing && !gtmId;

  if (!permission.analytics && !permission.marketing) {
    removeInjectedTracking();
    clearNonEssentialCookies();
    return;
  }

  if (!needsGtm && !needsGa && !needsAds) return;

  if (needsGtm) loadGtm(gtmId);
  if (needsGa) loadGtagProperty(gaId);
  if (needsAds) loadGtagProperty(adsId);
}

export const CONSENT_DEFAULTS_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});`;
