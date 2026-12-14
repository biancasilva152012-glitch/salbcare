// Only pages with device-local guest variants may bypass sign-in.
const LOCAL_GUEST_PATHS = new Set<string>();
export function allowsLocalGuest(pathname: string, requested: boolean) {
  return requested && LOCAL_GUEST_PATHS.has(pathname);
}
