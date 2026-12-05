import { API_URL } from "./site";

export class PortalError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

let accessToken: string | null = null;
export const setPortalToken = (t: string | null) => {
  accessToken = t;
};

/** Portal calls send the httpOnly refresh cookie; the short-lived access token lives only in memory. */
export async function portalFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/portal${path}`, {
      ...init,
      credentials: "include",
      headers: { "content-type": "application/json", ...(accessToken ? { authorization: `Bearer ${accessToken}` } : {}), ...(init.headers ?? {}) },
    });
  } catch {
    throw new PortalError(0, "Could not reach the server. Please try again or call us.");
  }
  if (res.status === 204) return undefined as T;
  let body: { message?: unknown } = {};
  try {
    body = await res.json();
  } catch {}
  if (!res.ok) throw new PortalError(res.status, typeof body.message === "string" ? body.message : "Request failed");
  return body as T;
}

/** Restores the in-memory access token from the refresh cookie if needed. */
export async function ensureSession(): Promise<boolean> {
  if (accessToken) return true;
  try {
    const r = await portalFetch<{ accessToken: string }>("/auth/refresh", { method: "POST" });
    accessToken = r.accessToken;
    return true;
  } catch {
    return false;
  }
}

export async function portalBlob(path: string): Promise<Blob> {
  const res = await fetch(`${API_URL}/portal${path}`, { credentials: "include", headers: accessToken ? { authorization: `Bearer ${accessToken}` } : {} });
  if (!res.ok) throw new PortalError(res.status, "Could not load file");
  return res.blob();
}
