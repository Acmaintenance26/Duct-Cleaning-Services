"use client";

import Link from "next/link";
import { useState } from "react";
import { useFetch } from "@/lib/api";
import { ErrorNote, input, Title } from "@/components/Shell";

interface Job { id: string; reference: string; status: string; scheduledAt: string; durationMin: number; services: string[]; customer: { name: string; phone: string }; area: string | null; address: string | null }

const today = () => new Date(Date.now() + 4 * 3600_000).toISOString().slice(0, 10);

export default function Page() {
  const [date, setDate] = useState(today());
  const { data, error, loading } = useFetch<{ date: string; jobs: Job[] }>(`/tech/jobs?date=${date}`);
  return (
    <>
      <Title>My jobs</Title>
      <div className="mb-4 flex items-center gap-3">
        <label htmlFor="d" className="text-sm font-medium">Date</label>
        <input id="d" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input + " max-w-[200px]"} />
      </div>
      <ErrorNote message={error} />
      {loading && <p>Loading...</p>}
      {data && data.jobs.length === 0 && <p className="rounded-xl border border-mist bg-white p-6 text-steel">No jobs assigned for this day.</p>}
      <ul className="grid gap-3">
        {data?.jobs.map((j) => (
          <li key={j.id}>
            <Link href={`/technician/job?id=${j.id}`} className="block rounded-xl border border-mist bg-white p-4 hover:border-arctic">
              <p className="flex justify-between gap-3">
                <strong>{new Date(j.scheduledAt).toLocaleTimeString("en-AE", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit" })}</strong>
                <span className="text-xs uppercase tracking-wide text-steel">{j.status.replace("_", " ")}</span>
              </p>
              <p className="mt-1">{j.customer.name} · {j.services.join(", ")}</p>
              <p className="text-sm text-steel">{[j.address, j.area].filter(Boolean).join(", ") || "No address given"} · {j.reference}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
