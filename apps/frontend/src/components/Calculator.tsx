"use client";

import { useEffect, useRef, useState } from "react";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { PROPERTY_TYPES, type EstimateResult, type PropertyType } from "@duct/shared-types";
import { api } from "@/lib/api";
import { ButtonLink, Field, SelectField } from "./ui";

const LABEL: Record<PropertyType, string> = { APARTMENT: "Apartment", VILLA: "Villa", OFFICE: "Office", COMMERCIAL_BUILDING: "Commercial building" };

export function Calculator({ defaultService }: { defaultService?: string }) {
  const services = publishedServices();
  const [serviceSlug, setServiceSlug] = useState(defaultService ?? services[0].slug);
  const [propertyType, setPropertyType] = useState<PropertyType>("APARTMENT");
  const [rooms, setRooms] = useState("");
  const [vents, setVents] = useState("");
  const [areaSqm, setAreaSqm] = useState("");
  const [systems, setSystems] = useState("1");
  const [locationSlug, setLocationSlug] = useState("");
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [unreachable, setUnreachable] = useState(false);
  const [loading, setLoading] = useState(false);
  const seq = useRef(0);

  const num = (v: string) => (v.trim() === "" ? undefined : Math.max(0, Math.floor(Number(v))));

  useEffect(() => {
    const my = ++seq.current;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const r = await api.estimate({
          serviceSlug,
          propertyType,
          rooms: num(rooms),
          vents: num(vents),
          areaSqm: num(areaSqm),
          systems: Math.max(1, num(systems) ?? 1),
          locationSlug: locationSlug || undefined,
          addOnIds: [],
        });
        if (my === seq.current) {
          setResult(r);
          setUnreachable(false);
        }
      } catch {
        if (my === seq.current) {
          setResult(null);
          setUnreachable(true);
        }
      } finally {
        if (my === seq.current) setLoading(false);
      }
    }, 450);
    return () => clearTimeout(t);
  }, [serviceSlug, propertyType, rooms, vents, areaSqm, systems, locationSlug]);

  const service = services.find((s) => s.slug === serviceSlug)!;
  const summary = `Hello, I would like a quotation for ${service.name}. Property: ${LABEL[propertyType]}${rooms ? `, ${rooms} rooms` : ""}${vents ? `, ${vents} AC outlets` : ""}${areaSqm ? `, ${areaSqm} sqm` : ""}${locationSlug ? `, ${LOCATIONS.find((l) => l.slug === locationSlug)?.name}` : ""}.`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Quotation estimator">
        <SelectField id="svc" label="Service" value={serviceSlug} onChange={(e) => setServiceSlug(e.target.value)}>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </SelectField>
        <SelectField id="prop" label="Property type" value={propertyType} onChange={(e) => setPropertyType(e.target.value as PropertyType)}>
          {PROPERTY_TYPES.map((p) => (
            <option key={p} value={p}>{LABEL[p]}</option>
          ))}
        </SelectField>
        <Field id="rooms" label="Number of rooms" type="number" min={0} inputMode="numeric" value={rooms} onChange={(e) => setRooms(e.target.value)} />
        <Field id="vents" label="Number of AC outlets (vents)" type="number" min={0} inputMode="numeric" value={vents} onChange={(e) => setVents(e.target.value)} />
        <Field id="area" label="Property size (sqm)" type="number" min={0} inputMode="numeric" value={areaSqm} onChange={(e) => setAreaSqm(e.target.value)} />
        <Field id="systems" label="Number of duct systems" type="number" min={1} inputMode="numeric" value={systems} onChange={(e) => setSystems(e.target.value)} />
        <div className="sm:col-span-2">
          <SelectField id="loc" label="Location in Dubai" value={locationSlug} onChange={(e) => setLocationSlug(e.target.value)}>
            <option value="">Select area (optional)</option>
            {LOCATIONS.map((l) => (
              <option key={l.slug} value={l.slug}>{l.name}</option>
            ))}
          </SelectField>
        </div>
      </form>

      <div className="rounded-3xl bg-obsidian p-6 text-white" aria-live="polite">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Your estimate</p>
        {loading && <p className="mt-4 text-mist">Calculating...</p>}
        {!loading && result?.mode === "ESTIMATE" && (
          <>
            <p className="mt-3 font-display text-5xl">AED {result.total.toLocaleString("en-AE")}</p>
            <ul className="mt-4 space-y-1 text-sm text-mist">
              {result.lineItems.map((l) => (
                <li key={l.label} className="flex justify-between"><span>{l.label}</span><span>AED {l.amountAed.toLocaleString("en-AE")}</span></li>
              ))}
            </ul>
            <p className="mt-4 rounded-lg bg-white/10 p-3 text-xs">{result.disclaimer} A confirmed quotation follows after we check your property.</p>
          </>
        )}
        {!loading && (result?.mode === "QUOTE_REQUIRED" || unreachable || !result) && (
          <>
            <p className="mt-3 font-display text-3xl">Request a customised quotation.</p>
            <p className="mt-3 text-sm text-mist">
              {unreachable ? "The estimator is unavailable right now. " : "We price duct cleaning after learning about your property. "}
              Send us the details you entered and we will reply.
            </p>
          </>
        )}
        <div className="mt-6 flex flex-col gap-3">
          <ButtonLink href={whatsappLink(summary)} variant="whatsapp">Request quotation on WhatsApp</ButtonLink>
          <ButtonLink href={`/booking?service=${serviceSlug}`} variant="gold">Book an inspection</ButtonLink>
          <ButtonLink href={BUSINESS.phoneHref} variant="ghost">Call {BUSINESS.phone}</ButtonLink>
        </div>
      </div>
    </div>
  );
}
