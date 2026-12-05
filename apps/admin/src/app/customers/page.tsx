"use client";

import { useState } from "react";
import { useFetch } from "@/lib/api";
import { btnGhost, ErrorNote, input, Table, Title } from "@/components/Shell";

interface Customer { id: string; name: string; phone: string; email: string | null; createdAt: string }

export default function Customers() {
  const [s, setS] = useState("");
  const [q, setQ] = useState("");
  const { data, error } = useFetch<{ data: Customer[] }>(`/admin/customers?limit=50${q ? `&search=${encodeURIComponent(q)}` : ""}`);
  return (
    <>
      <Title>Customers</Title>
      <form className="mb-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); setQ(s); }}>
        <input aria-label="Search customers" placeholder="Name or phone" value={s} onChange={(e) => setS(e.target.value)} className={input + " max-w-xs"} />
        <button className={btnGhost}>Search</button>
      </form>
      <ErrorNote message={error} />
      <Table head={["Name", "Phone", "Email", "Since"]} rows={(data?.data ?? []).map((c) => [c.name, c.phone, c.email ?? "-", new Date(c.createdAt).toLocaleDateString("en-AE", { timeZone: "Asia/Dubai" })])} empty="No customers yet." />
    </>
  );
}
