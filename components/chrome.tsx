"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { nav, site, services, wa } from "@/lib/content";
import { Btn } from "./ui";
import { Logo } from "./Logo";
import { WhatsAppAnchor } from "./WhatsAppAnchor";
import { useConsent } from "./consent/ConsentProvider";

export function Header() {
  const p = usePathname();
  const [o, setO] = useState(false);
  useEffect(() => setO(false), [p]);
  const cls = (h: string) => `rounded-full px-4 py-2 text-[15px] transition ${p === h ? "bg-white/10 text-accent" : "text-mute hover:text-ink"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[84px] max-w-6xl items-center gap-4 px-5">
        <Logo size="header" />
        <nav className="ms-auto hidden gap-1 md:flex" aria-label="التنقل الرئيسي">
          {nav.map((n) => <Link key={n.href} href={n.href} className={cls(n.href)}>{n.label}</Link>)}
        </nav>
        <Btn href="/contact" className="ms-auto !px-5 !py-2 text-[15px] md:ms-0">استشارة مجانية</Btn>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden" aria-label="القائمة" aria-expanded={o} onClick={() => setO(!o)}>
          {o ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {o && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line md:hidden" aria-label="قائمة الجوال">
            <div className="flex flex-col p-4">{nav.map((n) => <Link key={n.href} href={n.href} className={cls(n.href)}>{n.label}</Link>)}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const { openPreferences } = useConsent();
  const h = "mb-4 font-semibold text-ink";
  return (
    <footer className="border-t border-line bg-surface pb-8 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-4">
        <div className="md:col-span-1"><Logo size="footer" /><p className="mt-4 text-sm text-mute">استثمارك التسويقي مضمون بقوة القانون.</p></div>
        <div><p className={h}>تصفح</p><ul className="space-y-2 text-sm text-mute">{nav.map((n) => <li key={n.href}><Link className="hover:text-accent" href={n.href}>{n.label}</Link></li>)}</ul></div>
        <div><p className={h}>خدماتنا</p><ul className="space-y-2 text-sm text-mute">{services.map((s) => <li key={s.id}><Link className="hover:text-accent" href={`/services#${s.id}`}>{s.label}</Link></li>)}</ul></div>
        <div><p className={h}>تواصل معنا</p>
          <ul className="space-y-2 text-sm text-mute">
            <li><a className="hover:text-accent" href={`mailto:${site.email}`}><span dir="ltr" style={{ unicodeBidi: "isolate" }}>{site.email}</span></a></li>
            <li><a className="hover:text-accent" href="tel:+966571107827"><span dir="ltr" style={{ unicodeBidi: "isolate" }}>{site.phone}</span></a></li>
            <li>{site.hq}</li>
            <li>{site.crLabel}: <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{site.cr}</span></li>
          </ul></div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t border-line px-5 pt-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.full}. جميع الحقوق محفوظة.</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link className="hover:text-accent" href="/privacy-policy">سياسة الخصوصية</Link></li>
          <li>
            <button type="button" className="hover:text-accent" onClick={openPreferences}>
              إعدادات ملفات تعريف الارتباط
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <WhatsAppAnchor href={wa()} ariaLabel="تواصل عبر واتساب"
      className="fixed bottom-5 start-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-bg shadow-xl transition hover:scale-110">
      <MessageCircle size={28} />
    </WhatsAppAnchor>
  );
}
