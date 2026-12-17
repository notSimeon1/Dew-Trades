import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ArrowRight, Building2, CheckCircle2, Mail, Phone } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About DewTrades — Operated by Dew Corp (Illinois, USA)" },
      {
        name: "description",
        content:
          "Learn about DewTrades and Dew Corp in Illinois, USA—our mission, core values, platform tools, and straightforward commitment to user transparency.",
      },
      { property: "og:title", content: "About DewTrades — Operated by Dew Corp" },
      {
        property: "og:description",
        content:
          "Operated by Dew Corp in Illinois, USA. Learn how DewTrades delivers practical charting, demo simulation, and portfolio management tools.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

const CORE_VALUES = [
  {
    index: "01",
    title: "Clarity Over Hype",
    body: "We describe our tools in plain language. Every feature—from virtual practice accounts to live market charts—is presented honestly without promises of guaranteed outcomes or exaggerated claims.",
  },
  {
    index: "02",
    title: "Practice Before Committing",
    body: "Every new account starts with a $10,000 simulated demo balance so users can learn the workspace, explore order workflows, and test strategies at their own pace before using real funds.",
  },
  {
    index: "03",
    title: "Transparent Account Records",
    body: "Users can inspect balances, open positions, conversion previews, and complete transaction histories in one unified view with multi-currency display options.",
  },
  {
    index: "04",
    title: "Direct Human Support",
    body: "Questions about accounts, deposits, or platform functionality are answered through verified channels—email, phone, and in-app chat—operated by our support team.",
  },
];

const PLATFORM_OFFERINGS = [
  "Interactive market charts and real-time digital asset pricing across major pairs.",
  "Switchable Demo ($10,000 practice balance) and Live account modes.",
  "Spot asset conversion with clear rate previews and itemized history.",
  "Portfolio balance tracking across cash and digital assets in 11 display currencies.",
  "Optional user-configured market tools, watchlists, and strategy workflows.",
  "Account security settings, verification options, and direct support access.",
];

export function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] text-zinc-100">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="text-xs font-medium text-amber-400">About DewTrades</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance leading-[1.12]">
              Built for clarity, usability, and honest market participation.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
              DewTrades is an independent online trading and portfolio platform operated by{" "}
              <span className="text-zinc-200 font-medium">Dew Corp</span>, headquartered in{" "}
              <span className="text-zinc-200 font-medium">Illinois, United States</span>. We build
              practical web software that helps everyday and experienced traders follow digital
              asset markets, practice in a risk-free demo workspace, and manage accounts from one
              clean interface.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
              <span>Operator: Dew Corp</span>
              <span aria-hidden="true">·</span>
              <span>Location: Illinois, USA</span>
              <span aria-hidden="true">·</span>
              <span>Domain: dewtrades.com</span>
            </div>
          </div>
        </section>

        {/* Mission & What We Offer */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-white">Our Mission</h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Financial software is often cluttered with opaque terminology and unrealistic
                promises. Dew Corp built DewTrades around a simpler goal: give people a reliable,
                lightweight web workspace where market data, practice accounts, and account records
                are easy to understand and verify.
              </p>
              <p className="text-sm leading-relaxed text-zinc-400">
                We focus on responsive design across desktop and mobile browsers, clear disclosures
                around market risk, and accessible customer support when you need a real answer.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-bold text-white">What DewTrades Offers</h2>
              <ul className="space-y-3">
                {PLATFORM_OFFERINGS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-white">Core Values</h2>
              <p className="text-sm text-zinc-400">
                The operating principles that guide our product decisions and user communications.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.index}
                  className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 space-y-2.5"
                >
                  <p className="font-mono text-xs text-amber-400 tabular-nums">{val.index}.</p>
                  <h3 className="text-base font-semibold text-white">{val.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{val.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate & Operational Scope + Contact */}
        <section>
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-amber-400">
                <Building2 className="h-4 w-4" />
                <span className="text-xs font-semibold">Operational Scope &amp; Transparency</span>
              </div>
              <h2 className="text-xl font-bold text-white">Independent Platform Status</h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                DewTrades is independently operated by Dew Corp in Illinois, USA. Dew Corp is a
                private technology and platform operator and does not claim registration, licensing,
                or approval from financial regulators such as the SEC, CFTC, FINRA, or FCA.
              </p>
              <p className="text-sm leading-relaxed text-zinc-400">
                Before creating an account or funding a live balance, we encourage every visitor to
                read our{" "}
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

            <div className="md:col-span-5 rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Reach Dew Corp</h2>
                <p className="text-sm text-zinc-400">
                  Have questions about our platform, policies, or account verification? Contact us
                  through our official channels.
                </p>
                <div className="space-y-2.5 text-sm">
                  <a
                    href="mailto:support@dewtrades.com"
                    className="flex items-center gap-2.5 text-zinc-200 hover:text-amber-400 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>support@dewtrades.com</span>
                  </a>
                  <a
                    href="tel:+19542300011"
                    className="flex items-center gap-2.5 text-zinc-200 hover:text-amber-400 transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>+1 954 230 0011</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/support"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-black hover:bg-amber-400 transition-colors"
                >
                  <span>Contact &amp; Support</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/auth"
                  search={{ tab: "signup" }}
                  className="inline-flex items-center rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-white/5 transition-colors"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
