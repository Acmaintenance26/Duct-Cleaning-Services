"use client";

import { ENQUIRY_STATUSES } from "@duct/shared-types";
import { useAuth, useFetch } from "@/lib/api";
import { ErrorNote, input, Table, Title } from "@/components/Shell";
import { useState } from "react";

interface Enquiry { id: string; name: string; phone: string; email: string | null; message: string | null; status: string; source: string | null; createdAt: string; service: { name: string } | null }

export default function Enquiries() {
  const { call } = useAuth();
  const { data, error, reload } = useFetch<{ data: Enquiry[] }>("/admin/enquiries?limit=50");
  const [err, setErr] = useState("");
  async function setStatus(id: string, status: string) {
    try { await call(`/admin/enquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }); setErr(""); reload(); } catch (e) { setErr((e as Error).message); }
  }
  return (
    <>
      <Title>Enquiries</Title>
      <ErrorNote message={error || err} />
      <Table
        head={["Received", "Name", "Contact", "Service", "Message", "Status"]}
        rows={(data?.data ?? []).map((e) => [
          new Date(e.createdAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" }),
          e.name,
          <div key="c"><a className="underline" href={`tel:${e.phone}`}>{e.phone}</a><p className="text-xs">{e.email}</p></div>,
          e.service?.name ?? "-",
          e.message ?? "",
          <select key="s" aria-label={`Status for ${e.name}`} value={e.status} onChange={(ev) => setStatus(e.id, ev.target.value)} className={input}>{ENQUIRY_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>,
        ])}
        empty="No enquiries yet."
      />
    </>
  );
}
