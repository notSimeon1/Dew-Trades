import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { CryptoIcon } from "@/components/CryptoIcon";
import { ArrowRight, ChevronDown, ExternalLink, Mail, Phone, ShieldCheck } from "lucide-react";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DewTrades (operated by Dew Corp)",
  url: "https://dewtrades.com",
  email: "support@dewtrades.com",
  telephone: "+1-954-230-0011",
  address: {
    "@type": "PostalAddress",
    addressRegion: "IL",
    addressCountry: "US",
  },
  sameAs: ["https://x.com/dewtrades"],
};

const PLATFORM_TOOLS = [
  {
    index: "01",
    span: "lg:col-span-7",
    title: "Practice and Live Account Modes",
    summary:
      "Every account includes a $10,000 virtual demo balance so you can learn the workspace, place simulated trades, and check how balances update before committing real funds.",
    detail:
      "Switch between Demo and Live views from your dashboard at any time. Virtual funds are strictly for practice and carry no financial risk.",
  },
  {
    index: "02",
    span: "lg:col-span-5",
    title: "Interactive Market Charts",
    summary:
      "Monitor major digital asset pairs with responsive candlestick charts, price history, and straightforward order entry controls.",
    detail:
      "Designed to load cleanly across both desktop and mobile browsers without cluttered layouts.",
  },
  {
    index: "03",
    span: "lg:col-span-5",
    title: "Portfolio & Asset Conversion",
    summary:
      "View cash and digital asset holdings in one place, preview conversion rates before confirming swaps, and review complete transaction records.",
    detail: "Choose from 11 display currencies including USD, EUR, GBP, CHF, CAD, and AUD.",
  },
  {
    index: "04",
    span: "lg:col-span-7",
    title: "User-Directed Strategy & Research Tools",
    summary:
      "Explore market signals, configurable strategy presets, and community copy-trading workflows built to support your own trading plan.",
    detail:
      "Every strategy remains under your control—you decide when to start, pause, or close positions, and no tool can guarantee market profits.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Register with your email or Google account in under a minute. Review our Terms of Service, Privacy Policy, and Risk Disclosure upfront.",
  },
  {
    step: "02",
    title: "Explore in Demo Mode",
    description:
      "Start with $10,000 in virtual practice funds to inspect live charts, try order tickets, and see how portfolio tracking works firsthand.",
  },
  {
    step: "03",
    title: "Manage Funds at Your Pace",
    description:
      "When you are ready for live markets, complete optional verification, fund your balance, and track every conversion and trade in one ledger.",
  },
];

const FAQ_ITEMS = [
  {
    id: "what-is-dewtrades",
    question: "What is DewTrades and who is it for?",
    answer:
      "DewTrades is an independent web-based trading and portfolio platform operated by Dew Corp in Illinois, USA. It is built for self-directed users who want a clean, approachable workspace to follow digital asset markets, practice in a virtual demo environment, convert assets, and track account history across desktop and mobile devices.",
  },
  {
    id: "how-it-works",
    question: "How does the platform work?",
    answer:
      "After registering, you can explore the workspace immediately using Demo Mode with $10,000 in simulated practice funds. Inside the dashboard, you can view live market charts, practice placing orders, preview asset conversions, and test user-directed market tools. If you choose to transition to a Live account, deposits, withdrawals, and transaction logs are all tracked directly inside your account.",
  },
  {
    id: "verify-support",
    question: "How can I reach support or verify official DewTrades channels?",
    answer:
      "You can reach our team directly by email at support@dewtrades.com or by phone at +1 954 230 0011 during published support hours (Monday–Friday 8:00 AM–8:00 PM CT and Saturday 9:00 AM–5:00 PM CT). Our only official X account is @dewtrades (https://x.com/dewtrades). Signed-in users also have access to live in-app support chat. Official staff will never ask for your password or private keys.",
  },
  {
    id: "risk-and-security",
    question: "What should new users know about trading risks and security?",
    answer:
      "Trading digital assets and market instruments carries meaningful financial risk, and prices can move quickly in either direction. Demo performance and market signals do not guarantee live results, so you should only commit funds you can afford to lose. For security, connections use HTTPS encryption, sessions are token-authenticated, and we recommend using a strong unique password and reviewing our Risk Disclosure and Privacy Policy before trading live.",
  },
];

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "DewTrades — Transparent Multi-Asset Trading Platform" },
      {
        name: "description",
        content:
          "Explore live market charts, practice with a $10,000 demo account, and manage your digital asset portfolio on DewTrades, operated by Dew Corp in Illinois, USA.",
      },
      { property: "og:title", content: "DewTrades — Transparent Multi-Asset Trading Platform" },
      {
        property: "og:description",
        content:
          "Explore live market charts, practice with a $10,000 demo account, and manage your digital asset portfolio on DewTrades, operated by Dew Corp.",
      },
      { property: "og:url", content: "https://dewtrades.com" },
      { property: "og:site_name", content: "DewTrades" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "DewTrades — Transparent Multi-Asset Trading Platform" },
      {
        name: "twitter:description",
        content:
          "Practical market charts, $10,000 practice demo mode, and clear portfolio tools on DewTrades, operated by Dew Corp.",
      },
    ],
    links: [{ rel: "canonical", href: "https://dewtrades.com" }],
  }),
});

export function HomePage() {
  const { user } = useAuth();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] text-zinc-100 selection:bg-amber-500/30 selection:text-amber-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              {/* Left Proposition */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-zinc-400">
                  <span className="text-amber-400">Operated by Dew Corp</span>
                  <span aria-hidden="true">·</span>
                  <span>Illinois, USA</span>
                  <span aria-hidden="true">·</span>
                  <span>Demo &amp; Live Trading Workspace</span>
                </div>

                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] leading-[1.1] text-balance">
                  A clearer workspace to follow markets, practice strategies, and manage your
                  trades.
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-zinc-400">
                  DewTrades brings real-time digital asset charts, a $10,000 virtual demo account,
                  asset conversion previews, and unified portfolio tracking together in one
                  straightforward web platform—with transparent policies before you ever sign in.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {user ? (
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/auth"
                        search={{ tab: "signup" }}
                        className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Create Free Account</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to="/auth"
                        search={{ tab: "signin" }}
                        className="inline-flex items-center rounded-xl border border-white/15 bg-[#0b0e17] px-5 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/5 hover:border-white/25 transition-colors whitespace-nowrap shrink-0"
                      >
                        Sign In
                      </Link>
                    </>
                  )}
                  <Link
                    to="/about"
                    className="text-sm font-medium text-zinc-400 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                  >
                    About Dew Corp
                  </Link>
                </div>

                <p className="text-xs leading-relaxed text-zinc-500 max-w-xl">
                  Trading digital assets involves risk of financial loss. Start in Demo Mode to
                  explore the platform first, and review our{" "}
                  <Link
                    to="/risk-disclosure"
                    className="text-zinc-300 underline underline-offset-4 hover:text-amber-400"
                  >
                    Risk Disclosure
                  </Link>{" "}
                  before funding a live account.
                </p>
              </div>

              {/* Right Grounded Platform Overview Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-7 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-xs font-medium text-zinc-400">Included in Every Account</p>
                      <h2 className="text-lg font-bold text-white mt-0.5">
                        What You Get Inside DewTrades
                      </h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-400">Practice Balance</p>
                      <p className="text-xl font-bold text-white tabular-nums">$10,000</p>
                      <p className="text-xs text-zinc-500">Virtual demo funds</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-400">Display Currencies</p>
                      <p className="text-xl font-bold text-white tabular-nums">11</p>
                      <p className="text-xs text-zinc-500">USD, EUR, GBP, CHF &amp; more</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-400">Minimum Live Deposit</p>
                      <p className="text-xl font-bold text-white tabular-nums">$10</p>
                      <p className="text-xs text-zinc-500">Start small at your pace</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-400">Direct Support</p>
                      <p className="text-xl font-bold text-white">Email &amp; Phone</p>
                      <p className="text-xs text-zinc-500">Plus in-app live chat</p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-5 space-y-3">
                    <p className="text-xs font-medium text-zinc-400">
                      Sample Markets Available to Track &amp; Trade
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#07090e] px-2.5 py-2">
                        <CryptoIcon symbol="BTC" size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">BTC</div>
                          <div className="text-[11px] text-zinc-400 truncate">Bitcoin</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#07090e] px-2.5 py-2">
                        <CryptoIcon symbol="ETH" size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">ETH</div>
                          <div className="text-[11px] text-zinc-400 truncate">Ethereum</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#07090e] px-2.5 py-2">
                        <CryptoIcon symbol="XRP" size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">XRP</div>
                          <div className="text-[11px] text-zinc-400 truncate">Ripple</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-zinc-400">
                    <span>Questions before signing up?</span>
                    <Link
                      to="/support"
                      className="font-semibold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4"
                    >
                      Contact Support
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Platform Tools */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-amber-400">Platform Capabilities</p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                Practical tools designed for everyday usability.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                Everything inside DewTrades is built to help you observe markets clearly, test your
                workflow before risking capital, and keep accurate records of every transaction.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {PLATFORM_TOOLS.map((tool) => (
                <div
                  key={tool.index}
                  className={`${tool.span} rounded-2xl border border-white/10 bg-[#0b0e17] p-6 sm:p-7 flex flex-col justify-between space-y-4`}
                >
                  <div className="space-y-3">
                    <p className="font-mono text-xs text-amber-400 tabular-nums">{tool.index}.</p>
                    <h3 className="text-lg font-semibold text-white">{tool.title}</h3>
                    <p className="text-sm leading-relaxed text-zinc-300">{tool.summary}</p>
                  </div>
                  <p className="border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-400">
                    {tool.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-b border-white/10 bg-[#07090e]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-medium text-amber-400">How It Works</p>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  From first visit to active workspace in three clear steps.
                </h2>
              </div>
              <Link
                to="/about"
                className="text-sm font-medium text-amber-400 hover:text-amber-300 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Learn about Dew Corp
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="space-y-3 border-t border-white/10 pt-5">
                  <p className="font-mono text-xs text-amber-400 tabular-nums">{item.step}.</p>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust & FAQ Section */}
        <section id="faq" className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Trust Summary */}
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium text-amber-400">Trust &amp; FAQ</p>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                  Straightforward answers before you open an account.
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400">
                  We believe users should know who runs the platform, how it works, how to verify
                  official support channels, and what trading risks apply before signing up.
                </p>

                <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-zinc-200 text-xs font-semibold">
                    <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>Official Verified Channels</span>
                  </div>
                  <div className="space-y-2 text-xs text-zinc-300">
                    <a
                      href="mailto:support@dewtrades.com"
                      className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>support@dewtrades.com</span>
                    </a>
                    <a
                      href="tel:+19542300011"
                      className="flex items-center gap-2 hover:text-amber-400 transition-colors tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>+1 954 230 0011</span>
                    </a>
                    <a
                      href="https://x.com/dewtrades"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>X (Twitter): @dewtrades</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Interactive FAQ Accordion */}
              <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-md py-1"
                      >
                        <span className="text-base font-semibold text-white">{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${
                            isOpen ? "rotate-180 text-amber-400" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="mt-3 pr-6 text-sm leading-relaxed text-zinc-400">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Grounded CTA */}
        <section>
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-7 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Ready to explore DewTrades at your own pace?
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Open an account to start with $10,000 in simulated demo funds, or review our
                  policies and reach out to support with any questions first.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to={user ? "/dashboard" : "/auth"}
                  search={user ? undefined : { tab: "signup" }}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{user ? "Open Dashboard" : "Create Free Account"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/support"
                  className="inline-flex items-center rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
                >
                  Contact Support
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
