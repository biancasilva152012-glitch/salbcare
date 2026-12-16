import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ASSET_TYPES,
  createEmptyDiagnostic,
  sanitizeDiagnostic,
  type FinancialDiagnosticData,
  type FinancialGoal,
} from "./diagnosticoTypes";

export const DIAGNOSTIC_STORAGE_KEY = "salbcare_public_financial_diagnostic_v1";

export type DiagnosticPriority = "debt" | "reserve" | "goals" | "long_term" | "none";
export type DiagnosticStatus = "green" | "yellow" | "red" | "incomplete";

export interface GoalCalculation {
  id: string;
  requiredMonthly: number;
  projection: Array<{ month: number; value: number }>;
}

export interface FinancialDiagnosticResult {
  hasEstimate: boolean;
  reserveMonths: number;
  monthlyNeeds: number;
  reserveTarget: number;
  liquidAssets: number;
  currentCoverageMonths: number;
  reserveGap: number;
  reserveProgress: number;
  signedMonthlyCapacity: number;
  monthlyCapacity: number;
  monthlyDirection: number;
  priority: DiagnosticPriority;
  status: DiagnosticStatus;
  reserveCompletionMonths: number | null;
  totalAssets: number;
  netWorth: number;
  monthlyFlow: number;
  totalGoalsMonthly: number;
  goalCalculations: GoalCalculation[];
}

const amount = (value: number | null | undefined) =>
  typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;

/** Official SalbCare rule: the ideal reserve covers six months of monthly costs. */
export const RESERVE_MONTHS = 6;

/**
 * The reserve always covers RESERVE_MONTHS of personal plus fixed professional
 * costs, excluding debt installments. Income variation only shapes the
 * educational guidance, never the target.
 */
export function getReserveMonths(_data?: FinancialDiagnosticData): number {
  return RESERVE_MONTHS;
}

export interface ReserveSimulation {
  months: number | null;
  projection: Array<{ month: number; value: number }>;
}

/** Linear reserve projection without returns: months until the gap is covered. */
export function simulateReserve(current: number, target: number, monthlyContribution: number): ReserveSimulation {
  const start = amount(current);
  const goal = amount(target);
  const monthly = amount(monthlyContribution);
  const gap = Math.max(0, goal - start);
  if (gap === 0) return { months: 0, projection: [{ month: 0, value: start }] };
  if (monthly === 0) return { months: null, projection: [] };
  const months = Math.ceil(gap / monthly);
  const length = Math.min(months, 600);
  const projection = Array.from({ length: length + 1 }, (_, month) => ({
    month,
    value: Math.min(goal, start + monthly * month),
  }));
  return { months, projection };
}

/** Linear goal contribution: remaining amount divided by the desired term. */
export function calculateGoal(goal: FinancialGoal): GoalCalculation {
  const target = amount(goal.targetValue);
  const initial = amount(goal.initialContribution);
  const term = Math.min(600, Math.max(0, Math.round(amount(goal.termMonths))));
  const requiredMonthly = term > 0 ? Math.max(0, target - initial) / term : 0;
  const projection = Array.from({ length: term + 1 }, (_, month) => ({
    month,
    value: Math.min(target, initial + requiredMonthly * month),
  }));
  return { id: goal.id, requiredMonthly, projection };
}

/**
 * All formulas live here so the UI, PDF and a future AI mentor share the same
 * result. Monthly capacity is income minus all monthly costs. Direction uses
 * that real capacity, never an arbitrary income percentage. Allocation follows
 * high-interest debt, reserve, goals and long-term wealth, in this order.
 */
export function calculateDiagnostic(dataInput: FinancialDiagnosticData): FinancialDiagnosticResult {
  const data = sanitizeDiagnostic(dataInput);
  const income = amount(data.profile.monthlyIncome);
  const personal = amount(data.costs.personalMonthly);
  const fixed = amount(data.costs.fixedProfessionalMonthly);
  const debtPayments = amount(data.costs.debtPaymentsMonthly);
  const debtBalance = amount(data.costs.totalDebtBalance);
  const monthlyNeeds = personal + fixed;
  const reserveMonths = getReserveMonths(data);
  const reserveTarget = monthlyNeeds * reserveMonths;

  const liquidAssets = (["cash", "liquid_reserve", "liquid_investments"] as const)
    .reduce((sum, type) => sum + amount(data.assets[type]), 0);
  const totalAssets = ASSET_TYPES.reduce((sum, type) => sum + amount(data.assets[type]), 0);
  const netWorth = totalAssets - debtBalance;
  const monthlyFlow = income - personal - fixed - debtPayments;
  const monthlyCapacity = Math.max(0, monthlyFlow);
  const reserveGap = Math.max(0, reserveTarget - liquidAssets);
  const goalCalculations = data.goals.map(calculateGoal);
  const totalGoalsMonthly = goalCalculations.reduce((sum, goal) => sum + goal.requiredMonthly, 0);

  const hasHighInterestDebt = data.costs.hasHighInterestDebt && debtBalance > 0;
  const priority: DiagnosticPriority = hasHighInterestDebt
    ? "debt"
    : reserveGap > 0
      ? "reserve"
      : totalGoalsMonthly > 0
        ? "goals"
        : "long_term";

  const hasEstimate = income > 0 && (data.costs.personalMonthly !== null || data.costs.fixedProfessionalMonthly !== null);
  const debtMonths = hasHighInterestDebt && monthlyCapacity > 0 ? Math.ceil(debtBalance / monthlyCapacity) : 0;
  const reserveCompletionMonths = reserveGap === 0
    ? 0
    : monthlyCapacity > 0
      ? debtMonths + Math.ceil(reserveGap / monthlyCapacity)
      : null;

  const status: DiagnosticStatus = !hasEstimate
    ? "incomplete"
    : monthlyFlow < 0 || (monthlyNeeds > 0 && liquidAssets === 0)
      ? "red"
      : hasHighInterestDebt || reserveGap > 0
        ? "yellow"
        : "green";

  return {
    hasEstimate,
    reserveMonths,
    monthlyNeeds,
    reserveTarget,
    liquidAssets,
    currentCoverageMonths: monthlyNeeds > 0 ? liquidAssets / monthlyNeeds : 0,
    reserveGap,
    reserveProgress: reserveTarget > 0 ? Math.min(100, Math.round((liquidAssets / reserveTarget) * 100)) : 0,
    signedMonthlyCapacity: monthlyFlow,
    monthlyCapacity,
    monthlyDirection: monthlyCapacity,
    priority: hasEstimate ? priority : "none",
    status,
    reserveCompletionMonths,
    totalAssets,
    netWorth,
    monthlyFlow,
    totalGoalsMonthly,
    goalCalculations,
  };
}

function readStoredDiagnostic(): FinancialDiagnosticData {
  if (typeof window === "undefined") return createEmptyDiagnostic();
  try {
    const raw = window.localStorage.getItem(DIAGNOSTIC_STORAGE_KEY);
    return raw ? sanitizeDiagnostic(JSON.parse(raw)) : createEmptyDiagnostic();
  } catch {
    return createEmptyDiagnostic();
  }
}

export function useDiagnosticoFinanceiro() {
  const [data, setData] = useState<FinancialDiagnosticData>(readStoredDiagnostic);

  useEffect(() => {
    try {
      if (data.updatedAt) window.localStorage.setItem(DIAGNOSTIC_STORAGE_KEY, JSON.stringify(data));
      else window.localStorage.removeItem(DIAGNOSTIC_STORAGE_KEY);
    } catch {
      // The diagnosis still works when storage is unavailable.
    }
  }, [data]);

  const update = useCallback((updater: (current: FinancialDiagnosticData) => FinancialDiagnosticData) => {
    setData((current) => ({ ...updater(current), updatedAt: new Date().toISOString() }));
  }, []);

  const clear = useCallback(() => {
    setData(createEmptyDiagnostic());
    try {
      window.localStorage.removeItem(DIAGNOSTIC_STORAGE_KEY);
    } catch {
      // Nothing else is required when storage is unavailable.
    }
  }, []);

  const result = useMemo(() => calculateDiagnostic(data), [data]);
  return { data, update, clear, result };
}
