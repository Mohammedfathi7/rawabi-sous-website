import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Btn, Chip, PageHero, Shell } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "خدماتنا",
  description: "حملات إعلانية، نمو المبيعات على المنصات، تطبيقات، مواقع ومتاجر، تسويق شركات، وإنتاج محتوى.",
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="خدماتنا" title="خدماتنا" desc="ما نقدمه للشركات والمتاجر ضمن عقود تحدد نطاق العمل والمخرجات." />
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`scroll-mt-20 border-b border-line ${i % 2 ? "bg-surface" : ""}`}>
          <Shell className="grid items-start gap-8 md:grid-cols-[auto_1fr] md:items-center">
            <Reveal>
              <span className="text-sm font-bold tracking-widest text-accent">{s.num}</span>
              <div className="mt-4"><Chip icon={s.icon} /></div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-3xl font-bold leading-snug">{s.title}</h2>
              <p className="mt-4 text-mute">{s.lead}</p>
              <Btn href={`/contact?service=${s.value}`} className="mt-8">اطلب هذه الخدمة <ArrowLeft size={18} /></Btn>
            </Reveal>
          </Shell>
        </section>
      ))}
    </>
  );
}
