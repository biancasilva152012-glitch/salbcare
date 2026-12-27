import type { DiagnosticLanguage } from "./diagnosticoTypes";
import type { DiagnosticCopy } from "./diagnosticoCopy";
import type { FinancialDiagnosticResult } from "./useDiagnosticoFinanceiro";
import { formatDiagnosticMoney, formatDiagnosticMonths } from "./diagnosticoFormat";

interface Props {
  result: FinancialDiagnosticResult;
  copy: DiagnosticCopy;
  language: DiagnosticLanguage;
  compact?: boolean;
}

export type InsightKey = "negative" | "debt" | "reserve" | "goals" | "long_term" | "incomplete";

export function getInsightKey(result: FinancialDiagnosticResult): InsightKey {
  if (!result.hasEstimate) return "incomplete";
  if (result.signedMonthlyCapacity < 0) return "negative";
  return result.priority === "none" ? "incomplete" : result.priority;
}

export default function ResumoDiagnostico({ result, copy, language, compact = false }: Props) {
  const insight = getInsightKey(result);
  const status = result.status;

  if (compact) {
    return (
      <div className="fd-compact-kpis" aria-live="polite">
        <div>
          <span>{copy.reserveIdeal}</span>
          <strong>{result.hasEstimate ? formatDiagnosticMoney(result.reserveTarget, language) : "R$ 0"}</strong>
        </div>
        <div>
          <span>{copy.monthlyDirection}</span>
          <strong>{result.hasEstimate ? formatDiagnosticMoney(result.monthlyDirection, language) : "R$ 0"}</strong>
        </div>
        <span className={`fd-status fd-status-${status}`}>{copy.status[status]}</span>
      </div>
    );
  }

  return (
    <section id="resultado-diagnostico" className="fd-summary-card" aria-live="polite">
      <div className="fd-summary-heading">
        <p className="fd-eyebrow">{copy.summary}</p>
        <span className={`fd-status fd-status-${status}`}>{copy.status[status]}</span>
      </div>

      {!result.hasEstimate ? (
        <p className="fd-empty-summary">{copy.emptySummary}</p>
      ) : (
        <>
          <div className="fd-primary-result">
            <span>{copy.reserveIdeal}</span>
            <strong>{formatDiagnosticMoney(result.reserveTarget, language)}</strong>
            <p>{formatDiagnosticMonths(result.reserveMonths, language)} · {copy.coverageToday}: {formatDiagnosticMonths(result.currentCoverageMonths, language)}</p>
          </div>

          <div className="fd-result-grid">
            <div><span>{copy.reserveCurrent}</span><strong>{formatDiagnosticMoney(result.liquidAssets, language)}</strong></div>
            <div><span>{copy.reserveRemaining}</span><strong>{formatDiagnosticMoney(result.reserveGap, language)}</strong></div>
            <div>
              <span>{copy.monthlyCapacity}</span>
              <strong>{formatDiagnosticMoney(result.monthlyCapacity, language)}</strong>
              <small>{copy.capacityHint}</small>
            </div>
            {result.monthlyDirection > 0 && <div>
              <span>{copy.monthlyDirection}</span>
              <strong>{formatDiagnosticMoney(result.monthlyDirection, language)}</strong>
              <small>Guarde 70% da sua sobra e mantenha 30% para imprevistos do mês.</small>
              <small>{copy.priorities[result.priority]}</small>
            </div>}
          </div>

          {result.monthlyDirection <= 0 ? <p className="fd-reserve-time">Sua sobra está zerada ou negativa. Revise os custos e organize o mês com a mentora antes de definir quanto guardar.</p> : <p className="fd-reserve-time">
            {result.reserveCompletionMonths === 0
              ? copy.reserveComplete
              : result.reserveCompletionMonths === null
                ? copy.reserveNoCapacity
                : copy.reserveCompletion.replace("{count}", String(result.reserveCompletionMonths))}
          </p>}

          <div className="fd-interpretation">
            <div><h3>{copy.situation}</h3><p>{copy.situations[status]}</p></div>
            <div><h3>{copy.attention}</h3><p>{copy.attentions[insight]}</p></div>
            <div>
              <h3>{copy.recommendations}</h3>
              <ol>{copy.recommendationSets[insight].map((recommendation) => <li key={recommendation}>{recommendation}</li>)}</ol>
            </div>
            <div className="fd-next-action"><h3>{copy.nextAction}</h3><p>{copy.nextActions[insight]}</p></div>
          </div>
        </>
      )}
      <p className="fd-disclaimer">{copy.disclaimer}</p>
    </section>
  );
}
