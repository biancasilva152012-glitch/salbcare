import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import DiagnosticMentorInvite from '@/components/financeiro/DiagnosticMentorInvite';
import { Button } from '@/components/ui/button';
import SEOHead from '@/components/SEOHead';
import { ProWordmark } from '@/components/pro/brand';
import { useAuth } from '@/contexts/AuthContext';
import { useFunnelAttribution } from '@/hooks/useFunnelAttribution';
import { useDiagnosticoFinanceiro } from '@/components/financeiro/useDiagnosticoFinanceiro';
import { DIAGNOSTIC_COPY } from '@/components/financeiro/diagnosticoCopy';
import ResumoDiagnostico from '@/components/financeiro/ResumoDiagnostico';
import GraficosFinanceiros from '@/components/financeiro/GraficosFinanceiros';
import DiagnosticPlatformMenu from '@/components/financeiro/DiagnosticPlatformMenu';
import { DIAGNOSTIC_OWNER_KEY, DIAGNOSTIC_PENDING_KEY, DIAGNOSTIC_RESULT_PATH, readAccountDiagnostic, saveAccountDiagnostic } from '@/components/financeiro/diagnosticAccount';
import type { FinancialDiagnosticData } from '@/components/financeiro/diagnosticoTypes';
import './financeiro.css';

export default function Resultado() {
  const { user, loading, subscription, isAdmin, refreshSubscription } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (location.pathname === '/diagnostico/resultado') navigate(DIAGNOSTIC_RESULT_PATH + location.search, { replace: true });
  }, [location.pathname, location.search, navigate]);
  const mentorIndex = new URLSearchParams(location.search).get('mentora');
  const mentorReturn = mentorIndex !== null && /^[0-2]$/.test(mentorIndex);
  const hasAccess = isAdmin || subscription.subscribed || subscription.paymentStatus === 'active' || subscription.trialDaysRemaining > 0;
  const link = useFunnelAttribution();
  const { data, result, update, clear } = useDiagnosticoFinanceiro();
  const [status, setStatus] = useState('');
  const [ready, setReady] = useState(false);
  const [existing, setExisting] = useState<FinancialDiagnosticData | null>(null);
  const [retry, setRetry] = useState(0);
  const copy = DIAGNOSTIC_COPY.pt;
  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    setReady(false);
    async function load() {
      try {
        const owner = localStorage.getItem(DIAGNOSTIC_OWNER_KEY);
        if (!user) {
          if (owner) clear();
          return;
        }
        const saved = await readAccountDiagnostic();
        if (cancelled) return;
        const pending = localStorage.getItem(DIAGNOSTIC_PENDING_KEY) === '1' && (!owner || owner === user.id);
        if (saved && pending && result.hasEstimate && JSON.stringify(saved) !== JSON.stringify(data)) {
          setExisting(saved);
          setStatus('Você já tem um diagnóstico na conta. Escolha qual deseja acompanhar.');
        } else if (saved) {
          update(() => saved);
          localStorage.setItem(DIAGNOSTIC_OWNER_KEY, user.id);
          localStorage.removeItem(DIAGNOSTIC_PENDING_KEY);
          setStatus('Diagnóstico salvo na sua conta.');
        } else if (pending && result.hasEstimate) {
          await saveAccountDiagnostic(data);
          localStorage.setItem(DIAGNOSTIC_OWNER_KEY, user.id);
          localStorage.removeItem(DIAGNOSTIC_PENDING_KEY);
          setStatus('Diagnóstico salvo na sua conta.');
        } else if (owner && owner !== user.id) clear();
      } catch {
        setStatus('Não foi possível salvar ou recuperar agora. Suas respostas continuam neste dispositivo.');
      } finally { if (!cancelled) setReady(true); }
    }
    void load();
    return () => { cancelled = true; };
    // Account transitions and explicit retry drive recovery, not every input change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, loading, retry]);
  useEffect(() => {
    if (mentorReturn && ready && user && !subscription.loading && hasAccess && !existing && !status.startsWith('Não')) {
      navigate(`/dashboard/mentoria?pergunta=${mentorIndex}`, { replace: true });
    }
  }, [mentorReturn, ready, user, subscription.loading, hasAccess, existing, status, mentorIndex, navigate]);
  async function choose(replace: boolean) {
    try {
      if (replace) await saveAccountDiagnostic(data, true);
      else if (existing) update(() => existing);
      if (user) localStorage.setItem(DIAGNOSTIC_OWNER_KEY, user.id);
      localStorage.removeItem(DIAGNOSTIC_PENDING_KEY);
      setExisting(null); setStatus('Diagnóstico salvo na sua conta.');
    } catch { setStatus('Não foi possível salvar agora. Tente novamente.'); }
  }
  return <div className="fd-page dr-page"><SEOHead title="Meu diagnóstico | SalbCare" description="Seu resultado financeiro pessoal na SalbCare." canonical={DIAGNOSTIC_RESULT_PATH} noindex />
    <header className="fd-header"><div className="fd-header-inner"><Link to={link('/')} aria-label="SalbCare, início"><ProWordmark size={30} /></Link>{!user && <Button variant="outline" asChild><Link to={link(`/cadastro?next=${encodeURIComponent(DIAGNOSTIC_RESULT_PATH)}`)}>Criar conta grátis</Link></Button>}</div></header>
    <main className="fd-container"><div className="dr-heading"><p className="fd-eyebrow">Minha SalbCare</p><h1>Seu diagnóstico financeiro</h1><p className="text-muted-foreground">Um ponto de partida para acompanhar sua trajetória.</p></div><DiagnosticPlatformMenu />
      {!ready ? <p role="status" className="py-8">Carregando seu diagnóstico...</p> : !result.hasEstimate ? <section className="py-10"><h2 className="text-xl font-medium">Vamos descobrir sua reserva?</h2><p className="my-4 text-muted-foreground">Preencha o diagnóstico gratuito para ver seu resultado aqui.</p><Button asChild><Link to={link('/diagnostico')}>Iniciar diagnóstico gratuito</Link></Button></section> : <>
        {status && <div className="dr-save" role="status"><p>{status}</p>{existing ? <div className="flex flex-wrap gap-3"><Button onClick={() => void choose(false)}>Usar diagnóstico da conta</Button><Button variant="outline" onClick={() => void choose(true)}>Salvar este novo diagnóstico</Button></div> : status.startsWith('Não') && <Button variant="outline" onClick={() => setRetry(value => value + 1)}>Tentar novamente</Button>}</div>}
        <div className="dr-results"><ResumoDiagnostico result={result} copy={copy} language="pt" /><GraficosFinanceiros data={data} result={result} copy={copy} language="pt" /></div>
        {mentorReturn && !hasAccess && user && <div className="dr-save" role="status"><p>Estamos aguardando a confirmação do acesso. Seu diagnóstico continua salvo.</p><Button variant="outline" onClick={() => void refreshSubscription()}>Conferir meu acesso</Button></div>}
        <DiagnosticMentorInvite />
        <div className="fd-final">{!user && <><h2 className="text-xl font-medium">Continue acompanhando com a SalbCare</h2><p>Crie sua conta grátis para guardar este diagnóstico e recuperá-lo em outros dispositivos, sem preencher tudo de novo.</p><Button asChild><Link to={link(`/cadastro?next=${encodeURIComponent(DIAGNOSTIC_RESULT_PATH)}`)}>Criar conta e acompanhar</Link></Button><Button variant="link" asChild><Link to={link(`/login?next=${encodeURIComponent(DIAGNOSTIC_RESULT_PATH)}`)}>Já tenho conta</Link></Button></>}<Button variant="outline" asChild><Link to={link('/diagnostico')}>Revisar minhas respostas</Link></Button><p className="fd-disclaimer">{copy.disclaimer}</p><p>Antes do cadastro, suas respostas ficam neste navegador. Após entrar, são salvas com acesso exclusivo da sua conta. Não enviamos valores financeiros aos serviços de medição de tráfego.</p></div>
      </>}
    </main></div>;
}
