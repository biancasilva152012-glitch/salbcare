import { describe, expect, it } from "vitest";
import { attributionSearch, withAttribution } from "../useFunnelAttribution";

describe("Instagram funnel attribution", () => {
  for (const medium of ["bio", "Stories", "DM"]) {
    it(`preserves Instagram ${medium} through blog, article, diagnostic and app`, () => {
      let query = `?utm_source=Instagram&utm_medium=${medium}`;
      for (const path of ["/blog", "/blog/reserva-de-emergencia-dentista", "/diagnostico", "/dashboard?origem=diagnostico", "/cadastro?next=%2Fdashboard"]) {
        const url = new URL(withAttribution(path, query), "https://salbcare.com");
        expect(url.searchParams.get("utm_source")).toBe("Instagram");
        expect(url.searchParams.get("utm_medium")).toBe(medium);
        query = url.search;
      }
    });
  }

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