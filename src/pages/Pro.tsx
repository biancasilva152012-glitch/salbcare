import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useProSubscription } from "@/hooks/useProSubscription";
import { useFunnelAttribution } from "@/hooks/useFunnelAttribution";
import heroImg from "@/assets/editorial/hero_professional.jpg";
import deskImg from "@/assets/editorial/desk_workspace.jpg";
import ProScreensCarousel, { PhoneMockup, proScreensStyles } from "@/components/pro/ProScreensCarousel";
import {
  CREAM,
  MONO,
  NAVY,
  PRO_PLANS,
  brl,
  annualEquivalentMonthly,
  annualSaving,
  ProLabel,
  ProPlanKey,
  ProWordmark,
  SANS,
  TEAL,
  proStyles,
} from "@/components/pro/brand";

const LANDING_STYLES = `
  .pro-header {
    position: sticky; top: 0; z-index: 50;
    border-bottom: 1px solid rgba(10,22,40,0.10);
    background: rgba(247,243,234,0.92); backdrop-filter: blur(16px);
  }
  .pro-header-inner {
    min-height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 14px;
  }
  .pro-mobile-menu { display:none; }
  @media(max-width:767px) { .pro-header-actions .pro-desktop-action.pro-login, .pro-header-actions .pro-desktop-action.pro-mini-cta { display:none; } .pro-mobile-menu { display:inline-flex; min-width:48px; min-height:48px; } .pro-header-inner { padding-inline:20px; gap:8px; } }
  .pro-header-actions { display: flex; align-items: center; gap: 8px; }
  .pro-header-actions .pro-login {
    display: inline-flex; align-items: center; justify-content: center;
    align-self: center; min-height: 48px; padding: 0 10px;
    line-height: 1; text-align: center;
  }
  .pro-mini-cta {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 40px; border-radius: 999px; padding: 10px 14px;
    background: ${CREAM}; color: #FFFFFF; border: 1px solid ${CREAM};
    font-family: ${SANS}; font-size: 13px; font-weight: 500; text-decoration: none;
  }
  .pro-hero { display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 42px; align-items: center; padding-top: 44px; }
  .pro-hero-copy { min-width: 0; }
  .pro-hero-phone { display: flex; justify-content: center; min-width: 0; }
  .pro-hero-phone .screens-phone { width: min(100%, 282px); }
  .pro-store-strip { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
  .pro-store-badge {
    display: inline-flex; min-height: 36px; align-items: center; gap: 7px;
    border: 1px solid rgba(10,22,40,0.14); border-radius: 10px;
    background: #FFFFFF; padding: 5px 10px 5px 8px; color: ${CREAM};
  }
  .pro-store-icon { display: flex; height: 18px; width: 18px; flex: none; align-items: center; justify-content: center; color: ${CREAM}; }
  .pro-store-kicker { display: block; font-family: ${MONO}; font-size: 8px; letter-spacing: 0.08em; text-transform: uppercase; color: #64748B; }
  .pro-store-name { display: block; font-family: ${SANS}; font-size: 11.5px; font-weight: 600; line-height: 1.15; color: ${CREAM}; }
  .pro-mobile-cta { display: none; }
  .pro-plan-note {
    margin-top: 16px; border: 1px solid rgba(10,22,40,0.12); border-radius: 12px;
    background: #FFFFFF; padding: 14px 16px; color: ${CREAM};
  }
  .pro-final-footer { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; }
  @media (max-width: 899px) {
    .pro-wrap { padding-left: 20px; padding-right: 20px; }
    .pro-section { padding-block: 56px; }
    .pro-hero { grid-template-columns: 1fr; gap: 28px; padding-top: 34px; }
    .pro-hero-phone { justify-content: center; }
    .pro-hero-phone .screens-phone { width: min(100%, 258px); }
    .pro-store-strip { margin-top: 16px; }
    .pro-mobile-cta.is-visible {
      position: fixed; left: 0; right: 0; bottom: 0; z-index: 60;
      display: block; padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
      background: rgba(248,247,244,0.96); backdrop-filter: blur(8px);
      border-top: 1px solid rgba(10,22,40,0.12);
    }
    .pro-mobile-cta .pro-cta { width: 100%; min-height: 52px; max-width: none; }
    .pro-mobile-spacer { height: 84px; }
  }
  /* Evolucao editorial */
  .pro-sand { background: #EFE7DA; }
  .pro-section { padding-block: 128px; }
  .pro-h1, .pro-h2 { font-family: 'Gloock', Georgia, serif !important; font-weight: 400 !important; letter-spacing: -0.01em; line-height: 1.1; }
  .pro-body, .pro-lead { line-height: 1.7; }
  .pro-eyebrow { font-family: ${MONO}; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: #B86F52; }
  .pro-header.is-top { background: transparent; border-bottom-color: transparent; backdrop-filter: none; }
  .pro-header { transition: background .3s ease, border-color .3s ease; }
  .pro-mini-cta { background: transparent; color: ${CREAM}; border: 1px solid ${CREAM}; min-height: 44px; border-radius: 10px; }
  .pro-mini-cta:hover { background: ${CREAM}; color: #F7F3EA; }
  .pro-hero-actions { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
  .pro-primary { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 28px; background: #0B1F3A; color: #F7F3EA; border: 0; border-radius: 10px; font-family: inherit; font-size: 16px; font-weight: 600; cursor: pointer; }
  .pro-primary:hover { background: #13305a; }
  .pro-primary:focus-visible, .pro-secondary:focus-visible { outline: 2px solid #0E7C7B; outline-offset: 3px; }
  .pro-secondary { min-height: 48px; display: inline-flex; align-items: center; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
  .pro-trust { border-top: 1px solid rgba(10,22,40,0.08); border-bottom: 1px solid rgba(10,22,40,0.08); }
  .pro-trust ul { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 40px; padding-top: 22px; padding-bottom: 22px; margin: 0 auto; font-size: 14px; font-weight: 500; }
  .pro-mini-cta:focus-visible, .pro-ghost:focus-visible { outline: 2px solid ${TEAL}; outline-offset: 3px; }
  .pro-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 28px;
    border: 1px solid ${CREAM}; border-radius: 10px; background: transparent; color: ${CREAM};
    font-family: ${SANS}; font-size: 15px; font-weight: 500; cursor: pointer; transition: background .2s, color .2s; }
  .pro-ghost:hover { background: ${CREAM}; color: #F7F3EA; }
  .pro-photo { position: relative; width: 100%; min-height: 340px; border-radius: 4px; overflow: hidden;
    background: linear-gradient(160deg, #E6DCCB 0%, #D9C7AE 55%, #C9B193 100%);
    display: flex; align-items: flex-end; padding: 18px; }
  .pro-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .pro-photo-tag { font-family: ${MONO}; font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase; color: #3B2A20;
    background: rgba(247,243,234,0.85); padding: 6px 10px; border-radius: 4px; }
  .pro-hero { grid-template-columns: 1fr 1fr; gap: 64px; padding-top: 72px; }
  .pro-split { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 64px; align-items: center; }
  .pro-plans { gap: 0 !important; grid-template-columns: 1fr !important; border-top: 1px solid rgba(10,22,40,0.14); }
  .pro-plan { border: none !important; border-bottom: 1px solid rgba(10,22,40,0.14) !important; border-radius: 0 !important;
    background: transparent !important; box-shadow: none !important; padding: 28px 4px 28px 20px !important; border-left: 2px solid transparent !important; }
  .pro-plan[aria-checked="true"] { border-left-color: ${TEAL} !important; background: rgba(255,255,255,0.35) !important; }
  .pro-plan-note { background: transparent; border: none; border-top: 1px solid rgba(10,22,40,0.12); border-radius: 0; padding: 16px 0; }
  .pro-footer { background: #3B2A20; color: #EFE7DA; }
  .pro-footer .pro-link, .pro-footer .pro-mono { color: #EFE7DA; }
  @media (max-width: 899px) {
    .pro-section { padding-block: 88px; }
    .pro-hero { grid-template-columns: 1fr; gap: 40px; padding-top: 40px; }
    .pro-split { grid-template-columns: 1fr; gap: 36px; }
    .pro-photo { min-height: 300px; margin-inline: -20px; width: calc(100% + 40px); border-radius: 0; }
  }
  /* Refinamento editorial 2 */
  .pro-navy { background: #0B1F3A; color: #F7F3EA; }
  .pro-navy .pro-h2 { color: #F7F3EA; }
  .pro-navy .pro-eyebrow { color: #D9A58C; }
  .pro-feat { list-style: none; margin: 40px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; column-gap: 56px; }
  .pro-feat li { border-top: 1px solid rgba(247,243,234,0.16); padding: 22px 0; }
  .pro-feat-t { font-family: 'Gloock', Georgia, serif; font-size: 22px; line-height: 1.2; color: #F7F3EA; }
  .pro-feat-d { margin-top: 8px; font-family: ${SANS}; font-size: 15px; line-height: 1.6; color: rgba(247,243,234,0.74); }
  .pro-web-note { margin-top: 22px; font-family: ${MONO}; font-size: 11px; letter-spacing: 0.08em; color: #64748B; }
  .pro-h1 { font-size: clamp(38px, 5.4vw, 68px) !important; }
  .pro-photo { aspect-ratio: 4 / 3; min-height: 0; }
  @media (max-width: 899px) {
    .pro-section { padding-block: 64px; }
    .pro-hero { gap: 32px; padding-top: 24px; }
    .pro-h1 { font-size: clamp(34px, 9.6vw, 42px) !important; line-height: 1.08; }
    .pro-feat { grid-template-columns: 1fr; margin-top: 28px; }
    .pro-feat li { padding: 18px 0; }
    .pro-feat-t { font-size: 20px; }
    .pro-photo { aspect-ratio: 4 / 3; min-height: 0; }
    .pro-ghost { width: 100%; }
    .pro-primary { width: 100%; }
    .pro-hero-actions { flex-direction: column; align-items: stretch; gap: 8px; }
    .pro-secondary { justify-content: center; }
    .pro-trust ul { flex-direction: column; align-items: center; gap: 8px; text-align: center; }
    .pro-mobile-cta.is-visible {
      padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
      background: rgba(247,243,234,0.94); border-top: 1px solid rgba(10,22,40,0.08);
    }
    .pro-mobile-cta .pro-cta { min-height: 48px; background: #0B1F3A !important; color: #F7F3EA !important; border-radius: 10px; font-size: 15px; box-shadow: none !important; }
    .pro-mobile-spacer { height: 72px; }
  }
`;

const FAQ = [
  { q: "A SalbCare serve para profissionais autônomos de diferentes áreas?", a: "Sim. A organização financeira e o diagnóstico de reserva atendem profissionais autônomos em diferentes momentos da carreira. A plataforma reúne ferramentas de rotina para quem trabalha na saúde, sem limitar o uso a uma única profissão." },
  { q: "O que é inteligência financeira na SalbCare?", a: "É transformar registros em uma visão mais clara dos custos, da sobra do mês e das prioridades. O financeiro e a mentora com IA ajudam na organização e na educação financeira, sem prometer resultados ou recomendar investimentos." },
  { q: "Como o diagnóstico calcula minha reserva de emergência?", a: "Ele considera os custos pessoais e profissionais, o dinheiro disponível e a oscilação da renda. A referência pode ser de 6, 9 ou 12 meses. O diagnóstico é uma simulação educativa. Os valores são estimativas e não substituem orientação profissional." },
  { q: "Preciso me cadastrar para fazer o diagnóstico?", a: "Não. Você faz o diagnóstico gratuitamente, em português, sem login. Ao finalizar com dados suficientes, entra na experiência gratuita do app e pode criar sua conta depois. Os valores do diagnóstico continuam apenas neste dispositivo." },
  { q: "A mentora pode me ajudar mesmo com renda variável?", a: "A mentora oferece explicações educativas sobre custos, reserva e planejamento. Na conta, ela pode apoiar a leitura dos registros informados. A análise depende da qualidade dos dados e não substitui um contador ou outro profissional habilitado." },
  { q: "O que posso experimentar antes do cadastro?", a: "Você pode ver o resultado da reserva e experimentar a agenda e o cadastro de pacientes com os limites atuais do modo gratuito. Esses registros ficam no dispositivo. Recursos que exigem uma conta continuam protegidos." },
  { q: "O diagnóstico indica onde investir ou garante rendimento?", a: "Não. O diagnóstico ajuda a organizar a reserva, sem indicar produtos ou investimentos e sem prometer rentabilidade. O diagnóstico é uma simulação educativa. Os valores são estimativas e não substituem orientação profissional." },
];

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

const track = (event: string, params: Record<string, unknown>) => {
  const g = (window as GtagWindow).gtag;
  if (typeof g === "function") g("event", event, params);
};

const StoreBadges = () => (
  <div className="pro-store-strip" aria-label="Disponibilidade do aplicativo">
    <div className="pro-store-badge">
      <span className="pro-store-icon" aria-hidden>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
          <path d="M16.36 12.9c.02-2.2 1.79-3.25 1.87-3.3-1.02-1.5-2.6-1.7-3.16-1.73-1.34-.1-2.62.78-3.3.78-.7 0-1.75-.76-2.87-.74-1.48.02-2.84.86-3.6 2.18-1.54 2.67-.4 6.62 1.1 8.8.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.94-1.08 2.66-2.15.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.3 5.9c.6-.73 1-1.74.89-2.75-.87.04-1.92.58-2.54 1.3-.55.64-1.03 1.67-.9 2.65.97.08 1.95-.49 2.55-1.2z" />
        </svg>
      </span>
      <span>
        <span className="pro-store-kicker">Em breve na</span>
        <span className="pro-store-name">App Store</span>
      </span>
    </div>
    <div className="pro-store-badge">
      <span className="pro-store-icon" aria-hidden>
        <svg viewBox="0 0 24 24" width="17" height="17">
          <path d="M3.9 2.3c-.25.26-.4.66-.4 1.18v17.04c0 .52.15.92.4 1.18l9.06-9.7L3.9 2.3z" fill="#34A853" />
          <path d="M16.4 15.16l-3.44-3.16-9.06 9.7c.36.38.94.43 1.6.06l10.9-6.6z" fill="#EA4335" />
          <path d="M16.4 8.84L5.5 2.24c-.66-.37-1.24-.32-1.6.06l9.06 9.7 3.44-3.16z" fill="#4285F4" />
          <path d="M16.4 8.84l-3.44 3.16 3.44 3.16 3.66-2.22c.7-.43.7-1.45 0-1.88L16.4 8.84z" fill="#FBBC04" />
        </svg>
      </span>
      <span>
        <span className="pro-store-kicker">Em breve no</span>
        <span className="pro-store-name">Google Play</span>
      </span>
    </div>
  </div>
);

const FEATURES = [
  { t: "Agenda", d: "Dia, semana e mês, com aviso de horários sobrepostos e lembretes pelo WhatsApp." },
  { t: "Pacientes", d: "Cadastro, histórico e contato de cada pessoa que você atende." },
  { t: "Prontuários", d: "Anamnese, evolução e termos de consentimento com assinatura digital." },
  { t: "Financeiro", d: "Receitas, despesas e uma visão clara do mês, sem planilha." },
  { t: "Rotina organizada", d: "Seu link de agendamento e os próximos atendimentos sempre à mão." },
  { t: "Gestão do consultório", d: "Impostos estimados, metas e orientação para crescer com segurança." },
];

const HERO_CALM_CSS = `
  .pro-hero-calm { background: #F4F0E8; position: relative; padding-top: 72px !important; padding-bottom: 72px !important; }
  .pro-hero-calm::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 48px; background: linear-gradient(to bottom, rgba(244,240,232,0), rgba(138,123,104,0.08)); pointer-events: none; }
  .pro-hero-calm .pro-eyebrow { color: #8A7B68; letter-spacing: 0.26em; }
  .pro-hero-calm .pro-h1 { font-size: clamp(32px, 4.6vw, 58px) !important; font-weight: 400 !important; letter-spacing: -0.02em; line-height: 1.12; }
  .pro-hero-calm .hero-l1 { display: block; color: #0F1E3A; }
  .pro-hero-calm .hero-l2 { display: block; color: #1F6B73; margin-top: 0.32em; }
  .pro-hero-calm .pro-lead { color: #3B4658; font-weight: 400; line-height: 1.8; }
  .pro-hero-calm .pro-primary { background: #0F1E3A; border-radius: 14px; box-shadow: 0 1px 2px rgba(15,30,58,0.08); }
  .pro-hero-calm .pro-secondary { color: #1F6B73; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
  .pro-hero-calm .pro-note { color: #8A7B68; font-size: 12.5px; }
  @media (max-width: 640px) {
    .pro-hero-calm { padding: 48px 20px !important; text-align:center; }
    .pro-hero-calm .pro-h1 { font-size: clamp(28px,8.5vw,38px) !important; max-width:100% !important; }
    .pro-hero-calm .pro-lead { margin-inline:auto; font-size:clamp(15px,4vw,18px); }
    .pro-hero-calm .pro-note { text-align:center; }
    .pro-hero-calm .pro-primary,.pro-hero-calm .pro-secondary { width:100%; min-height:48px; }
    .pro-hero-calm .pro-primary { padding:12px 16px; }
    .pro-hero-calm .pro-photo { margin-inline:0; width:100%; }
  }
`;

const Pro = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mentorIndex = searchParams.get("mentora");
  const mentorReturn = mentorIndex !== null && /^[0-2]$/.test(mentorIndex) ? `/dashboard/mentoria?pergunta=${mentorIndex}` : null;
  const attributedLink = useFunnelAttribution();
  const { user } = useAuth();
  const { isActive } = useProSubscription();
  const [plan, setPlan] = useState<ProPlanKey>("essencial");
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => { setAtTop(window.scrollY < 24); setShowMobileCta(window.scrollY > Math.min(window.innerHeight * 0.72, 620)); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const startTrial = () => {
    void handleSubscribe();
  };

  const selectPlan = (key: ProPlanKey) => {
    setPlan(key);
    track("select_item", {
      item_list_name: "planos_salbcare",
      items: [{ item_id: PRO_PLANS[key].id, item_name: PRO_PLANS[key].label, price: PRO_PLANS[key].amount }],
      currency: "BRL",
    });
  };

  const handleSubscribe = async () => {
    if (isActive) {
      navigate(mentorReturn ?? "/pro/painel");
      return;
    }
    const selected = PRO_PLANS[plan];
    track("begin_checkout", {
      currency: "BRL",
      value: selected.amount,
      items: [{ item_id: selected.id, item_name: selected.label, price: selected.amount }],
    });
    if (!user) {
      navigate(attributedLink(`/cadastro?next=${encodeURIComponent(mentorReturn ? `/pro?mentora=${mentorIndex}` : "/pro")}`));
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("pro-checkout", {
        body: { priceId: selected.id, ...(mentorReturn ? { mentorQuestion: Number(mentorIndex) } : {}) },
      });
      if (error || !data?.url) throw error ?? new Error("sem url");
      window.location.href = data.url;
    } catch {
      toast.error("Não foi possível abrir o pagamento. Tente novamente.");
      setLoading(false);
    }
  };

  const planSummary =
    plan === "anual"
      ? `Plano ${PRO_PLANS.anual.label} selecionado. ${brl(PRO_PLANS.anual.amount)} por ano, equivale a ${brl(annualEquivalentMonthly)} por mês e economiza ${brl(annualSaving)} em relação ao Completo mensal.`
      : `Plano ${PRO_PLANS[plan].label} selecionado. ${brl(PRO_PLANS[plan].amount)} por mês, cobrado todo mês.`;
  const visiblePlans: ProPlanKey[] = ["essencial", "completo", "anual"];

  return (
    <div style={{ background: NAVY, minHeight: "100vh", color: CREAM, fontFamily: SANS }}>
      <Helmet>
        <title>SalbCare | Diagnóstico financeiro gratuito para profissionais da saúde</title>
        <meta
          name="description"
          content="Descubra sua reserva de emergência e quanto guardar por mês em cerca de 3 minutos. Diagnóstico financeiro gratuito para profissionais da saúde, sem login ou cadastro."
        />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&display=swap" />
      </Helmet>
      <style>{proStyles + proScreensStyles + LANDING_STYLES}</style>

      <header className={`pro-header ${atTop ? "is-top" : ""}`}>
        <div className="pro-wrap pro-header-inner">
          <ProWordmark size={30} />
          <div className="pro-header-actions">
            <Link to={attributedLink("/blog")} className="pro-link pro-login pro-desktop-action">Blog</Link>
            <Link to={isActive ? "/dashboard" : "/login"} className="pro-link pro-login">
              Entrar
            </Link>
            <Link to={attributedLink("/cadastro?next=%2Fprimeiros-passos")} className="pro-mini-cta pro-desktop-action">
              Criar conta grátis
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" className="pro-mobile-menu" aria-label="Abrir menu"><Menu aria-hidden="true" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild><Link to={attributedLink("/blog")}>Blog</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><a href="#planos">Ver planos</a></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to={attributedLink("/cadastro?next=%2Fprimeiros-passos")}>Criar conta grátis</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <section className="pro-wrap pro-section pro-hero pro-hero-calm">
        <style>{HERO_CALM_CSS}</style>
        <div className="pro-hero-copy">
          <h1 className="pro-h1" style={{ maxWidth: 640, marginTop: 16 }}>
            <span className="hero-l1">Descubra sua reserva</span>
            <span className="hero-l2">de emergência.</span>
          </h1>
          <p className="pro-lead" style={{ marginTop: 20, maxWidth: 480 }}>
            Em cerca de 3 minutos, descubra quanto precisa guardar e quanto separar por mês. Diagnóstico financeiro gratuito para profissionais da saúde, sem login ou cadastro.
          </p>
          <div className="pro-hero-actions" style={{ marginTop: 28 }}>
            <Button className="pro-primary h-auto whitespace-normal" onClick={() => { track("financial_diagnostic_cta_clicked", {}); navigate(attributedLink("/diagnostico")); }}>
              Descubra sua reserva de emergência
            </Button>
            <a href="#planos" className="pro-link pro-secondary">Ver planos</a>
          </div>
          <p className="pro-note" style={{ marginTop: 14 }}>
            Gratuito, sem login ou cadastro. Cerca de 3 minutos.
          </p>
          <p className="pro-note" style={{ marginTop: 10 }}>O diagnóstico é uma simulação educativa. Os valores são estimativas e não substituem orientação profissional.</p>
        </div>
        <div className="pro-photo">
          <img src={heroImg} alt="Profissional da saúde organizando a rotina em uma mesa de madeira com luz natural" width={1920} height={1088} fetchPriority="high" />
        </div>
      </section>

      <div className="pro-sand">
      <section id="produto" className="pro-wrap pro-section" style={{ scrollMarginTop: 88 }}>
        <ProLabel>Por dentro do app</ProLabel>
        <h2 className="pro-h2" style={{ marginTop: 14 }}>
          É simples assim por dentro.
        </h2>
        <div style={{ marginTop: 24 }}>
          <ProScreensCarousel />
        </div>
      </section>
      </div>

      <section className="pro-wrap pro-section pro-split">
        <div className="pro-photo">
          <img src={deskImg} alt="Mesa de trabalho com notebook aberto na agenda e no financeiro" width={1440} height={1088} loading="lazy" />
        </div>
        <div>
          <span className="pro-eyebrow">Mais leve, mais humano</span>
          <h2 className="pro-h2" style={{ marginTop: 16 }}>Menos planilha. Mais tempo com quem você atende.</h2>
          <p className="pro-body" style={{ marginTop: 20, maxWidth: 480 }}>
            Depois do diagnóstico, acompanhe sua organização financeira com uma mentora com IA e mantenha agenda, pacientes e prontuário no mesmo lugar. A SalbCare cuida da rotina para você cuidar das pessoas.
          </p>
        </div>
      </section>

      <section className="pro-navy">
        <div className="pro-wrap pro-section">
          <span className="pro-eyebrow">O que você organiza</span>
          <h2 className="pro-h2" style={{ marginTop: 14, maxWidth: 620 }}>Tudo o que o consultório pede, no mesmo lugar.</h2>
          <ul className="pro-feat">
            {FEATURES.map((f) => (
              <li key={f.t}>
                <div className="pro-feat-t">{f.t}</div>
                <p className="pro-feat-d" style={{ margin: "8px 0 0" }}>{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="pro-rule" />

      <section id="planos" className="pro-wrap pro-section" style={{ scrollMarginTop: 88 }}>
        <ProLabel>Planos</ProLabel>
        <h2 className="pro-h2" style={{ marginTop: 14 }}>
          Escolha o seu plano.
        </h2>
        <p className="pro-body" style={{ marginTop: 14, maxWidth: 560 }}>
          Toque no plano para selecionar. O teste dura 7 dias e exige cartão. A assinatura será cobrada após esse período se você não cancelar antes.
        </p>

        <div className="pro-plans" role="radiogroup" aria-label="Planos SalbCare" style={{ marginTop: 28 }}>
          {visiblePlans.map((key) => {
            const p = PRO_PLANS[key];
            const selected = plan === key;
            return (
              <div
                key={key}
                role="radio"
                tabIndex={0}
                aria-checked={selected}
                className="pro-plan"
                onClick={() => selectPlan(key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectPlan(key);
                  }
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                  <span className="pro-radio" aria-hidden>
                    {selected && <span className="pro-radio-dot" />}
                  </span>
                  {p.badge && <span className="pro-badge">{p.badge}</span>}
                </div>

                <div className="pro-mono" style={{ marginTop: 16, fontSize: 12.5, letterSpacing: "0.1em" }}>
                  {p.label.toUpperCase()}
                </div>
                <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span className="pro-price">{brl(p.amount)}</span>
                  <span className="pro-mono" style={{ fontSize: 12.5 }}>
                    {p.interval === "year" ? "/ano" : "/mês"}
                  </span>
                </div>
                {p.interval === "year" && (
                  <p className="pro-mono" style={{ margin: "6px 0 0", fontSize: 12.5, color: TEAL }}>
                    Equivale a {brl(annualEquivalentMonthly)} por mês. Você economiza {brl(annualSaving)} por ano em relação ao Completo mensal.
                  </p>
                )}
                <p className="pro-body" style={{ margin: "12px 0 0", fontSize: 14.5 }}>
                  {p.tagline}
                </p>
                <ul className="pro-body" style={{ margin: "12px 0 0", paddingLeft: 18, fontSize: 14.5, display: "grid", gap: 4 }}>
                  {p.includes.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="pro-mono" style={{ marginTop: 20, fontSize: 12.5 }}>
          {planSummary}
        </p>
        <p className="pro-plan-note pro-body">
          Apostilas avulsas da Academy a partir de R$ 29,90. <Link to="/academy" className="pro-link" style={{ color: TEAL }}>Ver Academy</Link>
        </p>

        <div className="pro-sticky" style={{ marginTop: 20 }}>
          <button className="pro-cta" onClick={handleSubscribe} disabled={loading}>
            {loading ? "Abrindo pagamento" : isActive ? "Ir para o painel" : "Continuar para o pagamento"}
          </button>
          <p className="pro-note" style={{ marginTop: 10 }}>
            {PRO_PLANS[plan].safety} Pagamento seguro pelo Stripe.
          </p>
        </div>
      </section>

      <div className="pro-sand">
      <section className="pro-wrap pro-section">
        <ProLabel>Perguntas frequentes</ProLabel>
        <div style={{ marginTop: 20 }}>
          {FAQ.map((item) => {
            const open = openFaq === item.q;
            return (
              <div key={item.q} style={{ borderTop: "1px solid rgba(10,22,40,0.12)" }}>
                <button
                  onClick={() => setOpenFaq(open ? null : item.q)}
                  aria-expanded={open}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 16,
                    background: "none",
                    border: "none",
                    color: CREAM,
                    fontFamily: MONO,
                    fontSize: 13,
                    textAlign: "left",
                    padding: "18px 0",
                    cursor: "pointer",
                  }}
                >
                  <span>{item.q}</span>
                  <span style={{ color: TEAL }}>{open ? "-" : "+"}</span>
                </button>
                {open && (
                  <p className="pro-body" style={{ margin: "0 0 18px", maxWidth: 640 }}>
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
      </div>

      <section className="pro-wrap pro-section" style={{ textAlign: "center" }}>
        <h2 className="pro-h2">Comece hoje a organizar seu consultório.</h2>
        <p className="pro-body" style={{ margin: "18px auto 0", maxWidth: 460 }}>
          Teste por 7 dias com cartão de crédito. A cobrança do plano escolhido começa depois do teste, se você não cancelar antes. O diagnóstico e a conta gratuita continuam sem cartão.
        </p>
        <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
          <button className="pro-primary" onClick={startTrial} disabled={loading}>
            {isActive ? "Ir para o painel" : loading ? "Abrindo pagamento..." : "Testar 7 dias com cartão"}
          </button>
        </div>
      </section>

      <footer className="pro-footer">
        <div className="pro-wrap" style={{ paddingTop: 80, paddingBottom: 72, textAlign: "center" }}>
          <p className="pro-eyebrow" style={{ color: "#C9A227", marginBottom: 28 }}>SalbCare</p>
          <div className="pro-final-footer" style={{ fontFamily: MONO, fontSize: 12 }}>
            <Link to={attributedLink("/blog")} className="pro-link">Blog</Link>
            <Link to="/terms" className="pro-link">Termos de uso</Link>
            <Link to="/privacy" className="pro-link">Política de privacidade</Link>
            <Link to="/contact" className="pro-link">Contato</Link>
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 24 }}><StoreBadges /></div>
          <p className="pro-mono" style={{ marginTop: 18 }}>
            © {new Date().getFullYear()} SalbCare.
          </p>
        </div>
      </footer>

      <div className="pro-mobile-spacer" aria-hidden />
      <div className={`pro-mobile-cta ${showMobileCta ? "is-visible" : ""}`}>
        <Button className="pro-cta h-auto whitespace-normal" onClick={() => navigate(attributedLink("/diagnostico"))}>
          Descubra sua reserva de emergência
        </Button>
      </div>
    </div>
  );
};

export default Pro;
