import { describe, expect, it } from "vitest";
import { realityScore, shareText } from "./score";

const good = { idea: "Mobile cycle repair van for housing societies in Pune", budget: 400000, market: "India", customer: "B2C" } as const;

describe("reality score", () => {
  it("scores a specific idea with a workable budget as worth testing", () => {
    const r = realityScore(good);
    expect(r.score).toBe(78);
    expect(r.verdict).toBe("Worth testing now");
  });
  it("scores a vague idea with a thin budget as not yet", () => {
    const r = realityScore({ idea: "An app", budget: 20000, market: "Global", customer: "B2C" });
    expect(r.score).toBe(36);
    expect(r.verdict).toBe("Not yet");
  });
  it("stays between 5 and 95", () => {
    expect(realityScore({ idea: "", budget: 0, market: "Global", customer: "B2C" }).score).toBeGreaterThanOrEqual(5);
    expect(realityScore({ ...good, customer: "B2B", idea: good.idea + " with a yearly service contract" }).score).toBeLessThanOrEqual(95);
  });
  it("keeps the result line under 60 words", () => {
    for (const i of [good, { idea: "x", budget: 1, market: "India", customer: "B2B" } as const]) {
      expect(realityScore(i).line.split(/\s+/).length).toBeLessThan(60);
    }
  });
  it("writes a share text with the idea and the score", () => {
    expect(shareText(good, realityScore(good))).toBe('My idea "Mobile cycle repair van for housing societies in Pune" scored 78/100 on the Reality Score: Worth testing now.');
  });
});
