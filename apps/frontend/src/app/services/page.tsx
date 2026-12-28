import type { Metadata } from "next";
import Link from "next/link";
import { publishedServices } from "@duct/shared-config";
import { Card, Section } from "@/components/ui";
import { CtaBand, PageHero } from "@/components/Common";

export const metadata: Metadata = {
  title: "AC Duct Services Dubai",
  description: "Duct inspection, cleaning, sanitisation, maintenance, repair, insulation, installation and modification in Dubai.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <>
      <PageHero title="AC Duct Services Dubai" lead="Eight duct services, each with its own 3D model." trail={[{ name: "Services" }]} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {publishedServices().map((s) => (
            <Card key={s.slug}>
              <h2 className="text-2xl">{s.name}</h2>
              <p className="mt-2 text-muted">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-muted underline underline-offset-4">View service</Link>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
