import { renderHook, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  pro: null as null | { plan: string; status: string; current_period_end: string | null },
  refreshPro: vi.fn(), refreshAccount: vi.fn(),
}));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({
  user: { id: 'test-user' }, isAdmin: false,
  subscription: { subscribed: false, paymentStatus: 'none', trialDaysRemaining: 0, loading: false },
  refreshSubscription: state.refreshAccount,
}) }));
vi.mock('@/hooks/useProSubscription', () => ({ useProSubscription: () => ({
  subscription: state.pro, loading: false, refresh: state.refreshPro,
}) }));
import { useMentorAccess } from '../useMentorAccess';

beforeEach(() => { state.pro = null; vi.clearAllMocks(); });
describe('acesso da mentora pelo plano Pro', () => {
  it.each(['trialing', 'active'])('libera Pro %s mesmo com perfil gratuito', status => {
    state.pro = { plan: 'monthly', status, current_period_end: '2099-01-01T00:00:00Z' };
    const { result } = renderHook(() => useMentorAccess());
    expect(result.current.hasAccess).toBe(true);
    expect(result.current.proAccess).toBe(true);
  });
  it('não libera o acesso sem assinatura', () => {
    const { result } = renderHook(() => useMentorAccess());
    expect(result.current.hasAccess).toBe(false);
  });
  it('confere novamente a assinatura Pro no retorno do pagamento', async () => {
    const { result } = renderHook(() => useMentorAccess());
    await act(() => result.current.refresh());
    expect(state.refreshPro).toHaveBeenCalledOnce();
    expect(state.refreshAccount).toHaveBeenCalledOnce();
  });
});
