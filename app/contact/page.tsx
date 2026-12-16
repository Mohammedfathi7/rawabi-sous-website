import type { Metadata } from "next";
import { Suspense } from "react";
import { FileText, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Card, PageHero, Shell, btnClass } from "@/components/ui";
import { WhatsAppAnchor } from "@/components/WhatsAppAnchor";
import { ContactForm } from "@/components/ContactForm";
import { contact, site, wa } from "@/lib/content";

export const metadata: Metadata = { title: "تواصل معنا" };

export default function Contact() {
  const rows = [
    { i: Phone, l: "الهاتف الموحد", v: <a href="tel:+966571107827"><span dir="ltr" style={{ unicodeBidi: "isolate" }}>{site.phone}</span></a> },
    { i: Mail, l: "البريد الإلكتروني لقطاع الأعمال", v: <a href={`mailto:${site.email}`}><span dir="ltr" style={{ unicodeBidi: "isolate" }}>{site.email}</span></a> },
    { i: MapPin, l: "المقر الرئيسي", v: site.hq },
    { i: FileText, l: site.crLabel, v: <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{site.cr}</span> },
  ];
  return (
    <>
      <PageHero eyebrow="تواصل معنا" title={contact.title} desc={contact.intro} />
      <Shell className="grid items-start gap-6 md:grid-cols-[.85fr_1.15fr]">
        <Card>
          <h3 className="mb-3 text-xl font-bold">التواصل السريع المباشر عبر الواتساب</h3>
          <p className="mb-6 text-mute">{contact.waText}</p>
          <WhatsAppAnchor href={wa()} className={btnClass("wa", "w-full")}><MessageCircle size={20} /> {contact.waBtn}</WhatsAppAnchor>
          <h3 className="mb-4 mt-10 text-xl font-bold">أرقام الاتصال والمقر الرئيسي</h3>
          <ul className="space-y-5">
            {rows.map((r) => (
              <li key={r.l} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent"><r.i size={20} /></span>
                <span><span className="block text-sm text-mute">{r.l}</span><span className="font-semibold">{r.v}</span></span>
              </li>
            ))}
          </ul>
        </Card>
        <div className="rounded-3xl border border-line bg-surface p-7 md:p-9">
          <Suspense fallback={null}><ContactForm /></Suspense>
        </div>
      </Shell>
    </>
  );
}
