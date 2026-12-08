import type { DiagnosticLanguage } from "./diagnosticoTypes";

export const diagnosticLocale = (language: DiagnosticLanguage) =>
  ({ pt: "pt-BR", en: "en-US", es: "es-ES" })[language];

export function formatDiagnosticMoney(value: number, language: DiagnosticLanguage) {
  return new Intl.NumberFormat(diagnosticLocale(language), {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatDiagnosticMonths(value: number, language: DiagnosticLanguage) {
  const rounded = Math.max(0, Math.round(value * 10) / 10);
  if (language === "pt") return `${rounded.toLocaleString("pt-BR")} ${rounded === 1 ? "mês" : "meses"}`;
  if (language === "es") return `${rounded.toLocaleString("es-ES")} ${rounded === 1 ? "mes" : "meses"}`;
  return `${rounded.toLocaleString("en-US")} ${rounded === 1 ? "month" : "months"}`;
}
