import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { JsonLd } from "@/components/JsonLd";
import { PriceTable } from "@/components/PriceTable";
import { Section, SectionHeading } from "@/components/ui";
import { breadcrumbs, calculatorApp, faqPage } from "@/lib/schema";

const PATH = "/calculators/duct-cleaning-cost";
const DESCRIPTION = "Free AC duct cleaning cost calculator for Dubai. See an estimated price for your apartment or villa, with or without sanitisation.";

export const metadata: Metadata = {
  title: "AC Duct Cleaning Cost Calculator Dubai",
  description: DESCRIPTION,
  keywords: ["AC duct cleaning cost Dubai", "duct cleaning price Dubai", "duct cleaning cost calculator", "villa duct cleaning cost", "apartment AC duct cleaning price"],
  alternates: { canonical: PATH },
};

const FAQ = [
  { q: "How much does AC duct cleaning cost in Dubai?", a: "Estimated price: a studio or 1 bedroom apartment is AED 300 to 600, a 2 to 3 bedroom apartment AED 500 to 900, a 3 to 4 bedroom villa AED 900 to 1,800 and a villa with 5 or more bedrooms AED 1,800 to 2,800. The final price is decided after a site visit." },
  { q: "Is sanitisation included in the price?", a: "No. Sanitisation is an add-on. Estimated price: AED 200 to 500 on top of cleaning." },
  { q: "Why is the price shown as a range?", a: "Two homes with the same number of bedrooms can have different duct lengths, outlet numbers, access and amounts of dust." },
  { q: "Do you give a price for offices and shops?", a: "Offices, shops and commercial buildings are quoted after we see the system, because layouts differ a lot." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[calculatorApp("AC duct cleaning cost calculator", DESCRIPTION, PATH), breadcrumbs([{ name: "Calculators", path: "/calculators" }, { name: "Duct cleaning cost", path: PATH }]), faqPage(FAQ)]} />
      <PageHero title="AC duct cleaning cost calculator, Dubai" lead="Choose your property and bedrooms to see an estimated price range in AED. It is an estimate, not a fixed price." trail={[{ name: "Calculators", href: "/calculators" }, { name: "Duct cleaning cost" }]} />
      <Section><Calculator /></Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Price guide" title="AC duct cleaning prices in Dubai" />
        <PriceTable />
      </Section>
      <Section>
        <div className="max-w-3xl">
          <h2 className="text-3xl">What changes the cost of duct cleaning</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
            <li><strong>Size of the system:</strong> more rooms usually means more duct length and more outlets.</li>
            <li><strong>Access:</strong> closed ceilings or missing access panels take more time.</li>
            <li><strong>Condition:</strong> heavy dust, for example after renovation work, needs more cleaning.</li>
            <li><strong>Extra work:</strong> sanitisation, sealing or repair are priced separately.</li>
          </ul>
          <p className="mt-6 text-muted">Read more about our <Link className="underline" href="/services/duct-cleaning">duct cleaning service</Link>, or book a <Link className="underline" href="/services/duct-inspection">duct inspection</Link> to get a written quotation. You can also use the <Link className="underline" href="/calculators/duct-size">duct size calculator</Link>.</p>
        </div>
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="FAQ" title="Duct cleaning cost questions" />
        <Faq items={FAQ} />
      </Section>
      <CtaBand />
    </>
  );
}
