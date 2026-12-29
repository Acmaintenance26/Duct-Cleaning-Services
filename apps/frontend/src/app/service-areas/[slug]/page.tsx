import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LOCATIONS, publishedServices } from "@duct/shared-config";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import AREA_EXTRA_JSON from "@/lib/area-extra.json";
import { AREA_CONTENT } from "@/lib/area-content";
import { KIND_BLOCKS, VISIT_BLOCKS } from "@/lib/area-shared";
import { breadcrumbs, faqPage, service } from "@/lib/schema";

export const dynamicParams = false;

// Keeps long area names from being cut off in search results.
const SHORT_NAMES: Record<string, string> = { jvc: "JVC", jlt: "JLT", jvt: "JVT", "barsha-heights": "Barsha Heights" };

const SERVICE_HEADS = [
  ["inspection", "inspection"],
  ["sanitisation", "sanitisation"],
  ["maintenance", "maintenance"],
  ["insulation", "insulation"],
  ["installation", "installation"],
  ["modification", "modification"],
] as const;

const AREA_EXTRA: Record<string, { lead: string; near: string[] } & Record<(typeof SERVICE_HEADS)[number][0], string>> = AREA_EXTRA_JSON;

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) return {};
  return {
    title: `AC Duct Cleaning & Repair in ${SHORT_NAMES[slug] ?? l.name}`,
    description: `AC duct inspection, cleaning, repair and installation in ${l.name}, Dubai. Local advice and WhatsApp booking.`,
    alternates: { canonical: `/service-areas/${l.slug}` },
    openGraph: { images: [`/areas/${l.slug}.jpg`] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  const c = AREA_CONTENT[slug];
  if (!l || !c) notFound();
  const x = AREA_EXTRA[slug];
  const an = /^[AEIOU]/.test(l.name) ? "an" : "a";
  const fill = (blocks: string[]) => blocks.map((t) => t.replaceAll("a {area}", `${an} ${l.name}`).replaceAll("{area}", l.name));
  return (
    <>
      <JsonLd data={[service(`AC Duct Services ${l.name}`, l.intro, `/service-areas/${l.slug}`, l.name), breadcrumbs([{ name: "Home", path: "/" }, { name: "Service areas", path: "/service-areas" }, { name: l.name, path: `/service-areas/${l.slug}` }]), faqPage(c.faq)]} />
      <PageHero eyebrow="Service area" image={`/areas/${l.slug}.jpg`} imageAlt={`AC duct cleaning in ${l.name}, Dubai`} title={`AC Duct Services in ${l.name}`} lead={l.intro} trail={[{ name: "Service areas", href: "/service-areas" }, { name: l.name }]} />
      <Section>
        <article className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          <p>{x.lead}</p>
          <p className="rounded-lg border-l-4 border-gold bg-card p-5 font-medium">
            <strong>In short: </strong>we inspect, clean, sanitise, maintain, repair, insulate, install and modify AC ducts in {l.name}. Book on WhatsApp.
          </p>
          <Prose blocks={[...c.body, ...fill(KIND_BLOCKS[c.kind])]} />
          <h2 className="pt-4 text-3xl">Duct services available in {l.name}</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {publishedServices().map((s) => (
              <li key={s.slug}><Link className="underline underline-offset-4" href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
          {SERVICE_HEADS.map(([key, name]) => (
            <section key={key} className="space-y-2">
              <h3 className="pt-2 text-2xl">
                <Link className="underline-offset-4 hover:underline" href={`/services/duct-${key}`}>AC duct {name} in {l.name}</Link>
              </h3>
              <p>{x[key]}</p>
            </section>
          ))}
          <p>
            Nearby areas we also serve:{" "}
            {x.near.map((n, i) => (
              <span key={n}>
                {i > 0 && ", "}
                <Link className="underline underline-offset-4" href={`/service-areas/${n}`}>duct cleaning in {LOCATIONS.find((z) => z.slug === n)?.name}</Link>
              </span>
            ))}
            .
          </p>
          <Prose blocks={fill(VISIT_BLOCKS)} />
          <p className="text-muted">
            See <Link className="underline underline-offset-4" href="/pricing">estimated duct service prices</Link> before you book. They are estimates, not fixed prices. Final prices are decided after a site visit, once we have seen the work.
          </p>
        </article>
      </Section>
      <Section>
        <SectionHeading eyebrow="FAQ" title={`${l.name} duct questions`} />
        <Faq items={c.faq} />
        <p className="mt-6"><Link className="underline underline-offset-4" href="/service-areas">See all service areas</Link></p>
      </Section>
      <CtaBand title={`Book a duct service in ${l.name}`} />
    </>
  );
}
