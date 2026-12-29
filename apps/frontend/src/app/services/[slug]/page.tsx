import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { Calculator } from "@/components/Calculator";
import { BookingForm } from "@/components/BookingForm";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage, service } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.name} Dubai`,
    description: `${s.short} Homes and businesses across Dubai. Book on WhatsApp.`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [`/services/${s.slug}.jpg`] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) notFound();
  const others = publishedServices().filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd data={[service(s.name, s.short, `/services/${s.slug}`), breadcrumbs([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]), ...(s.faq.length ? [faqPage(s.faq)] : [])]} />
      <PageHero image={`/services/${s.slug}-banner.jpg`} imagePosition="50% 18%" bright eyebrow="Duct service" title={`${s.name} in Dubai`} lead={s.short} trail={[{ name: "Services", href: "/services" }, { name: s.name }]} />
      <Section tone="dark" className="!pt-8 !pb-14">
        <div className="mb-6 flex flex-wrap gap-3">
          <ButtonLink href={whatsappLink(`Hello, I would like to book ${s.name}.`)} variant="whatsapp">Book on WhatsApp</ButtonLink>
          <ButtonLink href="#book" variant="ghost">Booking form</ButtonLink>
        </div>
        <Scene3D scene={s.scene} />
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">About this service</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{s.description}</p>
            <h2 className="mt-10 text-3xl">When to ask for it</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {s.symptoms.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">How it works</h2>
            <ol className="mt-4 space-y-3">
              {s.steps.map((x, i) => (
                <li key={x} className="flex gap-4 rounded-2xl border border-gold/20 bg-card p-4">
                  <span className="font-display text-2xl text-gold">{i + 1}</span>
                  <span className="self-center">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Calculator" title="Estimate your price" />
        <Calculator defaultService={s.slug} />
      </Section>
      <Section tone="mist" id="book">
        <SectionHeading eyebrow="Booking" title={`Book ${s.name.toLowerCase()}`} />
        <div className="max-w-3xl"><BookingForm defaultService={s.slug} /></div>
      </Section>
      {s.faq.length > 0 && (
        <Section>
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <Faq items={s.faq} />
        </Section>
      )}
      <Section tone="mist">
        <h2 className="text-2xl">Other duct services</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-gold/20 bg-card px-5 py-2 text-sm hover:bg-gold hover:text-obsidian">{o.name}</Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Areas: {LOCATIONS.map((l, i) => (
          <span key={l.slug}>{i > 0 && ", "}<Link className="underline" href={`/service-areas/${l.slug}`}>{l.name}</Link></span>
        ))}</p>
      </Section>
      <CtaBand title={`Need ${s.name.toLowerCase()}?`} />
    </>
  );
}
