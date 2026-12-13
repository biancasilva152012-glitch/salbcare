import { Link } from 'react-router-dom';
import PageContainer from '@/components/PageContainer';
import GuestBanner from '@/components/GuestBanner';
import { Button } from '@/components/ui/button';
import { useFunnelAttribution } from '@/hooks/useFunnelAttribution';
import { useDiagnosticoFinanceiro } from '@/components/financeiro/useDiagnosticoFinanceiro';
import { DIAGNOSTIC_COPY } from '@/components/financeiro/diagnosticoCopy';
import ResumoDiagnostico from '@/components/financeiro/ResumoDiagnostico';
import { ProWordmark } from '@/components/pro/brand';

export default function GuestDashboard() {
  const link = useFunnelAttribution();
  const { data, result } = useDiagnosticoFinanceiro();
  const copy = DIAGNOSTIC_COPY.pt;
  const quickAccess = [
    { label: 'Agenda', to: '/dashboard/agenda', description: 'Organize seus primeiros atendimentos.' },
    { label: 'Pacientes', to: '/dashboard/pacientes', description: 'Experimente o cadastro e a sua rotina.' },
  ];
  const download = async () => {
    const { exportarDiagnosticoPdf } = await import('@/components/financeiro/exportarDiagnosticoPdf');
    exportarDiagnosticoPdf(data, result, copy, 'pt');
  };
  return <PageContainer><div className="space-y-6" data-testid="guest-dashboard"><header className="space-y-3"><ProWordmark size={30} /><h1 className="text-2xl font-heading">Seu próximo passo começa aqui.</h1><p className="text-sm text-muted-foreground leading-relaxed">Experimente a sua rotina gratuita antes de criar uma conta. Os dados desta experiência ficam neste dispositivo.</p></header>{result.hasEstimate && <section aria-label="Seu diagnóstico financeiro" className="space-y-4"><ResumoDiagnostico result={result} copy={copy} language="pt" /><div className="flex flex-col sm:flex-row gap-3"><Button variant="outline" onClick={download}>Baixar meu diagnóstico em PDF</Button><Button variant="link" asChild><Link to={link('/diagnostico')}>Revisar meus dados</Link></Button></div><p className="text-xs text-muted-foreground leading-relaxed">{copy.disclaimer}</p></section>}<section className="space-y-4"><h2 className="text-lg font-heading">Comece a organizar sua rotina</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{quickAccess.map(item => <div key={item.to} className="border border-border bg-card rounded-md p-5 space-y-3"><h3 className="font-medium">{item.label}</h3><p className="text-sm text-muted-foreground">{item.description}</p><Button variant="outline" asChild className="w-full"><Link to={link(item.to)}>Abrir {item.label.toLowerCase()}</Link></Button></div>)}</div></section><section className="border-t border-border pt-6 space-y-3"><h2 className="text-lg font-heading">Inteligência financeira para a sua trajetória</h2><p className="text-sm text-muted-foreground leading-relaxed">A mentora com IA oferece educação financeira e apoio à organização na sua conta. Ela não recomenda investimentos, não promete rendimento e não substitui orientação profissional.</p><Button asChild variant="outline" className="whitespace-normal h-auto"><Link to={link('/cadastro?next=%2Fdashboard%2Fmentoria')}>Criar conta para conhecer a mentora</Link></Button></section><GuestBanner /><Button asChild variant="ghost" className="w-full"><Link to={link('/login?next=%2Fdashboard')}>Já tenho conta, entrar</Link></Button></div></PageContainer>;
}
