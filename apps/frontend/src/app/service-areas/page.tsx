import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@duct/shared-config";
import { Card, Section } from "@/components/ui";
import { CtaBand, PageHero } from "@/components/Common";

export const metadata: Metadata = {
  title: "Duct Cleaning Service Areas in Dubai",
  description: "We provide duct cleaning across Dubai, including Dubai Marina, JVC, JLT, Business Bay, Downtown, Palm Jumeirah, Arabian Ranches and Al Barsha.",
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Service Areas" lead="Based in Naif, Deira, we travel across Dubai." trail={[{ name: "Service areas" }]} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((l) => (
            <Card key={l.slug}>
              <h2 className="text-xl">{l.name}</h2>
              <p className="mt-2 text-sm text-steel">{l.intro}</p>
              <Link href={`/service-areas/${l.slug}`} className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">Duct cleaning in {l.name}</Link>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
