import { describe, expect, it } from 'vitest';
import { allowsLocalGuest } from '../guestRouteAccess';

describe('local free experience after diagnostic', () => {
  it.each(['/dashboard', '/dashboard/agenda', '/dashboard/pacientes', '/dashboard/financial'])('requires an account for %s even with guest mode requested', path => {
    expect(allowsLocalGuest(path, true)).toBe(false);
    expect(allowsLocalGuest(path, false)).toBe(false);
  });
  it.each(['/admin', '/profile', '/dashboard/mentoria', '/dashboard/teleconsulta', '/checkout'])('keeps %s protected even with a guest flag', path => {
    expect(allowsLocalGuest(path, true)).toBe(false);
  });
});
