import type { Service } from "@/content/services";
import { site } from "@/config/site";

// One set of price rules, shared by the homepage lot tool and the quote form.
// Ordered so the slider index maps straight to a tier. `sqft` is the nominal
// size of the tier; typed square footage snaps to the nearest one.
export const LOT_TIERS = [
  { key: "eighth", label: "1/8 acre", tick: "1/8", sqft: 5445, mult: 1.0 },
  { key: "quarter", label: "1/4 acre", tick: "1/4", sqft: 10890, mult: 1.2 },
  { key: "half", label: "1/2 acre", tick: "1/2", sqft: 21780, mult: 1.5 },
  { key: "threeQuarter", label: "3/4 acre", tick: "3/4", sqft: 32670, mult: 1.85 },
  { key: "acre", label: "1 acre+", tick: "1+", sqft: 43560, mult: 2.2 },
] as const;

export type LotTier = (typeof LOT_TIERS)[number];
export type LotKey = LotTier["key"];

export const tierIndex = (key: LotKey) => Math.max(0, LOT_TIERS.findIndex((t) => t.key === key));
export const isLotKey = (key: string | null): key is LotKey => LOT_TIERS.some((t) => t.key === key);

export function nearestTier(sqft: number): LotKey {
  let best: LotTier = LOT_TIERS[0];
  for (const tier of LOT_TIERS) {
    if (Math.abs(tier.sqft - sqft) < Math.abs(best.sqft - sqft)) best = tier;
  }
  return best.key;
}

export const FREQUENCIES: Record<string, { label: string; discount: number; visitsPerMonth: number }> = {
  weekly: { label: "Weekly", discount: 0.1, visitsPerMonth: 4 },
  biweekly: { label: "Every other week", discount: 0.05, visitsPerMonth: 2 },
  monthly: { label: "Monthly", discount: 0, visitsPerMonth: 1 },
  onetime: { label: "One time", discount: 0, visitsPerMonth: 1 },
};

/** Price of one visit. Flat-rate jobs are not discounted by frequency. */
export function visitPrice(service: Service, lot: LotTier, frequency: string) {
  const discount = service.price.unit === "flat" ? 0 : FREQUENCIES[frequency].discount;
  return Math.round(service.price.from * lot.mult * (1 - discount));
}

export function firstVisitPrice(perVisit: number, extraPct = 0) {
  return Math.round(perVisit * (1 - (site.offers.firstVisitPct + extraPct) / 100));
}
