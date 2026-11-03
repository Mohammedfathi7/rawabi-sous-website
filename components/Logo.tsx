import Image from "next/image";
import Link from "next/link";

export function Logo({ size = "header" }: { size?: "header" | "footer" }) {
  if (size === "footer") {
    return (
      <Link href="/" aria-label="روابي سوس" className="inline-flex shrink-0 items-center">
        <Image
          src="/brand/rawabi-sous-logo.png"
          alt="Rawabi Sous — شركة روابي سوس للتجارة الإلكترونية"
          width={533}
          height={437}
          className="h-auto w-[168px] max-w-full object-contain"
        />
      </Link>
    );
  }

  return (
    <Link href="/" aria-label="روابي سوس" className="inline-flex min-w-0 shrink-0 items-center gap-2.5 leading-none">
      <Image
        src="/brand/rawabi-sous-mark.png"
        alt=""
        aria-hidden
        width={284}
        height={262}
        priority
        className="h-11 w-auto object-contain sm:h-12"
      />
      <span className="flex min-w-0 flex-col justify-center gap-[3px]">
        <Image
          src="/brand/rawabi-sous-wordmark-en.png"
          alt=""
          aria-hidden
          width={508}
          height={67}
          priority
          className="logo-sub hidden h-[18px] w-auto object-contain min-[480px]:block md:h-[20px]"
        />
        <Image
          src="/brand/rawabi-sous-wordmark-ar.png"
          alt=""
          aria-hidden
          width={525}
          height={62}
          priority
          className="h-[14px] w-auto max-w-[46vw] object-contain min-[480px]:h-[16px] min-[480px]:max-w-none md:h-[18px]"
        />
      </span>
    </Link>
  );
}
