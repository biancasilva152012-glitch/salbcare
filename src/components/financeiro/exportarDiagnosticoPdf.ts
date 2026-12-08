import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { DiagnosticLanguage, FinancialDiagnosticData } from "./diagnosticoTypes";
import type { DiagnosticCopy } from "./diagnosticoCopy";
import type { FinancialDiagnosticResult } from "./useDiagnosticoFinanceiro";
import { getInsightKey } from "./ResumoDiagnostico";
import { formatDiagnosticMoney, formatDiagnosticMonths } from "./diagnosticoFormat";

export function exportarDiagnosticoPdf(
  data: FinancialDiagnosticData,
  result: FinancialDiagnosticResult,
  copy: DiagnosticCopy,
  language: DiagnosticLanguage,
) {
  const doc = new jsPDF();
  const money = (value: number) => formatDiagnosticMoney(value, language);
  const insight = getInsightKey(result);
  let y = 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.text(copy.pdfTitle, 14, y);
  y += 9;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(copy.disclaimer, 14, y);
  y += 12;

  autoTable(doc, {
    startY: y,
    head: [[copy.reserveIdeal, copy.monthlyCapacity, copy.monthlyDirection]],
    body: [[money(result.reserveTarget), money(result.monthlyCapacity), money(result.monthlyDirection)]],
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: [15, 31, 58], textColor: 255 },
    theme: "grid",
  });
  y = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  doc.setTextColor(20, 20, 20);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(copy.situation, 14, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(doc.splitTextToSize(copy.situations[result.status], 180), 14, y);
  y += 16;
  doc.setFont("helvetica", "bold");
  doc.text(copy.attention, 14, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.text(doc.splitTextToSize(copy.attentions[insight], 180), 14, y);
  y += 18;

  doc.setFont("helvetica", "bold");
  doc.text(copy.recommendations, 14, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  for (const [index, recommendation] of copy.recommendationSets[insight].entries()) {
    const lines = doc.splitTextToSize(`${index + 1}. ${recommendation}`, 180);
    doc.text(lines, 14, y);
    y += lines.length * 5 + 2;
  }
  y += 4;
  doc.setFont("helvetica", "bold");
  doc.text(copy.nextAction, 14, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.text(doc.splitTextToSize(copy.nextActions[insight], 180), 14, y);
  y += 12;

  const coverage = `${copy.coverageToday}: ${formatDiagnosticMonths(result.currentCoverageMonths, language)}`;
  const reserveTime = result.reserveCompletionMonths === 0
    ? copy.reserveComplete
    : result.reserveCompletionMonths === null
      ? copy.reserveNoCapacity
      : copy.reserveCompletion.replace("{count}", String(result.reserveCompletionMonths));
  doc.text(doc.splitTextToSize(`${coverage}. ${reserveTime}`, 180), 14, y);
  y += 14;

  autoTable(doc, {
    startY: y,
    head: [[copy.totalAssets, copy.liquidAssets, copy.netWorth, copy.monthlyFlow]],
    body: [[money(result.totalAssets), money(result.liquidAssets), money(result.netWorth), money(result.monthlyFlow)]],
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [15, 31, 58], textColor: 255 },
  });
  y = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  if (data.goals.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [[copy.goal, copy.monthlyContribution]],
      body: [
        ...data.goals.map((goal) => [
          copy.goalTypes[goal.type],
          money(result.goalCalculations.find((item) => item.id === goal.id)?.requiredMonthly ?? 0),
        ]),
        [copy.total, money(result.totalGoalsMonthly)],
      ],
      styles: { fontSize: 10, cellPadding: 4 },
      headStyles: { fillColor: [15, 31, 58], textColor: 255 },
    });
  }

  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(copy.pdfGenerated, 14, 288);
  }
  doc.save(`salbcare-diagnostico-financeiro-${new Date().toISOString().slice(0, 10)}.pdf`);
}
