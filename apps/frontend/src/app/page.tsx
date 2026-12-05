import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { ButtonLink, Card, Section, SectionHeading } from "@/components/ui";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq } from "@/components/Common";
import { GENERAL_FAQ, PROCESS, WHY } from "@/lib/content";
import { serverGet } from "@/lib/api";
import { JsonLd } from "@/components/JsonLd";
import { faqPage } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Duct Cleaning Dubai | Professional AC Duct Cleaning",
  description: "Duct cleaning in Dubai for homes and businesses. Inspection, cleaning and testing by an AC company open 24 hours. Explore our 3D duct preview and request a quotation.",
  alternates: { canonical: "/" },
};

interface Review { id: string; authorName: string; rating: number; body: string }

export default async function Home() {
  const services = publishedServices();
  const reviews = (await serverGet<Review[]>("/reviews", 600)) ?? [];
  const hasProfile = !BUSINESS.googleProfileUrl.startsWith("PLACEHOLDER");

  return (
    <>
      <JsonLd data={faqPage(GENERAL_FAQ)} />
      {/* 2-5 hero */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-arctic">Duct cleaning in Dubai</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">See your price before you share your number.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              Duct inspection and cleaning for villas, apartments and businesses, from an AC repair and maintenance company in Naif, Deira, open 24 hours. Tell us about your property and get a price, or find out why a short survey comes first.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#estimator" variant="cta">Get my price</ButtonLink>
              <ButtonLink href={whatsappLink("Hello, I would like a price for duct cleaning.")} variant="ghost">WhatsApp us</ButtonLink>
              <ButtonLink href={BUSINESS.phoneHref} variant="ghost">Call {BUSINESS.phone}</ButtonLink>
            </div>
          </div>
          <Scene3D scene="hvac-system" compact />
        </div>
      </section>

      {/* 6 trust */}
      <section className="border-b border-mist bg-white">
        <ul className="mx-auto grid w-full max-w-7xl gap-px px-5 py-6 text-sm sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {[
            ["Open 24 hours", "Every day of the week"],
            ["Based in Naif, Deira", "Serving homes and businesses across Dubai"],
            ["All system types", "Split, ducted, central, window and fan coil units"],
            ["Plain-language reports", "You hear what we found and what we recommend"],
          ].map(([a, b]) => (
            <li key={a} className="py-2"><p className="font-semibold text-obsidian">{a}</p><p className="text-steel">{b}</p></li>
          ))}
        </ul>
      </section>

      {/* 7 service explorer */}
      <Section>
        <SectionHeading eyebrow="Services" title="Duct cleaning services in Dubai" lead="Choose the service that matches your property." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Card key={s.slug}>
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-2 text-steel">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-4 inline-block font-semibold text-steel underline underline-offset-4">Learn more</Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8 dirty vs clean */}
      <Section tone="dark">
        <SectionHeading dark eyebrow="See the difference" title="Dirty versus clean ducts, in 3D" lead="Drag the slider to compare an illustrative contaminated duct with a cleaned one." />
        <Scene3D scene="dirty-vs-clean" />
      </Section>

      {/* 9-11 segments */}
      <Section>
        <SectionHeading eyebrow="Who we serve" title="Homes, offices and HVAC systems" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["residential-duct-cleaning", "Residential duct cleaning", "Apartments, villas and townhouses. We protect your home and explain what we find."],
            ["commercial-duct-cleaning", "Commercial duct cleaning", "Offices and shops, with work scheduled around your opening hours."],
            ["hvac-duct-cleaning", "HVAC duct cleaning", "Ducted and central systems, including coils, filters and access points."],
          ].map(([slug, t, d]) => (
            <Card key={slug}>
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-steel">{d}</p>
              <Link href={`/services/${slug}`} className="mt-4 inline-block font-semibold text-steel underline underline-offset-4">Explore in 3D</Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 12 process */}
      <Section tone="mist">
        <SectionHeading eyebrow="Our process" title="How professional duct cleaning works" lead="Procedures vary with duct design and site conditions. This is a typical visit." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="rounded-2xl bg-white p-5">
              <span className="font-display text-3xl text-gold">{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold font-sans">{p.title}</h3>
              <p className="mt-1 text-sm text-steel">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8"><ButtonLink href="/3d-experience" variant="dark">Watch the 3D walkthrough</ButtonLink></div>
      </Section>

      {/* 13 equipment */}
      <Section tone="dark">
        <SectionHeading dark eyebrow="Equipment" title="Tools used in duct cleaning" lead="Rotate and inspect illustrative models of typical equipment." />
        <Scene3D scene="equipment" />
      </Section>

      {/* 14 estimator */}
      <Section id="estimator">
        <SectionHeading eyebrow="Price estimator" title="Get your price in three steps" lead="No phone number needed. The final price is confirmed before any work starts." />
        <Calculator />
      </Section>

      {/* 15 why */}
      <Section tone="mist">
        <SectionHeading eyebrow="Why choose us" title="An AC company, not just a cleaning crew" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <Card key={w.title}><h3 className="text-xl">{w.title}</h3><p className="mt-2 text-sm text-steel">{w.text}</p></Card>
          ))}
        </div>
      </Section>

      {/* 17 reviews, only genuine approved ones */}
      {(reviews.length > 0 || hasProfile) && (
        <Section>
          <SectionHeading eyebrow="Reviews" title="What customers say" />
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.slice(0, 6).map((r) => (
              <Card key={r.id}><p aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</p><p className="mt-2">{r.body}</p><p className="mt-3 text-sm text-steel">{r.authorName}</p></Card>
            ))}
          </div>
          {hasProfile && <div className="mt-6"><ButtonLink href={BUSINESS.googleProfileUrl} variant="dark">Read our Google reviews</ButtonLink></div>}
        </Section>
      )}

      {/* 16 gallery omitted until real photos exist (admin media) */}

      {/* 16/18 areas */}
      <Section tone={reviews.length > 0 || hasProfile ? "mist" : "light"}>
        <SectionHeading eyebrow="Service areas" title="Duct cleaning across Dubai" />
        <div className="flex flex-wrap gap-3">
          {LOCATIONS.map((l) => (
            <Link key={l.slug} href={`/service-areas/${l.slug}`} className="rounded-full border border-steel/30 bg-white px-5 py-2 text-sm hover:bg-obsidian hover:text-white min-h-11 inline-flex items-center">{l.name}</Link>
          ))}
        </div>
      </Section>

      {/* 19 faq */}
      <Section>
        <SectionHeading eyebrow="FAQ" title="Duct cleaning questions, answered" />
        <Faq items={GENERAL_FAQ} />
      </Section>

      <CtaBand />
    </>
  );
}
