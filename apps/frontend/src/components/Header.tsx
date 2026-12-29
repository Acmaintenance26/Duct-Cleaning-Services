"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, whatsappLink } from "@duct/shared-config";
import { NAV } from "@/lib/site";
import { ButtonLink } from "./ui";

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${BUSINESS.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={BUSINESS.logo} alt="" width={57} height={38} className="h-[38px] w-auto" />
      <span className="whitespace-nowrap">
        <span className={`block font-display text-lg font-bold leading-none ${dark ? "text-white" : "text-ivory"}`}>
          AC <span className="text-[#1fb3bd]">DUCT</span>
        </span>
        <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-mist">Services {BUSINESS.brandLine}</span>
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
        <nav aria-label="Primary" className="hidden xl:flex items-center gap-6 whitespace-nowrap text-sm">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-mist hover:text-white transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden xl:flex items-center gap-3">
          <a href={BUSINESS.phoneHref} aria-label={`Call ${BUSINESS.phone}`} className="flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm text-mist hover:text-white">
            <Phone size={16} /> <span className="hidden xl:inline">{BUSINESS.phone}</span>
          </a>
          <ButtonLink href={whatsappLink("Hello, I would like to book a duct service.")} variant="whatsapp" className="!py-2">
            Book on WhatsApp
          </ButtonLink>
        </div>
        <div className="flex items-center gap-1 xl:hidden">
        <a href={BUSINESS.phoneHref} aria-label={`Call ${BUSINESS.phone}`} className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold">
          <Phone size={18} />
        </a>
        <button
          className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white/10"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="xl:hidden border-t border-white/10 bg-obsidian px-5 pb-6 pt-3">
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
            <ButtonLink href={whatsappLink("Hello, I would like to ask about your duct services.")} variant="whatsapp">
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
