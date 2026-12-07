// The free Reality Score on the home page. In the product a short prompt writes it; in this sample it is
// a handful of plain rules, so the same inputs always give the same score and the tests can pin it.
export type ScoreInput = { idea: string; budget: number; market: "India" | "Global"; customer: "B2C" | "B2B" };
export type Score = { score: number; verdict: string; line: string };

export function realityScore(i: ScoreInput): Score {
  const words = i.idea.trim().split(/\s+/).filter(Boolean);
  let s = 40;
  // A specific idea scores higher than a vague one.
  if (words.length >= 4) s += 10;
  if (words.length >= 8) s += 6;
  if (/\b(for|in|near|to)\b/i.test(i.idea)) s += 6; // names a customer or a place
  // Budget: too little to test, or enough to run three months.
  if (i.budget >= 100000) s += 8;
  if (i.budget >= 300000) s += 8;
  if (i.budget > 2500000) s -= 6; // large first bets hide weak demand
  if (i.customer === "B2B") s += 6; // fewer, larger buyers are easier to validate
  if (i.market === "Global") s -= 4; // a first launch is harder across borders
  const score = Math.max(5, Math.min(95, s));
  const verdict = score >= 70 ? "Worth testing now" : score >= 50 ? "Go, with conditions" : "Not yet";
  const line =
    score >= 70 ? "The idea is specific and the budget can carry a real test. Find ten paying customers before you build."
    : score >= 50 ? "There is something here, but one assumption carries the plan. Name it and test it first."
    : "Too vague or too thin to judge. Say who pays, how much, and why now.";
  return { score, verdict, line };
}

export function shareText(i: ScoreInput, r: Score): string {
  return `My idea "${i.idea.trim()}" scored ${r.score}/100 on the Reality Score: ${r.verdict}.`;
}
