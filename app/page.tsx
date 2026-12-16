import { ArrowLeft } from "lucide-react";
import { Btn, Card, Chip, Head, Shell, btnClass } from "@/components/ui";
import { WhatsAppAnchor } from "@/components/WhatsAppAnchor";
import { HeroSlides, Marquee, Reveal } from "@/components/motion";
import { site, hero, platforms, trust, steps, services, guarantee, contact, wa } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow absolute inset-0" /><div className="grid-bg absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.25fr_.75fr] md:py-28">
          <Reveal>
            <h1 className="text-4xl font-bold leading-[1.4] md:text-6xl md:leading-[1.35]">
              {site.full}.. <span className="text-accent">{site.slogan}</span>
            </h1>
            <p className="mt-6 text-xl font-semibold">{hero.sub}</p>
            <p className="mt-4 max-w-xl text-mute">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/contact">ابدأ رحلة النمو المضمون <ArrowLeft size={18} /></Btn>
              <Btn href="/services" v="ghost">اكتشف خدماتنا</Btn>
            </div>
          </Reveal>
          <Reveal delay={0.15}><HeroSlides /></Reveal>
        </div>
      </section>
      <Marquee items={platforms} />

      <Shell>
        <Head eyebrow="الأمان" title="معادلة الأمان الرقمي مع روابي سوس" />
        <div className="grid gap-5 md:grid-cols-3">
          {trust.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1}><Card className="h-full"><Chip icon={x.icon} /><h3 className="mb-2 text-xl font-bold">{x.t}</h3><p className="text-mute">{x.d}</p></Card></Reveal>
          ))}
        </div>
      </Shell>

      <section className="border-y border-line bg-surface">
        <Shell>
          <Head eyebrow="آلية العمل" title="كيف تضمن معنا الأرباح؟" />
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

      <Shell>
        <Head eyebrow="خدماتنا" title="خدماتنا وآلية العمل" />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <Card className="h-full"><Chip icon={s.icon} /><h3 className="mb-2 text-xl font-bold">{s.label}</h3><p className="mb-5 text-mute">{s.lead}</p>
                <a href={`/services#${s.id}`} className="inline-flex items-center gap-2 font-semibold text-accent">التفاصيل <ArrowLeft size={16} /></a></Card>
            </Reveal>
          ))}
        </div>
      </Shell>

      <Shell className="pt-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-surface p-10 md:p-16">
            <div className="glow absolute inset-0" />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-sm font-semibold text-accent">ضمان النتائج</p>
              <h2 className="text-3xl font-bold leading-snug md:text-4xl">{guarantee.title}</h2>
              <p className="mt-4 text-mute">نحن لا نبيعك أرقاماً وهمية للظهور، بل نلتزم بأرقام عملائك ومبيعاتك الصافية.</p>
              <Btn href="/guarantee" className="mt-8">{guarantee.refundTitle}</Btn>
            </div>
          </div>
        </Reveal>
      </Shell>

      <Shell className="pt-0 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-snug md:text-4xl">{contact.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-mute">فريق مستشارينا جاهز لتصميم خطتك التسويقية وصياغة عقدك الضامن للأرباح.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn href="/contact">{contact.formTitle}</Btn>
            <WhatsAppAnchor href={wa()} className={btnClass("wa")}>{contact.waBtn}</WhatsAppAnchor>
          </div>
        </Reveal>
      </Shell>
    </>
  );
}
