import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { DuctSizeCalculator } from "@/components/DuctSizeCalculator";
import { CtaBand, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "AC Duct Calculators: Price and Duct Size",
  description: "Estimate AC duct service prices in Dubai and get a preliminary duct size from AC tonnage or CFM.",
  alternates: { canonical: "/calculators" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Duct calculators" lead="Estimate a price for your job, or get a first idea of the duct size you need." trail={[{ name: "Calculators" }]} />
      <Section>
        <SectionHeading eyebrow="Price" title="Price estimate calculator" />
        <Calculator />
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Size" title="Duct size calculator" lead="For homeowners and technicians who want a starting point." />
        <DuctSizeCalculator />
      </Section>
      <CtaBand />
    </>
  );
}
