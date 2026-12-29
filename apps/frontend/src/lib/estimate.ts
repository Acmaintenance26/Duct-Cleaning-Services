/** Price and duct-size maths for the two calculators. Rates match PRICE_ROWS in ./prices. */
export interface PriceInput {
  service: string;
  property: string;
  bedrooms: number;
  metres?: number;
  grilles?: number;
  sanitise?: boolean;
}
export type Range = [number, number];

export function estimatePrice({ service, property, bedrooms, metres = 0, grilles = 0, sanitise }: PriceInput): Range | null {
  if (service === "duct-cleaning") {
    let r: Range | null = null;
    if (property === "Apartment") r = bedrooms <= 1 ? [300, 600] : bedrooms <= 3 ? [500, 900] : null;
    if (property === "Villa") r = bedrooms >= 5 ? [1800, 2800] : bedrooms >= 3 ? [900, 1800] : null;
    return r && sanitise ? [r[0] + 200, r[1] + 500] : r;
  }
  if (service === "duct-modification") {
    const m = Math.max(0, metres);
    const g = Math.max(0, grilles);
    return m || g ? [m * 180 + g * 450, m * 420 + g * 1200] : null;
  }
  if (service === "duct-installation" && property === "Villa") return [9000, 38000];
  return null;
}

export const formatRange = ([a, b]: Range) => `AED ${a.toLocaleString("en-US")} – ${b.toLocaleString("en-US")}`;

/** Equivalent round diameter of a rectangular duct (Huebscher), inches. */
export const equivalentDiameter = (a: number, b: number) => (1.3 * (a * b) ** 0.625) / (a + b) ** 0.25;

/** Velocity method. cfm = airflow, fpm = chosen air speed, height = rectangular duct height in inches. */
export function sizeDuct(cfm: number, fpm: number, height: number) {
  if (!(cfm > 0 && fpm > 0 && height > 0)) return null;
  const diameter = Math.sqrt((4 * (cfm / fpm)) / Math.PI) * 12;
  let lo = 1;
  let hi = 1000;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (equivalentDiameter(mid, height) < diameter) lo = mid;
    else hi = mid;
  }
  // duct widths are made in 2 inch steps; round up
  const width = Math.max(4, Math.ceil((hi - 1e-6) / 2) * 2);
  return { diameter, width, height };
}
