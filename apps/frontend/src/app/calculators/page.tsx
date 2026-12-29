import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { DuctSizeCalculator } from "@/components/DuctSizeCalculator";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "AC Duct Calculators: Cleaning Cost and Duct Size",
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
        <p className="mt-6"><Link className="inline-flex min-h-11 items-center underline" href="/calculators/duct-cleaning-cost">AC duct cleaning cost calculator and Dubai price guide</Link></p>
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Size" title="Duct size calculator" lead="For homeowners and technicians who want a starting point." />
        <DuctSizeCalculator />
        <p className="mt-6"><Link className="inline-flex min-h-11 items-center underline" href="/calculators/duct-size">AC duct size calculator with tons to CFM chart</Link></p>
      </Section>
      <CtaBand />
    </>
  );
}
