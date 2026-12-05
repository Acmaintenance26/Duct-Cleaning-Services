"use client";

import { useState, type FormEvent } from "react";
import { LOCATIONS, publishedServices } from "@duct/shared-config";
import { PROPERTY_TYPES } from "@duct/shared-types";
import { bookingSchema } from "@duct/validation";
import { api, ApiError } from "@/lib/api";
import { Button, Field, SelectField, TextArea } from "./ui";

export function BookingForm({ defaultService }: { defaultService?: string }) {
  const services = publishedServices();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [ref, setRef] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const when = String(f.get("when") ?? "");
    const payload = {
      name: String(f.get("name") ?? ""),
      phone: String(f.get("phone") ?? ""),
      email: String(f.get("email") ?? ""),
      propertyType: String(f.get("propertyType") ?? ""),
      locationSlug: String(f.get("location") ?? "") || undefined,
      address: String(f.get("address") ?? "") || undefined,
      scheduledAt: when ? new Date(when).toISOString() : "",
      customerNotes: String(f.get("notes") ?? "") || undefined,
      items: [{ serviceSlug: String(f.get("service") ?? ""), quantity: 1 }],
    };
    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const r = await api.booking(payload);
      setRef(r.reference);
      setMessage(r.message);
      setStatus("done");
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-emerald bg-white p-8">
        <h2 className="text-3xl">Request received</h2>
        <p className="mt-3">Your reference is <strong>{ref}</strong>. {message}</p>
        <p className="mt-2 text-sm text-steel">This is a booking request, not a confirmed appointment, until our team contacts you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2" aria-label="Booking request">
      <Field id="name" name="name" label="Full name" autoComplete="name" error={errors.name} required />
      <Field id="phone" name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" error={errors.phone} required />
      <Field id="email" name="email" label="Email (optional)" type="email" autoComplete="email" error={errors.email} />
      <SelectField id="service" name="service" label="Service" defaultValue={defaultService ?? services[0].slug}>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>{s.name}</option>
        ))}
      </SelectField>
      <SelectField id="propertyType" name="propertyType" label="Property type" defaultValue="APARTMENT">
        {PROPERTY_TYPES.map((p) => (
          <option key={p} value={p}>{p.replace("_", " ").toLowerCase().replace(/^./, (c) => c.toUpperCase())}</option>
        ))}
      </SelectField>
      <SelectField id="location" name="location" label="Area">
        <option value="">Select area</option>
        {LOCATIONS.map((l) => (
          <option key={l.slug} value={l.slug}>{l.name}</option>
        ))}
      </SelectField>
      <Field id="when" name="when" label="Preferred date and time" type="datetime-local" error={errors.scheduledAt} required />
      <Field id="address" name="address" label="Building / address (optional)" />
      <div className="sm:col-span-2">
        <TextArea id="notes" name="notes" label="Anything we should know? (optional)" />
      </div>
      {status === "error" && <p role="alert" className="sm:col-span-2 text-red-700">{message}</p>}
      <div className="sm:col-span-2">
        <Button type="submit" variant="dark" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Request inspection"}</Button>
      </div>
    </form>
  );
}
