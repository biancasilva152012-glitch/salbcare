// Only pages with device-local guest variants may bypass sign-in.
const LOCAL_GUEST_PATHS = new Set(['/dashboard', '/dashboard/agenda', '/dashboard/pacientes', '/dashboard/financial']);
export function allowsLocalGuest(pathname: string, requested: boolean) {
  return requested && LOCAL_GUEST_PATHS.has(pathname);
}
