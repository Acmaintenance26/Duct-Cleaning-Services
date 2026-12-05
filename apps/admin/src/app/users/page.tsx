"use client";

import { useState, type FormEvent } from "react";
import { useAuth, useFetch } from "@/lib/api";
import { btn, ErrorNote, input, Table, Title } from "@/components/Shell";

interface U { id: string; email: string; name: string; isActive: boolean; role: { name: string }; lastLoginAt: string | null }

export default function Users() {
  const { call } = useAuth();
  const { data, error, reload } = useFetch<U[]>("/admin/users");
  const [err, setErr] = useState("");
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    try { await call("/admin/users", { method: "POST", body: JSON.stringify({ email: f.get("email"), name: f.get("name"), password: f.get("password"), role: f.get("role") }) }); form.reset(); setErr(""); reload(); } catch (er) { setErr((er as Error).message); }
  }
  return (
    <>
      <Title>Users</Title>
      <ErrorNote message={error || err} />
      <form onSubmit={add} className="mb-6 grid gap-3 rounded-xl border border-mist bg-white p-5 md:grid-cols-4" aria-label="Add user">
        <div><label htmlFor="name" className="text-sm">Name</label><input id="name" name="name" required className={input} /></div>
        <div><label htmlFor="email" className="text-sm">Email</label><input id="email" name="email" type="email" required className={input} /></div>
        <div><label htmlFor="password" className="text-sm">Password (min 12)</label><input id="password" name="password" type="password" minLength={12} required className={input} autoComplete="new-password" /></div>
        <div><label htmlFor="role" className="text-sm">Role</label><select id="role" name="role" className={input}><option>ADMIN</option><option>MANAGER</option><option>TECHNICIAN</option></select></div>
        <div><button className={btn}>Add user</button></div>
      </form>
      <Table head={["Name", "Email", "Role", "Last login"]} rows={(data ?? []).map((u) => [u.name, u.email, u.role.name, u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString("en-AE", { timeZone: "Asia/Dubai" }) : "Never"])} />
    </>
  );
}
