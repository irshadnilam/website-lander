import ContactForm from "../components/ContactForm";

export const metadata = {
  title: "Contact — Microagents",
  description: "Get in touch with the Microagents team.",
};

export default function ContactPage() {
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
            <a href="/contact" className="text-zinc-900 dark:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 pt-20 pb-32">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-zinc-400 dark:text-zinc-500 mb-5">
            Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white mb-4">
            Get in touch
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mb-12">
            Have a question about our products, a partnership inquiry, or just want to say hello? Fill out the form and we will get back to you.
          </p>
          <ContactForm />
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
