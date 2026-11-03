"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { services } from "@/lib/content";

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const rm = useReducedMotion();
  return (
    <motion.div className={className} initial={rm ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const l = [...items, ...items];
  return (
    <div dir="ltr" aria-hidden className="overflow-hidden border-y border-line py-5">
      <div className="marquee flex w-max gap-10">
        {l.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-lg font-semibold text-mute">
            {t}<span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function HeroSlides() {
  const [i, set] = useState(0);
  const rm = useReducedMotion();
  useEffect(() => {
    if (rm) return;
    const t = setInterval(() => set((n) => (n + 1) % services.length), 4500);
    return () => clearInterval(t);
  }, [rm]);
  const s = services[i], Icon = s.icon;
  return (
    <div className="rounded-3xl border border-line bg-surface/80 p-8 backdrop-blur">
      <AnimatePresence mode="wait">
        <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4 }} className="min-h-[230px]">
          <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent"><Icon size={28} /></span>
          <p className="text-sm font-semibold text-accent">{s.label}</p>
          <h3 className="mt-3 text-2xl font-bold leading-snug">{s.short}</h3>
        </motion.div>
      </AnimatePresence>
      <div className="mt-6 flex gap-2">
        {services.map((x, n) => (
          <button key={x.id} aria-label={x.label} onClick={() => set(n)}
            className={`h-1.5 rounded-full transition-all ${n === i ? "w-10 bg-accent" : "w-4 bg-white/20"}`} />
        ))}
      </div>
    </div>
  );
}
