import { CONSENT_STORAGE_KEY, createConsent } from "./consent";
import { WHATSAPP_CONVERSION_EVENT, WHATSAPP_CONVERSION_SEND_TO, trackWhatsAppConversion } from "./gtag";

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

const store = new Map<string, string>();
const dataLayer: unknown[] = [];
const page = {
  dataLayer,
  localStorage: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  },
  __rawabiConsent: undefined as { analytics: boolean; marketing: boolean } | undefined,
  gtag: undefined as unknown,
};
Object.assign(globalThis, { window: page });

function events() {
  return dataLayer.filter((entry) => typeof entry === "object" && entry !== null && "event" in entry) as Array<{ event: string; send_to?: string }>;
}

function saveConsent(analytics: boolean, marketing: boolean) {
  store.set(CONSENT_STORAGE_KEY, JSON.stringify(createConsent(analytics, marketing, "2026-12-16T00:00:00.000Z")));
}

saveConsent(true, false);
trackWhatsAppConversion(1_000);
assert(events().length === 0, "analytics-only consent must not send a WhatsApp conversion");

saveConsent(false, false);
trackWhatsAppConversion(2_000);
assert(events().length === 0, "rejected consent must not send a WhatsApp conversion");

saveConsent(true, true);
page.__rawabiConsent = { analytics: true, marketing: false };
trackWhatsAppConversion(3_000);
assert(events().length === 0, "revoked marketing consent must block the conversion immediately");

page.__rawabiConsent = { analytics: true, marketing: true };
trackWhatsAppConversion(4_000);
trackWhatsAppConversion(4_100);
const fired = events();
assert(fired.length === 1, `one click must send one conversion, got ${fired.length}`);
assert(fired[0].event === WHATSAPP_CONVERSION_EVENT, "event name must be the WhatsApp click event");
assert(fired[0].send_to === WHATSAPP_CONVERSION_SEND_TO, "send_to must be the Ads WhatsApp conversion");
assert(!JSON.stringify(fired[0]).includes("966"), "conversion payload must not include the phone number");
assert(typeof page.gtag !== "function", "tracking must not install a second gtag");

trackWhatsAppConversion(5_000);
assert(events().length === 2, "a later click may send its own conversion");

console.log("gtag tests passed");
