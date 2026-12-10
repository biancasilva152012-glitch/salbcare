import { describe, expect, it } from "vitest";
import { attributionSearch, withAttribution } from "../useFunnelAttribution";

describe("Instagram funnel attribution", () => {
  for (const medium of ["bio", "Stories", "DM"]) {
    it(`preserves Instagram source and ${medium} medium in the direct diagnostic link`, () => {
      const url = new URL(withAttribution("/financeiro", `?utm_source=Instagram&utm_medium=${medium}`), "https://salbcare.com");
      expect(url.pathname).toBe("/financeiro");
      expect(url.searchParams.get("utm_source")).toBe("Instagram");
      expect(url.searchParams.get("utm_medium")).toBe(medium);
    });
  }
  it("keeps the existing registration return destination", () => {
    const url = new URL(withAttribution("/cadastro?next=%2Ffinanceiro", "?utm_source=Instagram&utm_medium=bio"), "https://salbcare.com");
    expect(url.searchParams.get("next")).toBe("/financeiro");
    expect(url.searchParams.get("utm_source")).toBe("Instagram");
  });
  it("does not propagate financial values or unrelated parameters", () => {
    expect(attributionSearch("?renda=10000&reserva=60000&email=teste&utm_source=Instagram")).toBe("utm_source=Instagram");
  });
});