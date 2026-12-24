"use client";
import { useState, type FormEvent, type ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertTriangle, Loader2, MessageCircle } from "lucide-react";
import { validate, type Errors, type FormData } from "@/lib/validate";
import { serviceOptions, wa, contact } from "@/lib/content";
import { Btn } from "./ui";

const fields = [
  { k: "business", l: "اسم الشركة أو المتجر", type: "text", ac: "organization" },
  { k: "contact", l: "الاسم", type: "text", ac: "name" },
  { k: "contactRepresentativeName", l: "اسم ممثل التواصل (إن وجد)", type: "text", ac: "name" },
  { k: "mobile", l: "رقم الجوال أو الواتساب", type: "tel", ac: "tel" },
] as const;

export function ContactForm() {
  const q = useSearchParams().get("service") ?? "";
  const [d, setD] = useState<FormData>({
    business: "",
    contact: "",
    contactRepresentativeName: "",
    mobile: "",
    service: serviceOptions.some((o) => o.value === q) ? q : "",
  });
  const [err, setErr] = useState<Errors>({});
  const [st, setSt] = useState<"idle" | "loading" | "ok" | "fail">("idle");
  const on = (k: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setD({ ...d, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    const v = validate(d); setErr(v);
    if (Object.keys(v).length) return;
    setSt("loading");
    try {
      const r = await fetch("/api/consult", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      setSt(r.ok ? "ok" : "fail");
    } catch { setSt("fail"); }
  }

  if (st === "ok") return (
    <div role="status" className="py-8 text-center">
      <CheckCircle2 className="mx-auto mb-4 text-accent" size={56} />
      <h3 className="text-2xl font-bold">تم استلام طلبك بنجاح</h3>
      <p className="mx-auto mt-3 max-w-sm text-mute">شكراً {d.contact}. سيتواصل معك فريق روابي سوس لجدولة استشارتك المجانية.</p>
      <Btn href={wa()} v="wa" ext className="mt-6"><MessageCircle size={18} /> تواصل عبر الواتساب</Btn>
    </div>
  );

  const base = "w-full rounded-2xl border bg-bg px-4 py-3 text-ink placeholder:text-mute/60 transition focus:border-accent";
  return (
    <form onSubmit={submit} noValidate>
      <h3 className="mb-2 text-2xl font-bold">{contact.formTitle}</h3>
      <p className="mb-6 text-sm text-mute">{contact.formNote}</p>
      {fields.map((f) => (
        <div key={f.k} className="mb-5">
          <label htmlFor={f.k} className="mb-2 block text-sm font-semibold">{f.l}</label>
          <input id={f.k} type={f.type} autoComplete={f.ac} value={d[f.k]} onChange={on(f.k)}
            dir={f.k === "mobile" ? "ltr" : undefined} inputMode={f.k === "mobile" ? "tel" : undefined}
            placeholder={f.k === "mobile" ? "+9665XXXXXXXX" : undefined}
            aria-invalid={!!err[f.k]} aria-describedby={err[f.k] ? `${f.k}-e` : undefined}
            className={`${base} ${err[f.k] ? "border-red-400" : "border-line"} ${f.k === "mobile" ? "text-right" : ""}`} />
          {err[f.k] && <p id={`${f.k}-e`} className="mt-1 text-sm text-red-300">{err[f.k]}</p>}
        </div>
      ))}
      <div className="mb-6">
        <label htmlFor="service" className="mb-2 block text-sm font-semibold">الباقة أو الخدمة المطلوبة</label>
        <select id="service" value={d.service} onChange={on("service")} aria-invalid={!!err.service}
          className={`${base} ${err.service ? "border-red-400" : "border-line"}`}>
          <option value="" disabled>اختر الباقة أو الخدمة</option>
          {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {err.service && <p className="mt-1 text-sm text-red-300">{err.service}</p>}
      </div>
      {st === "fail" && (
        <div role="alert" className="mb-5 flex gap-3 rounded-2xl border border-red-400/40 bg-red-400/10 p-4 text-sm">
          <AlertTriangle className="shrink-0 text-red-300" size={20} />
          <p>تعذر إرسال الطلب حالياً. أعد المحاولة أو تواصل معنا مباشرة عبر <a className="font-semibold text-accent underline" href={wa()} target="_blank" rel="noopener noreferrer">الواتساب</a>.</p>
        </div>
      )}
      <button disabled={st === "loading"} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-bg transition hover:shadow-[0_10px_30px_-8px_rgba(46,230,166,.65)] disabled:opacity-60">
        {st === "loading" && <Loader2 className="animate-spin" size={18} />} أرسل طلب الاستشارة
      </button>
    </form>
  );
}
