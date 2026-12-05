import type { EstimateInput } from "@duct/validation";
import type { EstimateResult } from "@duct/shared-types";
import { API_URL } from "./site";

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: { path: string; message: string }[]) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...init, headers: { "content-type": "application/json", ...(init?.headers ?? {}) } });
  } catch {
    throw new ApiError(0, "Could not reach the server. Please call or WhatsApp us.");
  }
  if (!res.ok) {
    let body: { message?: string; details?: { path: string; message: string }[] } = {};
    try {
      body = await res.json();
    } catch {}
    throw new ApiError(res.status, typeof body.message === "string" ? body.message : "Request failed", body.details);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

export const api = {
  estimate: (input: EstimateInput) => request<EstimateResult>("/quotes/estimate", { method: "POST", body: JSON.stringify(input) }),
  enquiry: (body: Record<string, unknown>) => request<{ id: string; status: string }>("/enquiries", { method: "POST", body: JSON.stringify(body) }),
  booking: (body: Record<string, unknown>) => request<{ reference: string; status: string; message: string }>("/bookings", { method: "POST", body: JSON.stringify(body) }),
  availability: (date: string, serviceSlug?: string) => request<{ date: string; live: true; slots: { start: string; end: string; availableTechnicians: number }[]; reason?: string }>(`/availability?date=${encodeURIComponent(date)}${serviceSlug ? `&serviceSlug=${encodeURIComponent(serviceSlug)}` : ""}`),
  cancelBooking: (reference: string, phone: string) => request<{ reference: string; status: string }>(`/bookings/${encodeURIComponent(reference)}/cancel`, { method: "POST", body: JSON.stringify({ phone }) }),
  rescheduleBooking: (reference: string, phone: string, scheduledAt: string) => request<{ reference: string; status: string; message: string }>(`/bookings/${encodeURIComponent(reference)}/reschedule`, { method: "POST", body: JSON.stringify({ phone, scheduledAt }) }),
  contact: (body: Record<string, unknown>) => request<{ id: string }>("/contact", { method: "POST", body: JSON.stringify(body) }),
};

/** Server-side fetch for build-time/ISR content. Returns null if the API is down so pages can fall back. */
export async function serverGet<T>(path: string, revalidate = 300): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
