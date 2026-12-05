import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Duct Cleaning Cost Dubai | Estimate",
  description: "What affects duct cleaning cost in Dubai, and an estimator for your property. Estimates are not confirmed quotations.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Duct Cleaning Cost in Dubai" lead="Price depends on your property and system. Use the estimator, then we confirm with a customised quotation." trail={[{ name: "Pricing" }]} />
      <Section>
        <Calculator />
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Good to know" title="What affects the price" />
        <Faq items={[
          { q: "What changes the cost?", a: "Property type, size of the duct system, number of outlets and ducts, accessibility and extra services." },
          { q: "Is the estimate final?", a: "No. An estimate is a guide. A confirmed quotation is given after we inspect or review your details." },
          { q: "Why might the estimator ask for a customised quotation?", a: "When we cannot price honestly from the details entered, we ask you to contact us instead of guessing." },
        ]} />
      </Section>
      <CtaBand />
    </>
  );
}
