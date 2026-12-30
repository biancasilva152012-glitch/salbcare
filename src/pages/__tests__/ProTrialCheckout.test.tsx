import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Pro from '../Pro';

const state = vi.hoisted(() => ({ user: null as { id: string } | null, invoke: vi.fn() }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: state.user }) }));
vi.mock('@/hooks/useProSubscription', () => ({ useProSubscription: () => ({ isActive: false }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke: state.invoke } } }));
vi.mock('@/components/pro/ProScreensCarousel', () => ({
  default: () => null,
  PhoneMockup: () => null,
  proScreensStyles: '',
}));

function Destination() {
  const location = useLocation();
  return <p data-testid="destination">{location.pathname}{location.search}</p>;
}

function openPro(path = '/pro') {
  render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Routes>
    <Route path="/pro" element={<Pro />} />
    <Route path="/cadastro" element={<Destination />} />
  </Routes></MemoryRouter></HelmetProvider>);
}

describe('entrada no teste Pro com cartão', () => {
  beforeEach(() => {
    state.user = null;
    state.invoke.mockReset();
    sessionStorage.clear();
  });

  it('leva o visitante ao cadastro com retorno aos planos, sem iniciar cobrança', () => {
    openPro();
    fireEvent.click(screen.getByRole('button', { name: /^Testar 7 dias com cartão$/ }));
    expect(screen.getByTestId('destination').textContent).toBe('/cadastro?next=%2Fpro');
    expect(state.invoke).not.toHaveBeenCalled();
  });


  it('preserva a pergunta escolhida no cadastro e seleciona o Essencial', () => {
    openPro('/pro?mentora=2');
    fireEvent.click(screen.getByRole('button', { name: /^Testar 7 dias com cartão$/ }));
    expect(screen.getByTestId('destination').textContent).toBe('/cadastro?next=%2Fpro%3Fmentora%3D2');
    expect(state.invoke).not.toHaveBeenCalled();
  });
  it('envia apenas o número da pergunta ao checkout autenticado', async () => {
    state.user = { id: 'test-professional' };
    state.invoke.mockResolvedValue({ data: null, error: new Error('test unavailable') });
    openPro('/pro?mentora=1');
    fireEvent.click(screen.getByRole('button', { name: /^Testar 7 dias com cartão$/ }));
    await waitFor(() => expect(state.invoke).toHaveBeenCalledWith('pro-checkout', { body: { priceId: 'price_1UDSWjBUEEEAHx2hFUrls8HR', mentorQuestion: 1 } }));
  });
  it('abre o checkout do plano escolhido para quem já entrou', async () => {
    state.user = { id: 'test-professional' };
    // A failed response avoids navigating jsdom to an external payment site.
    state.invoke.mockResolvedValue({ data: null, error: new Error('test unavailable') });
    openPro();
    fireEvent.click(screen.getByRole('button', { name: /^Testar 7 dias com cartão$/ }));
    await waitFor(() => expect(state.invoke).toHaveBeenCalledWith('pro-checkout', {
      body: { priceId: 'price_1UDSWjBUEEEAHx2hFUrls8HR' },
    }));
  });
});