import { describe, expect, it } from 'vitest';
import { mentorQuota, hasMentorSubscription } from '../../supabase/functions/_shared/mentorQuota';
describe('cota mensal da mentora', () => {
  it('permite a 50ª pergunta do Essencial ou teste', () => {
    expect(mentorQuota(49, true)).toEqual({ limit: 50, remaining: 1, blocked: false });
  });
  it('bloqueia a 51ª pergunta do Essencial ou teste', () => {
    expect(mentorQuota(50, true)).toEqual({ limit: 50, remaining: 0, blocked: true });
  });
  it('mantém as 5 perguntas atuais do gratuito', () => {
    expect(mentorQuota(4, false).blocked).toBe(false);
    expect(mentorQuota(5, false).blocked).toBe(true);
    expect(mentorQuota(0, false).limit).toBe(5);
  });
});

describe('acesso da assinatura Pro à mentora', () => {
  it.each(['active', 'trialing'])('aceita assinatura %s ainda válida', status => {
    expect(hasMentorSubscription({ status, current_period_end: '2030-01-01T00:00:00Z' }, Date.parse('2026-01-01T00:00:00Z'))).toBe(true);
  });
  it.each(['canceled', 'past_due', 'unpaid'])('recusa assinatura %s', status => {
    expect(hasMentorSubscription({ status, current_period_end: null })).toBe(false);
  });
  it('recusa assinatura com prazo encerrado', () => {
    expect(hasMentorSubscription({ status: 'active', current_period_end: '2025-01-01T00:00:00Z' }, Date.parse('2026-01-01T00:00:00Z'))).toBe(false);
  });
});
