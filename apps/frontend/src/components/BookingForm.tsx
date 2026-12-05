"use client";

import { useEffect, useState, type FormEvent } from "react";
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
  const [service, setService] = useState(defaultService ?? services[0].slug);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [avail, setAvail] = useState<{ state: "idle" | "loading" | "ready" | "none" | "manual" | "error"; slots: { start: string; end: string }[] }>({ state: "idle", slots: [] });

  useEffect(() => {
    setSlot("");
    if (!date) return setAvail({ state: "idle", slots: [] });
    let live = true;
    setAvail({ state: "loading", slots: [] });
    api
      .availability(date, service)
      .then((r) => {
        if (!live) return;
        if (r.slots.length) setAvail({ state: "ready", slots: r.slots });
        else if (r.reason === "NO_TECHNICIANS_CONFIGURED") setAvail({ state: "manual", slots: [] });
        else setAvail({ state: "none", slots: [] });
      })
      .catch(() => live && setAvail({ state: "manual", slots: [] }));
    return () => {
      live = false;
    };
  }, [date, service]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const when = avail.state === "ready" ? slot : String(f.get("when") ?? "");
    if (avail.state === "ready" && !slot) {
      setErrors({ scheduledAt: "Please choose one of the available times." });
      return;
    }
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
      <SelectField id="service" name="service" label="Service" value={service} onChange={(e) => setService(e.target.value)}>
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
      <Field id="date" name="date" label="Preferred date" type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(e) => setDate(e.target.value)} required />
      <div className="sm:col-span-2" aria-live="polite">
        {avail.state === "loading" && <p className="text-sm text-steel">Checking available times...</p>}
        {avail.state === "ready" && (
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Available times (Dubai time)</legend>
            <div className="flex flex-wrap gap-2">
              {avail.slots.map((sl) => (
                <label key={sl.start} className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-sm ${slot === sl.start ? "border-obsidian bg-obsidian text-white" : "border-steel/40 hover:bg-mist"}`}>
                  <input type="radio" name="slot" value={sl.start} checked={slot === sl.start} onChange={() => setSlot(sl.start)} className="sr-only" />
                  {new Date(sl.start).toLocaleTimeString("en-AE", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit" })}
                </label>
              ))}
            </div>
            {errors.scheduledAt && <p role="alert" className="mt-2 text-sm text-red-700">{errors.scheduledAt}</p>}
          </fieldset>
        )}
        {avail.state === "none" && <p className="text-sm text-red-700">No times are available on that date. Please choose another date.</p>}
        {avail.state === "manual" && (
          <div className="grid gap-2">
            <p className="text-sm text-steel">Live appointment times are not available yet. Tell us your preferred time and we will contact you to confirm.</p>
            <Field id="when" name="when" label="Preferred date and time" type="datetime-local" error={errors.scheduledAt} required />
          </div>
        )}
        {avail.state === "idle" && <p className="text-sm text-steel">Choose a date to see available times.</p>}
      </div>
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
