import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/risk-disclosure")({
  component: RiskDisclosurePage,
  head: () => ({
    meta: [
      { title: "Risk Disclosure — DewTrades" },
      {
        name: "description",
        content:
          "Honest, straightforward disclosure of market volatility, digital asset risks, demo vs. live trading differences, and operational status on DewTrades.",
      },
      { property: "og:title", content: "Risk Disclosure — DewTrades" },
      { property: "og:type", content: "website" },
    ],
  }),
});

export function RiskDisclosurePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] text-zinc-100">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="border-b border-white/10 pb-8 space-y-3">
          <p className="text-xs font-medium text-amber-400">Legal &amp; Transparency</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Risk Disclosure
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
            <span>Operated by Dew Corp (Illinois, USA)</span>
            <span aria-hidden="true">·</span>
            <span>Last Updated: December 2026</span>
          </div>
        </header>

        <div className="mt-8 rounded-2xl border border-amber-500/30 bg-[#14110a] p-5 sm:p-6 flex items-start gap-3.5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p className="text-sm leading-relaxed text-zinc-200">
            Trading digital assets and financial markets involves substantial risk of loss and is
            not appropriate for every individual. Prices can move sharply in either direction, and
            you could lose some or all of the capital you commit. Never trade with money you cannot
            afford to lose.
          </p>
        </div>

        <article className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              1. Market Volatility and Potential Loss of Principal
            </h2>
            <p>
              Digital assets and global market instruments can experience rapid, unpredictable price
              swings driven by liquidity shifts, news events, macroeconomic changes, and market
              sentiment. Even well-researched positions can move against you quickly. There are no
              guarantees of profit on DewTrades.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              2. Leveraged and Margin Position Risks
            </h2>
            <p>
              Where leveraged or margin trading tools are available and selected by a user, leverage
              amplifies both potential gains and potential losses. Small adverse price movements can
              result in rapid margin depletion or liquidation of open positions. Always size
              positions conservatively and understand your margin exposure before opening a trade.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              3. Simulated Demo Performance vs. Live Trading
            </h2>
            <p>
              DewTrades provides a Demo Mode with virtual practice capital so users can explore the
              platform without risking real money. Simulated results do not reflect real market
              liquidity constraints, slippage, or the emotional pressure of trading personal funds.
              Success in Demo Mode does not guarantee similar outcomes in a Live account.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              4. Strategy Tools, Signals, and Copy Trading
            </h2>
            <p>
              Optional strategy tools, market signals, and copy-trading features on DewTrades are
              self-directed utilities intended to help users organize their workflow. Historical
              performance metrics or third-party trader statistics are not reliable indicators of
              future results. You remain solely responsible for choosing, monitoring, pausing, or
              closing any position or strategy.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              5. Technology, Connectivity, and Third-Party Data Risks
            </h2>
            <p>
              Online platforms depend on internet connectivity, browser compatibility, cloud
              infrastructure, and external market data feeds. Temporary outages, latency, or price
              feed interruptions can delay order placement or display updates. Keep your browser
              updated and avoid relying on unstable network connections when managing active
              positions.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              6. Independent Operational Status &amp; No Regulatory Endorsement
            </h2>
            <p>
              DewTrades is an independent software and trading platform operated by Dew Corp in
              Illinois, USA. Dew Corp does not claim registration, licensing, or oversight by the
              SEC, CFTC, FINRA, FCA, or any other government financial regulator, and balances are
              not insured by the FDIC or SIPC. Nothing on DewTrades is personalized financial,
              investment, or tax advice—consider speaking with an independent qualified advisor if
              you are unsure whether trading fits your financial situation.
            </p>
          </section>

          <section className="space-y-2.5 border-t border-white/10 pt-6">
            <h2 className="text-lg font-semibold text-white">7. Questions or Clarifications</h2>
            <p>
              If anything in this Risk Disclosure is unclear, contact our team before depositing
              funds at{" "}
              <a
                href="mailto:support@dewtrades.com"
                className="text-amber-400 hover:underline underline-offset-4"
              >
                support@dewtrades.com
              </a>{" "}
              or{" "}
              <a
                href="tel:+19542300011"
                className="text-amber-400 hover:underline underline-offset-4 tabular-nums"
              >
                +1 954 230 0011
              </a>
              , or review our{" "}
              <Link to="/terms" className="text-amber-400 hover:underline underline-offset-4">
                Terms of Service
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
