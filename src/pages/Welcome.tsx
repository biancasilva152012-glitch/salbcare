import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const WORK_MODES = [
  { key: "autonomo", label: "Sou autônomo(a)" },
  { key: "clinica", label: "Trabalho em clínica" },
  { key: "domiciliar", label: "Faço atendimentos domiciliares" },
  { key: "multilocal", label: "Trabalho em mais de um local" },
  { key: "estudante", label: "Sou estudante ou estou começando" },
  { key: "outra", label: "Outra modalidade" },
] as const;

const START_OPTIONS = [
  { label: "Adicionar meu primeiro compromisso", hint: "Leva poucos segundos.", to: "/dashboard/agenda?novo=1" },
  { label: "Cadastrar meu primeiro paciente", hint: "Só o nome já basta.", to: "/dashboard/pacientes?novo=1" },
  { label: "Conhecer minha agenda primeiro", hint: "Veja como tudo se organiza.", to: "/dashboard/agenda" },
];

/** Primeiro acesso em 2 etapas curtas. Tudo é opcional. */
const Welcome = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [modes, setModes] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("work_modes").eq("user_id", user.id).maybeSingle()
      .then(({ data }) => { if (data?.work_modes?.length) setModes(data.work_modes); });
  }, [user]);

  const clearPending = () => { try { sessionStorage.removeItem("salbcare_onboarding_pending"); } catch { /* ignore */ } };
  const go = (to: string) => { clearPending(); navigate(to, { replace: true }); };

  const toggle = (k: string) => setModes((m) => (m.includes(k) ? m.filter((x) => x !== k) : [...m, k]));

  const next = async () => {
    if (user && modes.length) {
      setSaving(true);
      const { error } = await supabase.from("profiles").update({ work_modes: modes }).eq("user_id", user.id);
      setSaving(false);
      if (error) toast.error("Não foi possível salvar agora. Você pode ajustar depois.");
    }
    setStep(2);
  };

  return (
    <div className="admin-theme min-h-screen bg-background px-6 py-10">
      <Helmet>
        <title>Primeiros passos | SalbCare</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="mx-auto w-full max-w-md space-y-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Etapa {step} de 2</p>

        {step === 1 && (
          <>
            <div>
              <h1 className="text-[28px] font-semibold leading-tight text-foreground">Vamos organizar sua rotina?</h1>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Sua conta está pronta. Estas duas etapas são opcionais e você pode completar seu perfil depois.
              </p>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Começar pelos recursos gratuitos não exige cartão. O teste Pro é uma escolha separada: 7 dias com cartão, com cobrança após o teste se você não cancelar antes.
            </p>
            <div className="space-y-2.5" role="group" aria-label="Como você trabalha">
              <p className="text-xs text-muted-foreground">Escolha uma ou mais opções.</p>
              {WORK_MODES.map((m) => {
                const on = modes.includes(m.key);
                return (
                  <button key={m.key} type="button" aria-pressed={on} onClick={() => toggle(m.key)}
                    className={cn("flex min-h-[52px] w-full items-center justify-between rounded-2xl border px-4 text-left text-[15px] transition-colors",
                      on ? "border-primary bg-primary/5 text-foreground" : "border-border bg-card text-foreground hover:border-primary/40")}>
                    {m.label}
                    <span className={cn("h-4 w-4 shrink-0 rounded-full border", on ? "border-primary bg-primary" : "border-muted-foreground/40")} />
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              <Button className="h-12 w-full rounded-xl font-semibold" disabled={saving} onClick={next}>
                {saving ? "Salvando" : "Continuar"}
              </Button>
              <button type="button" className="h-12 w-full text-sm text-muted-foreground" onClick={() => setStep(2)}>
                Pular esta etapa
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <h1 className="text-[28px] font-semibold leading-tight text-foreground">Pronto. Vamos começar?</h1>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Escolha uma primeira ação ou vá direto ao painel. Nada aqui é obrigatório.</p>
            </div>
            <div className="space-y-2.5">
              {START_OPTIONS.map((o) => (
                <button key={o.to} type="button" onClick={() => go(o.to)}
                  className="w-full rounded-2xl border border-border bg-card px-4 py-4 text-left transition-colors hover:border-primary/40">
                  <span className="block text-[15px] font-medium text-foreground">{o.label}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{o.hint}</span>
                </button>
              ))}
            </div>
            <div className="space-y-2 text-center">
              <button type="button" className="h-12 w-full text-sm text-muted-foreground" onClick={() => go("/dashboard")}>
                Ir direto para o painel
              </button>
              <div className="space-y-1">
                <Link to="/instalar" onClick={clearPending} className="inline-block py-2 text-sm text-foreground underline underline-offset-4">
                  Colocar a SalbCare no menu do celular
                </Link>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Veja o passo a passo para iPhone e Android e abra seu painel pelo ícone do app.
                </p>
              </div>
              <Link to="/upgrade" onClick={clearPending} className="inline-block py-2 text-xs text-muted-foreground underline underline-offset-4">
                Ver planos quando quiser
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Welcome;
