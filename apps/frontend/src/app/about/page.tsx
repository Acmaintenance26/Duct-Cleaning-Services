import type { Metadata } from "next";
import { BUSINESS } from "@duct/shared-config";
import { CtaBand, PageHero } from "@/components/Common";
import { Card, Section } from "@/components/ui";
import { WHY } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: `${BUSINESS.name}: AC duct services from JLT, 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available.`,
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageHero title={`About ${BUSINESS.name}`} lead={`AC duct services from a team with ${BUSINESS.experienceYears} years of AC experience, based in JLT.`} trail={[{ name: "About" }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>This website is about one thing: the ducts that carry air from your AC to your rooms. We inspect, clean, sanitise, maintain, repair, insulate, install and modify them.</p>
            <p>Our customers are tenants, homeowners, landlords, shops and offices across Dubai.</p>
            <p>For AC repair, gas filling and unit installation, visit <a className="underline" href={BUSINESS.mainSiteUrl}>our main AC website</a>.</p>
            <p>We are based in {BUSINESS.address.area}, {BUSINESS.address.city}.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHY.map((w) => (
              <Card key={w.title}><h2 className="text-xl">{w.title}</h2><p className="mt-2 text-sm text-muted">{w.text}</p></Card>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
