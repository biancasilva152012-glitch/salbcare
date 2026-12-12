import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { useAuth } from "@/contexts/AuthContext";
import { useFunnelAttribution } from "@/hooks/useFunnelAttribution";
import CampoMoeda from "@/components/financeiro/CampoMoeda";
import GraficosFinanceiros from "@/components/financeiro/GraficosFinanceiros";
import ResumoDiagnostico from "@/components/financeiro/ResumoDiagnostico";
import { DIAGNOSTIC_COPY } from "@/components/financeiro/diagnosticoCopy";
import { ASSET_TYPES, GOAL_TYPES, type DiagnosticLanguage, type FinancialDiagnosticData, type FinancialGoal } from "@/components/financeiro/diagnosticoTypes";
import { useDiagnosticoFinanceiro } from "@/components/financeiro/useDiagnosticoFinanceiro";
import { formatDiagnosticMoney } from "@/components/financeiro/diagnosticoFormat";
import "./financeiro.css";

// Only funnel milestones are tracked, never financial amounts or profile values.
function trackMilestone(event: string, step?: number) {
  window.gtag?.("event", event, { ...(step === undefined ? {} : { step }), send_to: "G-117MVSM8LG" });
}

export default function Financeiro() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const attributedLink = useFunnelAttribution();
  const { data, update, clear, result } = useDiagnosticoFinanceiro();
  const [language, setLanguage] = useState<DiagnosticLanguage>("pt");
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const started = useRef(false);
  const completedSteps = useRef(new Set<number>());
  const copy = DIAGNOSTIC_COPY[language];

  useEffect(() => {
    if (!data.updatedAt || started.current) return;
    started.current = true;
    trackMilestone("financial_diagnostic_started");
  }, [data.updatedAt]);

  const setProfile = <K extends keyof FinancialDiagnosticData["profile"]>(key: K, value: FinancialDiagnosticData["profile"][K]) =>
    update(current => ({ ...current, profile: { ...current.profile, [key]: value } }));
  const setCost = <K extends keyof FinancialDiagnosticData["costs"]>(key: K, value: FinancialDiagnosticData["costs"][K]) =>
    update(current => ({ ...current, costs: { ...current.costs, [key]: value } }));
  const setGoal = (id: string, patch: Partial<FinancialGoal>) =>
    update(current => ({ ...current, goals: current.goals.map(goal => goal.id === id ? { ...goal, ...patch } : goal) }));

  const advance = (skipped = false) => {
    if (!skipped && !completedSteps.current.has(step)) {
      completedSteps.current.add(step);
      trackMilestone("financial_diagnostic_block_completed", step + 1);
    }
    if (step < 3) setStep(step + 1);
    else {
      if (!finished) trackMilestone("financial_diagnostic_completed");
      setFinished(true);
      requestAnimationFrame(() => document.getElementById("resultado-diagnostico")?.scrollIntoView({ behavior: "auto", block: "start" }));
    }
  };

  const selectField = (id: string, label: string, value: string, options: Record<string, string>, change: (value: string) => void) => (
    <div className="fd-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={event => change(event.target.value)}>
        {Object.entries(options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </div>
  );

  const download = async () => {
    const { exportarDiagnosticoPdf } = await import("@/components/financeiro/exportarDiagnosticoPdf");
    exportarDiagnosticoPdf(data, result, copy, language);
  };

  return (
    <div className="fd-page" lang={language}>
      <SEOHead title={copy.metaTitle} description={copy.metaDescription} canonical={pathname === "/diagnostico" ? "/diagnostico" : "/financeiro"} />
      <Helmet><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&family=IBM+Plex+Mono:wght@400;500&display=swap" /></Helmet>
      <header className="fd-header"><div className="fd-header-inner">
        <Link className="fd-brand" to={attributedLink("/pro")}>SalbCare</Link>
        <div className="fd-header-controls">
          <Button variant="link" asChild className="fd-button fd-header-platform"><Link to={attributedLink("/pro")}>{copy.platform}</Link></Button>
          {(["pt", "en", "es"] as const).map(lang => <Button key={lang} className="fd-language" variant={language === lang ? "secondary" : "ghost"} aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</Button>)}
        </div>
      </div></header>
      {result.hasEstimate && <div className="fd-mobile-summary"><ResumoDiagnostico compact result={result} copy={copy} language={language} /></div>}
      <main className="fd-container">
        <div className="fd-intro">
          <p className="fd-eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p>{copy.intro}</p><span className="fd-local">{copy.localBadge}</span><p className="fd-disclaimer">{copy.disclaimer}</p>
        </div>
        <div className="fd-layout">
          <section className="fd-form-column" aria-label={copy.steps[step]}>
            <nav className="fd-steps" aria-label={copy.step.replace("{current}", String(step + 1))}>
              {copy.steps.map((label, index) => <Button key={index} variant="ghost" className="fd-step" aria-current={step === index ? "step" : undefined} onClick={() => setStep(index)}>{label}</Button>)}
            </nav>
            <h2>{[copy.profileTitle, copy.costsTitle, copy.assetsTitle, copy.goalsTitle][step]}</h2>
            <p className="fd-form-description">{[copy.profileDescription, copy.costsDescription, copy.assetsDescription, copy.goalsDescription][step]}</p>
            <div className="fd-fields">
              {step === 0 && <>
                {selectField("fd-work", copy.workProfile, data.profile.workProfile, copy.workProfiles, value => setProfile("workProfile", value as FinancialDiagnosticData["profile"]["workProfile"]))}
                {selectField("fd-profession", copy.profession, data.profile.profession, copy.professions, value => setProfile("profession", value as FinancialDiagnosticData["profile"]["profession"]))}
                <CampoMoeda label={copy.monthlyIncome} value={data.profile.monthlyIncome} language={language} onChange={value => setProfile("monthlyIncome", value)} />
                {selectField("fd-variation", copy.incomeVariation, data.profile.incomeVariation, copy.variations, value => setProfile("incomeVariation", value as FinancialDiagnosticData["profile"]["incomeVariation"]))}
              </>}
              {step === 1 && <>
                <CampoMoeda label={copy.personalMonthly} value={data.costs.personalMonthly} language={language} onChange={value => setCost("personalMonthly", value)} />
                <CampoMoeda label={copy.fixedProfessionalMonthly} hint={copy.fixedHint} value={data.costs.fixedProfessionalMonthly} language={language} onChange={value => setCost("fixedProfessionalMonthly", value)} />
                <CampoMoeda label={copy.debtPaymentsMonthly} value={data.costs.debtPaymentsMonthly} language={language} onChange={value => setCost("debtPaymentsMonthly", value)} />
                <CampoMoeda label={copy.debtBalance} hint={copy.debtBalanceHint} value={data.costs.totalDebtBalance} language={language} onChange={value => setCost("totalDebtBalance", value)} />
                <label className="fd-check"><input type="checkbox" checked={data.costs.hasHighInterestDebt} onChange={event => setCost("hasHighInterestDebt", event.target.checked)} />{copy.highInterestDebt}</label>
              </>}
              {step === 2 && ASSET_TYPES.map(type => <CampoMoeda key={type} label={copy.assetLabels[type]} value={data.assets[type] ?? null} language={language} onChange={value => update(current => ({ ...current, assets: { ...current.assets, [type]: value } }))} />)}
              {step === 3 && <>
                {data.goals.map((goal, index) => <section key={goal.id} className="fd-goal">
                  <div className="fd-goal-heading"><h3>{copy.goal} {index + 1}</h3><Button className="fd-button" variant="ghost" onClick={() => update(current => ({ ...current, goals: current.goals.filter(item => item.id !== goal.id) }))}>{copy.removeGoal}</Button></div>
                  <div className="fd-goal-fields">
                    {selectField(`goal-${goal.id}`, copy.goalType, goal.type, Object.fromEntries(GOAL_TYPES.map(type => [type, copy.goalTypes[type]])), value => setGoal(goal.id, { type: value as FinancialGoal["type"] }))}
                    <CampoMoeda label={copy.targetValue} value={goal.targetValue} language={language} onChange={value => setGoal(goal.id, { targetValue: value })} />
                    <CampoMoeda label={copy.initialContribution} value={goal.initialContribution} language={language} onChange={value => setGoal(goal.id, { initialContribution: value })} />
                    <div className="fd-field"><label htmlFor={`term-${goal.id}`}>{copy.termMonths}</label><input id={`term-${goal.id}`} type="number" inputMode="numeric" min={1} max={600} value={goal.termMonths ?? ""} onChange={event => setGoal(goal.id, { termMonths: event.target.value === "" ? null : Math.min(600, Math.max(1, Math.round(Number(event.target.value)))) })} /></div>
                    <p className="fd-hint">{copy.monthlyNeeded}: {formatDiagnosticMoney(result.goalCalculations.find(item => item.id === goal.id)?.requiredMonthly ?? 0, language)}</p>
                  </div>
                </section>)}
                <Button variant="outline" className="fd-button" disabled={data.goals.length >= 20} onClick={() => update(current => ({ ...current, goals: [...current.goals, { id: crypto.randomUUID(), type: "travel", targetValue: null, initialContribution: null, termMonths: null }] }))}>{copy.addGoal}</Button>
              </>}
            </div>
            <div className="fd-navigation">
              {step > 0 && <Button variant="outline" className="fd-button" onClick={() => setStep(step - 1)}>{copy.back}</Button>}
              <Button className="fd-button" onClick={() => advance()}>{step === 3 ? copy.finish : copy.continue}</Button>
            </div>
            {step >= 2 && <Button variant="link" className="fd-button" onClick={() => advance(true)}>{step === 2 ? copy.skipAssets : copy.skipGoals}</Button>}
          </section>
          <aside className="fd-results">
            <ResumoDiagnostico result={result} copy={copy} language={language} />
            <GraficosFinanceiros data={data} result={result} copy={copy} language={language} />
            <div className="fd-final">
              <Button className="fd-button" disabled={!result.hasEstimate} onClick={download}>{copy.download}</Button>
              {finished && result.hasEstimate && <>
              <Button variant="outline" className="fd-button" asChild onClick={() => trackMilestone("financial_diagnostic_save_clicked")}><Link to={attributedLink(user ? "/dashboard" : "/cadastro?next=%2Ffinanceiro")}>{copy.save}</Link></Button>
              {!user && <Button className="fd-button" asChild><Link to={attributedLink("/cadastro?next=%2Ffinanceiro")}>{copy.tryPlatform}</Link></Button>}
              <p className="fd-disclaimer">{copy.disclaimer}</p>
              {!user && <Button variant="link" className="fd-button" asChild><Link to={attributedLink("/login?next=%2Ffinanceiro")}>{copy.login}</Link></Button>}
              <Button variant="link" className="fd-button" asChild><Link to={attributedLink("/pro")}>{copy.platform}</Link></Button>
              </>}
              <p>{copy.savedLocal}</p>
              <Button variant="ghost" className="fd-button" onClick={() => { if (window.confirm(copy.clearConfirm)) { clear(); setStep(0); setFinished(false); started.current = false; completedSteps.current.clear(); } }}>{copy.clear}</Button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}