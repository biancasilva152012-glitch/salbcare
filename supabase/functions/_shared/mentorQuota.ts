/** Product entitlements, not per-second rate limiting. */
export const MENTOR_FREE_MONTHLY = 5;
export const MENTOR_PAID_MONTHLY = 50;
export function mentorQuota(used: number, isPaid: boolean) {
  const limit = isPaid ? MENTOR_PAID_MONTHLY : MENTOR_FREE_MONTHLY;
  return { limit, remaining: Math.max(0, limit - used), blocked: used >= limit };
}

export function hasMentorSubscription(subscription: { status: string; current_period_end: string | null } | null, now = Date.now()) {
  if (!subscription || !['active', 'trialing'].includes(subscription.status)) return false;
  return !subscription.current_period_end || Date.parse(subscription.current_period_end) > now;
}
