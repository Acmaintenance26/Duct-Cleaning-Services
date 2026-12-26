"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { Button, Field, SelectField, TextArea } from "./ui";

const PROPERTIES = ["Apartment", "Villa", "Office", "Shop", "Commercial building"];

/** Booking goes to WhatsApp (preferred) or email. Nothing is stored by the website. */
export function BookingForm({ defaultService }: { defaultService?: string }) {
  const services = publishedServices();
  const [error, setError] = useState("");
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);
  const initial = services.some((s) => s.slug === defaultService) ? defaultService : services[0].slug;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("name").length < 2) return setError("Please enter your name.");
    setError("");
    const lines = [
      "Booking request",
      `Name: ${get("name")}`,
      get("phone") && `Phone: ${get("phone")}`,
      `Service: ${services.find((s) => s.slug === get("service"))?.name}`,
      `Property: ${get("property")}`,
      get("area") && `Area: ${get("area")}`,
      get("address") && `Building / address: ${get("address")}`,
      get("date") && `Preferred date: ${get("date")}${get("time") ? ` at ${get("time")}` : ""}`,
      get("notes") && `Notes: ${get("notes")}`,
    ].filter(Boolean).join("\n");
    const wa = whatsappLink(lines);
    const mail = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Booking request")}&body=${encodeURIComponent(lines)}`;
    const byEmail = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
    setSent({ wa, mail });
    if (byEmail) window.location.href = mail;
    else window.open(wa, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2" aria-label="Booking request">
      <Field id="name" name="name" label="Full name" autoComplete="name" required />
      <Field id="phone" name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
      <SelectField id="service" name="service" label="Service" defaultValue={initial}>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>{s.name}</option>
        ))}
      </SelectField>
      <SelectField id="property" name="property" label="Property type">
        {PROPERTIES.map((p) => <option key={p}>{p}</option>)}
      </SelectField>
      <SelectField id="area" name="area" label="Area">
        <option value="">Select area</option>
        {LOCATIONS.map((l) => <option key={l.slug}>{l.name}</option>)}
      </SelectField>
      <Field id="address" name="address" label="Building / address (optional)" />
      <Field id="date" name="date" label="Preferred date (optional)" type="date" />
      <Field id="time" name="time" label="Preferred time (optional)" type="time" />
      <div className="sm:col-span-2">
        <TextArea id="notes" name="notes" label="Anything we should know? (optional)" />
      </div>
      {error && <p role="alert" className="sm:col-span-2 text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit" variant="whatsapp">Book on WhatsApp</Button>
        <Button type="submit" value="email" variant="ghost">Send by email instead</Button>
      </div>
      <div className="sm:col-span-2" aria-live="polite">
        {sent && (
          <p className="rounded-2xl border border-emerald bg-white p-4 text-sm">
            Your message is ready. Press send in WhatsApp or your email app to reach us. Nothing opened?{" "}
            <a className="underline" href={sent.wa} target="_blank" rel="noopener noreferrer">Open WhatsApp</a> or{" "}
            <a className="underline" href={sent.mail}>open email</a>.
          </p>
        )}
      </div>
      <p className="text-sm text-steel sm:col-span-2">A request is not a confirmed appointment until our team replies.</p>
    </form>
  );
}
