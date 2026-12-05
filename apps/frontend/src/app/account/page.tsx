import type { Metadata } from "next";
import { PageHero } from "@/components/Common";
import { PortalApp } from "@/components/PortalApp";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "My account",
  description: "Sign in to view your duct cleaning bookings and quotations.",
  alternates: { canonical: "/account" },
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <PageHero title="My account" lead="View your bookings and quotations." trail={[{ name: "My account" }]} />
      <Section>
        <PortalApp />
      </Section>
    </>
  );
}
