import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { IBM_Plex_Sans_Arabic, Montserrat, Reem_Kufi } from "next/font/google";
import "./globals.css";
import { Header, Footer, WhatsAppFab } from "@/components/chrome";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { TrackingGate } from "@/components/consent/TrackingGate";
import { CONSENT_DEFAULTS_SCRIPT, gtmHeadSnippet, trackingConfig } from "@/lib/tracking";

const font = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-ar" });
const reem = Reem_Kufi({ subsets: ["arabic", "latin"], weight: "600", display: "swap", variable: "--font-reem" });
const montserrat = Montserrat({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-montserrat" });
const gtmSnippet = gtmHeadSnippet(trackingConfig.gtmId);

export const metadata: Metadata = {
  title: { default: "شركة روابي سوس للتسويق الإلكتروني", template: "%s | روابي سوس" },
  description: "نبني حضورك الرقمي باحترافية، ونضاعف مبيعاتك عبر باقات تسويقية تنافسية، وإدارة متكاملة للحملات الإعلانية وكبرى منصات التجارة الإلكترونية، وتطوير المواقع والتطبيقات وفق خطط بيع مدروسة.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/favicon.png", type: "image/png" }],
  },
};
export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${font.variable} ${reem.variable} ${montserrat.variable}`}>
      <head>
        <Script id="consent-defaults" strategy="beforeInteractive">
          {CONSENT_DEFAULTS_SCRIPT}
        </Script>
        {gtmSnippet ? (
          <Script id="gtm-base" strategy="beforeInteractive">
            {gtmSnippet}
          </Script>
        ) : null}
      </head>
      <body className="font-sans">
        <ConsentProvider>
          <Header /><main>{children}</main><Footer /><WhatsAppFab />
          <CookieConsent />
          <TrackingGate />
        </ConsentProvider>
      </body>
    </html>
  );
}
