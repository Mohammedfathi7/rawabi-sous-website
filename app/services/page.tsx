import type { Metadata } from "next";
import { ArrowLeft, Check } from "lucide-react";
import { Btn, Chip, PageHero, Shell } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "خدماتنا وآلية العمل" };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="خدماتنا وآلية العمل" title="خدماتنا وآلية العمل" desc="نظام النمو القائم على الأداء، إدارة ونمو المبيعات على المنصات، والحملات المخصصة والإنتاج الفني." />
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`scroll-mt-20 border-b border-line ${i % 2 ? "bg-surface" : ""}`}>
          <Shell className="grid items-start gap-10 md:grid-cols-[.9fr_1.1fr]">
            <Reveal className="md:sticky md:top-28">
              <span className="text-sm font-bold tracking-widest text-accent">{s.num}</span>
              <div className="mt-4"><Chip icon={s.icon} /></div>
              <h2 className="text-3xl font-bold leading-snug">{s.title}</h2>
              <p className="mt-4 text-lg font-semibold">{s.lead}</p>
              {s.body && <p className="mt-3 text-mute">{s.body}</p>}
              <Btn href={`/contact?service=${s.value}`} className="mt-8">اطلب استشارتك المجانية <ArrowLeft size={18} /></Btn>
            </Reveal>
            <ul className="space-y-4">
              {s.items.map(([t, d], n) => (
                <Reveal key={t} delay={n * 0.08}>
                  <li className="flex gap-4 rounded-3xl border border-line bg-bg p-6 transition hover:border-accent/50">
                    <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-bg"><Check size={16} /></span>
                    <div><h3 className="mb-1 text-lg font-bold">{t}</h3><p className="text-mute">{d}</p></div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </Shell>
        </section>
      ))}
    </>
  );
}
