"use client";

import { useState, type FormEvent } from "react";
import { useAuth, useFetch } from "@/lib/api";
import { btn, btnGhost, ErrorNote, input, Table, Title } from "@/components/Shell";

interface Service { id: string; slug: string; name: string; summary: string; description: string; isActive: boolean; seoTitle: string | null; seoDescription: string | null; scene3d: string | null; sortOrder: number }

const SCENES = ["", "hvac-system", "dirty-vs-clean", "process", "residential", "commercial", "equipment"];

export default function Services() {
  const { call } = useAuth();
  const { data, error, reload } = useFetch<Service[]>("/admin/services");
  const [edit, setEdit] = useState<Service | "new" | null>(null);
  const [err, setErr] = useState("");

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      slug: String(f.get("slug")), name: String(f.get("name")), summary: String(f.get("summary")), description: String(f.get("description")),
      scene3d: String(f.get("scene3d")) || null, seoTitle: String(f.get("seoTitle")) || undefined, seoDescription: String(f.get("seoDescription")) || undefined,
      isActive: f.get("isActive") === "on", sortOrder: Number(f.get("sortOrder") || 0),
    };
    try {
      if (edit === "new") await call("/admin/services", { method: "POST", body: JSON.stringify(body) });
      else if (edit) await call(`/admin/services/${edit.id}`, { method: "PATCH", body: JSON.stringify(body) });
      setEdit(null); setErr(""); reload();
    } catch (er) { setErr((er as Error).message); }
  }

  async function toggle(s: Service) {
    try { await call(`/admin/services/${s.id}`, { method: "PATCH", body: JSON.stringify({ isActive: !s.isActive }) }); reload(); } catch (e) { setErr((e as Error).message); }
  }

  const cur = edit && edit !== "new" ? edit : null;
  return (
    <>
      <Title action={<button className={btn} onClick={() => setEdit("new")}>Add service</button>}>Services</Title>
      <ErrorNote message={error || err} />
      {edit && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-xl border border-mist bg-white p-5 md:grid-cols-2" aria-label="Service form">
          <div><label htmlFor="name" className="text-sm">Name</label><input id="name" name="name" defaultValue={cur?.name} required className={input} /></div>
          <div><label htmlFor="slug" className="text-sm">URL slug</label><input id="slug" name="slug" defaultValue={cur?.slug} pattern="[a-z0-9-]+" required className={input} /></div>
          <div className="md:col-span-2"><label htmlFor="summary" className="text-sm">Short summary</label><input id="summary" name="summary" defaultValue={cur?.summary} required className={input} /></div>
          <div className="md:col-span-2"><label htmlFor="description" className="text-sm">Description</label><textarea id="description" name="description" defaultValue={cur?.description} rows={4} required className={input} /></div>
          <div><label htmlFor="seoTitle" className="text-sm">SEO title (max 70)</label><input id="seoTitle" name="seoTitle" defaultValue={cur?.seoTitle ?? ""} maxLength={70} className={input} /></div>
          <div><label htmlFor="seoDescription" className="text-sm">SEO description (max 170)</label><input id="seoDescription" name="seoDescription" defaultValue={cur?.seoDescription ?? ""} maxLength={170} className={input} /></div>
          <div><label htmlFor="scene3d" className="text-sm">3D preview</label><select id="scene3d" name="scene3d" defaultValue={cur?.scene3d ?? ""} className={input}>{SCENES.map((s) => <option key={s} value={s}>{s || "None"}</option>)}</select></div>
          <div><label htmlFor="sortOrder" className="text-sm">Sort order</label><input id="sortOrder" name="sortOrder" type="number" defaultValue={cur?.sortOrder ?? 0} className={input} /></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="isActive" defaultChecked={cur?.isActive ?? true} /> Active (visible on website)</label>
          <div className="flex gap-2 md:col-span-2"><button className={btn}>Save</button><button type="button" className={btnGhost} onClick={() => setEdit(null)}>Cancel</button></div>
        </form>
      )}
      <Table
        head={["Name", "Slug", "Active", ""]}
        rows={(data ?? []).map((s) => [s.name, s.slug, <button key="a" className={btnGhost} onClick={() => toggle(s)} aria-pressed={s.isActive}>{s.isActive ? "Active" : "Hidden"}</button>, <button key="e" className={btnGhost} onClick={() => setEdit(s)}>Edit</button>])}
      />
    </>
  );
}
