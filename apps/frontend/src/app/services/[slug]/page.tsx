import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { publishedServices, whatsappLink } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { Calculator } from "@/components/Calculator";
import { BookingForm } from "@/components/BookingForm";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { SERVICE_PAGES, ServiceContent } from "@/components/ServiceContent";
import { PRICE_NOTE, PRICE_ROWS } from "@/lib/prices";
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
  const page = SERVICE_PAGES[slug];
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [`/services/${s.slug}.jpg`] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) notFound();
  const others = publishedServices().filter((x) => x.slug !== s.slug);
  const page = SERVICE_PAGES[slug];
  const faq = page.faq.map(([q, a]) => ({ q, a }));
  // Each "Internal links" line names its target service; link it to the live page.
  const related = page.linkText.flatMap((text) => {
    const target = others.find((o) => text.toLowerCase().includes(o.name.toLowerCase()));
    return target ? [{ text, slug: target.slug }] : [];
  });

  return (
    <>
      <JsonLd data={[service(s.name.startsWith("Duct") ? `AC ${s.name}` : s.name, s.short, `/services/${s.slug}`), breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]), faqPage(faq)]} />
      <PageHero imageAlt={page.alt} image={`/services/${s.slug}-banner.jpg`} imagePosition="50% 18%" bright eyebrow="Duct service" title={page.h1} lead={s.short} trail={[{ name: "Services", href: "/services" }, { name: s.name }]} />
      <Section tone="dark" className="!pt-8 !pb-14">
        <div className="mb-6 flex flex-wrap gap-3">
          <ButtonLink href={whatsappLink(`Hello, I would like to book ${s.name}.`)} variant="whatsapp">Book on WhatsApp</ButtonLink>
          <ButtonLink href="#book" variant="ghost">Booking form</ButtonLink>
        </div>
        <Scene3D scene={s.scene} />
      </Section>
      <Section>
        <article className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          <p className="rounded-lg border-l-4 border-gold bg-card p-5 font-medium">{page.answer}</p>
          <ServiceContent blocks={page.blocks} />
          <h2 className="pt-6 text-2xl sm:text-3xl">Related duct services</h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}><Link className="underline underline-offset-4" href={`/services/${r.slug}`}>{r.text}</Link></li>
            ))}
            {page.areaLinks?.map(([area, text]) => (
              <li key={area}><Link className="underline underline-offset-4" href={`/service-areas/${area}`}>{text}</Link></li>
            ))}
          </ul>
          <p className="rounded-2xl border border-gold/30 bg-card p-5 font-medium">{page.cta}</p>
        </article>
      </Section>
      <Section>
        {s.slug === "duct-cleaning" ? (
          <>
            <SectionHeading eyebrow="Price" title="AC Duct Cleaning Price in Dubai" lead="The AC duct cleaning price Dubai properties pay depends on size, vents and duct condition. These are the estimated ranges." />
            <ul className="mb-4 max-w-3xl divide-y divide-gold/15 overflow-hidden rounded-2xl border border-gold/25 bg-card">
              {PRICE_ROWS.filter((r) => r.service === "Duct cleaning").map((r) => (
                <li key={r.property} className="flex items-center justify-between gap-4 p-4">
                  <span className="text-muted">{r.property}</span>
                  <span className="shrink-0 text-right font-semibold text-gold"><span className="block text-[11px] font-normal text-muted">Estimated price</span>{r.price}</span>
                </li>
              ))}
            </ul>
            <p className="mb-8 max-w-3xl text-sm text-muted">{PRICE_NOTE}</p>
          </>
        ) : (
          <SectionHeading eyebrow="Calculator" title="Estimate your price" />
        )}
        <Calculator defaultService={s.slug} />
      </Section>
      <Section tone="mist" id="book">
        <SectionHeading eyebrow="Booking" title={`Book ${s.name.toLowerCase()}`} />
        <div className="max-w-3xl"><BookingForm defaultService={s.slug} /></div>
      </Section>
      <Section>
        <SectionHeading eyebrow="FAQ" title={page.faqTitle.replace(/^FAQs: /, "Questions about ")} />
        <Faq items={faq} />
      </Section>
      <Section tone="mist">
        <h2 className="text-2xl">Other duct services</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-gold/20 bg-card px-5 py-2 text-sm hover:bg-gold hover:text-obsidian">{o.name}</Link>
          ))}
        </div>
      </Section>
      <CtaBand title={`Need ${s.name.toLowerCase()}?`} />
    </>
  );
}
