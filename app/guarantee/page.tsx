import type { Metadata } from "next";
import { Btn, Card, Chip, PageHero, Shell } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { guarantee } from "@/lib/content";

export const metadata: Metadata = { title: "ضمان النتائج والشروط القانونية" };

export default function Guarantee() {
  return (
    <>
      <PageHero eyebrow="ضمان النتائج والشروط القانونية" title={guarantee.title} desc={guarantee.intro} />
      <Shell>
        <Reveal className="mb-10"><h2 className="text-3xl font-bold">{guarantee.refundTitle}</h2><p className="mt-3 text-mute">{guarantee.refundLead}</p></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {guarantee.items.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08}>
              <Card className="h-full">
                <Chip icon={x.icon} /><h3 className="mb-2 text-xl font-bold">{x.t}</h3>
                {x.big && <p className="mb-2 text-4xl font-bold text-accent">{x.big}</p>}
                <p className="text-mute">{x.d}</p>
                {x.tags && <div className="mt-4 flex flex-wrap gap-2">{x.tags.map((t) => <span key={t} className="rounded-full border border-accent/40 px-4 py-1 text-sm font-semibold text-accent">{t}</span>)}</div>}
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center"><Btn href="/contact">ابدأ رحلة النمو المضمون</Btn></div>
      </Shell>
    </>
  );
}
