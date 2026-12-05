"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/api";

const ITEMS: { href: string; label: string; roles?: string[] }[] = [
  { href: "/", label: "Dashboard", roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"] },
  { href: "/technician", label: "My jobs" },
  { href: "/bookings", label: "Bookings" },
  { href: "/enquiries", label: "Enquiries", roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"] },
  { href: "/customers", label: "Customers", roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"] },
  { href: "/services", label: "Services", roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/pricing", label: "Pricing", roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/reviews", label: "Reviews", roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"] },
  { href: "/blog", label: "Blog", roles: ["SUPER_ADMIN", "ADMIN"] },
  { href: "/users", label: "Users", roles: ["SUPER_ADMIN"] },
  { href: "/audit", label: "Audit log", roles: ["SUPER_ADMIN", "ADMIN"] },
];

export function Shell({ children }: { children: ReactNode }) {
  const { me, ready, logout } = useAuth();
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (ready && !me && path !== "/login") router.replace("/login");
    if (ready && me?.role === "TECHNICIAN" && path === "/") router.replace("/technician");
  }, [ready, me, path, router]);

  if (path === "/login") return <>{children}</>;
  if (!ready || !me) return <p className="p-8">Loading...</p>;

  const items = ITEMS.filter((i) => !i.roles || i.roles.includes(me.role));
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="bg-obsidian p-4 text-white">
        <p className="mb-6 text-lg font-semibold">Admin</p>
        <nav aria-label="Admin" className="flex flex-wrap gap-1 md:flex-col">
          {items.map((i) => (
            <Link key={i.href} href={i.href} aria-current={path === i.href ? "page" : undefined} className={`rounded-lg px-3 py-2 text-sm ${path === i.href ? "bg-arctic text-obsidian" : "hover:bg-white/10"}`}>
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 text-xs text-mist">
          <p>{me.email}</p>
          <p>{me.role}</p>
          <button onClick={() => logout().then(() => router.replace("/login"))} className="mt-3 rounded-lg border border-white/30 px-3 py-2 hover:bg-white/10">Sign out</button>
        </div>
      </aside>
      <main className="p-5 md:p-8">{children}</main>
    </div>
  );
}

export function Title({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <h1 className="text-2xl font-semibold">{children}</h1>
      {action}
    </div>
  );
}

export function Table({ head, rows, empty = "Nothing here yet." }: { head: string[]; rows: ReactNode[][]; empty?: string }) {
  if (rows.length === 0) return <p className="rounded-xl border border-mist bg-white p-6 text-steel">{empty}</p>;
  return (
    <div className="overflow-x-auto rounded-xl border border-mist bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-mist/50 text-xs uppercase tracking-wide text-steel">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-mist align-top">
              {r.map((c, j) => <td key={j} className="px-4 py-3">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const btn = "rounded-lg bg-obsidian px-3 py-2 text-sm font-medium text-white hover:bg-steel disabled:opacity-50 min-h-9";
export const btnGhost = "rounded-lg border border-mist bg-white px-3 py-2 text-sm hover:bg-mist/50 min-h-9";
export const input = "w-full rounded-lg border border-mist bg-white px-3 py-2 min-h-10";

export function ErrorNote({ message }: { message: string }) {
  return message ? <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{message}</p> : null;
}
