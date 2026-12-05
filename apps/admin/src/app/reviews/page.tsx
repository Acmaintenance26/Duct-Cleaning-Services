"use client";

import { useState } from "react";
import { useAuth, useFetch } from "@/lib/api";
import { btnGhost, ErrorNote, Table, Title } from "@/components/Shell";

interface Review { id: string; authorName: string; rating: number; body: string; source: string; verified: boolean; isApproved: boolean }

export default function Reviews() {
  const { call } = useAuth();
  const { data, error, reload } = useFetch<Review[]>("/admin/reviews");
  const [err, setErr] = useState("");
  async function set(r: Review, body: Record<string, boolean>) {
    try { await call(`/admin/reviews/${r.id}`, { method: "PATCH", body: JSON.stringify({ isApproved: r.isApproved, ...body }) }); reload(); } catch (e) { setErr((e as Error).message); }
  }
  return (
    <>
      <Title>Reviews</Title>
      <p className="mb-4 text-sm text-steel">Only approved reviews appear on the website. Mark a review verified only if you can confirm it is from a real customer.</p>
      <ErrorNote message={error || err} />
      <Table
        head={["Author", "Rating", "Review", "Source", "Verified", "Public"]}
        rows={(data ?? []).map((r) => [r.authorName, `${r.rating}/5`, r.body, r.source, <button key="v" className={btnGhost} aria-pressed={r.verified} onClick={() => set(r, { verified: !r.verified })}>{r.verified ? "Verified" : "Unverified"}</button>, <button key="a" className={btnGhost} aria-pressed={r.isApproved} onClick={() => set(r, { isApproved: !r.isApproved })}>{r.isApproved ? "Approved" : "Hidden"}</button>])}
        empty="No reviews yet."
      />
    </>
  );
}
