export type Tier = "low" | "high";

export interface TierInput {
  width: number;
  coarsePointer: boolean;
  cores?: number;
  memoryGb?: number;
}

/** Decides how heavy the 3D scene may be. Low tier: fewer particles, no shadows, capped DPR. */
export function pickTier({ width, coarsePointer, cores, memoryGb }: TierInput): Tier {
  if (width < 768) return "low";
  if (coarsePointer && width < 1100) return "low";
  if (cores !== undefined && cores <= 4) return "low";
  if (memoryGb !== undefined && memoryGb <= 4) return "low";
  return "high";
}

export function detectTier(): Tier {
  if (typeof window === "undefined") return "low";
  const nav = navigator as Navigator & { deviceMemory?: number };
  return pickTier({
    width: window.innerWidth,
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
    cores: nav.hardwareConcurrency,
    memoryGb: nav.deviceMemory,
  });
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
