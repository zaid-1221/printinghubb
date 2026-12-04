import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Suspense } from "react";

import DeferredMaterialIcons from "@/components/DeferredMaterialIcons";
import JsonLd from "@/components/seo/JsonLd";
import SiteAnalytics from "@/components/seo/SiteAnalytics";
import SiteEdgePromo from "@/components/SiteEdgePromo";
import WhatsAppFloatButtonMaybe from "@/components/WhatsAppFloatButtonMaybe";
import { organizationJsonLd, webSiteJsonLd } from "@/lib/seo/json-ld";
import { buildRootMetadata } from "@/lib/seo/metadata";
import { getSiteUrl, SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  ...buildRootMetadata(),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: "%s",
  },
  icons: {
    icon: [{ url: "/icon.png" }],
    shortcut: ["/favicon.ico"],
  },
  category: "business",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full scroll-smooth antialiased ${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-full font-body text-on-surface bg-surface antialiased selection:bg-primary selection:text-on-primary">
        <DeferredMaterialIcons />
        <JsonLd data={[organizationJsonLd(), webSiteJsonLd()]} />
        <SiteAnalytics />
        <SiteEdgePromo />
        <Suspense fallback={null}>
          <WhatsAppFloatButtonMaybe />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
