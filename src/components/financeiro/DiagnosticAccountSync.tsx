import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { DIAGNOSTIC_STORAGE_KEY, calculateDiagnostic } from './useDiagnosticoFinanceiro';
import { sanitizeDiagnostic } from './diagnosticoTypes';
import { DIAGNOSTIC_OWNER_KEY, DIAGNOSTIC_PENDING_KEY, readAccountDiagnostic, saveAccountDiagnostic } from './diagnosticAccount';

// Import only a completed, explicitly pending guest diagnostic after authentication.
export default function DiagnosticAccountSync() {
  const { user, loading } = useAuth();
  useEffect(() => {
    if (loading || !user) return;
    let cancelled = false;
    async function sync() {
      try {
        if (localStorage.getItem(DIAGNOSTIC_PENDING_KEY) !== '1') return;
        const owner = localStorage.getItem(DIAGNOSTIC_OWNER_KEY);
        if (owner && owner !== user?.id) return;
        const answers = sanitizeDiagnostic(JSON.parse(localStorage.getItem(DIAGNOSTIC_STORAGE_KEY) || 'null'));
        if (!calculateDiagnostic(answers).hasEstimate) return;
        const existing = await readAccountDiagnostic();
        if (cancelled || existing) return;
        const savedOwner = await saveAccountDiagnostic(answers);
        if (cancelled) return;
        localStorage.setItem(DIAGNOSTIC_OWNER_KEY, savedOwner);
        localStorage.removeItem(DIAGNOSTIC_PENDING_KEY);
        window.dispatchEvent(new Event('salbcare-diagnostic-synced'));
      } catch {
        // Pending data remains on the device for a visible retry on the result page.
      }
    }
    void sync();
    return () => { cancelled = true; };
  }, [user?.id, loading]);
  return null;
}
