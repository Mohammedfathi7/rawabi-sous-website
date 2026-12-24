import type { Metadata } from "next";
import { PageHero, Shell } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { packages, wa } from "@/lib/content";

export const metadata: Metadata = {
  title: "باقاتنا التسويقية",
  description: "أربع باقات تسويق محددة السعر، وباقة خامسة تُسعّر حسب طلب العميل. أسعار الإدارة لا تشمل ميزانية الإعلانات إلا حيث يُذكر ذلك.",
};

export default function Packages() {
  return (
    <>
      <PageHero
        eyebrow="باقاتنا التسويقية"
        title="باقاتنا التسويقية"
        desc="تُعرض كصفحة مستقلة. جميع الباقات تُنفذ بموجب عقود رسمية موثقة، والأسعار تشمل الإدارة وصناعة المحتوى ولا تشمل ميزانية الإعلانات الممولة إلا إذا نُص على خلاف ذلك."
      />
      <Shell>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <article className={`flex h-full flex-col rounded-3xl border bg-surface p-7 ${p.featured ? "border-accent" : "border-line"}`}>
                {p.featured && <p className="mb-3 w-fit rounded-full border border-accent/40 px-3 py-1 text-sm font-semibold text-accent">{p.featured}</p>}
                <h2 className="text-2xl font-bold leading-snug">{p.title}</h2>
                {p.price ? (
                  <p className="mt-4 text-3xl font-bold text-accent">
                    <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{p.price}</span>
                    {p.period && <span className="ms-2 text-base font-semibold text-mute">/ {p.period}</span>}
                  </p>
                ) : null}
                <ul className="mt-5 flex-1 list-disc space-y-3 ps-5 text-mute">
                  {p.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {p.note && <p className="mt-4 text-sm text-mute">{p.note}</p>}
                <a href={wa(p.message)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-center font-semibold text-bg transition hover:shadow-[0_10px_30px_-8px_rgba(37,211,102,.6)]">
                  {p.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Shell>
    </>
  );
}
