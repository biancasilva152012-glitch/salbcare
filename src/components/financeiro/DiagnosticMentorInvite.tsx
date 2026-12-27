import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useFunnelAttribution } from '@/hooks/useFunnelAttribution';

export const MENTOR_QUESTIONS = [
  'Como juntar minha reserva sem apertar o mês?',
  'Como organizar minha sobra com renda variável?',
  'Quais custos posso revisar para começar a guardar?',
] as const;

export function mentorDestination(index: number, signedIn: boolean, hasAccess: boolean) {
  const destination = `/dashboard/mentoria?pergunta=${index}`;
  if (hasAccess) return destination;
  const offer = `/pro?mentora=${index}`;
  return signedIn ? offer : `/cadastro?next=${encodeURIComponent(offer)}`;
}

export default function DiagnosticMentorInvite() {
  const { user, subscription, isAdmin } = useAuth();
  const link = useFunnelAttribution();
  const hasAccess = !!user && (isAdmin || subscription.subscribed || subscription.paymentStatus === 'active' || subscription.trialDaysRemaining > 0);
  return <section className="dr-mentor" aria-labelledby="mentor-invite-title">
    <p className="fd-eyebrow">Seu próximo passo</p>
    <h2 id="mentor-invite-title">Sua mentora financeira está pronta para analisar seu diagnóstico. Vamos montar seu plano?</h2>
    <p>Transforme este ponto de partida em pequenas ações para organizar o mês e construir sua reserva com apoio da Mentora Financeira IA.</p>
    <div className="dr-mentor-questions">{MENTOR_QUESTIONS.map((question, index) => <Button key={question} variant="outline" asChild><Link to={link(mentorDestination(index, !!user, hasAccess))}>{question}</Link></Button>)}</div>
    <p className="text-sm">Até 50 perguntas por mês no Essencial e no teste de 7 dias. O teste exige cartão. A cobrança começa após o período se você não cancelar antes. Criar a conta e fazer o diagnóstico continuam gratuitos.</p>
    <p className="text-xs">Orientações educativas por inteligência artificial. Não é assessoria humana de investimentos, não indica compras ou vendas de ativos e não promete rendimento.</p>
  </section>;
}
