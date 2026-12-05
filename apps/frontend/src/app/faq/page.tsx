import type { Metadata } from "next";
import { publishedServices, serviceDetail } from "@duct/shared-config";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { faqPage } from "@/lib/schema";
import { GENERAL_FAQ, MORE_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Duct Cleaning FAQ Dubai",
  description: "Answers to common questions about duct cleaning in Dubai: how it works, cost, booking, villas, apartments with district cooling, and commercial premises.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  const general = [...GENERAL_FAQ, ...MORE_FAQ];
  const groups = publishedServices()
    .map((s) => ({ name: s.name, items: serviceDetail(s.slug)?.faqs ?? s.faq }))
    .filter((g) => g.items.length > 0);
  const all = [...general, ...groups.flatMap((g) => g.items)];

  return (
    <>
      <JsonLd data={faqPage(all)} />
      <PageHero title="Frequently asked questions" lead="Straight answers about duct cleaning, cost and booking. If your question is not here, call or message us." trail={[{ name: "FAQ" }]} />
      <Section>
        <SectionHeading eyebrow="General" title="About duct cleaning" />
        <Faq items={general} />
      </Section>
      {groups.map((g, i) => (
        <Section key={g.name} tone={i % 2 === 0 ? "mist" : "light"}>
          <SectionHeading eyebrow="Service" title={g.name} />
          <Faq items={g.items} />
        </Section>
      ))}
      <CtaBand />
    </>
  );
}
