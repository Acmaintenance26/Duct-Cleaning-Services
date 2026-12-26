"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS, whatsappLink } from "@duct/shared-config";
import { Button, Field, TextArea } from "./ui";

export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (!name || !message) return setError("Please enter your name and a message.");
    setError("");
    const text = `Name: ${name}\n${message}`;
    if ((e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") {
      window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Website message")}&body=${encodeURIComponent(text)}`;
    } else window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-label="Contact form">
      <Field id="c-name" name="name" label="Your name" required />
      <TextArea id="c-msg" name="message" label="How can we help?" required />
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="whatsapp">Send on WhatsApp</Button>
        <Button type="submit" value="email" variant="ghost">Send by email</Button>
      </div>
    </form>
  );
}
