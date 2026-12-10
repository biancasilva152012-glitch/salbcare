import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const STORAGE_KEY = "salbcare_funnel_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export function attributionSearch(search: string): string {
  const input = new URLSearchParams(search);
  const output = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = input.get(key);
    if (value) output.set(key, value.slice(0, 120));
  }
  return output.toString();
}

export function withAttribution(path: string, search: string): string {
  const [pathname, query = ""] = path.split("?");
  const params = new URLSearchParams(query);
  new URLSearchParams(attributionSearch(search)).forEach((value, key) => params.set(key, value));
  const serialized = params.toString();
  return `${pathname}${serialized ? `?${serialized}` : ""}`;
}

export function useFunnelAttribution() {
  const { search } = useLocation();
  const incoming = attributionSearch(search);
  let stored = "";
  try { stored = sessionStorage.getItem(STORAGE_KEY) ?? ""; } catch { /* Links still work without storage. */ }
  const attribution = incoming || attributionSearch(stored);
  useEffect(() => {
    if (!incoming) return;
    try { sessionStorage.setItem(STORAGE_KEY, incoming); } catch { /* Optional attribution persistence. */ }
  }, [incoming]);
  return (path: string) => withAttribution(path, attribution);
}