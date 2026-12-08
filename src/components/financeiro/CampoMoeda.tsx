import { useEffect, useId, useState } from "react";
import type { DiagnosticLanguage } from "./diagnosticoTypes";

interface CampoMoedaProps {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  hint?: string;
  language?: DiagnosticLanguage;
  required?: boolean;
}

const localeByLanguage = { pt: "pt-BR", en: "en-US", es: "es-ES" } as const;

function displayValue(value: number | null, language: DiagnosticLanguage) {
  if (value === null) return "";
  return new Intl.NumberFormat(localeByLanguage[language], { maximumFractionDigits: 2 }).format(value);
}

/** Accepts localized decimal input and rejects negative or non-finite amounts. */
export function parseCurrencyInput(raw: string): number | null {
  const normalized = raw.trim().replace(/R\$|\s/g, "");
  if (!normalized || normalized.includes("-")) return null;
  let canonical = normalized;
  if (normalized.includes(",") && normalized.includes(".")) {
    canonical = normalized.lastIndexOf(",") > normalized.lastIndexOf(".")
      ? normalized.replace(/\./g, "").replace(",", ".")
      : normalized.replace(/,/g, "");
  } else if (normalized.includes(",")) {
    canonical = normalized.replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(normalized)) {
    canonical = normalized.replace(/\./g, "");
  }
  const value = Number(canonical);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export default function CampoMoeda({ label, value, onChange, hint, language = "pt", required }: CampoMoedaProps) {
  const id = useId();
  const [text, setText] = useState(() => displayValue(value, language));
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!editing) setText(displayValue(value, language));
  }, [value, language, editing]);

  return (
    <div className="fd-field">
      <label htmlFor={id}>{label}{required ? " *" : ""}</label>
      <div className="fd-money-input">
        <span aria-hidden="true">R$</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          placeholder="0"
          onFocus={() => setEditing(true)}
          onChange={(event) => {
            const next = event.target.value;
            setText(next);
            onChange(next.trim() === "" ? null : parseCurrencyInput(next));
          }}
          onBlur={() => {
            setEditing(false);
            setText(displayValue(value, language));
          }}
        />
      </div>
      {hint && <p className="fd-hint">{hint}</p>}
    </div>
  );
}
