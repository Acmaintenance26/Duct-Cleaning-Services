"use client";

import { useState } from "react";
import { BOOKING_STATUSES } from "@duct/shared-types";
import { useAuth, useFetch } from "@/lib/api";
import { btn, btnGhost, ErrorNote, input, Table, Title } from "@/components/Shell";

interface Booking {
  id: string; reference: string; status: string; scheduledAt: string; propertyType: string; internalNotes: string | null; customerNotes: string | null; technicianId: string | null;
  customer: { name: string; phone: string; email: string | null };
  items: { id: string; service: { name: string } }[];
}

export default function Bookings() {
  const { call, me } = useAuth();
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const path = `/admin/bookings?limit=50${status ? `&status=${status}` : ""}${q ? `&search=${encodeURIComponent(q)}` : ""}`;
  const { data, error, reload } = useFetch<{ data: Booking[]; meta: { total: number } }>(path);
  const techs = useFetch<{ id: string; name: string }[]>(me && me.role !== "TECHNICIAN" ? "/admin/technicians" : null);
  const [err, setErr] = useState("");

  async function patch(id: string, body: Record<string, unknown>) {
    try { await call(`/admin/bookings/${id}`, { method: "PATCH", body: JSON.stringify(body) }); setErr(""); reload(); } catch (e) { setErr((e as Error).message); }
  }

  return (
    <>
      <Title>Bookings</Title>
      <form className="mb-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setQ(search); }}>
        <input aria-label="Search" placeholder="Search reference, name or phone" value={search} onChange={(e) => setSearch(e.target.value)} className={input + " max-w-xs"} />
        <select aria-label="Status filter" value={status} onChange={(e) => setStatus(e.target.value)} className={input + " max-w-[180px]"}>
          <option value="">All statuses</option>
          {BOOKING_STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className={btnGhost}>Search</button>
      </form>
      <ErrorNote message={error || err} />
      <Table
        head={["Reference", "Customer", "Service", "When (Dubai)", "Status", "Technician", "Notes"]}
        rows={(data?.data ?? []).map((b) => [
          b.reference,
          <div key="c"><p>{b.customer.name}</p><a className="text-steel underline" href={`tel:${b.customer.phone}`}>{b.customer.phone}</a></div>,
          b.items.map((i) => i.service.name).join(", "),
          new Date(b.scheduledAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" }),
          <select key="s" aria-label={`Status for ${b.reference}`} value={b.status} onChange={(e) => patch(b.id, { status: e.target.value })} className={input}>{BOOKING_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>,
          me?.role === "TECHNICIAN" ? "-" : (
            <select key="t" aria-label={`Technician for ${b.reference}`} value={b.technicianId ?? ""} onChange={(e) => patch(b.id, { technicianId: e.target.value || null })} className={input}>
              <option value="">Unassigned</option>
              {(techs.data ?? []).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          ),
          <Notes key="n" initial={b.internalNotes ?? ""} onSave={(v) => patch(b.id, { internalNotes: v })} customer={b.customerNotes} />,
        ])}
        empty="No bookings match."
      />
    </>
  );
}

function Notes({ initial, onSave, customer }: { initial: string; onSave: (v: string) => void; customer: string | null }) {
  const [v, setV] = useState(initial);
  return (
    <div className="min-w-[200px]">
      {customer && <p className="mb-1 text-xs text-steel">Customer: {customer}</p>}
      <textarea aria-label="Internal notes" value={v} onChange={(e) => setV(e.target.value)} className={input} rows={2} />
      <button className={btn + " mt-1"} onClick={() => onSave(v)} disabled={v === initial}>Save note</button>
    </div>
  );
}
