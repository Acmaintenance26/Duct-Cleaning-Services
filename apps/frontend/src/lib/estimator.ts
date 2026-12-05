import type { EstimateInput } from "@duct/validation";
import type { PropertyType } from "@duct/shared-types";

/** What the visitor has told the estimator so far. */
export interface EstimatorState {
  serviceSlug: string;
  propertyType: PropertyType;
  bedrooms: number;
  systems: number;
  /** The visitor does not know how many AC systems or FCUs the property has. */
  systemsUnknown: boolean;
  locationSlug: string;
}

export type SurveyReason = "commercial" | "unknown-systems";

export const PROPERTY_LABEL: Record<PropertyType, string> = {
  VILLA: "Villa",
  APARTMENT: "Apartment",
  OFFICE: "Office or shop",
  COMMERCIAL_BUILDING: "Commercial building",
};

export const PROPERTY_NOTE: Record<PropertyType, string> = {
  VILLA: "Ducted systems, often one per floor or zone",
  APARTMENT: "Split, ducted or fan coil unit (FCU)",
  OFFICE: "Priced after a short site survey",
  COMMERCIAL_BUILDING: "Priced after a short site survey",
};

export const MIN_COUNT = 1;
export const MAX_COUNT = 20;

export function clampCount(n: number): number {
  if (!Number.isFinite(n)) return MIN_COUNT;
  return Math.min(MAX_COUNT, Math.max(MIN_COUNT, Math.round(n)));
}

export function isCommercial(p: PropertyType): boolean {
  return p === "OFFICE" || p === "COMMERCIAL_BUILDING";
}

/**
 * Stage 2 rule: some jobs cannot be priced honestly online and go to a survey instead.
 * Returns null when the estimate can be asked for.
 */
export function surveyReason(s: EstimatorState): SurveyReason | null {
  if (isCommercial(s.propertyType)) return "commercial";
  if (s.systemsUnknown) return "unknown-systems";
  return null;
}

export const SURVEY_TEXT: Record<SurveyReason, string> = {
  commercial: "Commercial systems vary too much to price online. A technician looks at the units, access and opening hours first, then you get a quotation.",
  "unknown-systems": "Without the number of AC systems we cannot give an honest price. A technician can count them on a short visit, then you get a quotation.",
};

/** The request sent to POST /quotes/estimate. Only called when surveyReason() is null. */
export function toEstimateInput(s: EstimatorState): EstimateInput {
  return {
    serviceSlug: s.serviceSlug,
    propertyType: s.propertyType,
    rooms: clampCount(s.bedrooms),
    systems: clampCount(s.systems),
    locationSlug: s.locationSlug || undefined,
    addOnIds: [],
  };
}

/** Pre-filled WhatsApp text so the visitor does not have to repeat themselves. */
export function enquirySummary(s: EstimatorState, serviceName: string, areaName?: string): string {
  const parts = [`Property: ${PROPERTY_LABEL[s.propertyType]}`];
  if (!isCommercial(s.propertyType)) {
    parts.push(`${clampCount(s.bedrooms)} bedrooms`);
    parts.push(s.systemsUnknown ? "number of AC systems not known" : `${clampCount(s.systems)} AC systems`);
  }
  if (areaName) parts.push(areaName);
  return `Hello, I would like a price for ${serviceName}. ${parts.join(", ")}.`;
}
