import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — DewTrades" },
      {
        name: "description",
        content:
          "How Dew Corp collects, uses, protects, and manages your personal data on DewTrades, written in plain, straightforward language.",
      },
      { property: "og:title", content: "Privacy Policy — DewTrades" },
      { property: "og:type", content: "website" },
    ],
  }),
});

export function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] text-zinc-100">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="border-b border-white/10 pb-8 space-y-3">
          <p className="text-xs font-medium text-amber-400">Legal &amp; Transparency</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
            <span>Operated by Dew Corp (Illinois, USA)</span>
            <span aria-hidden="true">·</span>
            <span>Effective Date: December 2026</span>
          </div>
        </header>

        <article className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">1. Our Approach to Privacy</h2>
            <p>
              Dew Corp (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates{" "}
              <span className="text-zinc-100">dewtrades.com</span> (&ldquo;DewTrades&rdquo;). This
              Privacy Policy explains in straightforward terms what information we collect when you
              visit or use our website, why we collect it, how we safeguard it, and how you can
              request changes or deletion.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>
                <span className="text-zinc-200 font-medium">Account Details:</span> Information you
                provide when registering or updating your profile, such as your name, email address,
                country of residence, and preferred display currency.
              </li>
              <li>
                <span className="text-zinc-200 font-medium">Verification Records:</span> If you
                choose to complete optional identity verification (KYC), documents and details you
                submit are used solely to verify your identity and prevent account misuse.
              </li>
              <li>
                <span className="text-zinc-200 font-medium">Platform Activity:</span> Your demo and
                live account transactions, conversion records, saved watchlists, and support chat
                messages so we can display accurate history and assist you.
              </li>
              <li>
                <span className="text-zinc-200 font-medium">Technical &amp; Usage Data:</span> Basic
                browser, device, timezone, page navigation, and session diagnostics used to keep the
                site reliable, secure, and compatible across desktop and mobile devices.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">3. How We Use Information</h2>
            <p>We use your information only for legitimate operational purposes, including:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li>Creating, authenticating, and maintaining your DewTrades account.</li>
              <li>Displaying your balances, order records, and currency preferences accurately.</li>
              <li>Responding to support inquiries via email, phone, and live support chat.</li>
              <li>
                Detecting suspicious activity, preventing fraud, and improving site stability.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">4. Data Sharing</h2>
            <p>
              We do <span className="text-zinc-100 font-medium">not sell</span> your personal
              information to third-party data brokers or advertisers. We share limited data only
              with trusted infrastructure providers necessary to run the Platform (such as cloud
              hosting, database/authentication services, and market price data providers) or when
              required by applicable law or valid legal process.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">
              5. Session Storage and Browser Preferences
            </h2>
            <p>
              DewTrades uses standard browser storage (such as local storage and session storage) to
              keep you signed in securely, remember your selected display currency and favorite
              markets, and measure basic page visits. You can clear browser storage at any time
              through your browser settings, though doing so will sign you out of active sessions.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">6. Security and Retention</h2>
            <p>
              Connections to dewtrades.com use HTTPS encryption in transit, and authentication is
              managed through modern token-based sessions. While no online system can guarantee
              absolute security, we actively maintain access controls and encourage users to choose
              strong, unique passwords and never share login details with anyone. We retain account
              records for as long as your account remains active or as needed for security, dispute
              resolution, and legal compliance.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-semibold text-white">7. Your Privacy Choices</h2>
            <p>
              You may request access to, correction of, or deletion of your personal account
              information at any time by contacting our support team. To protect your account, we
              may ask you to verify your identity before fulfilling privacy requests.
            </p>
          </section>

          <section className="space-y-2.5 border-t border-white/10 pt-6">
            <h2 className="text-lg font-semibold text-white">8. Contact Us About Privacy</h2>
            <p>
              Questions or privacy requests can be sent to{" "}
              <a
                href="mailto:support@dewtrades.com"
                className="text-amber-400 hover:underline underline-offset-4"
              >
                support@dewtrades.com
              </a>{" "}
              or by phone at{" "}
              <a
                href="tel:+19542300011"
                className="text-amber-400 hover:underline underline-offset-4 tabular-nums"
              >
                +1 954 230 0011
              </a>
              . You can also visit our{" "}
              <Link to="/support" className="text-amber-400 hover:underline underline-offset-4">
                Contact &amp; Support
              </Link>{" "}
              page for official verification details.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
