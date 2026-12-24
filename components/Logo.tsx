import Image from "next/image";
import Link from "next/link";

export function Logo({ size = "header" }: { size?: "header" | "footer" }) {
  const header = size === "header";
  return (
    <Link href="/" aria-label="روابي سوس" className="inline-flex min-w-0 shrink-0 items-center rounded-2xl bg-white px-2 py-1 sm:px-2.5">
      <Image
        src="/images/rawabi-sous-logo.png"
        alt="شعار شركة روابي سوس للتجارة الإلكترونية"
        width={734}
        height={600}
        priority={header}
        className={header
          ? "h-11 w-auto max-w-[42vw] object-contain sm:h-12 md:h-14"
          : "h-auto w-[168px] max-w-full object-contain"}
      />
    </Link>
  );
}
