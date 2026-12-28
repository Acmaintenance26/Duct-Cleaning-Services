import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink, type SceneKey } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { HeroSlider } from "@/components/HeroSlider";
import { ButtonLink, Card, Section, SectionHeading } from "@/components/ui";
import { Calculator } from "@/components/Calculator";
import { CtaBand, Faq } from "@/components/Common";
import { GENERAL_FAQ, PROCESS, WHY } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { faqPage } from "@/lib/schema";

export const metadata: Metadata = {
  title: "AC Duct Services Dubai | Cleaning, Repair, Installation",
  description: "AC duct inspection, cleaning, repair, insulation and installation in Dubai. Open 24 hours. See each service in 3D and book on WhatsApp.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const services = publishedServices();

  return (
    <>
      <JsonLd data={faqPage(GENERAL_FAQ)} />
      {/* 2-5 hero */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-x-8 lg:py-20">
          <div className="lg:col-start-1 lg:self-end">
            <h1 className="text-4xl font-semibold leading-[1.08] min-[400px]:text-5xl sm:text-7xl">AC Duct Services Dubai</h1>
            {/* Phones: booking buttons sit above the 3D model. */}
            <div className="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:hidden [&>a]:whitespace-nowrap [&>a]:!px-2">
              <ButtonLink href={whatsappLink("Hello, I would like to book a duct service.")} variant="whatsapp">Book on WhatsApp</ButtonLink>
              <ButtonLink href={BUSINESS.phoneHref} variant="ghost">Call now</ButtonLink>
            </div>
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HeroSlider />
          </div>
          <div className="lg:col-start-1 lg:self-start">
            <p className="max-w-xl text-lg leading-relaxed text-mist">
              Inspection, cleaning, repair, insulation and installation of AC ducts, from a team with {BUSINESS.experienceYears} years of AC experience, based in Naif, Deira. See each service in 3D, then book on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="hidden lg:contents"><ButtonLink href={whatsappLink("Hello, I would like to book a duct service.")} variant="whatsapp">Book on WhatsApp</ButtonLink></span>
              <ButtonLink href="/booking" variant="gold">Booking form</ButtonLink>
              <span className="hidden lg:contents"><ButtonLink href={BUSINESS.phoneHref} variant="ghost">Call {BUSINESS.phone}</ButtonLink></span>
            </div>
          </div>
        </div>
      </section>

      {/* 6 trust */}
      <section className="border-b border-mist bg-white">
        <ul className="mx-auto grid w-full max-w-7xl gap-px px-5 py-6 text-sm sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {[
            ["Open 24 hours", "Every day of the week"],
            ["Based in Naif, Deira", "Serving homes and businesses across Dubai"],
            [`${BUSINESS.experienceYears} years`, "AC work experience in our team"],
            ["Plain-language reports", "You hear what we found and what we recommend"],
          ].map(([a, b]) => (
            <li key={a} className="py-2"><p className="font-semibold text-obsidian">{a}</p><p className="text-steel">{b}</p></li>
          ))}
        </ul>
      </section>

      {/* 7 service explorer */}
      <Section>
        <SectionHeading eyebrow="Services" title="Our duct services" lead="Each service has its own page and 3D model." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.slug}>
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-2 text-steel">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-steel underline underline-offset-4">Learn more</Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8 dirty vs clean */}
      <Section tone="dark">
        <SectionHeading dark eyebrow="See the difference" title="Dirty versus clean ducts, in 3D" lead="Drag the slider to compare an illustrative contaminated duct with a cleaned one." />
        <Scene3D scene="dirty-vs-clean" />
      </Section>

      {[
        { key: "residential", eyebrow: "Homes", title: "Residential duct layout", lead: "See how ducts reach each room of a typical villa.", href: "/villa-apartment-ducts", link: "Villa and apartment ducts" },
        { key: "commercial", eyebrow: "Business", title: "Commercial duct network", lead: "Explore the ceiling trunk, branches and return plenum of an office floor.", href: "/office-shop-ducts", link: "Office and shop ducts" },
        { key: "equipment", eyebrow: "Equipment", title: "Typical cleaning equipment", lead: "Rotate and inspect the tools used in duct cleaning.", href: "/services/duct-cleaning", link: "Duct cleaning service" },
      ].map((b, i) => (
        <Section key={b.key} tone={i === 1 ? "mist" : "dark"}>
          <SectionHeading dark={i !== 1} eyebrow={b.eyebrow} title={b.title} lead={b.lead} />
          <div className={i === 1 ? "rounded-3xl bg-obsidian p-3 text-white sm:p-5" : undefined}>
            <Scene3D scene={b.key as SceneKey} />
          </div>
          <Link href={b.href} className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{b.link}</Link>
        </Section>
      ))}

      {/* 9-11 segments */}
      <Section>
        <SectionHeading eyebrow="Who we serve" title="Homes and businesses" />
        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["/villa-apartment-ducts", "Villas and apartments", "Homes and townhouses. We protect your home and explain what we find."],
            ["/office-shop-ducts", "Offices and shops", "Work arranged around your opening hours."],
          ].map(([href, t, d]) => (
            <Card key={href}>
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-steel">{d}</p>
              <Link href={href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-steel underline underline-offset-4">Explore in 3D</Link>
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

      {/* 14 estimator */}
      <Section>
        <SectionHeading eyebrow="Quotation" title="Get a quotation" lead="Prices depend on your property and duct system." />
        <Calculator />
      </Section>

      {/* 15 why */}
      <Section tone="mist">
        <SectionHeading eyebrow="Why choose us" title="AC people working on your ducts" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <Card key={w.title}><h3 className="text-xl">{w.title}</h3><p className="mt-2 text-sm text-steel">{w.text}</p></Card>
          ))}
        </div>
      </Section>

      {/* 16 gallery omitted until real photos exist (admin media) */}

      {/* 16/18 areas */}
      <Section tone="mist">
        <SectionHeading eyebrow="Service areas" title="Duct services across Dubai" />
        <div className="flex flex-wrap gap-3">
          {LOCATIONS.map((l) => (
            <Link key={l.slug} href={`/service-areas/${l.slug}`} className="rounded-full border border-steel/30 bg-white px-5 py-2 text-sm hover:bg-obsidian hover:text-white min-h-11 inline-flex items-center">{l.name}</Link>
          ))}
        </div>
      </Section>

      {/* 19 faq */}
      <Section>
        <SectionHeading eyebrow="FAQ" title="Duct questions, answered" />
        <Faq items={GENERAL_FAQ} />
      </Section>

      <CtaBand />
    </>
  );
}
