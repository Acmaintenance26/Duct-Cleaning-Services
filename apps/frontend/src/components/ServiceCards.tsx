import Link from "next/link";
import { publishedServices } from "@duct/shared-config";
import { SERVICE_PAGES } from "./ServiceContent";

/** Service cards with each service's picture as the card background. */
export function ServiceCards({ heading: Heading = "h3", link = "Learn more" }: { heading?: "h2" | "h3"; link?: string }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {publishedServices().map((s) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/20 bg-card transition-colors hover:border-gold/60 active:border-gold/60">
            <span className="relative block aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/services/${s.slug}.jpg`} alt={SERVICE_PAGES[s.slug]?.alt ?? s.name} width={800} height={600} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card to-transparent" />
            </span>
            <span className="relative -mt-4 flex flex-1 flex-col px-3 pb-4 sm:px-5 sm:pb-5">
              <Heading className="text-lg leading-tight text-ivory sm:text-2xl">{s.name}</Heading>
              <span className="mt-2 text-xs leading-snug text-muted sm:text-base sm:leading-normal">{s.short}</span>
              <span className="mt-auto pt-3 text-sm font-semibold text-gold underline underline-offset-4 sm:text-base">{link}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
