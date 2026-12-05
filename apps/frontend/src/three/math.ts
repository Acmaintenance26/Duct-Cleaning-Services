export type V3 = [number, number, number];

/** Deterministic pseudo random generator so dust placement is identical on every render. */
export function seeded(seed: number) {
  let s = Math.max(1, Math.floor(seed)) % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function pathLength(path: V3[]): number {
  let len = 0;
  for (let i = 1; i < path.length; i++) len += dist(path[i - 1], path[i]);
  return len;
}

function dist(a: V3, b: V3) {
  return Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
}

/** Point at fraction t (0..1, wraps) along a polyline. */
export function pointAt(path: V3[], t: number): V3 {
  if (path.length === 0) return [0, 0, 0];
  if (path.length === 1) return path[0];
  const total = pathLength(path);
  let target = (((t % 1) + 1) % 1) * total;
  for (let i = 1; i < path.length; i++) {
    const seg = dist(path[i - 1], path[i]);
    if (target <= seg || i === path.length - 1) {
      const k = seg === 0 ? 0 : Math.min(1, target / seg);
      const a = path[i - 1];
      const b = path[i];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    }
    target -= seg;
  }
  return path[path.length - 1];
}

export type Axis = "x" | "y" | "z";

export function axisOf(from: V3, to: V3): Axis {
  const dx = Math.abs(to[0] - from[0]);
  const dy = Math.abs(to[1] - from[1]);
  const dz = Math.abs(to[2] - from[2]);
  if (dx >= dy && dx >= dz) return "x";
  return dy >= dz ? "y" : "z";
}

export function runLength(from: V3, to: V3): number {
  const a = axisOf(from, to);
  return Math.abs(a === "x" ? to[0] - from[0] : a === "y" ? to[1] - from[1] : to[2] - from[2]);
}

/** Pipeline/step helpers for the cleaning process. */
export function clampStep(step: number, total: number): number {
  return Math.min(Math.max(0, Math.round(step)), total - 1);
}
