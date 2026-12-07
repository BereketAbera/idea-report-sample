// Unit economics for the Market Math tab. Pure functions, so the sliders and the tests share them.
export type Inputs = { price: number; unitsPerMonth: number; variableCost: number; fixedMonthly: number; budget: number };
export type Result = { revenue: number; grossMarginPct: number; profit: number; breakevenUnits: number | null; monthsToRecover: number | null };

export function unitEconomics(i: Inputs): Result {
  const contribution = i.price - i.variableCost;
  const revenue = i.price * i.unitsPerMonth;
  const profit = contribution * i.unitsPerMonth - i.fixedMonthly;
  return {
    revenue,
    grossMarginPct: i.price > 0 ? Math.round((contribution / i.price) * 1000) / 10 : 0,
    profit,
    // No break-even exists when each sale loses money.
    breakevenUnits: contribution > 0 ? Math.ceil(i.fixedMonthly / contribution) : null,
    monthsToRecover: profit > 0 ? Math.ceil(i.budget / profit) : null,
  };
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
