import { useAuth } from '@/contexts/AuthContext';
import { useProSubscription } from '@/hooks/useProSubscription';
import { hasMentorSubscription } from '../../supabase/functions/_shared/mentorQuota';

/** Pro access applies to the mentor only, not unrelated platform modules. */
export function useMentorAccess() {
  const { user, subscription, isAdmin, refreshSubscription } = useAuth();
  const pro = useProSubscription();
  const proAccess = hasMentorSubscription(pro.subscription);
  return {
    hasAccess: !!user && (isAdmin || proAccess || subscription.subscribed || subscription.paymentStatus === 'active' || subscription.trialDaysRemaining > 0),
    proAccess,
    loading: subscription.loading || pro.loading,
    refresh: async () => { await Promise.all([pro.refresh(), refreshSubscription()]); },
  };
}
