import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

/** Sends signed-in users straight to the app home instead of public entry pages. */
const RedirectIfAuthed = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const next = new URLSearchParams(location.search).get("next") || "";
  const safeNext = next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "";
  if (!loading && user) {
    let justSignedUp = false;
    try { justSignedUp = sessionStorage.getItem("salbcare_onboarding_pending") === "1"; } catch { /* ignore */ }
    return <Navigate to={safeNext || (justSignedUp ? "/primeiros-passos" : "/dashboard")} replace />;
  }
  return <>{children}</>;
};

export default RedirectIfAuthed;
