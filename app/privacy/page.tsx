export const metadata = {
  title: "Privacy Policy — Microagents",
  description: "Privacy Policy for Microagents, LLC.",
};

const EFFECTIVE_DATE = "April 5, 2026";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "var(--font-geist-sans)" }}>

      {/* Navigation */}
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="text-sm font-semibold tracking-wide text-zinc-900 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors">
            Microagents
          </a>
          <nav className="flex items-center gap-8 text-sm text-zinc-500 dark:text-zinc-400">
            <a href="/#products" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Products</a>
            <a href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 pt-20 pb-32">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-zinc-400 dark:text-zinc-500 mb-5">
            Legal
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-400 dark:text-zinc-500 mb-16">
            Effective date: {EFFECTIVE_DATE}
          </p>

          <div className="space-y-12 text-zinc-600 dark:text-zinc-400 leading-relaxed">

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">1. Overview</h2>
              <p>
                Microagents, LLC (&quot;Microagents,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website at microagents.io (the &quot;Site&quot;). This Privacy Policy explains what information we collect, how we use it, and your rights with respect to that information. By using the Site, you agree to the practices described in this policy.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">2. Information We Collect</h2>
              <p className="mb-4">We collect only the information you voluntarily provide to us:</p>
              <ul className="space-y-3 pl-4">
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span><strong className="text-zinc-700 dark:text-zinc-300">Beta access requests.</strong> When you submit your email address to request early access to our Voice Assistant, we collect your email address.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span><strong className="text-zinc-700 dark:text-zinc-300">Contact form submissions.</strong> When you contact us through the Site, we collect your name, email address, the subject of your inquiry, and the content of your message.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span><strong className="text-zinc-700 dark:text-zinc-300">Usage data.</strong> We may collect standard server log data such as your IP address, browser type, and pages visited. This data is not linked to your identity.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">3. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect solely for the following purposes:</p>
              <ul className="space-y-3 pl-4">
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>To respond to your inquiries and support requests.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>To contact you regarding beta access to our products when you have requested it.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>To improve and operate the Site.</span>
                </li>
              </ul>
              <p className="mt-4">
                We do not sell, rent, or share your personal information with third parties for marketing purposes.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">4. Third-Party Service Providers</h2>
              <p>
                We use <strong className="text-zinc-700 dark:text-zinc-300">Resend</strong> (resend.com) to deliver transactional emails, including the processing of contact form submissions and beta signup notifications. When you submit information through the Site, that data is transmitted through Resend&apos;s infrastructure. Resend acts as a data processor on our behalf and is contractually prohibited from using your information for any purpose other than delivering those emails. Please refer to Resend&apos;s privacy policy at resend.com/legal/privacy-policy for more information.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">5. Data Retention</h2>
              <p>
                We retain personal information only as long as necessary to fulfill the purposes for which it was collected, or as required by applicable law. Beta access email addresses are retained until the beta program concludes or you request removal. Contact form submissions are retained for a reasonable period to allow us to follow up on your inquiry.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">6. Data Security</h2>
              <p>
                We take reasonable technical and organizational measures to protect your personal information against unauthorized access, loss, or misuse. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">7. Your Rights</h2>
              <p className="mb-4">
                Depending on your jurisdiction, you may have the right to:
              </p>
              <ul className="space-y-3 pl-4">
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>Access the personal information we hold about you.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>Request correction or deletion of your personal information.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>Withdraw consent for us to process your information.</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  <span>Lodge a complaint with a data protection authority.</span>
                </li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:irshad@microagents.io" className="text-zinc-900 dark:text-white underline underline-offset-2 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors">
                  irshad@microagents.io
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">8. Children&apos;s Privacy</h2>
              <p>
                Our Site and products are not directed to children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us and we will promptly delete it.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">9. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. When we do, we will revise the effective date at the top of this page. We encourage you to review this policy periodically. Your continued use of the Site after any changes constitutes your acceptance of the updated policy.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">10. Contact</h2>
              <p>
                If you have any questions or concerns about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 pl-4 border-l border-zinc-200 dark:border-zinc-800 space-y-1 text-sm">
                <p className="text-zinc-700 dark:text-zinc-300 font-medium">Microagents, LLC</p>
                <p>
                  <a href="mailto:irshad@microagents.io" className="text-zinc-900 dark:text-white underline underline-offset-2 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors">
                    irshad@microagents.io
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            &copy; {new Date().getFullYear()} Microagents, LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-zinc-400 dark:text-zinc-500">
            <a href="/privacy" className="text-zinc-900 dark:text-white">Privacy Policy</a>
            <a href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
