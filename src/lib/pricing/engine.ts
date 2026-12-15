import Decimal from "decimal.js";
import type { PriceRule } from "@/lib/db/schema";

export function resolveUnitPrice(basePrice: number, qty: number, rules: PriceRule[]): number {
  const tierRule = rules.find((r) => r.type === "tier" && r.tiers?.length);
  if (tierRule?.tiers) {
    const sorted = [...tierRule.tiers].sort((a, b) => a.min - b.min);
    const matched = sorted.find((t) => qty >= t.min && (t.max == null || qty <= t.max));
    if (matched) return matched.price;
  }
  const fixed = rules.find((r) => r.type === "fixed" && typeof r.price === "number");
  if (fixed) return fixed.price!;
  return basePrice;
}

export function calcLine(unit: number, qty: number): number {
  return new Decimal(unit).mul(qty).toNumber();
}

export function calcTotal(lines: { unit: number | null; qty: number }[]): {
  knownTotal: number; unpricedCount: number;
} {
  let total = new Decimal(0);
  let unpriced = 0;
  for (const l of lines) {
    if (l.unit == null) { unpriced++; continue; }
    total = total.add(new Decimal(l.unit).mul(l.qty));
  }
  return { knownTotal: total.toNumber(), unpricedCount: unpriced };
}

export function bulkAdjust(price: number, pct: number, roundTo = 1): number {
  const next = new Decimal(price).mul(new Decimal(1).plus(new Decimal(pct).div(100)));
  const rounded = next.div(roundTo).toDecimalPlaces(0).mul(roundTo).toNumber();
  if (rounded < 0) throw new Error("Negative price not allowed");
  return rounded;
}
