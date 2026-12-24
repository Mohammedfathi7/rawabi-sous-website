import { parsePhoneNumberFromString } from "libphonenumber-js";
import { serviceOptions } from "./content";

export type FormData = {
  business: string;
  contact: string;
  contactRepresentativeName: string;
  mobile: string;
  service: string;
};
export type Errors = Partial<Record<keyof FormData, string>>;
export const SERVICE_VALUES = serviceOptions.map((option) => option.value);

const LIMITS = {
  business: 120,
  contact: 80,
  contactRepresentativeName: 80,
  mobile: 24,
  service: 32,
};

export function normalizeMobile(raw: string): string | null {
  const compact = raw.replace(/[\s\-().]/g, "");
  if (!compact || compact.length > LIMITS.mobile) return null;
  const international = compact.startsWith("00") ? `+${compact.slice(2)}` : compact;
  const parsed = parsePhoneNumberFromString(international);
  if (!parsed?.isValid()) return null;
  return parsed.number;
}

export function validate(d: FormData): Errors {
  const e: Errors = {};
  if (d.business.trim().length < 2 || d.business.trim().length > LIMITS.business) e.business = "أدخل اسم الشركة أو المتجر";
  if (d.contact.trim().length < 2 || d.contact.trim().length > LIMITS.contact) e.contact = "أدخل الاسم";
  const representative = d.contactRepresentativeName.trim();
  if (representative.length > LIMITS.contactRepresentativeName) e.contactRepresentativeName = "اسم ممثل التواصل أطول من الحد المسموح";
  if (!normalizeMobile(d.mobile)) e.mobile = "أدخل رقم الجوال أو الواتساب بصيغة دولية، مثال: +9665XXXXXXXX";
  if (!SERVICE_VALUES.includes(d.service) || d.service.length > LIMITS.service) e.service = "اختر الباقة أو الخدمة المطلوبة";
  return e;
}

export function parseConsultPayload(input: unknown): FormData | null {
  if (!input || typeof input !== "object") return null;
  const rec = input as Record<string, unknown>;
  const representativeRaw = rec.contactRepresentativeName;
  if (representativeRaw != null && typeof representativeRaw !== "string") return null;
  const data: FormData = {
    business: typeof rec.business === "string" ? rec.business : "",
    contact: typeof rec.contact === "string" ? rec.contact : "",
    contactRepresentativeName: typeof representativeRaw === "string" ? representativeRaw : "",
    mobile: typeof rec.mobile === "string" ? rec.mobile : "",
    service: typeof rec.service === "string" ? rec.service : "",
  };
  if (Object.keys(validate(data)).length) return null;
  return {
    business: data.business.trim(),
    contact: data.contact.trim(),
    contactRepresentativeName: data.contactRepresentativeName.trim(),
    mobile: normalizeMobile(data.mobile) ?? data.mobile,
    service: data.service,
  };
}
