"use client";

import { useState, type FormEvent } from "react";
import { contactSchema } from "@duct/validation";
import { api, ApiError } from "@/lib/api";
import { Button, Field, TextArea } from "./ui";

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const payload = {
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? "") || undefined,
      phone: String(f.get("phone") ?? "") || undefined,
      message: String(f.get("message") ?? ""),
    };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await api.contact(payload);
      setStatus("done");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") return <p role="status" className="rounded-2xl border border-emerald bg-white p-6">Thank you. Your message has been received.</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-label="Contact form">
      <Field id="c-name" name="name" label="Your name" error={errors.name} required />
      <Field id="c-phone" name="phone" label="Phone (optional)" type="tel" error={errors.phone} />
      <Field id="c-email" name="email" label="Email (optional)" type="email" error={errors.email} />
      <TextArea id="c-msg" name="message" label="How can we help?" required />
      {errors.message && <p className="text-sm text-red-700">{errors.message}</p>}
      {status === "error" && <p role="alert" className="text-red-700">{error}</p>}
      <div><Button type="submit" variant="dark" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message"}</Button></div>
    </form>
  );
}
