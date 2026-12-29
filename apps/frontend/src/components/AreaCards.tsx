import Link from "next/link";
import { LOCATIONS } from "@duct/shared-config";
import { cn } from "./ui";

/** Area cards with each area's picture as the background. */
export function AreaCards({ heading: Heading = "h3", intro = false, className }: { heading?: "h2" | "h3"; intro?: boolean; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5", className)}>
      {LOCATIONS.map((l) => (
        <li key={l.slug}>
          <Link href={`/service-areas/${l.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-gold/20 bg-card transition-colors hover:border-gold/60 active:border-gold/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/areas/${l.slug}.jpg`} alt={`AC duct cleaning in ${l.name}, Dubai`} width={600} height={766} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 block p-3 sm:p-4">
              <Heading className="text-base font-semibold leading-tight text-ivory sm:text-lg">{l.name}</Heading>
              {intro && <span className="mt-1 line-clamp-2 text-xs leading-snug text-mist max-sm:hidden">{l.intro}</span>}
              <span className="mt-1 block text-xs font-semibold text-gold">Duct services →</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
