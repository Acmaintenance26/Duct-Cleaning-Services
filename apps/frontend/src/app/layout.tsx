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
    default: "AC Duct Services Dubai | Cleaning, Repair & Installation",
    template: `%s | ${BUSINESS.shortName}`,
  },
  description:
    "AC duct inspection, cleaning, repair, insulation and installation in Dubai. 24-hour emergency service available. Book on WhatsApp.",
  openGraph: { type: "website", locale: "en_AE", siteName: BUSINESS.name, images: ["/services/duct-cleaning.jpg"] },
};

export const viewport: Viewport = { themeColor: "#05070c", width: "device-width", initialScale: 1 };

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
