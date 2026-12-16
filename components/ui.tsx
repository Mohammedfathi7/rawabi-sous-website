import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./motion";

const btnVariants = {
  primary: "bg-accent text-bg hover:shadow-[0_10px_30px_-8px_rgba(46,230,166,.65)]",
  ghost: "border border-white/25 text-ink hover:border-accent hover:text-accent",
  wa: "bg-[#25D366] text-bg hover:shadow-[0_10px_30px_-8px_rgba(37,211,102,.6)]",
};

export function btnClass(v: keyof typeof btnVariants = "primary", className = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-300 hover:-translate-y-0.5 ${btnVariants[v]} ${className}`;
}

export function Btn({ href, children, v = "primary", ext, className = "" }:
  { href: string; children: React.ReactNode; v?: "primary" | "ghost" | "wa"; ext?: boolean; className?: string }) {
  const c = btnClass(v, className);
  return ext ? <a href={href} target="_blank" rel="noopener noreferrer" className={c}>{children}</a>
             : <Link href={href} className={c}>{children}</Link>;
}

export const Shell = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) =>
  <section id={id} className={`mx-auto max-w-6xl scroll-mt-24 px-5 py-20 ${className}`}>{children}</section>;

export const Chip = ({ icon: I }: { icon: LucideIcon }) =>
  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-bg"><I size={24} /></span>;

export const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) =>
  <div className={`group rounded-3xl border border-line bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/50 ${className}`}>{children}</div>;

export function Head({ eyebrow, title, desc, center }: { eyebrow?: string; title: string; desc?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-3 text-sm font-semibold text-accent before:me-3 before:inline-block before:h-px before:w-8 before:bg-accent before:align-middle">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-snug md:text-4xl">{title}</h2>
      {desc && <p className="mt-4 text-mute">{desc}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="glow absolute inset-0" /><div className="grid-bg absolute inset-0" />
      <Reveal className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="mb-3 text-sm font-semibold text-accent">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-snug md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-mute">{desc}</p>
      </Reveal>
    </section>
  );
}
