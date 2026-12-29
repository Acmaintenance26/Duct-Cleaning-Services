import type { Metadata } from "next";
import { Section } from "@/components/ui";
import { ServiceCards } from "@/components/ServiceCards";
import { CtaBand } from "@/components/Common";
import { ServiceHeroSlider } from "@/components/ServiceHeroSlider";

export const metadata: Metadata = {
  title: "AC Duct Services Dubai",
  description: "Duct inspection, cleaning, sanitisation, maintenance, repair, insulation, installation and modification in Dubai.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <>
      <ServiceHeroSlider title="AC Duct Services Dubai" lead="Eight duct services, each with its own 3D model." />
      <Section>
        <ServiceCards heading="h2" link="View service" />
      </Section>
      <CtaBand />
    </>
  );
}
