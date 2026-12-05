import { describe, it, expect } from "vitest";
import { calculateEstimate, type RuleLike } from "./pricing.engine";

const rule = (o: Partial<RuleLike>): RuleLike => ({
  id: "r1",
  serviceId: "s1",
  propertyType: null,
  method: "PER_VENT",
  unitPriceAed: 10,
  minimumAed: null,
  isAddOn: false,
  label: null,
  isActive: true,
  ...o,
});
const input = { serviceSlug: "x", propertyType: "VILLA" as const, systems: 1, addOnIds: [] as string[] };

describe("calculateEstimate", () => {
  it("returns QUOTE_REQUIRED when no rules exist (never invents prices)", () => {
    expect(calculateEstimate(input, "s1", []).mode).toBe("QUOTE_REQUIRED");
  });

  it("ignores inactive rules and rules for other services", () => {
    const r = calculateEstimate({ ...input, vents: 5 }, "s1", [rule({ isActive: false }), rule({ serviceId: "other" })]);
    expect(r.mode).toBe("QUOTE_REQUIRED");
  });

  it("prices per vent", () => {
    const r = calculateEstimate({ ...input, vents: 5 }, "s1", [rule({})]);
    expect(r).toMatchObject({ mode: "ESTIMATE", total: 50 });
  });

  it("asks for a quote when a needed measurement is missing", () => {
    expect(calculateEstimate(input, "s1", [rule({})]).mode).toBe("QUOTE_REQUIRED");
  });

  it("applies the minimum charge", () => {
    const r = calculateEstimate({ ...input, vents: 2 }, "s1", [rule({ minimumAed: 100 })]);
    expect(r).toMatchObject({ total: 100 });
  });

  it("prefers a property-specific rule over a generic one", () => {
    const r = calculateEstimate({ ...input, vents: 1 }, "s1", [
      rule({ id: "g", unitPriceAed: 10 }),
      rule({ id: "v", propertyType: "VILLA", unitPriceAed: 20 }),
    ]);
    expect(r).toMatchObject({ total: 20 });
  });

  it("adds selected add-ons only", () => {
    const rules = [rule({ method: "FLAT", unitPriceAed: 100 }), rule({ id: "a1", isAddOn: true, method: "FLAT", unitPriceAed: 30, label: "Sanitise" })];
    expect(calculateEstimate(input, "s1", rules)).toMatchObject({ total: 100 });
    expect(calculateEstimate({ ...input, addOnIds: ["a1"] }, "s1", rules)).toMatchObject({ total: 130 });
  });

  it("labels as an estimate, not a confirmed quote", () => {
    const r = calculateEstimate(input, "s1", [rule({ method: "FLAT" })]);
    expect(r.mode === "ESTIMATE" && r.disclaimer).toMatch(/not a confirmed quotation/);
  });
});
