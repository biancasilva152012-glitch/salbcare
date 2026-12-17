import { supabase } from '@/integrations/supabase/client';
import { sanitizeDiagnostic, type FinancialDiagnosticData } from './diagnosticoTypes';
import type { Json } from '@/integrations/supabase/types';

export const DIAGNOSTIC_PENDING_KEY = 'salbcare_diagnostic_pending';
export const DIAGNOSTIC_OWNER_KEY = 'salbcare_diagnostic_local_owner';
export const DIAGNOSTIC_RESULT_PATH = '/diagnostico/resultado';

async function authenticatedOwner() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Entre na sua conta para salvar o diagnóstico.');
  return data.user.id;
}
export async function readAccountDiagnostic() {
  const owner = await authenticatedOwner();
  const { data, error } = await supabase.from('financial_diagnostics').select('answers').eq('user_id', owner).maybeSingle();
  if (error) throw error;
  return data ? sanitizeDiagnostic(data.answers) : null;
}
export async function saveAccountDiagnostic(answers: FinancialDiagnosticData, replace = false) {
  const owner = await authenticatedOwner();
  const clean = sanitizeDiagnostic(answers);
  const payload = { user_id: owner, answers: clean as unknown as Json };
  // An existing record is never replaced automatically.
  const response = replace
    ? await supabase.from('financial_diagnostics').upsert(payload, { onConflict: 'user_id' })
    : await supabase.from('financial_diagnostics').insert(payload);
  if (response.error) {
    // The global importer and result page can insert the same answers together.
    // Recover only that confirmed duplicate; never overwrite an existing result.
    if (!replace && response.error.code === '23505') {
      const saved = await readAccountDiagnostic();
      if (saved && JSON.stringify(saved) === JSON.stringify(clean)) return owner;
    }
    throw response.error;
  }
  return owner;
}
