import { readStoredConsent } from "./consent";

/**
 * Google Ads WhatsApp click conversion.
 * Sent only as a dataLayer event for the existing GTM container (GTM-P85JXR3L).
 * Do not load a second gtag.js / Google tag for this ID — the Ads conversion
 * tag inside GTM is what reports the hit to Google Ads.
 */
export const WHATSAPP_CONVERSION_SEND_TO = "AW-18625707921/Nun2CNyvn80dEJH_trFF";
export const WHATSAPP_CONVERSION_EVENT = "whatsapp_click";
const DEDUPE_MS = 400;

let lastFiredAt = 0;

function browserWindow(): Window | null {
  const scoped = globalThis as typeof globalThis & { window?: Window };
  if (scoped.window) return scoped.window;
  return typeof window === "undefined" ? null : window;
}

export function marketingConsentGranted() {
  const current = browserWindow();
  if (!current) return false;
  const stored = readStoredConsent();
  if (!stored?.marketing) return false;
  if (current.__rawabiConsent && !current.__rawabiConsent.marketing) return false;
  return true;
}

export function trackWhatsAppConversion(now = Date.now()) {
  const current = browserWindow();
  if (!current) return;
  try {
    if (!marketingConsentGranted()) return;
    if (lastFiredAt !== 0 && now - lastFiredAt < DEDUPE_MS) return;
    lastFiredAt = now;
    current.dataLayer = current.dataLayer || [];
    current.dataLayer.push({
      event: WHATSAPP_CONVERSION_EVENT,
      send_to: WHATSAPP_CONVERSION_SEND_TO,
    });
  } catch {
    // A blocked or missing tag must not stop the WhatsApp link.
  }
}
