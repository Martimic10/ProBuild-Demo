const trustItems = [
  "Licensed & Insured",
  "Free Estimates",
  "Quality Craftsmanship",
];

const stats = [
  { value: "250+", label: "Projects Completed" },
  { value: "15+", label: "Years Experience" },
  { value: "5-Star", label: "Client Reviews" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image with zoom animation */}
      <div
        className="absolute inset-0 animate-hero-zoom bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')",
        }}
      />

      {/* Layered gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/65 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-32">
        <div className="max-w-2xl">
          {/* Top badge */}
          <div className="animate-hero-1 inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold px-4 py-2 rounded-full mb-7 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            Trusted Residential Construction &amp; Remodeling
          </div>

          {/* Main headline */}
          <h1 className="animate-hero-2 text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
            Reliable Construction &amp;{" "}
            <span className="text-orange-400">Home Services</span>{" "}
            You Can Trust
          </h1>

          {/* Subheadline */}
          <p className="animate-hero-3 text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-10">
            Professional repairs, remodeling, and home improvement services
            delivered with quality craftsmanship and dependable service.
          </p>

          {/* CTA Buttons */}
          <div className="animate-hero-4 flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-orange-500/25 hover:scale-[1.03] text-base"
            >
              Request a Quote
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 text-white font-semibold px-8 py-4 rounded-xl border border-white/25 transition-all duration-200 backdrop-blur-sm text-base"
            >
              View Services
            </a>
          </div>

          {/* Trust row */}
          <div className="animate-hero-5 flex flex-wrap gap-x-7 gap-y-3 mb-10">
            {trustItems.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium text-white/80">{item}</span>
              </div>
            ))}
          </div>

          {/* Stats strip */}
          <div className="animate-hero-6 flex flex-wrap gap-10 pt-8 border-t border-white/15">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/55 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
        <div className="animate-bounce-slow">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
