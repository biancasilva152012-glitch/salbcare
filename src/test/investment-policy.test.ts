import { describe, expect, it } from "vitest";
import { allowsInvestmentAction } from "../../supabase/functions/mentoria-chat/investment-policy";

describe("mentor investment education boundaries", () => {
  it("allows educational explanations", () => {
    expect(allowsInvestmentAction("explain")).toBe(true);
  });
  it("allows educational comparisons", () => {
    expect(allowsInvestmentAction("compare")).toBe(true);
  });
  it("excludes individual purchase recommendations", () => {
    expect(allowsInvestmentAction("buy")).toBe(false);
  });
  it("excludes individual sale recommendations", () => {
    expect(allowsInvestmentAction("sell")).toBe(false);
  });
  it("excludes promises of investment returns", () => {
    expect(allowsInvestmentAction("promise_returns")).toBe(false);
  });
});