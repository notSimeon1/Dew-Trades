import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service — DewTrades" },
      {
        name: "description",
        content:
          "Plain-language Terms of Service governing accounts, demo and live modes, user responsibilities, and platform use on DewTrades, operated by Dew Corp.",
      },
      { property: "og:title", content: "Terms of Service — DewTrades" },
      { property: "og:type", content: "website" },
    ],
  }),
});

export function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] text-zinc-100">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="border-b border-white/10 pb-8 space-y-3">
          <p className="text-xs font-medium text-amber-400">Legal &amp; Transparency</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Terms of Service
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
            <span>Operated by Dew Corp (Illinois, USA)</span>
            <span aria-hidden="true">·</span>
            <span>Effective Date: December 2026</span>
          </div>
        </header>

        <article className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">1. Overview and Acceptance</h2>
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of{" "}
              <span className="text-zinc-100">dewtrades.com</span> and its related web services
              (collectively, &ldquo;DewTrades&rdquo; or the &ldquo;Platform&rdquo;), operated by Dew
              Corp, based in Illinois, United States. By creating an account or using the Platform,
              you agree to these Terms, our{" "}
              <Link to="/privacy" className="text-amber-400 hover:underline underline-offset-4">
                Privacy Policy
              </Link>
              , and our{" "}
              <Link
                to="/risk-disclosure"
                className="text-amber-400 hover:underline underline-offset-4"
              >
                Risk Disclosure
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">2. Operational Scope</h2>
            <p>
              DewTrades is an independent software and online trading platform operated by Dew Corp.
              Dew Corp does not represent itself as a broker-dealer, bank, investment advisor, or
              regulated financial institution, and does not claim registration or licensing with the
              SEC, CFTC, FINRA, FCA, or any other regulatory agency. You are solely responsible for
              determining whether using DewTrades is lawful in your state, country, or jurisdiction.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">3. Eligibility and Accounts</h2>
            <p>
              To register an account, you must be at least 18 years old (or the age of legal
              majority where you live) and provide accurate, complete registration details. You are
              responsible for keeping your login credentials confidential and for all activity
              occurring under your account. Notify us immediately at{" "}
              <a
                href="mailto:support@dewtrades.com"
                className="text-amber-400 hover:underline underline-offset-4"
              >
                support@dewtrades.com
              </a>{" "}
              if you suspect unauthorized access.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">4. Demo Mode vs. Live Accounts</h2>
            <p>
              New accounts include access to a simulated Demo Mode funded with virtual practice
              balances. Virtual balances have no monetary value, cannot be withdrawn, and are
              provided strictly to help you learn the interface and test workflows. Live account
              activity involves real funds deposited by you and carries real risk of financial loss.
              Certain live account features, deposits, or withdrawals may require identity
              verification (KYC) to help protect users and prevent fraud.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              5. Deposits, Conversions, and Withdrawals
            </h2>
            <p>
              Any applicable network charges, spreads, or processing timelines are displayed within
              the relevant funding, swap, or withdrawal screens before you confirm a transaction.
              You are responsible for verifying wallet addresses and payment details before
              submitting requests, as blockchain transfers are generally irreversible once
              broadcast.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">6. No Financial Advice</h2>
            <p>
              Market charts, price feeds, educational summaries, signals, and strategy presets made
              available on DewTrades are provided for informational and self-directed use only. They
              do not constitute personalized financial, investment, tax, or legal advice, and Dew
              Corp does not guarantee any trading outcome or return.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">7. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li>Use the Platform for unlawful, fraudulent, or abusive activity.</li>
              <li>Attempt to bypass authentication, security controls, or rate limits.</li>
              <li>
                Impersonate another person, submit falsified verification documents, or operate
                unauthorized automated scraping against the site.
              </li>
              <li>Interfere with the availability or integrity of DewTrades infrastructure.</li>
            </ul>
            <p>
              We may temporarily restrict, review, or suspend accounts where we detect security
              threats, policy violations, or suspected unauthorized activity.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              8. Service Availability and Limitation of Liability
            </h2>
            <p>
              We work to keep DewTrades reliable and responsive, but software services and
              third-party market data feeds may occasionally experience maintenance windows,
              latency, or interruptions. The Platform is provided on an &ldquo;as is&rdquo; and
              &ldquo;as available&rdquo; basis. To the fullest extent permitted by applicable law,
              Dew Corp is not liable for indirect, incidental, or consequential damages, or for
              trading losses arising from market volatility, user decisions, or third-party network
              delays.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">9. Changes and Governing Law</h2>
            <p>
              We may update these Terms from time to time as our platform evolves. Material updates
              will be posted on this page with a revised effective date. These Terms are governed by
              the laws of the State of Illinois, United States, without regard to conflict-of-law
              principles.
            </p>
          </section>

          <section className="space-y-2.5 border-t border-white/10 pt-6">
            <h2 className="text-lg font-semibold text-white">10. Questions</h2>
            <p>
              If you have questions about these Terms, contact Dew Corp at{" "}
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
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
