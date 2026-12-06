import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { getPersistedAuthSession, supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

function hasActivePersistedSession(): boolean {
  const persisted = getPersistedAuthSession();
  return Boolean(
    persisted &&
    persisted.access_token &&
    persisted.refresh_token &&
    typeof persisted.expires_at === "number" &&
    persisted.expires_at * 1000 > Date.now(),
  );
}

export const Route = createFileRoute("/")({
  beforeLoad: async () => {
    if (typeof window === "undefined") return;
    try {
      const { data } = await supabase.auth.getSession();
      if (data.session || hasActivePersistedSession()) {
        throw redirect({ to: "/dashboard", replace: true });
      }
    } catch (err) {
      if (err && typeof err === "object" && "options" in err) throw err;
      if (hasActivePersistedSession()) {
        throw redirect({ to: "/dashboard", replace: true });
      }
    }
    throw redirect({ to: "/auth", replace: true });
  },
  component: IndexRedirectPage,
});

function IndexRedirectPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    navigate({ to: user ? "/dashboard" : "/auth", replace: true });
  }, [loading, user, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#05070c]">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
    </div>
  );
}
