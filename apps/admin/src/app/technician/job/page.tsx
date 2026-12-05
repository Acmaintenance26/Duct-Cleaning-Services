"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/api";
import { btn, btnGhost, ErrorNote, input, Title } from "@/components/Shell";

interface Item { label: string; done: boolean }
interface Job {
  id: string; reference: string; status: string; scheduledAt: string; durationMin: number; services: string[]; customer: { name: string; phone: string };
  address: string | null; area: string | null; mapsUrl: string; customerNotes: string | null;
  report: { checklist: Item[]; workNotes: string | null; signatureName: string | null; signedAt: string | null } | null;
  photos: { id: string; kind: "BEFORE" | "AFTER" }[];
}

function Thumb({ jobId, photoId }: { jobId: string; photoId: string }) {
  const { blob } = useAuth();
  const [src, setSrc] = useState("");
  useEffect(() => {
    let url = "";
    blob(`/tech/jobs/${jobId}/photos/${photoId}`).then((b) => { url = URL.createObjectURL(b); setSrc(url); }).catch(() => undefined);
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [blob, jobId, photoId]);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt="Job photo" className="h-24 w-24 rounded-lg object-cover" /> : <span className="grid h-24 w-24 place-items-center rounded-lg bg-mist text-xs">...</span>;
}

function JobView() {
  const id = useSearchParams().get("id") ?? "";
  const router = useRouter();
  const { call, upload } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [notes, setNotes] = useState("");
  const [sig, setSig] = useState("");

  const load = useCallback(() => {
    if (!id) return;
    call<Job>(`/tech/jobs/${id}`).then((j) => { setJob(j); setNotes(j.report?.workNotes ?? ""); setSig(j.report?.signatureName ?? ""); setErr(""); }).catch((e) => setErr(e.message));
  }, [call, id]);
  useEffect(load, [load]);

  async function act<T>(fn: () => Promise<T>) {
    setBusy(true);
    try { await fn(); setErr(""); load(); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }

  if (!job) return <><Title>Job</Title><ErrorNote message={err} />{!err && <p>Loading...</p>}</>;
  const active = job.status === "IN_PROGRESS";
  const done = job.status === "COMPLETED";
  const saveReport = (body: Record<string, unknown>) => act(() => call(`/tech/jobs/${id}/report`, { method: "PUT", body: JSON.stringify(body) }));
  const onFile = (kind: "BEFORE" | "AFTER") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const fd = new FormData();
    fd.append("file", f);
    act(() => upload(`/tech/jobs/${id}/photos?kind=${kind}`, fd));
    e.target.value = "";
  };

  return (
    <>
      <Title action={<button className={btnGhost} onClick={() => router.push("/technician")}>Back</button>}>{job.reference}</Title>
      <ErrorNote message={err} />
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-mist bg-white p-4" aria-label="Job details">
          <p className="text-xs uppercase tracking-wide text-steel">{job.status.replace("_", " ")}</p>
          <p className="mt-1 text-lg font-medium">{job.services.join(", ")}</p>
          <p>{new Date(job.scheduledAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" })} · about {job.durationMin / 60} h</p>
          <p className="mt-3">{job.customer.name} · <a className="text-steel underline" href={`tel:${job.customer.phone}`}>{job.customer.phone}</a></p>
          <p className="text-sm">{[job.address, job.area].filter(Boolean).join(", ") || "No address given"}</p>
          <a className={btn + " mt-3 inline-block"} href={job.mapsUrl} target="_blank" rel="noopener noreferrer">Navigate</a>
          {job.customerNotes && <p className="mt-3 rounded-lg bg-mist p-3 text-sm">Customer notes: {job.customerNotes}</p>}
          {(job.status === "CONFIRMED" || job.status === "ASSIGNED") && (
            <button className={btn + " mt-4 block"} disabled={busy} onClick={() => act(() => call(`/tech/jobs/${id}/start`, { method: "POST" }))}>Start job</button>
          )}
        </section>

        {job.report && (
          <section className="rounded-xl border border-mist bg-white p-4" aria-label="Checklist">
            <h2 className="font-semibold">Checklist</h2>
            <ul className="mt-2 grid gap-1">
              {job.report.checklist.map((c) => (
                <li key={c.label}>
                  <label className="flex min-h-11 items-center gap-3">
                    <input type="checkbox" checked={c.done} disabled={!active || busy} onChange={(e) => saveReport({ checklist: [{ label: c.label, done: e.target.checked }] })} className="h-5 w-5" />
                    {c.label}
                  </label>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {job.report && (
        <>
          <section className="mt-5 rounded-xl border border-mist bg-white p-4" aria-label="Photos">
            <h2 className="font-semibold">Photos</h2>
            {(["BEFORE", "AFTER"] as const).map((k) => (
              <div key={k} className="mt-3">
                <p className="text-sm font-medium">{k === "BEFORE" ? "Before service" : "After service"}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {job.photos.filter((p) => p.kind === k).map((p) => <Thumb key={p.id} jobId={id} photoId={p.id} />)}
                </div>
                {active && (
                  <label className="mt-2 block text-sm">
                    <span className="sr-only">Add {k.toLowerCase()} photo</span>
                    <input type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={onFile(k)} disabled={busy} />
                  </label>
                )}
              </div>
            ))}
          </section>

          <section className="mt-5 rounded-xl border border-mist bg-white p-4" aria-label="Notes and sign-off">
            <label htmlFor="notes" className="font-semibold">Work notes</label>
            <textarea id="notes" className={input + " mt-2"} rows={3} value={notes} disabled={!active} onChange={(e) => setNotes(e.target.value)} />
            <label htmlFor="sig" className="mt-3 block font-semibold">Customer name (sign-off, if the customer agrees)</label>
            <input id="sig" className={input + " mt-2"} value={sig} disabled={!active} onChange={(e) => setSig(e.target.value)} />
            {active && (
              <div className="mt-3 flex flex-wrap gap-2">
                <button className={btnGhost} disabled={busy} onClick={() => saveReport({ workNotes: notes, ...(sig.trim().length >= 2 ? { signatureName: sig.trim() } : {}) })}>Save notes</button>
                <button className={btn} disabled={busy} onClick={() => act(async () => { await call(`/tech/jobs/${id}/report`, { method: "PUT", body: JSON.stringify({ workNotes: notes, ...(sig.trim().length >= 2 ? { signatureName: sig.trim() } : {}) }) }); await call(`/tech/jobs/${id}/complete`, { method: "POST" }); })}>Complete job</button>
              </div>
            )}
            {done && <p className="mt-3 text-emerald-700">Job completed. The customer can see the report in their account.</p>}
          </section>
        </>
      )}
    </>
  );
}

export default function Page() {
  return <Suspense fallback={<p>Loading...</p>}><JobView /></Suspense>;
}
