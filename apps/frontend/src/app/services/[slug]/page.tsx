import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LOCATIONS, publishedServices, serviceDetail } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage, service } from "@/lib/schema";

/** Pages by type of property, listed on the broader service pages they belong to. */
const BY_PROPERTY: Record<string, string[]> = {
  "duct-cleaning-dubai": ["villa-duct-cleaning", "apartment-duct-cleaning", "commercial-duct-cleaning"],
  "residential-duct-cleaning": ["villa-duct-cleaning", "apartment-duct-cleaning"],
  "hvac-duct-cleaning": ["villa-duct-cleaning", "apartment-duct-cleaning", "commercial-duct-cleaning"],
};

export function generateStaticParams() {
  return publishedServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) return {};
  const d = serviceDetail(s.slug);
  return {
    title: d?.metaTitle ?? `${s.name} | Professional Service`,
    description: d?.metaDescription ?? `${s.short} Inspection, cleaning and testing. Request a customised quotation.`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = publishedServices().find((x) => x.slug === slug);
  if (!s) notFound();
  const d = serviceDetail(s.slug);
  const faqs = d?.faqs ?? s.faq;
  const byProperty = (BY_PROPERTY[s.slug] ?? [])
    .map((slug) => publishedServices().find((x) => x.slug === slug))
    .filter((x) => x !== undefined);

  return (
    <>
      <JsonLd data={[service(s.name, s.short, `/services/${s.slug}`), breadcrumbs([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]), ...(faqs.length ? [faqPage(faqs)] : [])]} />
      <PageHero eyebrow="Service" title={d?.title ?? s.name} lead={d?.lead ?? s.short} trail={[{ name: "Services", href: "/services" }, { name: s.name }]} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl">About this service</h2>
            {(d?.intro ?? [s.description]).map((para) => (
              <p key={para} className="mt-4 text-lg leading-relaxed text-steel">{para}</p>
            ))}
          </div>
          <div className="flex flex-col gap-6">
          {byProperty.length > 0 && (
            <div className="rounded-2xl border border-mist p-6">
              <h3 className="text-xl">By type of property</h3>
              <ul className="mt-3 space-y-2">
                {byProperty.map((c) => (
                  <li key={c.slug}>
                    <Link className="font-semibold text-royal underline underline-offset-4" href={`/services/${c.slug}`}>{c.name}</Link>
                    <p className="text-sm text-steel">{c.short}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-2xl bg-mist/60 p-6">
            <h3 className="text-xl">Areas we serve</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {LOCATIONS.map((l) => (
                <li key={l.slug}><Link className="underline underline-offset-4" href={`/service-areas/${l.slug}`}>{l.name}</Link></li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </Section>
      {d && (
        <>
          <Section tone="mist">
            <SectionHeading eyebrow="Signs" title={d.signsTitle} />
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {d.signs.map((x) => (
                <li key={x.title} className="rounded-2xl border border-mist bg-white p-6">
                  <h3 className="text-lg font-semibold">{x.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{x.text}</p>
                </li>
              ))}
            </ul>
          </Section>
          <Section>
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl">{d.includesTitle}</h2>
                <ul className="mt-6 space-y-3">
                  {d.includes.map((x) => (
                    <li key={x} className="flex gap-3 leading-relaxed text-steel">
                      <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-royal" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-3xl">{d.stepsTitle}</h2>
                <ol className="mt-6 space-y-5">
                  {d.steps.map((x, i) => (
                    <li key={x.title} className="flex gap-4">
                      <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-obsidian font-display text-white">{i + 1}</span>
                      <div>
                        <h3 className="font-semibold">{x.title}</h3>
                        <p className="mt-1 leading-relaxed text-steel">{x.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <aside className="mt-12 rounded-2xl border-l-4 border-gold bg-platinum p-6">
              <h2 className="text-xl font-semibold">{d.note.title}</h2>
              {d.note.paragraphs.map((para) => (
                <p key={para} className="mt-3 leading-relaxed text-steel">{para}</p>
              ))}
            </aside>
          </Section>
        </>
      )}
      <Section tone="dark">
        <SectionHeading dark eyebrow="Interactive 3D" title="Explore it in 3D" />
        <Scene3D scene={s.scene} />
      </Section>
      <Section>
        <SectionHeading eyebrow="Estimator" title={`Get a price for ${s.name.toLowerCase()}`} />
        <Calculator defaultService={s.slug} />
      </Section>
      {faqs.length > 0 && (
        <Section tone="mist">
          <SectionHeading eyebrow="FAQ" title={`${s.name}: common questions`} />
          <Faq items={faqs} />
        </Section>
      )}
      <CtaBand />
    </>
  );
}
