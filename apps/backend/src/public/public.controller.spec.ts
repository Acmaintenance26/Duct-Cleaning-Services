import { describe, it, expect, vi } from "vitest";
import { BadRequestException, NotFoundException } from "@nestjs/common";
import { PublicController } from "./public.controller";

function make(overrides: Record<string, unknown> = {}) {
  const prisma: any = {
    customer: { findFirst: vi.fn().mockResolvedValue(null), create: vi.fn().mockResolvedValue({ id: "c1" }) },
    service: { findMany: vi.fn().mockResolvedValue([{ slug: "duct-cleaning-dubai", id: "s1" }]), findUnique: vi.fn() },
    location: { findUnique: vi.fn().mockResolvedValue(null) },
    booking: { create: vi.fn().mockImplementation(async ({ data }: any) => ({ reference: data.reference, status: "PENDING" })) },
    ...overrides,
  };
  const turnstile: any = { verify: vi.fn().mockResolvedValue(undefined) };
  const notify: any = { notify: vi.fn().mockResolvedValue({}) };
  const scheduling: any = { durationFor: vi.fn().mockResolvedValue(120), isSlotAvailable: vi.fn().mockResolvedValue("NO_TECHNICIANS") };
  return { ctrl: new PublicController(prisma, turnstile, notify, scheduling), prisma, turnstile, notify, scheduling };
}

const body = {
  name: "Ali", phone: "0502977603", propertyType: "VILLA" as const,
  scheduledAt: new Date(Date.now() + 864e5).toISOString(),
  items: [{ serviceSlug: "duct-cleaning-dubai", quantity: 1 }],
};

describe("PublicController.booking", () => {
  it("creates a PENDING booking request, not a confirmation", async () => {
    const { ctrl, notify, turnstile } = make();
    const r = await ctrl.booking(body as any);
    expect(r.status).toBe("PENDING");
    expect(r.reference).toMatch(/^DC-\d{6}-[0-9A-F]{6}$/);
    expect(r.message).toMatch(/confirm/);
    expect(turnstile.verify).toHaveBeenCalled();
    expect(notify.notify).toHaveBeenCalled();
  });

  it("rejects unknown services", async () => {
    const { ctrl } = make({ service: { findMany: vi.fn().mockResolvedValue([]), findUnique: vi.fn() } });
    await expect(ctrl.booking(body as any)).rejects.toBeInstanceOf(NotFoundException);
  });

  it("rejects a time in the past", async () => {
    const { ctrl } = make();
    await expect(ctrl.booking({ ...body, scheduledAt: new Date(Date.now() - 1000).toISOString() } as any)).rejects.toBeInstanceOf(BadRequestException);
  });
});
