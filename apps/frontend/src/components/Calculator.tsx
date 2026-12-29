"use client";

import { useState } from "react";
import { LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { estimatePrice, formatRange } from "@/lib/estimate";
import { ButtonLink, Field, SelectField } from "./ui";

const PROPERTIES = ["Apartment", "Villa", "Office", "Shop", "Commercial building"];

/** Shows an estimated range where there is a rate for the job, and sends the details on WhatsApp. */
export function Calculator({ defaultService }: { defaultService?: string }) {
  const services = publishedServices();
  const [slug, setSlug] = useState(defaultService ?? "duct-cleaning");
  const [property, setProperty] = useState(PROPERTIES[0]);
  const [bedrooms, setBedrooms] = useState(1);
  const [metres, setMetres] = useState("");
  const [grilles, setGrilles] = useState("");
  const [sanitise, setSanitise] = useState(false);
  const [area, setArea] = useState("");
  const service = services.find((s) => s.slug === slug) ?? services[0];
  const isHome = property === "Apartment" || property === "Villa";
  const cleaning = slug === "duct-cleaning";
  const modification = slug === "duct-modification";

  const range = estimatePrice({ service: slug, property, bedrooms, metres: Number(metres), grilles: Number(grilles), sanitise });
  const result = slug === "duct-sanitisation" ? "AED 200 – 500 extra" : range ? formatRange(range) : "On quotation";
  const note = slug === "duct-sanitisation" ? "Added to a duct cleaning job." : range ? "Estimate only. The final price is decided after a site visit, once we have seen the work." : "We price this after seeing the work. Send us the details.";
  const summary = [
    `Hello, I would like a quotation for ${service.name}.`,
    `Property: ${property}`,
    cleaning && isHome && `Bedrooms: ${bedrooms === 5 ? "5 or more" : bedrooms || "studio"}`,
    cleaning && sanitise && "With sanitisation",
    modification && metres && `Duct length: ${metres} m`,
    modification && grilles && `Grilles to move: ${grilles}`,
    area && `Area: ${area}`,
    `Website estimate: ${result}`,
  ].filter(Boolean).join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <form className="grid content-start gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Price estimate calculator">
        <SelectField id="svc" label="Service" value={slug} onChange={(e) => setSlug(e.target.value)}>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </SelectField>
        <SelectField id="prop" label="Property type" value={property} onChange={(e) => setProperty(e.target.value)}>
          {PROPERTIES.map((p) => <option key={p}>{p}</option>)}
        </SelectField>
        {cleaning && isHome && (
          <SelectField id="beds" label="Bedrooms" value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))}>
            <option value={0}>Studio</option>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
            <option value={5}>5 or more</option>
          </SelectField>
        )}
        {cleaning && (
          <label className="flex min-h-11 items-center gap-3 self-end text-sm font-medium">
            <input type="checkbox" checked={sanitise} onChange={(e) => setSanitise(e.target.checked)} className="h-5 w-5 accent-[#cfae6d]" />
            Add sanitisation
          </label>
        )}
        {modification && (
          <>
            <Field id="metres" label="Duct length to change (metres)" type="number" min={0} inputMode="decimal" value={metres} onChange={(e) => setMetres(e.target.value)} />
            <Field id="grilles" label="Grilles or diffusers to move" type="number" min={0} inputMode="numeric" value={grilles} onChange={(e) => setGrilles(e.target.value)} />
          </>
        )}
        <div className="sm:col-span-2">
          <SelectField id="loc" label="Area in Dubai" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">Select area (optional)</option>
            {LOCATIONS.map((l) => <option key={l.slug}>{l.name}</option>)}
          </SelectField>
        </div>
      </form>
      <div className="rounded-3xl border border-gold/30 bg-card p-6 text-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Estimated price</p>
        <p className="mt-3 font-display text-3xl" aria-live="polite">{result}</p>
        <p className="mt-3 text-sm text-mist">{note}</p>
        <div className="mt-6 flex flex-col gap-3">
          <ButtonLink href={whatsappLink(summary)} variant="whatsapp">Send on WhatsApp</ButtonLink>
          <ButtonLink href={`/booking?service=${slug}`} variant="gold">Book an inspection</ButtonLink>
        </div>
      </div>
    </div>
  );
}
