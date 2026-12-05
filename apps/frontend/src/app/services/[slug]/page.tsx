import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LOCATIONS, publishedServices } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage, service } from "@/lib/schema";

export function generateStaticParams() {
  return publishedServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.name} | Professional Service`,
    description: `${s.short} Inspection, cleaning and testing. Request a customised quotation.`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <JsonLd data={[service(s.name, s.short, `/services/${s.slug}`), breadcrumbs([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]), ...(s.faq.length ? [faqPage(s.faq)] : [])]} />
      <PageHero eyebrow="Service" title={s.name} lead={s.short} trail={[{ name: "Services", href: "/services" }, { name: s.name }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl">About this service</h2>
            <p className="mt-4 text-lg leading-relaxed text-steel">{s.description}</p>
          </div>
          <div className="rounded-2xl bg-mist/60 p-6">
            <h3 className="text-xl">Areas we serve</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {LOCATIONS.map((l) => (
                <li key={l.slug}><Link className="underline underline-offset-4" href={`/service-areas/${l.slug}`}>{l.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading dark eyebrow="Interactive 3D" title="Explore it in 3D" />
        <Scene3D scene={s.scene} />
      </Section>
      <Section>
        <SectionHeading eyebrow="Estimator" title={`Estimate for ${s.name}`} />
        <Calculator defaultService={s.slug} />
      </Section>
      {s.faq.length > 0 && (
        <Section tone="mist">
          <SectionHeading eyebrow="FAQ" title={`${s.name}: common questions`} />
          <Faq items={s.faq} />
        </Section>
      )}
      <CtaBand />
    </>
  );
}
