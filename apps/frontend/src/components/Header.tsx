"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, whatsappLink } from "@duct/shared-config";
import { NAV } from "@/lib/site";
import { ButtonLink } from "./ui";

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${BUSINESS.name} home`}>
      <span
        aria-hidden
        className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-arctic to-steel text-white font-display text-lg"
      >
        N
      </span>
      <span className={dark ? "text-white" : "text-obsidian"}>
        <span className="block font-display text-lg leading-none">Al Naveed</span>
        <span className="block text-[10px] uppercase tracking-[0.2em] opacity-70">AC &amp; Duct Cleaning</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/90 backdrop-blur-md text-white">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo dark />
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 text-sm">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-mist hover:text-white transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a href={BUSINESS.phoneHref} className="flex items-center gap-2 text-sm text-mist hover:text-white">
            <Phone size={16} /> {BUSINESS.phone}
          </a>
          <ButtonLink href="/booking" variant="gold" className="!py-2">
            Book Inspection
          </ButtonLink>
        </div>
        <button
          className="lg:hidden grid h-11 w-11 place-items-center rounded-lg hover:bg-white/10"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="lg:hidden border-t border-white/10 bg-obsidian px-5 pb-6 pt-3">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-mist hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <ButtonLink href={whatsappLink("Hello, I would like a duct cleaning inspection.")} variant="whatsapp">
              WhatsApp us
            </ButtonLink>
            <ButtonLink href="/booking" variant="gold">
              Book Inspection
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
