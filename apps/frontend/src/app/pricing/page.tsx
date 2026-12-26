import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "AC Duct Service Cost Dubai",
  description: "What affects the cost of AC duct services in Dubai, and how to get a quotation on WhatsApp.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Duct service cost in Dubai" lead="Price depends on your property and duct system. Send us the details for a quotation." trail={[{ name: "Pricing" }]} />
      <Section>
        <Calculator />
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Good to know" title="What affects the price" />
        <Faq items={[
          { q: "What changes the cost?", a: "Property type, size of the duct system, number of outlets and ducts, accessibility and extra services." },
          { q: "How do I get a price?", a: "Send your property details on WhatsApp. We may ask for photos or suggest an inspection." },
        ]} />
      </Section>
      <CtaBand />
    </>
  );
}
