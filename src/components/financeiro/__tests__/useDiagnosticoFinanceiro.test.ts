import { describe, expect, it } from "vitest";
import { createEmptyDiagnostic, sanitizeDiagnostic } from "../diagnosticoTypes";
import { calculateDiagnostic, calculateGoal, getReserveMonths } from "../useDiagnosticoFinanceiro";

const base = () => {
  const data = createEmptyDiagnostic();
  data.profile.monthlyIncome = 10000;
  data.costs.personalMonthly = 2000;
  data.costs.fixedProfessionalMonthly = 1000;
  data.costs.debtPaymentsMonthly = 0;
  return data;
};

describe("diagnóstico financeiro público", () => {
  it("usa 12 meses para autônomo com renda que oscila muito", () => {
    const data = base();
    data.profile.incomeVariation = "oscila_muito";
    expect(getReserveMonths(data)).toBe(12);
    expect(calculateDiagnostic(data).reserveTarget).toBe(36000);
  });

  it("usa 9 meses para autônomo com renda que oscila pouco", () => {
    const data = base();
    data.profile.incomeVariation = "oscila_pouco";
    expect(getReserveMonths(data)).toBe(9);
  });

  it("usa 6 meses para renda estável ou clínica estruturada", () => {
    const stable = base();
    expect(getReserveMonths(stable)).toBe(6);
    stable.profile.workProfile = "clinica";
    stable.profile.incomeVariation = "oscila_muito";
    expect(getReserveMonths(stable)).toBe(6);
  });

  it("não considera imóveis, veículos ou equipamentos como reserva", () => {
    const data = base();
    data.assets = { real_estate: 500000, vehicles: 80000, equipment: 50000 };
    const result = calculateDiagnostic(data);
    expect(result.totalAssets).toBe(630000);
    expect(result.liquidAssets).toBe(0);
    expect(result.reserveGap).toBe(18000);
  });

  it("separa dinheiro em conta, reserva e investimentos líquidos para a cobertura", () => {
    const data = base();
    data.assets = { cash: 1000, liquid_reserve: 2000, liquid_investments: 3000 };
    expect(calculateDiagnostic(data).currentCoverageMonths).toBe(2);
  });

  it("zera a capacidade de investimento quando os custos superam a renda", () => {
    const data = base();
    data.profile.monthlyIncome = 2500;
    data.assets = { cash: 1000 };
    const result = calculateDiagnostic(data);
    expect(result.signedMonthlyCapacity).toBe(-500);
    expect(result.monthlyCapacity).toBe(0);
    expect(result.monthlyDirection).toBe(0);
    expect(result.status).toBe("red");
    expect(result.reserveCompletionMonths).toBeNull();
  });

  it("prioriza dívidas caras e calcula o prazo sequencial da reserva", () => {
    const data = base();
    data.profile.monthlyIncome = 10000;
    data.costs.hasHighInterestDebt = true;
    data.costs.totalDebtBalance = 7000;
    data.assets = { cash: 0 };
    const result = calculateDiagnostic(data);
    expect(result.priority).toBe("debt");
    expect(result.monthlyDirection).toBe(7000);
    expect(result.reserveCompletionMonths).toBe(4);
  });

  it("usa a capacidade real, sem percentual arbitrário da renda", () => {
    const data = base();
    data.profile.monthlyIncome = 8000;
    data.costs.debtPaymentsMonthly = 1000;
    const result = calculateDiagnostic(data);
    expect(result.monthlyCapacity).toBe(4000);
    expect(result.monthlyDirection).toBe(4000);
    expect(result.priority).toBe("reserve");
  });

  it("calcula objetivo com projeção linear e sem rentabilidade", () => {
    const goal = calculateGoal({ id: "g1", type: "travel", targetValue: 12000, initialContribution: 2000, termMonths: 10 });
    expect(goal.requiredMonthly).toBe(1000);
    expect(goal.projection[0].value).toBe(2000);
    expect(goal.projection[5].value).toBe(7000);
    expect(goal.projection[10].value).toBe(12000);
  });

  it("subtrai o saldo devedor do patrimônio líquido", () => {
    const data = base();
    data.assets = { cash: 10000, real_estate: 100000 };
    data.costs.totalDebtBalance = 25000;
    expect(calculateDiagnostic(data).netWorth).toBe(85000);
  });

  it("sanitiza campos negativos, inválidos e prazos extremos", () => {
    const data = base();
    data.profile.monthlyIncome = -100;
    data.costs.personalMonthly = Number.NaN;
    data.goals = [{ id: "g", type: "other", targetValue: -5, initialContribution: null, termMonths: 9999 }];
    const safe = sanitizeDiagnostic(data);
    expect(safe.profile.monthlyIncome).toBeNull();
    expect(safe.costs.personalMonthly).toBeNull();
    expect(safe.goals[0].targetValue).toBeNull();
    expect(safe.goals[0].termMonths).toBe(600);
  });
});
