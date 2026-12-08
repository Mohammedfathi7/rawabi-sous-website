import { clearNonEssentialCookies, type TrackingPermission } from "./consent";

/**
 * Tracking IDs are opt-in via public env vars. Leave them empty until the
 * client supplies real Google / ads identifiers. Never hard-code IDs here.
 *
 * After the IDs are available:
 * 1. Set the matching NEXT_PUBLIC_* variable locally and in Hostinger.
 * 2. Redeploy so the client bundle picks up the value (these are build-time).
 * 3. Consent still gates loading: analytics scripts need Analytics consent,
 *    advertising scripts need Marketing consent.
 *
 * NEXT_PUBLIC_GTM_ID              e.g. GTM-XXXXXXX
 * NEXT_PUBLIC_GA_MEASUREMENT_ID   e.g. G-XXXXXXXX
 * NEXT_PUBLIC_GOOGLE_ADS_ID       e.g. AW-XXXXXXXXX
 */
export const trackingConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "",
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
  window.gtag?.("consent", "update", {
    analytics_storage: permission.analytics ? "granted" : "denied",
    ad_storage: permission.marketing ? "granted" : "denied",
    ad_user_data: permission.marketing ? "granted" : "denied",
    ad_personalization: permission.marketing ? "granted" : "denied",
  });
  window.dispatchEvent(new CustomEvent("rawabi-consent-change", { detail: permission }));
}

function injectExternalScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  script.dataset.consentScript = "true";
  document.head.appendChild(script);
}

function injectInlineScript(id: string, code: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.dataset.consentScript = "true";
  script.text = code;
  document.head.appendChild(script);
}

function removeInjectedTracking() {
  document.querySelectorAll("[data-consent-script]").forEach((el) => el.remove());
}

function isSafeTrackingId(id: string) {
  return /^[A-Z0-9-]+$/i.test(id);
}

function loadGtm(id: string) {
  if (!isSafeTrackingId(id)) return;
  injectInlineScript(
    "rawabi-gtm",
    `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;j.setAttribute('data-consent-script','true');f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`,
  );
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
  const needsGtm = Boolean(gtmId) && (permission.analytics || permission.marketing);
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
