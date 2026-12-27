/** Only numeric fields from the authenticated owner's stored diagnostic reach the prompt. */
export function diagnosticContext(answers: unknown): string {
  if (!answers || typeof answers !== 'object') return '';
  const data = answers as Record<string, unknown>;
  const object = (value: unknown): Record<string, unknown> => value && typeof value === 'object' ? value as Record<string, unknown> : {};
  const amount = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
  const profile = object(data.profile);
  const costs = object(data.costs);
  const assets = object(data.assets);
  const income = amount(profile.monthlyIncome);
  const needs = amount(costs.personalMonthly) + amount(costs.fixedProfessionalMonthly);
  const surplus = income - needs - amount(costs.debtPaymentsMonthly);
  const liquid = amount(assets.cash) + amount(assets.liquid_reserve) + amount(assets.liquid_investments);
  const target = needs * 6;
  const direction = Math.max(0, surplus) * .7;
  const gap = Math.max(0, target - liquid);
  return `DIAGNÓSTICO AUTODECLARADO SALVO NA CONTA (estimativa, não são transações comprovadas):
Renda mensal informada: R$ ${income.toFixed(2)}.
Custos pessoais e profissionais: R$ ${needs.toFixed(2)}.
Sobra após parcelas: R$ ${surplus.toFixed(2)}.
Reserva de 6 meses: R$ ${target.toFixed(2)}. Reserva líquida atual: R$ ${liquid.toFixed(2)}.
${direction > 0 ? `Direcionamento de 70% da sobra: R$ ${direction.toFixed(2)}; preservar 30% para imprevistos. Falta R$ ${gap.toFixed(2)}; prazo linear sem rendimento: ${Math.ceil(gap / direction)} meses.` : 'Sem sobra positiva: revisar custos antes de definir valor mensal ou prazo.'}
Priorizar dívidas caras antes da reserva. Use estes dados para responder à pergunta, diferenciando estimativas de registros financeiros. Não afirme que analisou estes dados antes desta conversa.`;
}
