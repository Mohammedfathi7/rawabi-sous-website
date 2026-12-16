"use client";

import { trackWhatsAppConversion } from "@/lib/gtag";

export function WhatsAppAnchor({
  href,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppConversion()}
    >
      {children}
    </a>
  );
}
