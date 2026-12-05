"use client";

import { useState, type FormEvent } from "react";
import { api, ApiError } from "@/lib/api";
import { Button, Field } from "./ui";

export function ManageBooking() {
  const [action, setAction] = useState<"cancel" | "reschedule">("reschedule");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const reference = String(f.get("reference") ?? "").trim().toUpperCase();
    const phone = String(f.get("phone") ?? "").trim();
    if (!reference || !phone) {
      setState("error");
      setMessage("Enter your booking reference and the phone number used to book.");
      return;
    }
    setState("sending");
    try {
      if (action === "cancel") {
        await api.cancelBooking(reference, phone);
        setMessage(`Booking ${reference} has been cancelled.`);
      } else {
        const when = String(f.get("when") ?? "");
        if (!when) throw new ApiError(400, "Choose a new date and time.");
        const r = await api.rescheduleBooking(reference, phone, new Date(when).toISOString());
        setMessage(`${r.message} Reference: ${reference}.`);
      }
      setState("done");
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Something went wrong. Please call us.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-2xl border border-emerald bg-white p-8">
        <h2 className="text-3xl">Done</h2>
        <p className="mt-3">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid max-w-xl gap-4" aria-label="Manage booking">
      <Field id="reference" name="reference" label="Booking reference (e.g. DC-261205-ABC123)" required />
      <Field id="phone" name="phone" label="Phone number used for the booking" type="tel" autoComplete="tel" required />
      <fieldset className="flex gap-4">
        <legend className="mb-1.5 text-sm font-medium">What would you like to do?</legend>
        <label className="flex min-h-11 items-center gap-2"><input type="radio" checked={action === "reschedule"} onChange={() => setAction("reschedule")} /> Reschedule</label>
        <label className="flex min-h-11 items-center gap-2"><input type="radio" checked={action === "cancel"} onChange={() => setAction("cancel")} /> Cancel</label>
      </fieldset>
      {action === "reschedule" && (
        <>
          <Field id="when" name="when" label="New preferred date and time" type="datetime-local" required />
          <p className="text-sm text-steel">A reschedule is a request. Our team will contact you to confirm the new time.</p>
        </>
      )}
      {state === "error" && <p role="alert" className="text-red-700">{message}</p>}
      <div>
        <Button type="submit" variant="dark" disabled={state === "sending"}>{state === "sending" ? "Sending..." : action === "cancel" ? "Cancel booking" : "Request new time"}</Button>
      </div>
    </form>
  );
}
