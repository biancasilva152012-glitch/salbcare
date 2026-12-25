import { fireEvent, render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Welcome from '../Welcome';

vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'test-professional' } }) }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: { from: () => ({ select: () => ({ eq: () => ({
    maybeSingle: () => Promise.resolve({ data: null, error: null }),
  }) }) }) },
}));

function Destination() {
  const location = useLocation();
  return <p data-testid="destination">{location.pathname}{location.search}</p>;
}

function start() {
  sessionStorage.setItem('salbcare_onboarding_pending', '1');
  render(<HelmetProvider><MemoryRouter initialEntries={['/primeiros-passos']}><Routes>
    <Route path="/primeiros-passos" element={<Welcome />} />
    <Route path="/dashboard/*" element={<Destination />} />
  </Routes></MemoryRouter></HelmetProvider>);
}

describe('primeiros passos opcionais', () => {
  beforeEach(() => sessionStorage.clear());

  it('permite pular as escolhas e entrar no painel sem iniciar uma assinatura', () => {
    start();
    fireEvent.click(screen.getByRole('button', { name: 'Pular esta etapa' }));
    fireEvent.click(screen.getByRole('button', { name: 'Ir direto para o painel' }));
    expect(screen.getByTestId('destination').textContent).toBe('/dashboard');
    expect(sessionStorage.getItem('salbcare_onboarding_pending')).toBeNull();
  });

  it('mantém o atalho de criação de compromisso após pular a primeira etapa', () => {
    start();
    fireEvent.click(screen.getByRole('button', { name: 'Pular esta etapa' }));
    fireEvent.click(screen.getByRole('button', { name: /Adicionar meu primeiro compromisso/ }));
    expect(screen.getByTestId('destination').textContent).toBe('/dashboard/agenda?novo=1');
    expect(sessionStorage.getItem('salbcare_onboarding_pending')).toBeNull();
  });
});