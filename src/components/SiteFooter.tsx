import { Link } from "@tanstack/react-router";
import { DewLogo } from "@/components/DewLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#07090e] text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Operator Identity & Contact */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center">
              <DewLogo size="sm" showText tagline={false} />
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              DewTrades is a web-based trading and portfolio platform operated by{" "}
              <span className="text-zinc-200 font-medium">Dew Corp</span>, based in Illinois, USA.
              Built for straightforward market charting, practice simulation, and multi-asset
              account management.
            </p>
            <div className="space-y-1 text-xs text-zinc-400">
              <p>
                Support Email:{" "}
                <a
                  href="mailto:support@dewtrades.com"
                  className="text-zinc-200 hover:text-amber-400 underline-offset-4 hover:underline transition-colors"
                >
                  support@dewtrades.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+19542300011"
                  className="text-zinc-200 hover:text-amber-400 underline-offset-4 hover:underline transition-colors tabular-nums"
                >
                  +1 954 230 0011
                </a>
              </p>
              <p>
                Official X:{" "}
                <a
                  href="https://x.com/dewtrades"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:text-amber-400 underline-offset-4 hover:underline transition-colors"
                >
                  @dewtrades
                </a>
              </p>
            </div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-zinc-200">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-white transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <a
                  href="https://x.com/dewtrades"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  X (@dewtrades)
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Transparency Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-zinc-200">
              Legal &amp; Transparency
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/risk-disclosure" className="hover:text-white transition-colors">
                  Risk Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-zinc-200">Account</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/auth"
                  search={{ tab: "signin" }}
                  className="hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/auth"
                  search={{ tab: "signup" }}
                  className="hover:text-white transition-colors"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Verify Channels
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Business Status & Risk Notice */}
        <div className="mt-10 border-t border-white/10 pt-8 space-y-4 text-xs leading-relaxed text-zinc-500">
          <p>
            <span className="text-zinc-300 font-medium">Business &amp; Operational Scope:</span>{" "}
            DewTrades (dewtrades.com) is an independent online trading workspace and portfolio
            software platform operated by Dew Corp, based in Illinois, United States. Dew Corp
            operates independently and does not hold or claim registration, licensure, or
            endorsement from the U.S. Securities and Exchange Commission (SEC), Commodity Futures
            Trading Commission (CFTC), Financial Industry Regulatory Authority (FINRA), UK Financial
            Conduct Authority (FCA), or any other financial regulatory body. Nothing on this site
            constitutes investment, legal, or tax advice. Users are responsible for confirming that
            access to and use of this platform is permitted under local laws.
          </p>
          <p>
            <span className="text-zinc-300 font-medium">Risk Notice:</span> Trading digital assets
            and market instruments carries significant risk of financial loss and may not be
            appropriate for every user. Market prices can move rapidly, and you could lose some or
            all of the funds you deposit. Simulated practice account performance, market signals,
            and historical data do not guarantee future results. Please review our{" "}
            <Link
              to="/risk-disclosure"
              className="text-zinc-300 underline underline-offset-4 hover:text-amber-400"
            >
              Risk Disclosure
            </Link>{" "}
            before trading live funds.
          </p>
          <div className="flex flex-col gap-2 pt-2 text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Dew Corp. All rights reserved. Illinois, USA.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link to="/about" className="hover:text-zinc-300 transition-colors">
                About
              </Link>
              <Link to="/support" className="hover:text-zinc-300 transition-colors">
                Support
              </Link>
              <Link to="/terms" className="hover:text-zinc-300 transition-colors">
                Terms
              </Link>
              <Link to="/privacy" className="hover:text-zinc-300 transition-colors">
                Privacy
              </Link>
              <Link to="/risk-disclosure" className="hover:text-zinc-300 transition-colors">
                Risk Disclosure
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
