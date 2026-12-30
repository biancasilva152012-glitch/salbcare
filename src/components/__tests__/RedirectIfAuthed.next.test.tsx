import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import RedirectIfAuthed from '../RedirectIfAuthed';
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'fictitious-user' }, loading: false }) }));
function Destination() { const location = useLocation(); return <p data-testid="destination">{location.pathname}{location.search}</p>; }
function visit(next: string) {
  render(<MemoryRouter initialEntries={['/cadastro?next=' + encodeURIComponent(next)]}><Routes>
    <Route path="/cadastro" element={<RedirectIfAuthed><p>Cadastro</p></RedirectIfAuthed>} />
    <Route path="*" element={<Destination />} />
  </Routes></MemoryRouter>);
}
describe('retorno validado depois da autenticação', () => {
  it('preserva a oferta e a pergunta da mentora', () => { visit('/pro?mentora=2'); expect(screen.getByTestId('destination')).toHaveTextContent('/pro?mentora=2'); });
  it('recupera o resultado público sem perder o diagnóstico', () => { visit('/app/diagnostico'); expect(screen.getByTestId('destination')).toHaveTextContent('/app/diagnostico'); });
  it.each(['https://example.com', '//example.com', '/\\example.com'])('recusa retorno externo %s', next => { visit(next); expect(screen.getByTestId('destination')).toHaveTextContent('/dashboard'); });
});
