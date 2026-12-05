"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { portalFetch, PortalError, setPortalToken } from "@/lib/portal";
import { Button, Field } from "./ui";

interface Account { id: string; email: string; name: string }
interface Me extends Account { linked: boolean; phone: string | null }
interface PBooking { reference: string; status: string; scheduledAt: string; propertyType: string; location: string | null; services: string[]; technician: string | null; isConfirmed: boolean }
interface PQuote { id: string; status: string; totalAed: string | null; estimateAed: string | null; isConfirmed: boolean; createdAt: string }

const STATUS_TEXT: Record<string, string> = {
  PENDING: "Request received, awaiting our confirmation",
  CONFIRMED: "Confirmed",
  ASSIGNED: "Confirmed, technician assigned",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export function PortalApp() {
  const [phase, setPhase] = useState<"loading" | "out" | "in">("loading");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const [bookings, setBookings] = useState<PBooking[]>([]);
  const [quotes, setQuotes] = useState<PQuote[]>([]);
  const [linkMsg, setLinkMsg] = useState("");

  const loadData = useCallback(async () => {
    const [m, b, q] = await Promise.all([portalFetch<Me>("/me"), portalFetch<PBooking[]>("/bookings"), portalFetch<PQuote[]>("/quotations")]);
    setMe(m);
    setBookings(b);
    setQuotes(q);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const r = await portalFetch<{ accessToken: string }>("/auth/refresh", { method: "POST" });
        setPortalToken(r.accessToken);
        await loadData();
        setPhase("in");
      } catch {
        setPhase("out");
      }
    })();
  }, [loadData]);

  async function auth(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setErr("");
    try {
      const body = mode === "register" ? { name: f.get("name"), email: f.get("email"), password: f.get("password") } : { email: f.get("email"), password: f.get("password") };
      const r = await portalFetch<{ accessToken: string }>(`/auth/${mode}`, { method: "POST", body: JSON.stringify(body) });
      setPortalToken(r.accessToken);
      await loadData();
      setPhase("in");
    } catch (e2) {
      setErr(e2 instanceof PortalError ? (e2.status === 400 ? "Check your details. The password needs at least 12 characters." : e2.message) : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function link(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLinkMsg("");
    try {
      await portalFetch("/link-booking", { method: "POST", body: JSON.stringify({ reference: f.get("reference"), phone: f.get("phone") }) });
      await loadData();
      setLinkMsg("Booking linked.");
    } catch (e2) {
      setLinkMsg(e2 instanceof PortalError ? e2.message : "Something went wrong.");
    }
  }

  async function signOut() {
    await portalFetch("/auth/logout", { method: "POST" }).catch(() => {});
    setPortalToken(null);
    setMe(null);
    setBookings([]);
    setQuotes([]);
    setPhase("out");
  }

  if (phase === "loading") return <p role="status">Loading...</p>;

  if (phase === "out") {
    return (
      <div className="max-w-md">
        <div className="mb-4 flex gap-2">
          {(["login", "register"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setErr(""); }} className={`min-h-11 rounded-full border px-4 text-sm ${mode === m ? "border-obsidian bg-obsidian text-white" : "border-steel/40"}`}>
              {m === "login" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>
        <form onSubmit={auth} className="grid gap-4" aria-label={mode === "login" ? "Sign in" : "Create account"}>
          {mode === "register" && <Field id="name" name="name" label="Full name" autoComplete="name" required />}
          <Field id="email" name="email" label="Email" type="email" autoComplete="email" required />
          <Field id="password" name="password" label={mode === "register" ? "Password (12+ characters)" : "Password"} type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} required />
          {err && <p role="alert" className="text-red-700">{err}</p>}
          <div><Button type="submit" variant="dark" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</Button></div>
        </form>
      </div>
    );
  }

  return (
    <div className="grid gap-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p>Signed in as <strong>{me?.name}</strong> ({me?.email})</p>
        <Button variant="ghost" onClick={signOut}>Sign out</Button>
      </div>

      {!me?.linked && (
        <section aria-labelledby="link-h" className="rounded-2xl border border-steel/30 bg-white p-6">
          <h2 id="link-h" className="text-2xl">Link your bookings</h2>
          <p className="mt-2 max-w-2xl text-steel">To protect your privacy, we only show bookings after you prove they are yours. Enter a booking reference and the phone number you booked with.</p>
          <form onSubmit={link} className="mt-4 grid max-w-2xl gap-4 sm:grid-cols-2" aria-label="Link booking">
            <Field id="reference" name="reference" label="Booking reference" required />
            <Field id="phone" name="phone" label="Phone used for the booking" type="tel" required />
            <div className="sm:col-span-2"><Button type="submit" variant="dark">Link booking</Button></div>
          </form>
          {linkMsg && <p role="status" className="mt-3">{linkMsg}</p>}
        </section>
      )}

      <section aria-labelledby="bk-h">
        <h2 id="bk-h" className="text-2xl">Your bookings</h2>
        {bookings.length === 0 ? (
          <p className="mt-3 text-steel">No bookings to show yet. <Link className="underline" href="/booking">Request an inspection</Link>.</p>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {bookings.map((b) => (
              <li key={b.reference} className="rounded-2xl border border-steel/30 bg-white p-5">
                <p className="font-display text-xl">{b.reference}</p>
                <p className="mt-1 text-sm">{b.services.join(", ")}</p>
                <p className="mt-1 text-sm">{new Date(b.scheduledAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" })} (Dubai time)</p>
                <p className="mt-2 text-sm"><strong>{STATUS_TEXT[b.status] ?? b.status}</strong>{b.technician ? `, technician: ${b.technician}` : ""}</p>
                {!b.isConfirmed && b.status !== "CANCELLED" && <p className="mt-1 text-xs text-steel">This is a request until we confirm it.</p>}
                {b.status === "COMPLETED" && <Link href={`/account/report?ref=${encodeURIComponent(b.reference)}`} className="mt-3 inline-flex min-h-11 items-center underline">View service report</Link>}
                {b.status !== "CANCELLED" && b.status !== "COMPLETED" && b.status !== "IN_PROGRESS" && (
                  <Link href="/booking/manage" className="mt-3 inline-flex min-h-11 items-center underline">Reschedule or cancel</Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="q-h">
        <h2 id="q-h" className="text-2xl">Your quotations</h2>
        {quotes.length === 0 ? (
          <p className="mt-3 text-steel">No quotations yet.</p>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {quotes.map((q) => (
              <li key={q.id} className="rounded-2xl border border-steel/30 bg-white p-5">
                <p className="text-sm">{new Date(q.createdAt).toLocaleDateString("en-AE")} · {q.status}</p>
                <p className="mt-1 text-lg">{q.isConfirmed ? `AED ${q.totalAed}` : q.estimateAed ? `Estimate: AED ${q.estimateAed} (not a confirmed quotation)` : "Awaiting our quotation"}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
