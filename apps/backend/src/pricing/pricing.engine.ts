import {
  ESTIMATE_DISCLAIMER,
  QUOTE_REQUIRED_MESSAGE,
  type EstimateLineItem,
  type EstimateResult,
  type PricingMethod,
  type PropertyType,
} from "@duct/shared-types";
import type { EstimateInput } from "@duct/validation";

export interface RuleLike {
  id: string;
  serviceId: string;
  propertyType: PropertyType | null;
  method: PricingMethod;
  unitPriceAed: number;
  minimumAed: number | null;
  isAddOn: boolean;
  label: string | null;
  isActive: boolean;
}

/**
 * Pure pricing function. Never invents prices: with no matching active rule it returns QUOTE_REQUIRED.
 * Base rules apply to the chosen service (property-specific rule beats a generic one).
 * Add-on rules apply only when their id is in input.addOnIds.
 */
export function calculateEstimate(input: EstimateInput, serviceId: string, rules: RuleLike[]): EstimateResult {
  const active = rules.filter((r) => r.isActive && r.serviceId === serviceId);

  const base = active.filter((r) => !r.isAddOn);
  const specific = base.filter((r) => r.propertyType === input.propertyType);
  const chosenBase = specific.length > 0 ? specific : base.filter((r) => r.propertyType === null);

  if (chosenBase.length === 0) {
    return { mode: "QUOTE_REQUIRED", message: QUOTE_REQUIRED_MESSAGE };
  }

  const lineItems: EstimateLineItem[] = [];

  for (const rule of chosenBase) {
    const qty = quantityFor(rule.method, input);
    if (qty === null) {
      // required measurement missing (for example PER_VENT without vents): we cannot price it honestly
      return { mode: "QUOTE_REQUIRED", message: QUOTE_REQUIRED_MESSAGE };
    }
    let amount = round2(rule.unitPriceAed * qty);
    if (rule.minimumAed !== null && amount < rule.minimumAed) amount = rule.minimumAed;
    lineItems.push({ label: rule.label ?? defaultLabel(rule.method, qty), amountAed: amount });
  }

  for (const rule of active.filter((r) => r.isAddOn && input.addOnIds.includes(r.id))) {
    const qty = quantityFor(rule.method, input);
    if (qty === null) continue;
    let amount = round2(rule.unitPriceAed * qty);
    if (rule.minimumAed !== null && amount < rule.minimumAed) amount = rule.minimumAed;
    lineItems.push({ label: rule.label ?? "Add-on", amountAed: amount });
  }

  const total = round2(lineItems.reduce((s, l) => s + l.amountAed, 0));
  return { mode: "ESTIMATE", currency: "AED", lineItems, total, disclaimer: ESTIMATE_DISCLAIMER };
}

function quantityFor(method: PricingMethod, i: EstimateInput): number | null {
  switch (method) {
    case "FLAT":
      return 1;
    case "PER_SYSTEM":
      return i.systems;
    case "PER_VENT":
      return i.vents && i.vents > 0 ? i.vents : null;
    case "PER_ROOM":
      return i.rooms && i.rooms > 0 ? i.rooms : null;
    case "PER_SQM":
      return i.areaSqm && i.areaSqm > 0 ? i.areaSqm : null;
  }
}

function defaultLabel(method: PricingMethod, qty: number): string {
  const unit = { FLAT: "Service", PER_VENT: "vents", PER_ROOM: "rooms", PER_SQM: "sqm", PER_SYSTEM: "systems" }[method];
  return method === "FLAT" ? "Service" : `${qty} ${unit}`;
}

const round2 = (n: number) => Math.round(n * 100) / 100;
