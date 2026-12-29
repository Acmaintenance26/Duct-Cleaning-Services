import type { Metadata } from "next";
import { Section } from "@/components/ui";
import { AreaCards } from "@/components/AreaCards";
import { CtaBand, PageHero } from "@/components/Common";

export const metadata: Metadata = {
  title: "AC Duct Service Areas in Dubai",
  description: "AC duct services in 30 Dubai areas, from Dubai Marina, JVC and Business Bay to Mirdif, Jumeirah and Arabian Ranches. Book on WhatsApp.",
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Service Areas" lead="Based in JLT, we travel across Dubai." trail={[{ name: "Service areas" }]} />
      <Section>
        <AreaCards heading="h2" intro />
      </Section>
      <CtaBand />
    </>
  );
}
