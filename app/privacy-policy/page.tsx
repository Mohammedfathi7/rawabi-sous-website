import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { PageHero, Shell } from "@/components/ui";
import { WhatsAppAnchor } from "@/components/WhatsAppAnchor";
import { privacy, type PrivacyContactRow } from "@/lib/privacy";

function Ltr({ children }: { children: React.ReactNode }) {
  return (
    <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
      {children}
    </span>
  );
}

function ContactValue({ row }: { row: PrivacyContactRow }) {
  if (row.tel && row.whatsapp) {
    const action = "inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent transition hover:bg-accent hover:text-bg";
    return (
      <span className="flex flex-wrap items-center gap-3">
        <Ltr>{row.value}</Ltr>
        <span className="flex items-center gap-2">
          <a href={row.tel} className={action} aria-label="اتصال">
            <Phone size={16} />
          </a>
          <WhatsAppAnchor href={row.whatsapp} className={action} ariaLabel="واتساب">
            <MessageCircle size={16} />
          </WhatsAppAnchor>
        </span>
      </span>
    );
  }
  return row.ltr ? <Ltr>{row.value}</Ltr> : row.value;
}

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: privacy.metaDescription,
};

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero eyebrow={privacy.eyebrow} title={privacy.title} desc={privacy.intro} />
      <Shell>
        <article className="rounded-3xl border border-line bg-surface p-6 md:p-10">
          <p className="text-sm font-semibold text-accent">
            {privacy.updatedLabel}: <time dateTime="2026-11-28">{privacy.updated}</time>
          </p>
          <div className="mt-10 space-y-12">
            {privacy.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id} className="text-2xl font-bold leading-snug">
                  {section.title}
                </h2>
                {section.lead && <p className="mt-4 text-mute">{section.lead}</p>}
                {section.items && (
                  <ul className="mt-4 list-disc space-y-3 ps-6 text-mute">
                    {section.items.map((item) => (
                      <li key={item} className="leading-loose">{item}</li>
                    ))}
                  </ul>
                )}
                {section.id === "contact" && (
                  <ul className="mt-6 space-y-4">
                    {privacy.contact.map((row: PrivacyContactRow) => (
                      <li key={row.label} className="rounded-2xl border border-line bg-surface2 px-4 py-3">
                        <span className="block text-sm text-mute">{row.label}</span>
                        <span className={`mt-1 block font-semibold ${row.pending ? "text-accent" : "text-ink"}`}>
                          {row.pending && <span className="me-2 rounded-full border border-accent/40 px-2 py-0.5 text-xs">بانتظار التأكيد</span>}
                          <ContactValue row={row} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </Shell>
    </>
  );
}
