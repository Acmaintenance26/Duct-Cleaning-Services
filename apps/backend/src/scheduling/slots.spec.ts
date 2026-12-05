import { describe, it, expect } from "vitest";
import { dubaiToUtc, generateSlots, overlaps } from "./slots";

const base = { date: "2030-01-15", openHour: 9, closeHour: 13, stepMin: 60, durationMin: 120, now: new Date("2030-01-01T00:00:00Z") };

describe("generateSlots", () => {
  it("converts Dubai local time to UTC (+4)", () => {
    expect(dubaiToUtc("2030-01-15", 9).toISOString()).toBe("2030-01-15T05:00:00.000Z");
  });
  it("returns no slots when there are no technicians (never simulates availability)", () => {
    expect(generateSlots({ ...base, technicians: [] })).toEqual([]);
  });
  it("only returns slots that end before closing", () => {
    const s = generateSlots({ ...base, technicians: [{ id: "t1", busy: [] }] });
    expect(s.map((x) => x.start)).toEqual(["2030-01-15T05:00:00.000Z", "2030-01-15T06:00:00.000Z", "2030-01-15T07:00:00.000Z"]);
  });
  it("removes slots that overlap a technician's booking", () => {
    const busy = [{ start: new Date("2030-01-15T05:00:00Z"), end: new Date("2030-01-15T07:00:00Z") }];
    const s = generateSlots({ ...base, technicians: [{ id: "t1", busy }] });
    expect(s.map((x) => x.start)).toEqual(["2030-01-15T07:00:00.000Z"]);
  });
  it("keeps a slot if another technician is free and counts them", () => {
    const busy = [{ start: new Date("2030-01-15T05:00:00Z"), end: new Date("2030-01-15T07:00:00Z") }];
    const s = generateSlots({ ...base, technicians: [{ id: "t1", busy }, { id: "t2", busy: [] }] });
    expect(s[0].availableTechnicians).toBe(1);
    expect(s[2].availableTechnicians).toBe(2);
  });
  it("drops slots in the past", () => {
    const s = generateSlots({ ...base, now: new Date("2030-01-15T05:30:00Z"), technicians: [{ id: "t1", busy: [] }] });
    expect(s[0].start).toBe("2030-01-15T06:00:00.000Z");
  });
  it("treats back-to-back bookings as non-overlapping", () => {
    expect(overlaps({ start: new Date(0), end: new Date(10) }, { start: new Date(10), end: new Date(20) })).toBe(false);
  });
});
