import type { Metadata } from "next";
import { BUSINESS } from "@duct/shared-config";
import { CtaBand, PageHero } from "@/components/Common";
import { Card, Section } from "@/components/ui";
import { WHY } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${BUSINESS.name}, an air conditioning repair and maintenance company in Naif, Deira, open 24 hours.`,
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageHero title={`About ${BUSINESS.name}`} lead="An air conditioning repair and maintenance company based in Naif, Deira. Open 24 hours every day, working in homes and business premises across Dubai." trail={[{ name: "About" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-steel">
            <p>We keep air conditioning running: repairing units that fail, servicing them so they fail less often, and installing new ones properly. That includes HVAC duct cleaning.</p>
            <p>We work on wall-mounted split units, ducted and central systems, window units and fan coil units. Our customers are tenants, homeowners, landlords, shops and offices.</p>
            <p>Our workshop is at {BUSINESS.address.street}, {BUSINESS.address.area}.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHY.map((w) => (
              <Card key={w.title}><h2 className="text-xl">{w.title}</h2><p className="mt-2 text-sm text-steel">{w.text}</p></Card>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
