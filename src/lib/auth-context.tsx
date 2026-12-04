import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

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

function hasStoredRefreshToken(): boolean {
  if (typeof window === "undefined") return false;
  try {
    for (const storage of [window.localStorage, window.sessionStorage]) {
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (key && key.startsWith("sb-") && key.endsWith("-auth-token")) {
          const raw = storage.getItem(key);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed?.refresh_token) return true;
          }
        }
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return false;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let currentSession: Session | null = null;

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
        if (retryTimer) {
          clearTimeout(retryTimer);
          retryTimer = null;
        }
        applySession(null);
        setLoading(false);
        return;
      }
      if (s) {
        if (retryTimer) {
          clearTimeout(retryTimer);
          retryTimer = null;
        }
        applySession(s);
        setLoading(false);
        return;
      }
      if (event === "INITIAL_SESSION" && !hasStoredRefreshToken()) {
        applySession(null);
        setLoading(false);
      }
    });

    const syncSession = async (attempt = 0) => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!mounted) return;

        if (data.session) {
          applySession(data.session);
          setLoading(false);
          return;
        }

        if (error && hasStoredRefreshToken() && attempt < 3) {
          const delay = 800 * (attempt + 1);
          retryTimer = setTimeout(async () => {
            if (!mounted) return;
            try {
              if ((error as { name?: string })?.name === "AuthRefreshDiscardedError") {
                await syncSession(attempt + 1);
                return;
              }
              const refreshed = await supabase.auth.refreshSession();
              if (!mounted) return;
              if (refreshed.data.session) {
                applySession(refreshed.data.session);
                setLoading(false);
                return;
              }
            } catch {
              // Retry below
            }
            await syncSession(attempt + 1);
          }, delay);
          return;
        }

        applySession(null);
        setLoading(false);
      } catch {
        if (!mounted) return;
        if (hasStoredRefreshToken() && attempt < 3) {
          retryTimer = setTimeout(
            () => {
              if (mounted) void syncSession(attempt + 1);
            },
            800 * (attempt + 1),
          );
          return;
        }
        applySession(null);
        setLoading(false);
      }
    };

    void syncSession(0);

    const handleOnline = () => {
      if (!currentSession && hasStoredRefreshToken()) {
        void supabase.auth.refreshSession().then(({ data }) => {
          if (mounted && data.session) {
            applySession(data.session);
            setLoading(false);
          }
        });
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("online", handleOnline);
    }

    return () => {
      mounted = false;
      if (retryTimer) clearTimeout(retryTimer);
      if (typeof window !== "undefined") {
        window.removeEventListener("online", handleOnline);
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
          await supabase.auth.signOut();
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
