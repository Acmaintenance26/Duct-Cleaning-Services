import { describe, expect, it } from "vitest";
import { clampCount, enquirySummary, surveyReason, toEstimateInput, type EstimatorState } from "./estimator";

const base: EstimatorState = {
  serviceSlug: "villa-duct-cleaning",
  propertyType: "VILLA",
  bedrooms: 4,
  systems: 3,
  systemsUnknown: false,
  locationSlug: "",
};

describe("estimator rules", () => {
  it("asks for an estimate for a home with a known number of systems", () => {
    expect(surveyReason(base)).toBeNull();
  });

  it("sends offices and commercial buildings to a survey", () => {
    expect(surveyReason({ ...base, propertyType: "OFFICE" })).toBe("commercial");
    expect(surveyReason({ ...base, propertyType: "COMMERCIAL_BUILDING" })).toBe("commercial");
  });

  it("sends homes with an unknown number of systems to a survey", () => {
    expect(surveyReason({ ...base, systemsUnknown: true })).toBe("unknown-systems");
  });

  it("commercial wins over unknown systems", () => {
    expect(surveyReason({ ...base, propertyType: "OFFICE", systemsUnknown: true })).toBe("commercial");
  });

  it("keeps counts between 1 and 20", () => {
    expect(clampCount(0)).toBe(1);
    expect(clampCount(-3)).toBe(1);
    expect(clampCount(25)).toBe(20);
    expect(clampCount(Number.NaN)).toBe(1);
    expect(clampCount(3.6)).toBe(4);
  });

  it("maps bedrooms to rooms and leaves an empty area out", () => {
    expect(toEstimateInput(base)).toEqual({
      serviceSlug: "villa-duct-cleaning",
      propertyType: "VILLA",
      rooms: 4,
      systems: 3,
      locationSlug: undefined,
      addOnIds: [],
    });
    expect(toEstimateInput({ ...base, locationSlug: "jvc" }).locationSlug).toBe("jvc");
  });

  it("writes a WhatsApp summary without inventing details", () => {
    expect(enquirySummary(base, "Villa Duct Cleaning", "Arabian Ranches")).toBe(
      "Hello, I would like a price for Villa Duct Cleaning. Property: Villa, 4 bedrooms, 3 AC systems, Arabian Ranches.",
    );
    expect(enquirySummary({ ...base, systemsUnknown: true }, "Villa Duct Cleaning")).toContain("number of AC systems not known");
    expect(enquirySummary({ ...base, propertyType: "OFFICE" }, "Commercial Duct Cleaning")).toBe(
      "Hello, I would like a price for Commercial Duct Cleaning. Property: Office or shop.",
    );
  });
});
