import {
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ASSET_TYPES, type DiagnosticLanguage, type FinancialDiagnosticData } from "./diagnosticoTypes";
import type { DiagnosticCopy } from "./diagnosticoCopy";
import type { FinancialDiagnosticResult } from "./useDiagnosticoFinanceiro";
import { formatDiagnosticMoney } from "./diagnosticoFormat";

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--secondary))",
  "hsl(var(--success))",
  "hsl(var(--muted-foreground))",
  "hsl(var(--accent-foreground))",
  "hsl(var(--ring))",
  "hsl(var(--gold))",
];

interface Props {
  data: FinancialDiagnosticData;
  result: FinancialDiagnosticResult;
  copy: DiagnosticCopy;
  language: DiagnosticLanguage;
}

export default function GraficosFinanceiros({ data, result, copy, language }: Props) {
  const assetData = ASSET_TYPES.map((type) => ({
    type,
    name: copy.assetLabels[type],
    value: Math.max(0, data.assets[type] ?? 0),
  })).filter((item) => item.value > 0);

  return (
    <div className="fd-charts">
      {assetData.length > 0 && (
        <section className="fd-chart-card" aria-label={copy.assetsDistribution}>
          <h3>{copy.assetsDistribution}</h3>
          <div className="fd-donut-wrap">
            <div className="fd-donut" role="img" aria-label={`${copy.totalAssets}: ${formatDiagnosticMoney(result.totalAssets, language)}`}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={assetData} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={2} stroke="none">
                    {assetData.map((item, index) => <Cell key={item.type} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(value) => formatDiagnosticMoney(Number(value), language)} />
                </PieChart>
              </ResponsiveContainer>
              <div className="fd-donut-total">
                <strong>{formatDiagnosticMoney(result.totalAssets, language)}</strong>
                <span>{copy.totalAssets}</span>
              </div>
            </div>
            <ul className="fd-legend">
              {assetData.map((item, index) => (
                <li key={item.type}>
                  <span className="fd-legend-dot" style={{ background: COLORS[index % COLORS.length] }} />
                  <span>{item.name}</span>
                  <strong>{Math.round((item.value / result.totalAssets) * 100)}%</strong>
                </li>
              ))}
            </ul>
          </div>
          <dl className="fd-patrimony-kpis">
            <div><dt>{copy.liquidAssets}</dt><dd>{formatDiagnosticMoney(result.liquidAssets, language)}</dd></div>
            <div><dt>{copy.netWorth}</dt><dd>{formatDiagnosticMoney(result.netWorth, language)}</dd></div>
          </dl>
        </section>
      )}

      {data.goals.length > 0 && (
        <section className="fd-chart-card">
          <h3>{copy.goalSummary}</h3>
          <div className="fd-table-scroll">
            <table className="fd-table">
              <thead><tr><th>{copy.goal}</th><th>{copy.monthlyContribution}</th></tr></thead>
              <tbody>
                {data.goals.map((goal) => {
                  const calculation = result.goalCalculations.find((item) => item.id === goal.id);
                  return <tr key={goal.id}><td>{copy.goalTypes[goal.type]}</td><td>{formatDiagnosticMoney(calculation?.requiredMonthly ?? 0, language)}</td></tr>;
                })}
              </tbody>
              <tfoot><tr><th>{copy.total}</th><th>{formatDiagnosticMoney(result.totalGoalsMonthly, language)}</th></tr></tfoot>
            </table>
          </div>
          {data.goals.map((goal) => {
            const calculation = result.goalCalculations.find((item) => item.id === goal.id);
            if (!calculation || calculation.projection.length === 0) return null;
            return (
              <div className="fd-goal-chart" key={goal.id}>
                <h4>{copy.goalTypes[goal.type]}</h4>
                <p>{copy.projection}</p>
                <div role="img" aria-label={`${copy.goalTypes[goal.type]}: ${copy.projection}`}>
                  <ResponsiveContainer width="100%" height={190}>
                    <LineChart data={calculation.projection} margin={{ top: 12, right: 12, bottom: 0, left: 0 }}>
                      <XAxis dataKey="month" tickLine={false} axisLine={false} minTickGap={40} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                      <YAxis hide domain={[0, Math.max(1, goal.targetValue ?? 0)]} />
                      <Tooltip
                        labelFormatter={(month) => `${copy.month} ${month}`}
                        formatter={(value) => [formatDiagnosticMoney(Number(value), language), copy.monthlyContribution]}
                      />
                      <Line type="monotone" dataKey="value" stroke="hsl(var(--secondary))" strokeWidth={3} dot={false} isAnimationActive={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
