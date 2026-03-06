export default function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden bg-[#0f1f3d]">
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="absolute -top-32 -left-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
      />

      {/* Grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-[0.15em] mb-6">
          <span className="w-8 h-px bg-orange-400 rounded-full" />
          Get Started Today
          <span className="w-8 h-px bg-orange-400 rounded-full" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
          Ready to Start Your{" "}
          <span className="text-orange-400">Next Home Project?</span>
        </h2>

        {/* Subtext */}
        <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Get in touch today for a free estimate and let&#39;s bring your
          vision to life. No commitment — just honest advice and a clear plan.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-orange-500/25 hover:scale-[1.03] text-base"
          >
            Request a Free Quote
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="tel:+15551234567"
            className="inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/15 text-white font-semibold px-10 py-4 rounded-xl border border-white/15 transition-all duration-200 text-base"
          >
            <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            (555) 123-4567
          </a>
        </div>

        {/* Trust note */}
        <p className="mt-8 text-white/30 text-sm">
          Licensed &amp; Insured &nbsp;·&nbsp; Free Estimates &nbsp;·&nbsp; No Obligation
        </p>
      </div>
    </section>
  );
}
