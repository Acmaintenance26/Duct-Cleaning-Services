export const PROPERTY_TYPES = ["APARTMENT", "VILLA", "OFFICE", "COMMERCIAL_BUILDING"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "ASSIGNED", "IN_PROGRESS", "COMPLETED", "CANCELLED"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const ENQUIRY_STATUSES = ["NEW", "CONTACTED", "QUOTED", "CLOSED"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const PRICING_METHODS = ["FLAT", "PER_VENT", "PER_ROOM", "PER_SQM", "PER_SYSTEM"] as const;
export type PricingMethod = (typeof PRICING_METHODS)[number];

export const ROLES = ["SUPER_ADMIN", "ADMIN", "MANAGER", "TECHNICIAN"] as const;
export type RoleName = (typeof ROLES)[number];

export interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number };
}

export interface EstimateLineItem {
  label: string;
  amountAed: number;
}

export type EstimateResult =
  | { mode: "QUOTE_REQUIRED"; message: string }
  | { mode: "ESTIMATE"; currency: "AED"; lineItems: EstimateLineItem[]; total: number; disclaimer: string };

export const QUOTE_REQUIRED_MESSAGE = "Request a customised quotation.";
export const ESTIMATE_DISCLAIMER = "Estimate only, not a confirmed quotation.";
