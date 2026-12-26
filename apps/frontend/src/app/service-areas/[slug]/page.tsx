import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LOCATIONS, publishedServices } from "@duct/shared-config";
import { CtaBand, PageHero } from "@/components/Common";
import { Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, service } from "@/lib/schema";

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) return {};
  return {
    title: `AC Duct Services ${l.name}`,
    description: `AC duct services in ${l.name}, Dubai. ${l.propertyTypes} Inspection, cleaning, repair and installation. Book on WhatsApp.`,
    alternates: { canonical: `/service-areas/${l.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) notFound();
  return (
    <>
      <JsonLd data={[service(`AC Duct Services ${l.name}`, l.intro, `/service-areas/${l.slug}`), breadcrumbs([{ name: "Service areas", path: "/service-areas" }, { name: l.name, path: `/service-areas/${l.slug}` }])]} />
      <PageHero eyebrow="Service area" title={`AC Duct Services ${l.name}`} lead={l.intro} trail={[{ name: "Service areas", href: "/service-areas" }, { name: l.name }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">Properties we see in {l.name}</h2>
            <p className="mt-4 text-lg text-steel">{l.propertyTypes}</p>
            <p className="mt-3 text-steel">{l.note}</p>
          </div>
          <div>
            <h2 className="text-3xl">Services available</h2>
            <ul className="mt-4 space-y-2">
              {publishedServices().map((s) => (
                <li key={s.slug}><Link className="underline underline-offset-4" href={`/services/${s.slug}`}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <CtaBand title={`Book a duct service in ${l.name}`} />
    </>
  );
}
