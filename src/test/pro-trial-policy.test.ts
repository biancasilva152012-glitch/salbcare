import { describe, expect, it } from 'vitest';
import { proTrialSettings } from '../../supabase/functions/pro-checkout/trialPolicy';
import { PRO_PRICES } from '../../supabase/functions/_shared/proPrices';

describe('teste do Pro com cartão', () => {
  it.each([
    ['price_1UDSWjBUEEEAHx2hFUrls8HR', 'monthly'],
    ['price_1UDSXKBUEEEAHx2hNK74eScH', 'monthly'],
    ['price_1UDSZYBUEEEAHx2h6gq87E00', 'annual'],
  ])('reconhece o preço atual %s na confirmação do Pro', (price, period) => {
    expect(PRO_PRICES[price]).toBe(period);
  });
  it('exige cartão desde o início do teste', () => {
    expect(proTrialSettings().payment_method_collection).toBe('always');
  });
  it('oferece cartão como meio de pagamento para o teste', () => {
    expect(proTrialSettings().payment_method_types).toEqual(['card']);
  });
  it('mantém a duração escolhida de sete dias', () => {
    expect(proTrialSettings().subscription_data.trial_period_days).toBe(7);
  });
  it('encerra o teste sem gerar cobrança pendente quando não há meio de pagamento', () => {
    expect(proTrialSettings().subscription_data.trial_settings.end_behavior.missing_payment_method).toBe('cancel');
  });
});