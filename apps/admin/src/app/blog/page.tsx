"use client";

import { useState, type FormEvent } from "react";
import { useAuth, useFetch } from "@/lib/api";
import { btn, btnGhost, ErrorNote, input, Table, Title } from "@/components/Shell";

interface Post { id: string; slug: string; title: string; excerpt: string | null; body: string; status: string; seoTitle: string | null; seoDescription: string | null }

export default function Blog() {
  const { call } = useAuth();
  const { data, error, reload } = useFetch<Post[]>("/admin/blog");
  const [edit, setEdit] = useState<Post | "new" | null>(null);
  const [err, setErr] = useState("");
  const cur = edit && edit !== "new" ? edit : null;

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = { slug: String(f.get("slug")), title: String(f.get("title")), excerpt: String(f.get("excerpt")) || undefined, body: String(f.get("body")), status: String(f.get("status")), seoTitle: String(f.get("seoTitle")) || undefined, seoDescription: String(f.get("seoDescription")) || undefined };
    try {
      if (edit === "new") await call("/admin/blog", { method: "POST", body: JSON.stringify(body) });
      else if (cur) await call(`/admin/blog/${cur.id}`, { method: "PATCH", body: JSON.stringify(body) });
      setEdit(null); setErr(""); reload();
    } catch (er) { setErr((er as Error).message); }
  }
  async function del(p: Post) {
    if (!confirm(`Delete "${p.title}" permanently?`)) return;
    try { await call(`/admin/blog/${p.id}`, { method: "DELETE" }); reload(); } catch (er) { setErr((er as Error).message); }
  }

  return (
    <>
      <Title action={<button className={btn} onClick={() => setEdit("new")}>New article</button>}>Blog</Title>
      <ErrorNote message={error || err} />
      {edit && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-xl border border-mist bg-white p-5" aria-label="Article form">
          <div className="grid gap-3 md:grid-cols-2">
            <div><label htmlFor="title" className="text-sm">Title</label><input id="title" name="title" defaultValue={cur?.title} required className={input} /></div>
            <div><label htmlFor="slug" className="text-sm">URL slug</label><input id="slug" name="slug" defaultValue={cur?.slug} pattern="[a-z0-9-]+" required className={input} /></div>
          </div>
          <div><label htmlFor="excerpt" className="text-sm">Excerpt</label><input id="excerpt" name="excerpt" defaultValue={cur?.excerpt ?? ""} className={input} /></div>
          <div><label htmlFor="body" className="text-sm">Body (separate paragraphs with a blank line; start a line with ## for a heading)</label><textarea id="body" name="body" defaultValue={cur?.body} rows={10} required className={input} /></div>
          <div className="grid gap-3 md:grid-cols-3">
            <div><label htmlFor="seoTitle" className="text-sm">SEO title</label><input id="seoTitle" name="seoTitle" defaultValue={cur?.seoTitle ?? ""} maxLength={70} className={input} /></div>
            <div><label htmlFor="seoDescription" className="text-sm">SEO description</label><input id="seoDescription" name="seoDescription" defaultValue={cur?.seoDescription ?? ""} maxLength={170} className={input} /></div>
            <div><label htmlFor="status" className="text-sm">Status</label><select id="status" name="status" defaultValue={cur?.status ?? "DRAFT"} className={input}><option>DRAFT</option><option>PUBLISHED</option></select></div>
          </div>
          <div className="flex gap-2"><button className={btn}>Save</button><button type="button" className={btnGhost} onClick={() => setEdit(null)}>Cancel</button></div>
        </form>
      )}
      <Table head={["Title", "Slug", "Status", ""]} rows={(data ?? []).map((p) => [p.title, p.slug, p.status, <span key="a" className="flex gap-2"><button className={btnGhost} onClick={() => setEdit(p)}>Edit</button><button className={btnGhost} onClick={() => del(p)}>Delete</button></span>])} empty="No articles yet. The website shows its starter articles until you publish your own." />
    </>
  );
}
