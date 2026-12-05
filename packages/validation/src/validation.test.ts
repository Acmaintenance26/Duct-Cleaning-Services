import { describe, it, expect } from "vitest";
import { enquirySchema, bookingSchema, estimateInputSchema, loginSchema } from "./index";

describe("validation schemas", () => {
  it("accepts a valid enquiry and rejects a bad phone", () => {
    expect(enquirySchema.safeParse({ name: "Ali", phone: "+971 50 297 7603" }).success).toBe(true);
    expect(enquirySchema.safeParse({ name: "Ali", phone: "abc" }).success).toBe(false);
  });

  it("treats empty email as undefined", () => {
    const r = enquirySchema.parse({ name: "Ali", phone: "0502977603", email: "" });
    expect(r.email).toBeUndefined();
  });

  it("requires at least one booking item and ISO date", () => {
    const base = { name: "Ali", phone: "0502977603", propertyType: "VILLA", scheduledAt: "2026-12-10T08:00:00.000Z" };
    expect(bookingSchema.safeParse({ ...base, items: [] }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...base, items: [{ serviceSlug: "duct-cleaning-dubai" }] }).success).toBe(true);
    expect(bookingSchema.safeParse({ ...base, scheduledAt: "tomorrow", items: [{ serviceSlug: "x" }] }).success).toBe(false);
  });

  it("defaults systems to 1 in estimate input", () => {
    const r = estimateInputSchema.parse({ serviceSlug: "x", propertyType: "APARTMENT" });
    expect(r.systems).toBe(1);
  });

  it("rejects short passwords at login", () => {
    expect(loginSchema.safeParse({ email: "a@b.co", password: "short" }).success).toBe(false);
  });
});
