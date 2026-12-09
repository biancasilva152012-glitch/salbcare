import { describe, expect, it } from "vitest";
import { parseCurrencyInput } from "../CampoMoeda";
import { getInsightKey } from "../ResumoDiagnostico";
import { calculateDiagnostic } from "../useDiagnosticoFinanceiro";
import { createEmptyDiagnostic } from "../diagnosticoTypes";

describe("diagnóstico progressivo", () => {
  it("não gera orientação de investimento sem renda e custos", () => {
    const result = calculateDiagnostic(createEmptyDiagnostic());
    expect(result.hasEstimate).toBe(false);
    expect(result.monthlyDirection).toBe(0);
    expect(getInsightKey(result)).toBe("incomplete");
  });
  it("mostra uma primeira estimativa com renda e custo pessoal, sem patrimônio ou objetivos", () => {
    const data = createEmptyDiagnostic();
    data.profile.monthlyIncome = 10000;
    data.costs.personalMonthly = 2000;
    const result = calculateDiagnostic(data);
    expect(result.hasEstimate).toBe(true);
    expect(result.reserveTarget).toBe(12000);
    expect(result.monthlyCapacity).toBe(8000);
  });
});

describe("valores financeiros locais", () => {
  it("interpreta dez mil reais com separadores brasileiros", () => {
    expect(parseCurrencyInput("10.000")).toBe(10000);
    expect(parseCurrencyInput("R$ 10.000,50")).toBe(10000.5);
  });
  it("interpreta decimal inglês sem multiplicar por mil", () => {
    expect(parseCurrencyInput("10,000.50")).toBe(10000.5);
  });
  it("rejeita entradas negativas ou inválidas", () => {
    expect(parseCurrencyInput("-1000")).toBeNull();
    expect(parseCurrencyInput("abc")).toBeNull();
    expect(parseCurrencyInput("")).toBeNull();
  });
});