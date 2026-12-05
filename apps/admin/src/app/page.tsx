"use client";

import { useFetch } from "@/lib/api";
import { ErrorNote, Title } from "@/components/Shell";

interface Dash { totals: Record<string, number>; revenue: null; popularServices: { serviceId: string; _count: { serviceId: number } }[]; recentActivity: { id: string; action: string; entity: string; createdAt: string }[] }

const LABELS: Record<string, string> = { total: "Total bookings", pending: "Pending", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled", newEnquiries: "New enquiries", pendingQuotes: "Pending quotations" };

export default function Dashboard() {
  const { data, error, loading } = useFetch<Dash>("/admin/dashboard");
  return (
    <>
      <Title>Dashboard</Title>
      <ErrorNote message={error} />
      {loading && <p>Loading...</p>}
      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(data.totals).map(([k, v]) => (
              <div key={k} className="rounded-xl border border-mist bg-white p-5">
                <p className="text-sm text-steel">{LABELS[k] ?? k}</p>
                <p className="mt-1 text-3xl font-semibold">{v}</p>
              </div>
            ))}
            <div className="rounded-xl border border-mist bg-white p-5">
              <p className="text-sm text-steel">Monthly revenue</p>
              <p className="mt-1 text-sm">Not shown: no payment data is recorded yet.</p>
            </div>
          </div>
          <h2 className="mb-3 mt-8 text-lg font-semibold">Recent activity</h2>
          <ul className="space-y-1 text-sm">
            {data.recentActivity.length === 0 && <li className="text-steel">No activity yet.</li>}
            {data.recentActivity.map((a) => (
              <li key={a.id}>{new Date(a.createdAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" })} - {a.action} ({a.entity})</li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
