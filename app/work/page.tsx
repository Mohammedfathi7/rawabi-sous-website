import type { Metadata } from "next";
import { Card, PageHero, Shell } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { work } from "@/lib/content";

export const metadata: Metadata = {
  title: "سابقة الأعمال ونتائجنا",
  description: work.intro,
};

export default function Work() {
  return (
    <>
      <PageHero eyebrow="سابقة الأعمال" title={work.title} desc={work.intro} />
      <Shell className="grid gap-5">
        {work.cases.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.06}>
            <Card>
              <h2 className="mb-3 text-2xl font-bold leading-snug">{item.title}</h2>
              <p className="text-mute"><span className="font-semibold text-ink">المهمة: </span>{item.task}</p>
              <p className="mt-3 text-mute">{item.results}</p>
            </Card>
          </Reveal>
        ))}
      </Shell>
    </>
  );
}
