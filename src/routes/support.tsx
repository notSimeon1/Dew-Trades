import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import { getOrCreateUserSupportThread } from "@/lib/support-service";
import { Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/support")({
  component: SupportPage,
  head: () => ({
    meta: [
      { title: "Contact & Support — DewTrades" },
      {
        name: "description",
        content:
          "Reach DewTrades support via support@dewtrades.com, +1 954 230 0011, X @dewtrades, or live in-app chat. View support hours and official channel verification.",
      },
      { property: "og:title", content: "Contact & Support — DewTrades" },
      {
        property: "og:description",
        content:
          "Official DewTrades support channels: support@dewtrades.com, +1 954 230 0011, and X @dewtrades.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

export function ContactSupportContent() {
  const { user } = useAuth();
  const [threadId, setThreadId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let isMounted = true;
    (async () => {
      try {
        const name = user.user_metadata?.full_name || user.email?.split("@")[0];
        const thread = await getOrCreateUserSupportThread(user.id, name);
        if (isMounted && thread) {
          setThreadId(thread.id);
        }
      } catch (err: any) {
        if (isMounted) setErrorMsg(err.message || "Support chat is temporarily unavailable");
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] text-zinc-100">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-12">
        {/* Header */}
        <header className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-amber-400">Contact &amp; Support</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Direct support from the DewTrades team.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
            Whether you have questions before creating an account or need assistance with an
            existing profile, you can reach our team directly through the verified channels below.
          </p>
        </header>

        {/* Direct Contact Channels Grid */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 space-y-3">
            <Mail className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-semibold text-white">Email Support</h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              Best for account inquiries, verification questions, and general requests. Typical
              reply within 1 business day.
            </p>
            <a
              href="mailto:support@dewtrades.com"
              className="inline-block text-sm font-semibold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4"
            >
              support@dewtrades.com
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 space-y-3">
            <Phone className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-semibold text-white">Phone Line</h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              Speak directly with our support desk during published business hours for urgent
              account assistance.
            </p>
            <a
              href="tel:+19542300011"
              className="inline-block text-sm font-semibold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4 tabular-nums"
            >
              +1 954 230 0011
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 space-y-3">
            <Clock className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-semibold text-white">Typical Support Hours</h2>
            <div className="space-y-1 text-xs leading-relaxed text-zinc-300">
              <p>Monday – Friday: 8:00 AM – 8:00 PM CT</p>
              <p>Saturday: 9:00 AM – 5:00 PM CT</p>
              <p className="text-zinc-500">Sunday: Email monitoring (next business day reply)</p>
            </div>
          </div>
        </section>

        {/* Official Channel Verification & Operator Details */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-7 space-y-3">
            <div className="flex items-center gap-2 text-amber-400">
              <ShieldCheck className="h-4 w-4" />
              <h2 className="text-sm font-semibold text-white">
                Verify Official DewTrades Channels
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              To protect yourself from impersonation, only trust messages coming from our verified
              channels:
            </p>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>
                Website: <span className="text-white font-medium">https://dewtrades.com</span>
              </li>
              <li>
                Email:{" "}
                <a
                  href="mailto:support@dewtrades.com"
                  className="text-amber-400 hover:underline underline-offset-4"
                >
                  support@dewtrades.com
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  href="tel:+19542300011"
                  className="text-amber-400 hover:underline underline-offset-4 tabular-nums"
                >
                  +1 954 230 0011
                </a>
              </li>
              <li>
                X (Twitter):{" "}
                <a
                  href="https://x.com/dewtrades"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-amber-400 hover:underline underline-offset-4"
                >
                  <span>@dewtrades</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
            <p className="text-xs text-zinc-500 pt-1">
              DewTrades support will never ask you to share your account password, recovery codes,
              or private wallet keys.
            </p>
          </div>

          <div className="md:col-span-5 rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-7 space-y-3">
            <div className="flex items-center gap-2 text-amber-400">
              <MapPin className="h-4 w-4" />
              <h2 className="text-sm font-semibold text-white">Company Details</h2>
            </div>
            <p className="text-sm text-zinc-300 font-medium">Dew Corp</p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Operating DewTrades from Illinois, United States. Learn more on our{" "}
              <Link to="/about" className="text-amber-400 hover:underline underline-offset-4">
                About Us
              </Link>{" "}
              page or review our{" "}
              <Link to="/terms" className="text-amber-400 hover:underline underline-offset-4">
                Terms of Service
              </Link>
              ,{" "}
              <Link to="/privacy" className="text-amber-400 hover:underline underline-offset-4">
                Privacy Policy
              </Link>
              , and{" "}
              <Link
                to="/risk-disclosure"
                className="text-amber-400 hover:underline underline-offset-4"
              >
                Risk Disclosure
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Live In-App Chat Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-amber-400" />
              <h2 className="text-lg font-semibold text-white">In-App Live Support Chat</h2>
            </div>
          </div>

          {!user ? (
            <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-8 sm:p-10 text-center space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Have an account? Sign in for live chat.
              </h3>
              <p className="mx-auto max-w-md text-sm text-zinc-400">
                Registered users can message our support desk directly inside the workspace. If you
                do not have an account yet, email{" "}
                <a
                  href="mailto:support@dewtrades.com"
                  className="text-amber-400 hover:underline underline-offset-4"
                >
                  support@dewtrades.com
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+19542300011"
                  className="text-amber-400 hover:underline underline-offset-4 tabular-nums"
                >
                  +1 954 230 0011
                </a>{" "}
                anytime.
              </p>
              <div className="pt-1 flex items-center justify-center gap-3">
                <Link
                  to="/auth"
                  search={{ tab: "signin" }}
                  className="inline-flex items-center rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-black hover:bg-amber-400 transition-colors"
                >
                  Sign In to Chat
                </Link>
                <Link
                  to="/auth"
                  search={{ tab: "signup" }}
                  className="inline-flex items-center rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-white/5 transition-colors"
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : errorMsg ? (
            <div className="flex flex-col h-72 items-center justify-center rounded-2xl border border-white/10 bg-[#0b0e17] p-6 text-sm text-zinc-300 gap-3">
              <p className="font-semibold text-center max-w-md">{errorMsg}</p>
              <p className="text-xs text-zinc-400">
                You can also email support@dewtrades.com or call +1 954 230 0011.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-2 px-5 py-2 bg-amber-500 hover:bg-amber-400 text-black rounded-lg transition-colors text-xs font-bold"
              >
                Retry Connection
              </button>
            </div>
          ) : !threadId ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-[#0b0e17] text-sm text-zinc-400">
              Connecting to support desk...
            </div>
          ) : (
            <WhatsAppChat
              threadId={threadId}
              userId={user.id}
              currentUserRole="user"
              recipientName="DewTrades Support"
              recipientStatus="Support Desk · Replies during business hours"
              height="h-[640px]"
            />
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function SupportPage() {
  return <ContactSupportContent />;
}
