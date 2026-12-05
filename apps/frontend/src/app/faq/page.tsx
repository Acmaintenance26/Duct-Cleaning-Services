import type { Metadata } from "next";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/ui";
import { GENERAL_FAQ, MORE_FAQ } from "@/lib/content";
import { faqPage } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Duct Cleaning FAQ Dubai",
  description: "Answers to common questions about duct cleaning in Dubai: process, cost, equipment, booking and areas.",
  alternates: { canonical: "/faq" },
};

const ALL = [...GENERAL_FAQ, ...MORE_FAQ];

export default function Page() {
  return (
    <>
      <JsonLd data={faqPage(ALL)} />
      <PageHero title="Frequently asked questions" lead="Straight answers about duct cleaning, cost and booking." trail={[{ name: "FAQ" }]} />
      <Section>
        <Faq items={ALL} />
      </Section>
      <CtaBand />
    </>
  );
}
