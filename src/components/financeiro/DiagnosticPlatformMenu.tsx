import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useFunnelAttribution } from '@/hooks/useFunnelAttribution';
import { DIAGNOSTIC_RESULT_PATH } from './diagnosticAccount';

export const DIAGNOSTIC_MODULES = [
  { name: 'Financeiro', path: '/dashboard/financial', text: 'Reúna receitas, despesas e o saldo do mês para acompanhar sua organização financeira.' },
  { name: 'Mentora financeira', path: '/dashboard/mentoria', text: 'Converse sobre organização financeira, reserva de emergência e conceitos educativos com a mentora com IA.' },
  { name: 'Agenda', path: '/dashboard/agenda', text: 'Organize consultas e horários em um só lugar.' },
  { name: 'Pacientes', path: '/dashboard/pacientes', text: 'Acompanhe cadastros, histórico e prontuários dos seus pacientes.' },
  { name: 'Academy', path: '/academy', text: 'Conheça materiais para acompanhar seu desenvolvimento profissional.' },
];
export default function DiagnosticPlatformMenu() {
  const { user } = useAuth();
  const link = useFunnelAttribution();
  const [module, setModule] = useState<(typeof DIAGNOSTIC_MODULES)[number] | null>(null);
  const [tour, setTour] = useState<number | null>(null);
  const signup = link(`/cadastro?next=${encodeURIComponent(DIAGNOSTIC_RESULT_PATH)}`);
  return <>
    <nav aria-label="Áreas da plataforma" className="dr-menu">
      <span className="dr-current">Meu diagnóstico</span>
      {DIAGNOSTIC_MODULES.map(item => user
        ? <Button key={item.name} variant="ghost" asChild><Link to={link(item.path)}>{item.name}</Link></Button>
        : <Button key={item.name} variant="ghost" onClick={() => setModule(item)}><span>{item.name}</span><LockKeyhole className="h-3.5 w-3.5 shrink-0" aria-label="Cadastro necessário" /></Button>)}
    </nav>
    <Button variant="outline" className="fd-button" onClick={() => setTour(0)}>Conhecer a plataforma</Button>
    <Dialog open={module !== null} onOpenChange={open => { if (!open) setModule(null); }}><DialogContent><DialogTitle>{module?.name}</DialogTitle><DialogDescription>{module?.text} Crie sua conta para acessar esta área. Alguns recursos dependem do plano escolhido.</DialogDescription><Button asChild><Link to={signup}>Criar conta grátis</Link></Button></DialogContent></Dialog>
    <Dialog open={tour !== null} onOpenChange={open => { if (!open) setTour(null); }}><DialogContent><DialogTitle>{tour === null ? '' : DIAGNOSTIC_MODULES[tour]?.name}</DialogTitle><DialogDescription>{tour === null ? '' : DIAGNOSTIC_MODULES[tour]?.text}</DialogDescription><p className="text-sm text-muted-foreground">{(tour ?? 0) + 1} de {DIAGNOSTIC_MODULES.length}</p><div className="flex flex-wrap gap-3">{(tour ?? 0) > 0 && <Button variant="outline" onClick={() => setTour(current => Math.max(0, (current ?? 0) - 1))}>Voltar</Button>}{tour === DIAGNOSTIC_MODULES.length - 1 ? <Button onClick={() => setTour(null)}>Concluir tour</Button> : <Button onClick={() => setTour(current => (current ?? 0) + 1)}>Continuar</Button>}</div>{!user && <Button variant="link" asChild><Link to={signup}>Criar conta grátis</Link></Button>}</DialogContent></Dialog>
  </>;
}
