import nodemailer from "nodemailer";
import type { FormData } from "./validate";
import { serviceOptions } from "./content";

export type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  to: string;
};

export function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  const to = process.env.CONSULT_TO_EMAIL?.trim() || "B2B@rosos.org";
  if (!host || !user || !password) return null;

  const port = Number.parseInt(process.env.SMTP_PORT || "587", 10);
  if (!Number.isFinite(port) || port < 1 || port > 65535) return null;

  return {
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    user,
    password,
    to,
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function serviceLabel(value: string) {
  return serviceOptions.find((o) => o.value === value)?.label ?? value;
}

function formatRiyadhDate(date: Date) {
  return new Intl.DateTimeFormat("ar-SA", {
    timeZone: "Asia/Riyadh",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function buildConsultEmail(data: FormData, submittedAt: Date) {
  const business = escapeHtml(data.business.trim());
  const contact = escapeHtml(data.contact.trim());
  const representative = data.contactRepresentativeName.trim()
    ? escapeHtml(data.contactRepresentativeName.trim())
    : "غير محدد";
  const mobile = escapeHtml(data.mobile);
  const service = escapeHtml(serviceLabel(data.service));
  const when = escapeHtml(formatRiyadhDate(submittedAt));

  const subject = "طلب استشارة جديد - روابي سوس";
  const text = [
    "طلب استشارة جديد — شركة روابي سوس للتجارة الإلكترونية",
    `اسم الشركة أو المتجر: ${data.business.trim()}`,
    `الاسم: ${data.contact.trim()}`,
    `اسم ممثل التواصل: ${data.contactRepresentativeName.trim() || "غير محدد"}`,
    `رقم الجوال أو الواتساب: ${data.mobile}`,
    `الباقة أو الخدمة المطلوبة: ${serviceLabel(data.service)}`,
    `تاريخ الإرسال: ${formatRiyadhDate(submittedAt)}`,
  ].join("\n");

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:12px 16px;border-bottom:1px solid #ece8f4;color:#6b5b8a;font-size:13px;width:38%;">${label}</td>
      <td style="padding:12px 16px;border-bottom:1px solid #ece8f4;color:#1c1230;font-size:15px;font-weight:700;">${value}</td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background:#f4f1fa;font-family:Tahoma,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1fa;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4dcf3;">
          <tr>
            <td style="background:#4b2a7a;padding:28px 28px 24px;text-align:right;">
              <p style="margin:0 0 6px;color:#d8c6f2;font-size:13px;letter-spacing:.04em;">Rawabi Sous Trading Co.</p>
              <h1 style="margin:0;color:#ffffff;font-size:26px;line-height:1.5;">طلب استشارة جديد</h1>
              <p style="margin:8px 0 0;color:#e8dff5;font-size:14px;">شركة روابي سوس للتجارة الإلكترونية</p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 20px 8px;">
              <p style="margin:0 16px 16px;color:#4b3b63;font-size:15px;line-height:1.8;">
                وصل طلب استشارة جديد عبر نموذج الموقع. تفاصيل العميل أدناه.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ece8f4;border-radius:12px;overflow:hidden;">
                ${row("اسم الشركة أو المتجر", business)}
                ${row("الاسم", contact)}
                ${row("اسم ممثل التواصل", representative)}
                ${row("رقم الجوال أو الواتساب", `<span dir="ltr">${mobile}</span>`)}
                ${row("الباقة أو الخدمة المطلوبة", service)}
                ${row("تاريخ ووقت الإرسال", when)}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 28px;">
              <p style="margin:16px 0 0;color:#8a7a9e;font-size:12px;line-height:1.7;">
                هذه رسالة آلية من موقع روابي سوس. يُرجى التواصل مع العميل عبر رقم الجوال المرفق.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

export async function sendConsultEmail(data: FormData, submittedAt: Date) {
  const smtp = getSmtpConfig();
  if (!smtp) return { ok: false as const, reason: "not_configured" as const };

  const { subject, text, html } = buildConsultEmail(data, submittedAt);
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: { user: smtp.user, pass: smtp.password },
  });

  try {
    await transporter.sendMail({
      from: `"روابي سوس" <${smtp.user}>`,
      to: smtp.to,
      subject,
      text,
      html,
    });
    return { ok: true as const };
  } catch {
    return { ok: false as const, reason: "send_failed" as const };
  }
}
