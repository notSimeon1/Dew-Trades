import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { getPersistedAuthSession, supabase } from "@/integrations/supabase/client";

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  session: null,
  loading: true,
  signOut: async () => {},
});

function hasValidUnexpiredAccessToken(candidate: any): candidate is Session {
  return Boolean(
    candidate &&
    typeof candidate === "object" &&
    candidate.access_token &&
    candidate.refresh_token &&
    candidate.user &&
    typeof candidate.expires_at === "number" &&
    candidate.expires_at * 1000 > Date.now(),
  );
}

function hasStoredRefreshToken(): boolean {
  const persisted = getPersistedAuthSession();
  return Boolean(persisted?.refresh_token);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const manualSignOutRef = useRef(false);

  useEffect(() => {
    let mounted = true;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let currentSession: Session | null = null;

    const clearRetry = () => {
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
    };

    const applySession = (next: Session | null) => {
      currentSession = next;
      if (mounted) {
        setSession(next);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, s) => {
      if (!mounted) return;
      if (event === "SIGNED_OUT") {
        clearRetry();
        if (!manualSignOutRef.current) {
          const persisted = getPersistedAuthSession();
          if (hasValidUnexpiredAccessToken(persisted)) {
            applySession(persisted);
            setLoading(false);
            return;
          }
        }
        manualSignOutRef.current = false;
        applySession(null);
        setLoading(false);
        return;
      }
      if (s) {
        manualSignOutRef.current = false;
        clearRetry();
        applySession(s);
        setLoading(false);
        return;
      }
      if (event === "INITIAL_SESSION") {
        const persisted = getPersistedAuthSession();
        if (hasValidUnexpiredAccessToken(persisted)) {
          applySession(persisted);
          setLoading(false);
          return;
        }
        if (!persisted?.refresh_token) {
          applySession(null);
          setLoading(false);
        }
      }
    });

    const syncSession = async (attempt = 0) => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!mounted) return;

        if (data.session) {
          clearRetry();
          applySession(data.session);
          setLoading(false);
          return;
        }

        const persisted = getPersistedAuthSession();
        if (persisted?.refresh_token && attempt < 4) {
          const delay = 600 * (attempt + 1);
          clearRetry();
          retryTimer = setTimeout(async () => {
            if (!mounted) return;
            try {
              const isExpired =
                typeof persisted.expires_at === "number" &&
                persisted.expires_at * 1000 - Date.now() < 60_000;
              const isDiscarded =
                (error as { name?: string } | null)?.name === "AuthRefreshDiscardedError";

              if (isExpired && !isDiscarded) {
                const refreshed = await supabase.auth.refreshSession();
                if (!mounted) return;
                if (refreshed.data.session) {
                  applySession(refreshed.data.session);
                  setLoading(false);
                  return;
                }
              }
            } catch {
              // Retry syncSession below
            }
            await syncSession(attempt + 1);
          }, delay);
          return;
        }

        if (hasValidUnexpiredAccessToken(persisted)) {
          applySession(persisted);
          setLoading(false);
          return;
        }

        applySession(null);
        setLoading(false);
      } catch {
        if (!mounted) return;
        const persisted = getPersistedAuthSession();
        if (persisted?.refresh_token && attempt < 4) {
          clearRetry();
          retryTimer = setTimeout(
            () => {
              if (mounted) void syncSession(attempt + 1);
            },
            600 * (attempt + 1),
          );
          return;
        }
        if (hasValidUnexpiredAccessToken(persisted)) {
          applySession(persisted);
          setLoading(false);
          return;
        }
        applySession(null);
        setLoading(false);
      }
    };

    void syncSession(0);

    const recoverIfNeeded = () => {
      if (!currentSession && hasStoredRefreshToken()) {
        void supabase.auth.getSession().then(({ data }) => {
          if (mounted && data.session) {
            applySession(data.session);
            setLoading(false);
          }
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        recoverIfNeeded();
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("online", recoverIfNeeded);
      document.addEventListener("visibilitychange", handleVisibility);
    }

    return () => {
      mounted = false;
      clearRetry();
      if (typeof window !== "undefined") {
        window.removeEventListener("online", recoverIfNeeded);
        document.removeEventListener("visibilitychange", handleVisibility);
      }
      subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        session,
        loading,
        signOut: async () => {
          manualSignOutRef.current = true;
          await supabase.auth.signOut();
          setSession(null);
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
