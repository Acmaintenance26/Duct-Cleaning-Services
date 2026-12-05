import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BUSINESS } from "@duct/shared-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { localBusiness, website } from "@/lib/schema";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Duct Cleaning Dubai | ${BUSINESS.shortName}`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description:
    "Professional duct cleaning in Dubai for homes and businesses. Inspection, cleaning and testing by an AC company open 24 hours. Request a customised quotation.",
  openGraph: { type: "website", locale: "en_AE", siteName: BUSINESS.name },
};

export const viewport: Viewport = { themeColor: "#0B1426", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[localBusiness(), website()]} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
