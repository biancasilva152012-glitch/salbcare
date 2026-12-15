/**
 * The free diagnostic must end inside the platform and keep its answers on the
 * device. Those are the behaviours the owner asked for before any signup.
 */
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import {
  DIAGNOSTIC_STORAGE_KEY,
  useDiagnosticoFinanceiro,
} from "@/components/financeiro/useDiagnosticoFinanceiro";
import { DIAGNOSTIC_RESULT_PATH } from "@/components/financeiro/diagnosticAccount";

describe("percurso do diagnóstico gratuito", () => {
  beforeEach(() => localStorage.clear());

  it("conclui levando ao resultado dentro da plataforma", () => {
    expect(DIAGNOSTIC_RESULT_PATH).toBe("/diagnostico/resultado");
  });

  it("mantém as respostas no navegador depois de recarregar", () => {
    const first = renderHook(() => useDiagnosticoFinanceiro());
    act(() => {
      first.result.current.update((current) => ({
        ...current,
        profile: { ...current.profile, monthlyIncome: 8000 },
        costs: { ...current.costs, personalMonthly: 4000 },
      }));
    });
    first.unmount();

    const second = renderHook(() => useDiagnosticoFinanceiro());
    expect(second.result.current.data.profile.monthlyIncome).toBe(8000);
    expect(second.result.current.result.hasEstimate).toBe(true);
  });

  it("remove o armazenamento quando o diagnóstico é limpo", () => {
    const first = renderHook(() => useDiagnosticoFinanceiro());
    act(() => {
      first.result.current.update((current) => ({
        ...current,
        profile: { ...current.profile, monthlyIncome: 8000 },
      }));
    });
    expect(localStorage.getItem(DIAGNOSTIC_STORAGE_KEY)).not.toBeNull();

    act(() => first.result.current.clear());
    expect(localStorage.getItem(DIAGNOSTIC_STORAGE_KEY)).toBeNull();
  });
});
