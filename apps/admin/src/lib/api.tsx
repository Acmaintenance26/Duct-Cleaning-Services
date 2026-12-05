"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export interface Me { id: string; email: string; role: string; name?: string }
interface Ctx {
  me: Me | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  call: <T>(path: string, init?: RequestInit) => Promise<T>;
  upload: <T>(path: string, form: FormData) => Promise<T>;
  blob: (path: string) => Promise<Blob>;
}
const AuthCtx = createContext<Ctx | null>(null);

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const token = useRef<string | null>(null);
  const [me, setMe] = useState<Me | null>(null);
  const [ready, setReady] = useState(false);

  const raw = useCallback(async (path: string, init: RequestInit = {}, auth = true) => {
    const headers: Record<string, string> = { "content-type": "application/json", ...((init.headers as Record<string, string>) ?? {}) };
    if (auth && token.current) headers.authorization = `Bearer ${token.current}`;
    return fetch(`${API}${path}`, { ...init, headers, credentials: "include" });
  }, []);

  const refresh = useCallback(async (): Promise<boolean> => {
    const r = await raw("/auth/refresh", { method: "POST" }, false);
    if (!r.ok) { token.current = null; setMe(null); return false; }
    const b = await r.json();
    token.current = b.accessToken;
    setMe(b.user);
    return true;
  }, [raw]);

  useEffect(() => {
    refresh().catch(() => undefined).finally(() => setReady(true));
  }, [refresh]);

  const call = useCallback(async <T,>(path: string, init?: RequestInit): Promise<T> => {
    let r = await raw(path, init);
    if (r.status === 401 && (await refresh())) r = await raw(path, init);
    if (!r.ok) {
      let msg = "Request failed";
      try { const b = await r.json(); msg = typeof b.message === "string" ? b.message : msg; } catch {}
      throw new ApiError(r.status, msg);
    }
    return r.status === 204 ? (undefined as T) : ((await r.json()) as T);
  }, [raw, refresh]);

  const upload = useCallback(async <T,>(path: string, form: FormData): Promise<T> => {
    const go = () => fetch(`${API}${path}`, { method: "POST", body: form, credentials: "include", headers: token.current ? { authorization: `Bearer ${token.current}` } : {} });
    let r = await go();
    if (r.status === 401 && (await refresh())) r = await go();
    if (!r.ok) {
      let msg = "Upload failed";
      try { const b = await r.json(); msg = typeof b.message === "string" ? b.message : msg; } catch {}
      throw new ApiError(r.status, msg);
    }
    return (await r.json()) as T;
  }, [refresh]);

  const blob = useCallback(async (path: string): Promise<Blob> => {
    const go = () => fetch(`${API}${path}`, { credentials: "include", headers: token.current ? { authorization: `Bearer ${token.current}` } : {} });
    let r = await go();
    if (r.status === 401 && (await refresh())) r = await go();
    if (!r.ok) throw new ApiError(r.status, "Could not load file");
    return r.blob();
  }, [refresh]);

  const login = useCallback(async (email: string, password: string) => {
    const r = await raw("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }, false);
    if (!r.ok) throw new ApiError(r.status, r.status === 401 ? "Invalid email or password" : "Login failed");
    const b = await r.json();
    token.current = b.accessToken;
    setMe(b.user);
  }, [raw]);

  const logout = useCallback(async () => {
    await raw("/auth/logout", { method: "POST" }, false).catch(() => undefined);
    token.current = null;
    setMe(null);
  }, [raw]);

  const value = useMemo(() => ({ me, ready, login, logout, call, upload, blob }), [me, ready, login, logout, call, upload, blob]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("AuthProvider missing");
  return c;
}

/** Loads a list/endpoint and exposes reload. */
export function useFetch<T>(path: string | null) {
  const { call } = useAuth();
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const load = useCallback(() => {
    if (!path) return;
    setLoading(true);
    call<T>(path).then((d) => { setData(d); setError(""); }).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [call, path]);
  useEffect(load, [load]);
  return { data, error, loading, reload: load };
}
