import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { PriceTable } from "@/components/PriceTable";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "AC Duct Service Cost Dubai",
  description: "Estimated AC duct cleaning and ductwork prices in Dubai for apartments and villas. Estimates only; final price after a site visit.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Duct service cost in Dubai" lead="Estimated price ranges to help you plan. They are not fixed prices: the final price is decided after a site visit, once we have seen the work." trail={[{ name: "Pricing" }]} />
      <Section tone="mist">
        <SectionHeading eyebrow="Estimates" title="Estimated duct service prices in Dubai" />
        <PriceTable />
        <p className="mt-6"><a className="inline-flex min-h-11 items-center underline" href="/calculators/duct-cleaning-cost">Use the AC duct cleaning cost calculator</a></p>
      </Section>
      <Section>
        <Calculator />
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Good to know" title="What affects the price" />
        <Faq items={[
          { q: "Are these prices fixed?", a: "No. They are estimates based on published Dubai market rates. The final price is decided after a site visit, once we have seen the work, and confirmed in your quotation." },
          { q: "What changes the cost?", a: "Property type, size of the duct system, number of outlets and ducts, accessibility and extra services." },
          { q: "How do I get a price?", a: "Send your property details on WhatsApp. We may ask for photos or suggest an inspection." },
        ]} />
      </Section>
      <CtaBand />
    </>
  );
}
