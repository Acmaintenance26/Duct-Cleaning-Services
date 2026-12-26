"use client";

import { useState } from "react";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { ButtonLink, Field, SelectField } from "./ui";

const PROPERTIES = ["Apartment", "Villa", "Office", "Shop", "Commercial building"];

/** Collects the details that affect price and sends them on WhatsApp. No prices are shown until the owner sets them. */
export function Calculator({ defaultService }: { defaultService?: string }) {
  const services = publishedServices();
  const [slug, setSlug] = useState(defaultService ?? services[0].slug);
  const [property, setProperty] = useState(PROPERTIES[0]);
  const [rooms, setRooms] = useState("");
  const [vents, setVents] = useState("");
  const [area, setArea] = useState("");
  const service = services.find((s) => s.slug === slug) ?? services[0];
  const summary = [`Hello, I would like a quotation for ${service.name}.`, `Property: ${property}`, rooms && `Rooms: ${rooms}`, vents && `AC outlets: ${vents}`, area && `Area: ${area}`].filter(Boolean).join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <form className="grid content-start gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Quotation request">
        <SelectField id="svc" label="Service" value={slug} onChange={(e) => setSlug(e.target.value)}>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </SelectField>
        <SelectField id="prop" label="Property type" value={property} onChange={(e) => setProperty(e.target.value)}>
          {PROPERTIES.map((p) => <option key={p}>{p}</option>)}
        </SelectField>
        <Field id="rooms" label="Number of rooms (optional)" type="number" min={0} inputMode="numeric" value={rooms} onChange={(e) => setRooms(e.target.value)} />
        <Field id="vents" label="Number of AC outlets (optional)" type="number" min={0} inputMode="numeric" value={vents} onChange={(e) => setVents(e.target.value)} />
        <div className="sm:col-span-2">
          <SelectField id="loc" label="Area in Dubai" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">Select area (optional)</option>
            {LOCATIONS.map((l) => <option key={l.slug}>{l.name}</option>)}
          </SelectField>
        </div>
      </form>
      <div className="rounded-3xl bg-obsidian p-6 text-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Your quotation</p>
        <p className="mt-3 font-display text-3xl">Send us the details on WhatsApp.</p>
        <p className="mt-3 text-sm text-mist">Final prices are decided after a site visit, once we have seen the work. Photos of your vents or ceiling help us reply.</p>
        <div className="mt-6 flex flex-col gap-3">
          <ButtonLink href={whatsappLink(summary)} variant="whatsapp">Request quotation on WhatsApp</ButtonLink>
          <ButtonLink href={`/booking?service=${slug}`} variant="gold">Book an inspection</ButtonLink>
          <ButtonLink href={BUSINESS.phoneHref} variant="ghost">Call {BUSINESS.phone}</ButtonLink>
        </div>
      </div>
    </div>
  );
}
