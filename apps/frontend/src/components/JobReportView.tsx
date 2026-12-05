"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ensureSession, portalBlob, portalFetch, PortalError } from "@/lib/portal";

interface Report {
  reference: string; services: string[]; scheduledAt: string; area: string | null; technician: string | null; startedAt: string | null; completedAt: string | null;
  checklist: { label: string; done: boolean }[]; workNotes: string | null; signedBy: string | null; signedAt: string | null; photos: { id: string; kind: "BEFORE" | "AFTER" }[];
}

function Photo({ id }: { id: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let url = "";
    portalBlob(`/photos/${id}`).then((b) => { url = URL.createObjectURL(b); setSrc(url); }).catch(() => undefined);
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [id]);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt="Service photograph" className="h-40 w-40 rounded-lg object-cover" /> : <span className="grid h-40 w-40 place-items-center rounded-lg bg-mist text-sm">Loading...</span>;
}

function View() {
  const ref = useSearchParams().get("ref") ?? "";
  const [r, setR] = useState<Report | null>(null);
  const [state, setState] = useState<"loading" | "out" | "missing" | "ok">("loading");

  useEffect(() => {
    (async () => {
      if (!(await ensureSession())) return setState("out");
      try {
        setR(await portalFetch<Report>(`/bookings/${encodeURIComponent(ref)}/report`));
        setState("ok");
      } catch (e) {
        setState(e instanceof PortalError && e.status === 401 ? "out" : "missing");
      }
    })();
  }, [ref]);

  if (state === "loading") return <p role="status">Loading...</p>;
  if (state === "out") return <p>Please <Link className="underline" href="/account">sign in</Link> to view this report.</p>;
  if (state === "missing" || !r) return <p>No completed report was found for this booking.</p>;
  const fmt = (d: string | null) => (d ? new Date(d).toLocaleString("en-AE", { timeZone: "Asia/Dubai" }) : "-");
  return (
    <article className="max-w-3xl">
      <h2 className="text-3xl">Service report {r.reference}</h2>
      <dl className="mt-4 grid gap-1 text-sm sm:grid-cols-2">
        <div><dt className="inline font-medium">Service: </dt><dd className="inline">{r.services.join(", ")}</dd></div>
        <div><dt className="inline font-medium">Area: </dt><dd className="inline">{r.area ?? "-"}</dd></div>
        <div><dt className="inline font-medium">Technician: </dt><dd className="inline">{r.technician ?? "-"}</dd></div>
        <div><dt className="inline font-medium">Completed: </dt><dd className="inline">{fmt(r.completedAt)} (Dubai time)</dd></div>
      </dl>
      <h3 className="mt-6 text-xl">Checklist</h3>
      <ul className="mt-2 grid gap-1">
        {r.checklist.map((c) => <li key={c.label}>{c.done ? "✔" : "✗"} {c.label}</li>)}
      </ul>
      {r.workNotes && (<><h3 className="mt-6 text-xl">Technician notes</h3><p className="mt-2 whitespace-pre-wrap">{r.workNotes}</p></>)}
      {(["BEFORE", "AFTER"] as const).map((k) => (
        <div key={k} className="mt-6">
          <h3 className="text-xl">{k === "BEFORE" ? "Before service" : "After service"}</h3>
          <div className="mt-2 flex flex-wrap gap-3">{r.photos.filter((p) => p.kind === k).map((p) => <Photo key={p.id} id={p.id} />)}</div>
        </div>
      ))}
      {r.signedBy && <p className="mt-6 text-sm">Signed off by {r.signedBy} on {fmt(r.signedAt)}.</p>}
      <p className="mt-6 text-xs text-steel">This report records the work done on this visit. It is not a warranty or a guarantee of results.</p>
      <button type="button" onClick={() => window.print()} className="mt-4 min-h-11 rounded-full border border-obsidian px-5 text-sm print:hidden">Print or save as PDF</button>
    </article>
  );
}

export function JobReportView() {
  return <Suspense fallback={<p>Loading...</p>}><View /></Suspense>;
}
