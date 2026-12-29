import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink, type SceneKey } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { ChevronRight, Clock, FileText, MapPin, Wrench } from "lucide-react";
import { MobileShowcase } from "@/components/MobileShowcase";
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
  const models = [
    { key: "residential", tab: "Homes", eyebrow: "Homes", title: "Residential duct layout", lead: "See how ducts reach each room of a typical villa.", href: "/villa-apartment-ducts", link: "Villa and apartment ducts" },
    { key: "commercial", tab: "Business", eyebrow: "Business", title: "Commercial duct network", lead: "Explore the ceiling trunk, branches and return plenum of an office floor.", href: "/office-shop-ducts", link: "Office and shop ducts" },
    { key: "equipment", tab: "Tools", eyebrow: "Equipment", title: "Typical cleaning equipment", lead: "Rotate and inspect the tools used in duct cleaning.", href: "/services/duct-cleaning", link: "Duct cleaning service" },
  ];

  return (
    /* Phones get tighter section spacing. */
    <div className="max-md:[&>section.py-16]:!py-12">
      <JsonLd data={faqPage(GENERAL_FAQ)} />
      {/* 2-5 hero */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-x-8 lg:py-20">
          <div className="lg:col-start-1 lg:self-end">
            <h1 className="text-4xl font-semibold leading-[1.08] min-[400px]:text-5xl sm:text-7xl">AC Duct Services <span className="text-gold">Dubai</span></h1>
            <span aria-hidden className="mt-4 block h-px w-16 bg-gold/70 md:hidden" />
            {/* Phones: booking buttons sit above the 3D model. */}
            <div className="mt-6 grid lg:hidden">
              <ButtonLink href={whatsappLink("Hello, I would like to book a duct service.")} variant="whatsapp">Book on WhatsApp</ButtonLink>
            </div>
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HeroSlider />
          </div>
          <div className="lg:col-start-1 lg:self-start">
            <p className="max-w-xl text-lg leading-relaxed text-mist">
              Inspection, cleaning, repair, insulation and installation of AC ducts, from a team with {BUSINESS.experienceYears} years of AC experience, based in JLT. See each service in 3D, then book on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="hidden lg:contents"><ButtonLink href={whatsappLink("Hello, I would like to book a duct service.")} variant="whatsapp">Book on WhatsApp</ButtonLink></span>
              <ButtonLink href="/booking" variant="gold">Booking form</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 6 trust */}
      <section className="border-y border-gold/20 bg-card">
        <ul className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-5 py-7 text-sm sm:px-8 lg:grid-cols-4">
          {([
            [Clock, "Open 24 hours", "Every day of the week"],
            [MapPin, "Based in JLT", "Serving homes and businesses across Dubai"],
            [Wrench, `${BUSINESS.experienceYears} years`, "AC work experience in our team"],
            [FileText, "Plain-language reports", "You hear what we found and what we recommend"],
          ] as const).map(([Icon, a, b]) => (
            <li key={a}>
              <Icon size={20} className="mb-2 text-gold" aria-hidden />
              <p className="font-semibold text-ivory">{a}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 7 service explorer */}
      <Section>
        <SectionHeading eyebrow="Services" title="Our duct services" lead="Each service has its own page and 3D model." />
        <ul className="divide-y divide-gold/15 overflow-hidden rounded-2xl border border-gold/25 bg-card sm:hidden">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="flex min-h-16 items-center gap-4 px-4 py-4 active:bg-gold/10">
                <span className="w-7 shrink-0 font-display text-lg text-gold" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg leading-tight text-ivory">{s.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{s.short}</span>
                </span>
                <ChevronRight size={18} className="shrink-0 text-gold" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.slug}>
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-2 text-muted">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-muted underline underline-offset-4">Learn more</Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8 dirty vs clean */}
      <Section tone="dark">
        <SectionHeading dark eyebrow="See the difference" title="Dirty versus clean ducts, in 3D" lead="Drag the slider to compare an illustrative contaminated duct with a cleaned one." />
        <Scene3D scene="dirty-vs-clean" />
      </Section>

      <Section tone="mist" className="md:hidden">
        <SectionHeading eyebrow="Explore in 3D" title="Homes, offices and tools" />
        <MobileShowcase items={models} />
      </Section>

      <div className="hidden md:block">
        {models.map((b, i) => (
          <Section key={b.key} tone={i === 1 ? "mist" : "dark"}>
            <SectionHeading dark={i !== 1} eyebrow={b.eyebrow} title={b.title} lead={b.lead} />
            <div className={i === 1 ? "rounded-3xl bg-obsidian p-3 text-white sm:p-5" : undefined}>
              <Scene3D scene={b.key as SceneKey} />
            </div>
            <Link href={b.href} className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{b.link}</Link>
          </Section>
        ))}
      </div>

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
              <p className="mt-2 text-muted">{d}</p>
              <Link href={href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-muted underline underline-offset-4">Explore in 3D</Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 12 process */}
      <Section tone="mist">
        <SectionHeading eyebrow="Our process" title="How professional duct cleaning works" lead="Procedures vary with duct design and site conditions. This is a typical visit." />
        <ol className="grid gap-4 max-sm:ml-4 max-sm:gap-0 max-sm:border-l max-sm:border-gold/30 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="relative rounded-2xl bg-card p-5 max-sm:rounded-none max-sm:bg-transparent max-sm:py-3 max-sm:pl-8 max-sm:pr-0">
              <span className="font-display text-3xl text-gold max-sm:absolute max-sm:-left-4 max-sm:top-2.5 max-sm:grid max-sm:h-8 max-sm:w-8 max-sm:place-items-center max-sm:rounded-full max-sm:border max-sm:border-gold/60 max-sm:bg-surface max-sm:text-sm">{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold font-sans">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8"><ButtonLink href="/3d-experience" variant="dark">Watch the 3D walkthrough</ButtonLink></div>
      </Section>

      {/* 14 estimator */}
      <Section>
        <SectionHeading eyebrow="Calculator" title="Estimate your price" lead="Choose your job to see an estimated range. The final price is decided after a site visit." />
        <Calculator />
      </Section>

      {/* 15 why */}
      <Section tone="mist">
        <SectionHeading eyebrow="Why choose us" title="AC people working on your ducts" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <Card key={w.title}><h3 className="text-xl">{w.title}</h3><p className="mt-2 text-sm text-muted">{w.text}</p></Card>
          ))}
        </div>
      </Section>

      {/* 16 gallery omitted until real photos exist (admin media) */}

      {/* 16/18 areas */}
      <Section tone="mist">
        <SectionHeading eyebrow="Service areas" title="Duct services across Dubai" />
        <input type="checkbox" id="all-areas" className="peer sr-only" />
        <div className="flex flex-wrap gap-3 max-sm:gap-2 max-sm:[&>a:nth-child(n+11)]:hidden max-sm:peer-checked:[&>a]:!inline-flex">
          {LOCATIONS.map((l) => (
            <Link key={l.slug} href={`/service-areas/${l.slug}`} className="rounded-full border border-gold/20 bg-card px-5 py-2 text-sm hover:bg-gold hover:text-obsidian min-h-11 inline-flex items-center">{l.name}</Link>
          ))}
        </div>
        <label htmlFor="all-areas" className="mt-4 inline-flex min-h-11 cursor-pointer items-center font-semibold text-gold peer-checked:hidden peer-focus-visible:underline sm:hidden">Show all {LOCATIONS.length} areas</label>
      </Section>

      {/* 19 faq */}
      <Section>
        <SectionHeading eyebrow="FAQ" title="Duct questions, answered" />
        <Faq items={GENERAL_FAQ} />
      </Section>

      <CtaBand />
    </div>
  );
}
