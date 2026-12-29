import Link from "next/link";
import { BUSINESS, whatsappLink } from "@duct/shared-config";
import { ButtonLink, Container, Section } from "./ui";

export function Faq({ items, dark }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className="divide-y divide-current/15 border-y border-current/15">
      {items.map((i) => (
        <details key={i.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium min-h-11">
            {i.q}
            <span aria-hidden className={`transition-transform group-open:rotate-45 ${dark ? "text-gold" : "text-muted"}`}>+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed opacity-85">{i.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Book a duct service" }: { title?: string }) {
  return (
    <section className="bg-gradient-to-br from-steel to-obsidian py-16 text-white">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-2 text-mist">{BUSINESS.hours}. Message us on WhatsApp or call.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={whatsappLink("Hello, I would like to book a duct service.")} variant="whatsapp">WhatsApp us</ButtonLink>
          <ButtonLink href={BUSINESS.phoneHref} variant="ghost">Call {BUSINESS.phone}</ButtonLink>
          <ButtonLink href="/booking" variant="gold">Booking form</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-mist">
      <ol className="flex flex-wrap gap-2">
        <li><Link href="/" className="hover:text-white">Home</Link></li>
        {trail.map((t) => (
          <li key={t.name} className="flex gap-2">
            <span aria-hidden>/</span>
            {t.href ? <Link href={t.href} className="hover:text-white">{t.name}</Link> : <span aria-current="page" className="text-white">{t.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ title, lead, trail, eyebrow, image, imageAlt = "", imagePosition = "50% 68%", bright }: { title: string; lead?: string; trail?: { name: string; href?: string }[]; eyebrow?: string; image?: string; imageAlt?: string; imagePosition?: string; bright?: boolean }) {
  return (
    <Section tone="dark" className={image ? "relative isolate !py-14 sm:!py-24" : "!py-14 sm:!py-20"}>
      {image && (
        <>
          {/* The crop keeps the skyline and leaves the picture's corner logo out of the banner. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={imageAlt} width={600} height={766} style={{ objectPosition: imagePosition }} className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <span aria-hidden className={`absolute inset-0 -z-10 bg-gradient-to-r from-obsidian/95 ${bright ? "via-obsidian/65 to-obsidian/10" : "via-obsidian/80 to-obsidian/45"}`} />
        </>
      )}
      {trail && <Breadcrumbs trail={trail} />}
      {eyebrow && <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold">{eyebrow}</p>}
      <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">{title}</h1>
      {lead && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-mist">{lead}</p>}
    </Section>
  );
}
