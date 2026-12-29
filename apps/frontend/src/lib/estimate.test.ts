import { describe, expect, it } from "vitest";
import { equivalentDiameter, estimatePrice, sizeDuct } from "./estimate";

describe("estimatePrice", () => {
  const base = { service: "duct-cleaning", property: "Apartment", bedrooms: 1 };
  it("uses the approved cleaning ranges", () => {
    expect(estimatePrice(base)).toEqual([300, 600]);
    expect(estimatePrice({ ...base, bedrooms: 3 })).toEqual([500, 900]);
    expect(estimatePrice({ ...base, property: "Villa", bedrooms: 4 })).toEqual([900, 1800]);
    expect(estimatePrice({ ...base, property: "Villa", bedrooms: 6, sanitise: true })).toEqual([2000, 3300]);
  });
  it("gives no figure where there is no rate", () => {
    expect(estimatePrice({ ...base, property: "Office" })).toBeNull();
    expect(estimatePrice({ ...base, bedrooms: 4 })).toBeNull();
    expect(estimatePrice({ ...base, service: "duct-repair" })).toBeNull();
  });
  it("adds up modification work", () => {
    expect(estimatePrice({ ...base, service: "duct-modification", metres: 3, grilles: 1 })).toEqual([990, 2460]);
  });
});

describe("sizeDuct", () => {
  it("sizes a 1200 CFM main duct", () => {
    const d = sizeDuct(1200, 900, 10)!;
    expect(d.diameter).toBeCloseTo(15.6, 1);
    expect(equivalentDiameter(d.width, 10)).toBeGreaterThanOrEqual(d.diameter);
    expect(equivalentDiameter(d.width - 2, 10)).toBeLessThan(d.diameter);
  });
  it("rejects empty input", () => expect(sizeDuct(0, 900, 10)).toBeNull());
});
