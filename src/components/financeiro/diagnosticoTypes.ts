export type DiagnosticLanguage = "pt" | "en" | "es";
export type WorkProfile = "autonomo" | "clinica" | "socio";
export type Profession = "dentista" | "fisioterapeuta" | "outro";
export type IncomeVariation = "estavel" | "oscila_pouco" | "oscila_muito";
export type AssetType =
  | "cash"
  | "liquid_reserve"
  | "liquid_investments"
  | "real_estate"
  | "vehicles"
  | "equipment"
  | "other";
export type GoalType = "travel" | "clinic_expansion" | "equipment" | "independence" | "other";

export interface FinancialGoal {
  id: string;
  type: GoalType;
  targetValue: number | null;
  initialContribution: number | null;
  termMonths: number | null;
}

export interface FinancialDiagnosticData {
  profile: {
    workProfile: WorkProfile;
    profession: Profession;
    monthlyIncome: number | null;
    incomeVariation: IncomeVariation;
  };
  costs: {
    personalMonthly: number | null;
    fixedProfessionalMonthly: number | null;
    debtPaymentsMonthly: number | null;
    hasHighInterestDebt: boolean;
    totalDebtBalance: number | null;
  };
  assets: Partial<Record<AssetType, number | null>>;
  goals: FinancialGoal[];
  updatedAt: string | null;
}

export const ASSET_TYPES: AssetType[] = [
  "cash",
  "liquid_reserve",
  "liquid_investments",
  "real_estate",
  "vehicles",
  "equipment",
  "other",
];

export const GOAL_TYPES: GoalType[] = ["travel", "clinic_expansion", "equipment", "independence", "other"];

export const createEmptyDiagnostic = (): FinancialDiagnosticData => ({
  profile: {
    workProfile: "autonomo",
    profession: "dentista",
    monthlyIncome: null,
    incomeVariation: "estavel",
  },
  costs: {
    personalMonthly: null,
    fixedProfessionalMonthly: null,
    debtPaymentsMonthly: null,
    hasHighInterestDebt: false,
    totalDebtBalance: null,
  },
  assets: {},
  goals: [],
  updatedAt: null,
});

const nonNegative = (value: unknown): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
};

const oneOf = <T extends string>(value: unknown, options: readonly T[], fallback: T): T =>
  typeof value === "string" && options.includes(value as T) ? (value as T) : fallback;

/** Sanitizes stored data so malformed, negative or non-finite values never reach the formulas. */
export function sanitizeDiagnostic(value: unknown): FinancialDiagnosticData {
  const empty = createEmptyDiagnostic();
  if (!value || typeof value !== "object") return empty;
  const raw = value as Partial<FinancialDiagnosticData>;
  const profile = raw.profile && typeof raw.profile === "object" ? raw.profile : empty.profile;
  const costs = raw.costs && typeof raw.costs === "object" ? raw.costs : empty.costs;
  const rawAssets = raw.assets && typeof raw.assets === "object" ? raw.assets : {};

  const assets: FinancialDiagnosticData["assets"] = {};
  for (const type of ASSET_TYPES) {
    const parsed = nonNegative((rawAssets as Record<string, unknown>)[type]);
    if (parsed !== null) assets[type] = parsed;
  }

  const goals = Array.isArray(raw.goals)
    ? raw.goals.slice(0, 20).flatMap((goal, index) => {
        if (!goal || typeof goal !== "object") return [];
        const item = goal as Partial<FinancialGoal>;
        const term = nonNegative(item.termMonths);
        return [{
          id: typeof item.id === "string" && item.id ? item.id : `goal-${index + 1}`,
          type: oneOf(item.type, GOAL_TYPES, "other"),
          targetValue: nonNegative(item.targetValue),
          initialContribution: nonNegative(item.initialContribution),
          termMonths: term === null ? null : Math.min(600, Math.max(1, Math.round(term))),
        }];
      })
    : [];

  return {
    profile: {
      workProfile: oneOf(profile.workProfile, ["autonomo", "clinica", "socio"] as const, "autonomo"),
      profession: oneOf(profile.profession, ["dentista", "fisioterapeuta", "outro"] as const, "dentista"),
      monthlyIncome: nonNegative(profile.monthlyIncome),
      incomeVariation: oneOf(profile.incomeVariation, ["estavel", "oscila_pouco", "oscila_muito"] as const, "estavel"),
    },
    costs: {
      personalMonthly: nonNegative(costs.personalMonthly),
      fixedProfessionalMonthly: nonNegative(costs.fixedProfessionalMonthly),
      debtPaymentsMonthly: nonNegative(costs.debtPaymentsMonthly),
      hasHighInterestDebt: costs.hasHighInterestDebt === true,
      totalDebtBalance: nonNegative(costs.totalDebtBalance),
    },
    assets,
    goals,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null,
  };
}
