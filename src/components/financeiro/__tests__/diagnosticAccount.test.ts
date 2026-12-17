import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createEmptyDiagnostic } from '../diagnosticoTypes';
import { saveAccountDiagnostic } from '../diagnosticAccount';

const mocks = vi.hoisted(() => ({
  insert: vi.fn(), upsert: vi.fn(), maybeSingle: vi.fn(),
  getUser: vi.fn(),
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  auth: { getUser: mocks.getUser },
  from: () => ({
    insert: mocks.insert, upsert: mocks.upsert,
    select: () => ({ eq: () => ({ maybeSingle: mocks.maybeSingle }) }),
  }),
} }));

describe('salvamento do diagnóstico na conta', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({ data: { user: { id: 'owner-1' } }, error: null });
  });
  it('aceita dois salvamentos simultâneos das mesmas respostas sem erro falso', async () => {
    const answers = createEmptyDiagnostic();
    mocks.insert.mockResolvedValueOnce({ error: null })
      .mockResolvedValueOnce({ error: { code: '23505' } });
    mocks.maybeSingle.mockResolvedValue({ data: { answers }, error: null });
    await expect(Promise.all([
      saveAccountDiagnostic(answers), saveAccountDiagnostic(answers),
    ])).resolves.toEqual(['owner-1', 'owner-1']);
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
  it('não substitui respostas diferentes já salvas na conta', async () => {
    const answers = createEmptyDiagnostic();
    const existing = createEmptyDiagnostic();
    existing.profile.monthlyIncome = 9000;
    const error = { code: '23505' };
    mocks.insert.mockResolvedValue({ error });
    mocks.maybeSingle.mockResolvedValue({ data: { answers: existing }, error: null });
    await expect(saveAccountDiagnostic(answers)).rejects.toEqual(error);
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
  it('continua informando falhas reais de salvamento', async () => {
    const error = { code: '42501' };
    mocks.insert.mockResolvedValue({ error });
    await expect(saveAccountDiagnostic(createEmptyDiagnostic())).rejects.toEqual(error);
    expect(mocks.maybeSingle).not.toHaveBeenCalled();
  });
  it('substitui respostas somente quando a escolha é explícita', async () => {
    mocks.upsert.mockResolvedValue({ error: null });
    await expect(saveAccountDiagnostic(createEmptyDiagnostic(), true)).resolves.toBe('owner-1');
    expect(mocks.upsert).toHaveBeenCalledWith(expect.objectContaining({ user_id: 'owner-1' }), { onConflict: 'user_id' });
    expect(mocks.insert).not.toHaveBeenCalled();
  });
});