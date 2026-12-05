"use client";

import { useState, type FormEvent } from "react";
import { PRICING_METHODS, PROPERTY_TYPES } from "@duct/shared-types";
import { useAuth, useFetch } from "@/lib/api";
import { btn, btnGhost, ErrorNote, input, Table, Title } from "@/components/Shell";

interface Rule { id: string; serviceId: string; propertyType: string | null; method: string; unitPriceAed: string; minimumAed: string | null; isAddOn: boolean; label: string | null; isActive: boolean; service: { name: string } }

export default function Pricing() {
  const { call } = useAuth();
  const rules = useFetch<Rule[]>("/admin/pricing");
  const services = useFetch<{ id: string; name: string }[]>("/admin/services");
  const [err, setErr] = useState("");

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      serviceId: String(f.get("serviceId")), propertyType: String(f.get("propertyType")) || null, method: String(f.get("method")),
      unitPriceAed: Number(f.get("unitPriceAed")), minimumAed: f.get("minimumAed") ? Number(f.get("minimumAed")) : null,
      isAddOn: f.get("isAddOn") === "on", label: String(f.get("label")) || undefined, isActive: true,
    };
    try { await call("/admin/pricing", { method: "POST", body: JSON.stringify(body) }); (e.target as HTMLFormElement).reset(); setErr(""); rules.reload(); } catch (er) { setErr((er as Error).message); }
  }
  async function toggle(r: Rule) {
    try { await call(`/admin/pricing/${r.id}`, { method: "PATCH", body: JSON.stringify({ isActive: !r.isActive }) }); rules.reload(); } catch (er) { setErr((er as Error).message); }
  }

  return (
    <>
      <Title>Pricing rules</Title>
      <p className="mb-4 max-w-2xl text-sm text-steel">The website estimator only shows a price when an active rule matches. With no rules it shows &quot;Request a customised quotation.&quot; Enter only prices you will honour.</p>
      <ErrorNote message={rules.error || err} />
      <form onSubmit={add} className="mb-6 grid gap-3 rounded-xl border border-mist bg-white p-5 md:grid-cols-3" aria-label="Add pricing rule">
        <div><label htmlFor="serviceId" className="text-sm">Service</label><select id="serviceId" name="serviceId" required className={input}>{(services.data ?? []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <div><label htmlFor="propertyType" className="text-sm">Property type</label><select id="propertyType" name="propertyType" className={input}><option value="">Any</option>{PROPERTY_TYPES.map((p) => <option key={p}>{p}</option>)}</select></div>
        <div><label htmlFor="method" className="text-sm">Method</label><select id="method" name="method" className={input}>{PRICING_METHODS.map((m) => <option key={m}>{m}</option>)}</select></div>
        <div><label htmlFor="unitPriceAed" className="text-sm">Unit price (AED)</label><input id="unitPriceAed" name="unitPriceAed" type="number" step="0.01" min={0} required className={input} /></div>
        <div><label htmlFor="minimumAed" className="text-sm">Minimum (AED, optional)</label><input id="minimumAed" name="minimumAed" type="number" step="0.01" min={0} className={input} /></div>
        <div><label htmlFor="label" className="text-sm">Label</label><input id="label" name="label" className={input} /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="isAddOn" /> Add-on</label>
        <div className="md:col-span-2"><button className={btn}>Add rule</button></div>
      </form>
      <Table
        head={["Service", "Property", "Method", "Unit AED", "Min AED", "Add-on", "Status"]}
        rows={(rules.data ?? []).map((r) => [r.service.name, r.propertyType ?? "Any", r.method, r.unitPriceAed, r.minimumAed ?? "-", r.isAddOn ? "Yes" : "No", <button key="t" className={btnGhost} onClick={() => toggle(r)} aria-pressed={r.isActive}>{r.isActive ? "Active" : "Disabled"}</button>])}
        empty="No pricing rules. The website shows 'Request a customised quotation'."
      />
    </>
  );
}
