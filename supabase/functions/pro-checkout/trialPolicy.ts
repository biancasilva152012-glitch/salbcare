/** Start the seven-day trial without a card or an unpaid invoice at its end. */
export function proTrialSettings() {
  return {
    payment_method_collection: 'if_required' as const,
    subscription_data: {
      trial_period_days: 7,
      trial_settings: { end_behavior: { missing_payment_method: 'cancel' as const } },
    },
  };
}