import { clearNonEssentialCookies, type TrackingPermission } from "./consent";

/**
 * One Google Tag Manager container, installed once from the root layout <head>.
 * Set NEXT_PUBLIC_GTM_ID=GTM-NLKWCH3L in .env.local and in Hostinger, then rebuild.
 * GA4, Google Ads, and conversion events belong inside that container.
 * Do not add a second container, a body install, or standalone gtag.js.
 */
export const trackingConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
};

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

function isSafeTrackingId(id: string) {
  return /^GTM-[A-Z0-9]+$/i.test(id);
}

/** Official GTM head snippet. Empty when the ID is missing or unsafe. */
export function gtmHeadSnippet(id = trackingConfig.gtmId) {
  if (!isSafeTrackingId(id)) return "";
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
}

export function syncTrackingScripts(permission: TrackingPermission) {
  if (typeof window === "undefined") return;
  updateConsentMode(permission);
  if (!permission.analytics && !permission.marketing) {
    clearNonEssentialCookies();
  }
}

export const CONSENT_DEFAULTS_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});`;
