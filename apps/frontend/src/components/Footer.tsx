import Link from "next/link";
import { BUSINESS, publishedServices, LOCATIONS } from "@duct/shared-config";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="bg-obsidian text-mist">
      <Container className="grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BUSINESS.logoFull} alt={`${BUSINESS.name} ${BUSINESS.brandLine}`} width={240} height={81} loading="lazy" className="h-auto w-60 max-w-full" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{BUSINESS.hours}. AC duct services for homes and businesses across Dubai.</p>
          <p className="mt-3 text-sm"><a className="underline hover:text-white" href={BUSINESS.mainSiteUrl}>AC repair and other AC services</a></p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link href="/villa-apartment-ducts" className="hover:text-white">Villas and apartments</Link></li>
            <li><Link href="/office-shop-ducts" className="hover:text-white">Offices and shops</Link></li>
            <li><Link href="/blog" className="hover:text-white">Articles</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {publishedServices().map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Areas</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {LOCATIONS.slice(0, 8).map((l) => (
              <li key={l.slug}>
                <Link href={`/service-areas/${l.slug}`} className="hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/service-areas" className="font-semibold hover:text-white">All service areas</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Contact</h3>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>
              {BUSINESS.address.street && `${BUSINESS.address.street}, `}{BUSINESS.address.area}, {BUSINESS.address.city}
            </p>
            <p>P.O. Box {BUSINESS.address.poBox}</p>
            <p>
              <a href={BUSINESS.phoneHref} className="hover:text-white">
                {BUSINESS.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${BUSINESS.email}`} className="break-all hover:text-white">
                {BUSINESS.email}
              </a>
            </p>
          </address>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms
            </Link>
          </p>
        </Container>
      </div>
    </footer>
  );
}
