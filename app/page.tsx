import BetaForm from "./components/BetaForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "var(--font-geist-sans)" }}>

      {/* Navigation */}
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-wide text-zinc-900 dark:text-white">
            Microagents
          </span>
          <nav className="flex items-center gap-8 text-sm text-zinc-500 dark:text-zinc-400">
            <a href="#products" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Products</a>
            <a href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight max-w-2xl">
          Developer tools for the age of AI agents.
        </h1>
        <p className="mt-6 text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
          We build infrastructure and applications that help developers and professionals work with AI agents — from low-level SDKs to consumer interfaces.
        </p>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <hr className="border-zinc-200 dark:border-zinc-800" />
      </div>

      {/* Products */}
      <section id="products" className="max-w-5xl mx-auto px-6 py-20">
        <p className="text-xs font-semibold tracking-[0.15em] uppercase text-zinc-400 dark:text-zinc-500 mb-12">
          Products
        </p>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">

          {/* Radkit */}
          <div className="py-12 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-700 rounded px-2 py-0.5">SDK</span>
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-700 rounded px-2 py-0.5">Rust</span>
              </div>
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-3 tracking-tight">
                Radkit
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-base mb-8">
                An open-source agents SDK for Rust. Radkit provides the primitives to define, compose, and run AI agents with native performance and strong type safety.
              </p>
              <div className="flex items-center gap-5 text-sm">
                <a
                  href="https://radkit.rs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-900 dark:text-white font-medium hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors"
                >
                  radkit.rs
                  <svg className="w-3.5 h-3.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="https://github.com/agents-sh/radkit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  agents-sh/radkit
                </a>
              </div>
            </div>
            <div className="space-y-4 md:pt-[3.75rem]">
              {[
                "Open source, MIT licensed",
                "Composable, typed agent primitives",
                "Designed for production workloads",
              ].map((f) => (
                <div key={f} className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                  <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* macOS App — beta */}
          <div className="py-12 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-700 rounded px-2 py-0.5">App</span>
                <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800 rounded px-2 py-0.5 tracking-wide">Beta</span>
              </div>
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-3 tracking-tight">
                Voice Assistant
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-base mb-6">
                An intelligent voice assistant built for professionals who want to move faster without switching context. Currently in private beta.
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                Request early access below and we will be in touch.
              </p>
              <BetaForm />
            </div>
            <div className="space-y-4 md:pt-[3.75rem]">
              {[
                "Hands-free workflow automation",
                "Privacy-first, on-device processing",
                "Designed for focus and speed",
              ].map((f) => (
                <div key={f} className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                  <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 flex-shrink-0" />
                  {f}
                </div>
              ))}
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
            <a href="/privacy" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
