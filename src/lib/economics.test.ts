import { describe, expect, it } from "vitest";
import { inr, unitEconomics } from "./economics";

const base = { price: 450, unitsPerMonth: 260, variableCost: 140, fixedMonthly: 52000, budget: 400000 };

describe("unit economics", () => {
  it("works out revenue, margin and profit", () => {
    const r = unitEconomics(base);
    expect(r.revenue).toBe(117000);
    expect(r.grossMarginPct).toBe(68.9);
    expect(r.profit).toBe(28600);
  });
  it("rounds break-even units up", () => {
    expect(unitEconomics(base).breakevenUnits).toBe(168);
  });
  it("says how many months recover the budget", () => {
    expect(unitEconomics(base).monthsToRecover).toBe(14);
  });
  it("has no break-even when each sale loses money", () => {
    const r = unitEconomics({ ...base, variableCost: 500 });
    expect(r.breakevenUnits).toBeNull();
    expect(r.monthsToRecover).toBeNull();
  });
  it("never recovers the budget at a loss", () => {
    expect(unitEconomics({ ...base, unitsPerMonth: 100 }).monthsToRecover).toBeNull();
  });
  it("formats rupees in the Indian grouping", () => {
    expect(inr(400000)).toBe("₹4,00,000");
  });
});
