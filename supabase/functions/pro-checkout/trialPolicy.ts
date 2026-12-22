/** Collect a card upfront; subscription billing starts after the seven-day trial. */
export function proTrialSettings() {
  return {
    payment_method_collection: 'always' as const,
    payment_method_types: ['card' as const],
    subscription_data: {
      trial_period_days: 7,
      trial_settings: { end_behavior: { missing_payment_method: 'cancel' as const } },
    },
  };
}