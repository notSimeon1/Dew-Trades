import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

// IMPORTANT: these must stay pointed at the same project the server validates
// tokens against (see .env SUPABASE_URL). If the browser signs in against a
// different project than the server checks, every authenticated server call
// fails with "Unauthorized: Invalid token".
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ?? "https://wbdfjruovvolsmzpihqc.supabase.co";

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndiZGZqcnVvdnZvbHNtenBpaHFjIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4ODc4ODIxOCwiZXhwIjoyMTA0MzY0MjE4fQ.Z8GUd0OkLSdWpilr2vbdlOeVDNDgfPe0wKBrtm4rujY";

const isBrowser = typeof window !== "undefined";
const SUPABASE_PROJECT_REF = (() => {
  try {
    return new URL(SUPABASE_URL).hostname.split(".")[0] || "wbdfjruovvolsmzpihqc";
  } catch {
    return "wbdfjruovvolsmzpihqc";
  }
})();
export const SUPABASE_AUTH_STORAGE_KEY = `sb-${SUPABASE_PROJECT_REF}-auth-token`;

const WINDOW_NAME_PREFIX = "__DEWTRADES_STORE__:";
const memoryFallback = new Map<string, string>();

function readWindowNameMap(): Record<string, string> {
  if (!isBrowser) return {};
  try {
    const raw = window.name || "";
    if (!raw.startsWith(WINDOW_NAME_PREFIX)) return {};
    const parsed = JSON.parse(raw.slice(WINDOW_NAME_PREFIX.length));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeWindowNameMap(map: Record<string, string>) {
  if (!isBrowser) return;
  try {
    const keys = Object.keys(map);
    window.name = keys.length > 0 ? `${WINDOW_NAME_PREFIX}${JSON.stringify(map)}` : "";
  } catch {
    // Ignore window.name errors
  }
}

function safeGet(storage: Storage | undefined, key: string): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(storage: Storage | undefined, key: string, value: string): boolean {
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemove(storage: Storage | undefined, key: string) {
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

const resilientStorage = isBrowser
  ? {
      getItem(key: string): string | null {
        const fromLocal = safeGet(window.localStorage, key);
        if (fromLocal !== null) return fromLocal;

        const fromSession = safeGet(window.sessionStorage, key);
        if (fromSession !== null) return fromSession;

        const fromWindowName = readWindowNameMap()[key];
        if (typeof fromWindowName === "string") return fromWindowName;

        return memoryFallback.get(key) ?? null;
      },
      setItem(key: string, value: string): void {
        memoryFallback.set(key, value);
        const wroteLocal = safeSet(window.localStorage, key, value);
        const wroteSession = safeSet(window.sessionStorage, key, value);
        if (!wroteLocal || !wroteSession) {
          const map = readWindowNameMap();
          map[key] = value;
          writeWindowNameMap(map);
        }
      },
      removeItem(key: string): void {
        memoryFallback.delete(key);
        safeRemove(window.localStorage, key);
        safeRemove(window.sessionStorage, key);
        const map = readWindowNameMap();
        if (key in map) {
          delete map[key];
          writeWindowNameMap(map);
        }
      },
    }
  : undefined;

export function getPersistedAuthSession(): any | null {
  if (!resilientStorage) return null;
  try {
    const raw = resilientStorage.getItem(SUPABASE_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storageKey: SUPABASE_AUTH_STORAGE_KEY,
    persistSession: isBrowser,
    autoRefreshToken: isBrowser,
    detectSessionInUrl: isBrowser,
    storage: resilientStorage,
  },
});
