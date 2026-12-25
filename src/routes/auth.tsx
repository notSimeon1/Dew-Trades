import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { registerDirectUser, autoConfirmEmail } from "@/lib/auth.functions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { DewLogo } from "@/components/DewLogo";
import { toast } from "sonner";
import { PasswordResetModal } from "@/components/PasswordResetModal";
import { CryptoIcon } from "@/components/CryptoIcon";
import {
  Loader2,
  ShieldCheck,
  Zap,
  Lock,
  LineChart,
  Bot,
  KeyRound,
  ArrowRight,
  Eye,
  EyeOff,
  TrendingUp,
  Wallet,
  Globe2,
} from "lucide-react";

function sanitizeNextPath(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (
    !trimmed ||
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\")
  ) {
    return undefined;
  }
  const pathname = trimmed.split(/[?#]/)[0] || "";
  if (!pathname || pathname === "/" || pathname === "/auth" || pathname.startsWith("/auth/")) {
    return undefined;
  }
  return trimmed;
}

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  validateSearch: (
    s: Record<string, unknown>,
  ): {
    next?: string;
    tab?: "signup" | "signin";
    mode?: "signup" | "signin";
  } => {
    const validNext = sanitizeNextPath(s.next);

    return {
      ...(validNext ? { next: validNext } : {}),
      ...(s.tab === "signup" || s.tab === "signin" ? { tab: s.tab } : {}),
      ...(s.mode === "signup" || s.mode === "signin" ? { mode: s.mode } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Sign In or Create Account — DewTrades" },
      {
        name: "description",
        content:
          "Sign in or create a free DewTrades account to access live market charts, a $10,000 virtual demo balance, and multi-asset portfolio tools.",
      },
    ],
  }),
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
  fullName: z.string().trim().min(1).max(80).optional(),
});

const NATIVE_INPUT_CLASS =
  "mt-1.5 flex h-10 w-full rounded-xl border border-white/15 bg-[#06080e] px-3 py-2 text-base sm:text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-500/30 disabled:cursor-not-allowed disabled:opacity-50";

export function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [tab, setTab] = useState<"signin" | "signup">(
    (search.tab || search.mode) === "signup" ? "signup" : "signin",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("USA");
  const [referralCode, setReferralCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const authCardRef = useRef<HTMLDivElement>(null);

  const returnTo = sanitizeNextPath(search.next) ?? "/dashboard";

  // Listen to custom navigation events from header buttons without forcing smooth scroll
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ tab?: "signin" | "signup" }>;
      if (customEvent.detail?.tab) {
        setTab(customEvent.detail.tab);
      }
    };
    window.addEventListener("auth-scroll-to", handler);
    return () => window.removeEventListener("auth-scroll-to", handler);
  }, []);

  useEffect(() => {
    const target = search.tab || search.mode;
    if (target === "signup" || target === "signin") {
      setTab(target);
    }
  }, [search.tab, search.mode]);

  useEffect(() => {
    if (!loading && user) {
      navigate({ to: returnTo as any, replace: true });
    }
  }, [user, loading, navigate, returnTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);

    try {
      const parsed = schema.safeParse({
        email,
        password,
        fullName: tab === "signup" ? fullName : undefined,
      });

      if (!parsed.success) {
        toast.error(parsed.error.issues[0].message);
        setBusy(false);
        return;
      }

      if (tab === "signup") {
        try {
          await registerDirectUser({
            data: {
              email,
              password,
              fullName,
              country,
              referralCode: referralCode.trim() || undefined,
            },
          });
        } catch (serverErr: any) {
          console.warn("Server direct register fallback:", serverErr);
        }

        // Direct sign-in without waiting for email verification
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          // If unconfirmed error occurs, auto-confirm and retry immediately
          await autoConfirmEmail({ data: { email } });
          const retry = await supabase.auth.signInWithPassword({ email, password });
          if (retry.error) throw retry.error;
        }

        toast.success("Account initialized! Welcome to Dew Trades.");
      } else {
        let { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          const errMsg = (error.message || "").toLowerCase();
          if (errMsg.includes("confirm") || errMsg.includes("email")) {
            await autoConfirmEmail({ data: { email } });
            const retry = await supabase.auth.signInWithPassword({ email, password });
            if (!retry.error) {
              error = null;
            } else {
              throw retry.error;
            }
          } else {
            throw error;
          }
        }
        toast.success("Welcome back.");
      }

      navigate({ to: returnTo as any, replace: true });
    } catch (err: any) {
      toast.error(err.message || "Authentication failed. Please check your credentials.");
    } finally {
      setBusy(false);
    }
  };

  // Temporarily hide Google OAuth sign-in/sign-up option
  const SHOW_GOOGLE_AUTH = false;

  const handleGoogleSignIn = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}${returnTo}`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      toast.error(err.message ?? "Google sign-in could not be completed.");
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070c] text-zinc-100 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar />

      {/* Main Static Workspace */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12 lg:py-16">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Grounded Platform Summary */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            {/* Operator Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-zinc-400">
              <span className="text-amber-400">DewTrades · Operated by Dew Corp</span>
              <span aria-hidden="true">·</span>
              <span>Illinois, USA</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
                Access your charts, demo balance, and{" "}
                <span className="text-amber-400">portfolio tools.</span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                Start with $10,000 in virtual practice funds to explore live digital asset charts,
                test order workflows, and preview asset conversions—then move to live markets only
                when you feel ready.
              </p>
            </div>

            {/* Grounded Feature Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-[#0d111a] border border-white/10">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                  <Wallet className="h-3.5 w-3.5" />
                  <span>Demo</span>
                </div>
                <div className="text-xl font-bold text-white mt-1 tabular-nums">$10,000</div>
                <div className="text-[11px] text-zinc-400">Practice Balance</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0d111a] border border-white/10">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Swaps</span>
                </div>
                <div className="text-xl font-bold text-white mt-1">Clear</div>
                <div className="text-[11px] text-zinc-400">Rate Previews</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0d111a] border border-white/10">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                  <LineChart className="h-3.5 w-3.5" />
                  <span>Charts</span>
                </div>
                <div className="text-xl font-bold text-white mt-1">Real-Time</div>
                <div className="text-[11px] text-zinc-400">Market Data</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0d111a] border border-white/10">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                  <Bot className="h-3.5 w-3.5" />
                  <span>Tools</span>
                </div>
                <div className="text-xl font-bold text-white mt-1">Flexible</div>
                <div className="text-[11px] text-zinc-400">User-Directed</div>
              </div>
            </div>

            {/* Static Market Overview */}
            <div className="rounded-2xl bg-[#0d111a] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-semibold tracking-wide text-[11px] text-zinc-300 flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-amber-400" /> Supported Markets
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">Demo &amp; Live</span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#080b12] border border-white/5">
                  <CryptoIcon symbol="BTC" size="sm" />
                  <div>
                    <div className="text-xs font-bold text-white">BTC/USDT</div>
                    <div className="text-[11px] text-zinc-400 font-mono font-medium">
                      Charts &amp; Orders
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#080b12] border border-white/5">
                  <CryptoIcon symbol="ETH" size="sm" />
                  <div>
                    <div className="text-xs font-bold text-white">ETH/USDT</div>
                    <div className="text-[11px] text-zinc-400 font-mono font-medium">
                      Charts &amp; Orders
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#080b12] border border-white/5">
                  <CryptoIcon symbol="XRP" size="sm" />
                  <div>
                    <div className="text-xs font-bold text-white">XRP/USDT</div>
                    <div className="text-[11px] text-zinc-400 font-mono font-medium">
                      Asset Swap
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grounded Trust Notes */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-zinc-400 pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                Encrypted HTTPS Sessions
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-amber-400" />
                Practice Before Depositing
              </span>
              <span className="flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-amber-400" />
                Direct Email &amp; Phone Support
              </span>
            </div>
          </div>

          {/* Right Column: Lightweight Static Auth Card */}
          <div className="lg:col-span-5 w-full" ref={authCardRef} id="auth-column">
            <div className="rounded-3xl border border-white/15 bg-[#0b0e17] p-6 sm:p-8 shadow-xl space-y-6">
              {/* Brand Header */}
              <div className="flex items-center justify-between">
                <DewLogo size="md" showText tagline={false} />
                <span className="text-xs font-medium text-zinc-400">Account Access</span>
              </div>

              {/* Tabs Switcher */}
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#06080e] border border-white/10">
                <button
                  type="button"
                  onClick={() => setTab("signin")}
                  className={`py-2 text-xs font-bold rounded-xl transition-colors ${
                    tab === "signin"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setTab("signup")}
                  className={`py-2 text-xs font-bold rounded-xl transition-colors ${
                    tab === "signup"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {SHOW_GOOGLE_AUTH && (
                <>
                  {/* Google Sign In */}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#121622] py-2.5 text-xs font-semibold text-zinc-200 hover:bg-[#191f2f] hover:border-white/25 transition-colors"
                    onClick={handleGoogleSignIn}
                    disabled={busy}
                  >
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span>{tab === "signup" ? "Sign up with Google" : "Continue with Google"}</span>
                  </Button>

                  {/* Divider */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-full border-t border-white/10" />
                    <span className="absolute bg-[#0b0e17] px-3 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Or with email
                    </span>
                  </div>
                </>
              )}

              {/* Form Elements (native inputs with autoComplete="off" to avoid Safari AutoFill glitches) */}
              <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
                {tab === "signup" && (
                  <>
                    <div>
                      <Label htmlFor="fullName" className="text-xs font-semibold text-zinc-300">
                        Full Name
                      </Label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Adam Miller"
                        required={tab === "signup"}
                        maxLength={80}
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                        className={NATIVE_INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <Label htmlFor="country" className="text-xs font-semibold text-zinc-300">
                        Country of Residence
                      </Label>
                      <input
                        id="country"
                        name="country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="USA"
                        required={tab === "signup"}
                        maxLength={80}
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                        className={NATIVE_INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <Label htmlFor="referral" className="text-xs font-semibold text-zinc-300">
                        Referral Code <span className="text-zinc-500 font-normal">(Optional)</span>
                      </Label>
                      <input
                        id="referral"
                        name="referral"
                        type="text"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value)}
                        placeholder="DEW-VIP-2026"
                        maxLength={40}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        className={NATIVE_INPUT_CLASS}
                      />
                    </div>
                  </>
                )}

                <div>
                  <Label htmlFor="email" className="text-xs font-semibold text-zinc-300">
                    Email Address
                  </Label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="trader@dewtrades.com"
                    required
                    maxLength={255}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    className={NATIVE_INPUT_CLASS}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-xs font-semibold text-zinc-300">
                      Password
                    </Label>
                    {tab === "signin" && (
                      <button
                        type="button"
                        onClick={() => setResetModalOpen(true)}
                        className="text-xs text-amber-400 hover:text-amber-300 hover:underline flex items-center gap-1 font-medium transition-colors"
                      >
                        <KeyRound className="h-3 w-3" />
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative mt-1.5">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      required
                      minLength={8}
                      maxLength={72}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      className="flex h-10 w-full rounded-xl border border-white/15 bg-[#06080e] py-2 pl-3 pr-10 text-base sm:text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black font-extrabold hover:brightness-110 py-2.5 text-xs tracking-wide transition-colors"
                  disabled={busy}
                >
                  {busy ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowRight className="mr-2 h-4 w-4 stroke-[2.5]" />
                  )}
                  {tab === "signup" ? "Open Account Instantly" : "Sign In to Terminal"}
                </Button>

                {/* Switcher Link */}
                <div className="pt-2 text-center text-xs text-zinc-400">
                  {tab === "signup" ? (
                    <span>
                      Already registered?{" "}
                      <button
                        type="button"
                        onClick={() => setTab("signin")}
                        className="font-bold text-amber-400 hover:text-amber-300 hover:underline transition-colors"
                      >
                        Sign in here
                      </button>
                    </span>
                  ) : (
                    <span>
                      Need an account?{" "}
                      <button
                        type="button"
                        onClick={() => setTab("signup")}
                        className="font-bold text-amber-400 hover:text-amber-300 hover:underline transition-colors"
                      >
                        Create free account
                      </button>
                    </span>
                  )}
                </div>
              </form>

              {/* Footer Legal & Risk Notice */}
              <div className="border-t border-white/10 pt-4 text-center text-[11px] text-zinc-400 space-y-1.5">
                <p>
                  By continuing, you agree to DewTrades&apos;{" "}
                  <Link to="/terms" className="text-zinc-200 hover:text-amber-400 underline">
                    Terms of Service
                  </Link>
                  ,{" "}
                  <Link to="/privacy" className="text-zinc-200 hover:text-amber-400 underline">
                    Privacy Policy
                  </Link>
                  , and{" "}
                  <Link
                    to="/risk-disclosure"
                    className="text-zinc-200 hover:text-amber-400 underline"
                  >
                    Risk Disclosure
                  </Link>
                  .
                </p>
                <p className="text-[10px] text-zinc-500">
                  Trading involves risk of loss · Operated by Dew Corp (Illinois, USA)
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />

      {/* Password Reset Modal */}
      <PasswordResetModal
        open={resetModalOpen}
        onOpenChange={setResetModalOpen}
        defaultEmail={email}
      />
    </div>
  );
}
