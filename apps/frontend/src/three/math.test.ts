import { describe, it, expect } from "vitest";
import { axisOf, clampStep, pathLength, pointAt, runLength, seeded, type V3 } from "./math";
import { pickTier } from "./device";

describe("3D math helpers", () => {
  const path: V3[] = [[0, 0, 0], [4, 0, 0], [4, 3, 0]];
  it("measures polyline length", () => expect(pathLength(path)).toBe(7));
  it("interpolates along the path", () => {
    expect(pointAt(path, 0)).toEqual([0, 0, 0]);
    expect(pointAt(path, 4 / 7)).toEqual([4, 0, 0]);
    expect(pointAt(path, 1)).toEqual([0, 0, 0]);
  });
  it("wraps t and handles negatives", () => {
    expect(pointAt(path, 1 + 4 / 7)[0]).toBeCloseTo(4);
    expect(pointAt(path, -3 / 7)[1]).toBeCloseTo(0);
  });
  it("finds duct axis and length", () => {
    expect(axisOf([0, 0, 0], [5, 1, 0])).toBe("x");
    expect(axisOf([0, 0, 0], [0, 0, -3])).toBe("z");
    expect(runLength([0, 0, 0], [0, 2, 0])).toBe(2);
  });
  it("seeded random is deterministic and in range", () => {
    const a = seeded(7), b = seeded(7);
    for (let i = 0; i < 20; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
  it("clamps steps", () => {
    expect(clampStep(-1, 8)).toBe(0);
    expect(clampStep(99, 8)).toBe(7);
  });
});

describe("device tier", () => {
  it("phones are low tier", () => expect(pickTier({ width: 390, coarsePointer: true })).toBe("low"));
  it("desktops with enough cores are high tier", () => expect(pickTier({ width: 1440, coarsePointer: false, cores: 8, memoryGb: 8 })).toBe("high"));
  it("weak desktops are low tier", () => expect(pickTier({ width: 1440, coarsePointer: false, cores: 2 })).toBe("low"));
});
