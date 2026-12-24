import { ArrowLeft } from "lucide-react";
import { Btn, Card, Chip, Head, Shell } from "@/components/ui";
import { HeroSlides, Marquee, Reveal } from "@/components/motion";
import { hero, platforms, trust, steps, contact, wa, homeCta } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow absolute inset-0" /><div className="grid-bg absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.25fr_.75fr] md:py-28">
          <Reveal>
            <h1 className="text-4xl font-bold leading-[1.4] md:text-6xl md:leading-[1.35]">
              {hero.title} <span className="text-accent">{hero.sub}</span>
            </h1>
            <p className="mt-6 max-w-xl text-mute">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={wa()} v="wa" ext>{hero.primary}</Btn>
              <Btn href="/packages" v="ghost">{hero.secondary} <ArrowLeft size={18} /></Btn>
            </div>
          </Reveal>
          <Reveal delay={0.15}><HeroSlides /></Reveal>
        </div>
      </section>
      <Marquee items={platforms} />

      <Shell>
        <Head eyebrow="التزامنا" title="معادلة العمل الاحترافي" />
        <div className="grid gap-5 md:grid-cols-3">
          {trust.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1}><Card className="h-full"><Chip icon={x.icon} /><h3 className="mb-2 text-xl font-bold">{x.t}</h3><p className="text-mute">{x.d}</p></Card></Reveal>
          ))}
        </div>
      </Shell>

      <section className="border-y border-line bg-surface">
        <Shell>
          <Head eyebrow="آلية العمل" title="آلية العمل في 3 خطوات" />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl border border-line bg-bg p-7">
                  <span className="absolute end-6 top-4 text-6xl font-bold text-white/[.06]">{i + 1}</span>
                  <Chip icon={s.icon} /><h3 className="mb-2 text-xl font-bold">{s.t}</h3><p className="text-mute">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Shell>
      </section>

      <Shell className="pt-0 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-snug md:text-4xl">{contact.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-mute">{contact.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn href={wa()} v="wa" ext>{contact.waBtn}</Btn>
            <Btn href="/contact" v="ghost">{homeCta.consult}</Btn>
          </div>
        </Reveal>
      </Shell>
    </>
  );
}
