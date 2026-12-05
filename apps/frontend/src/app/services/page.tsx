import type { Metadata } from "next";
import Link from "next/link";
import { publishedServices } from "@duct/shared-config";
import { Card, Section } from "@/components/ui";
import { CtaBand, PageHero } from "@/components/Common";

export const metadata: Metadata = {
  title: "Duct Cleaning Services Dubai",
  description: "Residential, commercial, AC and HVAC duct cleaning services in Dubai. See what each service includes.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Duct Cleaning Services Dubai" lead="Choose the service that fits your property." trail={[{ name: "Services" }]} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {publishedServices().map((s) => (
            <Card key={s.slug}>
              <h2 className="text-2xl">{s.name}</h2>
              <p className="mt-2 text-steel">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-4 inline-block font-semibold text-steel underline underline-offset-4">View service</Link>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
