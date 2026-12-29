import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { DuctSizeCalculator } from "@/components/DuctSizeCalculator";
import { JsonLd } from "@/components/JsonLd";
import { Section, SectionHeading } from "@/components/ui";
import { sizeDuct } from "@/lib/estimate";
import { breadcrumbs, calculatorApp, faqPage } from "@/lib/schema";

const PATH = "/calculators/duct-size";
const DESCRIPTION = "Free AC duct size calculator. Enter AC tons or CFM to get a preliminary rectangular or round duct size in inches and mm.";

export const metadata: Metadata = {
  title: "AC Duct Size Calculator (Tons and CFM)",
  description: DESCRIPTION,
  keywords: ["AC duct size calculator", "duct sizing calculator", "CFM duct calculator", "tons to CFM", "duct size in mm"],
  alternates: { canonical: PATH },
};

const FAQ = [
  { q: "How many CFM is 1 ton of AC?", a: "A common rule of thumb is about 400 CFM of airflow for each ton of cooling, so a 2 ton unit moves about 800 CFM." },
  { q: "What duct size do I need for a 2 ton AC?", a: "For a main duct at 900 feet per minute, about a 13 inch round duct or a 14 by 10 inch rectangular duct. Confirm it against the duct length and fittings." },
  { q: "Why are main and branch ducts different?", a: "Branch ducts are usually designed for slower air, which helps keep noise down near rooms." },
  { q: "Can I order ductwork from this result?", a: "No. It is a first guide only. A technician needs to check the cooling load, pressure loss and site conditions before anything is made." },
];

const TONS = [1, 1.5, 2, 2.5, 3, 4, 5];

export default function Page() {
  return (
    <>
      <JsonLd data={[calculatorApp("AC duct size calculator", DESCRIPTION, PATH), breadcrumbs([{ name: "Calculators", path: "/calculators" }, { name: "Duct size", path: PATH }]), faqPage(FAQ)]} />
      <PageHero title="AC duct size calculator" lead="Enter your AC capacity in tons, or the airflow in CFM, to get a preliminary duct size." trail={[{ name: "Calculators", href: "/calculators" }, { name: "Duct size" }]} />
      <Section><DuctSizeCalculator /></Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Chart" title="Duct size chart: tons to CFM" lead="Main duct at 900 feet per minute, 10 inch high rectangular duct." />
        <div className="overflow-x-auto">
          <table className="w-full max-w-3xl text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b-2 border-gold/20">
                <th className="py-3 pr-3">AC tons</th>
                <th className="py-3 pr-3">CFM</th>
                <th className="py-3 pr-3">Round</th>
                <th className="py-3">Rectangular</th>
              </tr>
            </thead>
            <tbody>
              {TONS.map((t) => {
                const d = sizeDuct(t * 400, 900, 10)!;
                return (
                  <tr key={t} className="border-b border-gold/20">
                    <td className="py-3 pr-3">{t}</td>
                    <td className="py-3 pr-3">{(t * 400).toLocaleString("en-US")}</td>
                    <td className="py-3 pr-3">{d.diameter.toFixed(1)} in</td>
                    <td className="py-3">{d.width} × 10 in</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
      <Section>
        <div className="max-w-3xl">
          <h2 className="text-3xl">How the duct size is calculated</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted">
            <li>Airflow: AC tons × 400 = CFM.</li>
            <li>Duct area in square feet = CFM ÷ air speed in feet per minute.</li>
            <li>The area gives the round diameter. The rectangular width is then matched using the standard equivalent diameter formula.</li>
          </ol>
          <p className="mt-6 text-muted">Need the ducts made or changed? See <Link className="underline" href="/services/duct-installation">duct installation</Link> and <Link className="underline" href="/services/duct-modification">duct modification</Link>, or check prices with the <Link className="underline" href="/calculators/duct-cleaning-cost">duct cleaning cost calculator</Link>.</p>
        </div>
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="FAQ" title="Duct sizing questions" />
        <Faq items={FAQ} />
      </Section>
      <CtaBand />
    </>
  );
}
