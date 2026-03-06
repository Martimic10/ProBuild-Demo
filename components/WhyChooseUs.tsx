const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "Licensed Professionals",
    description:
      "Experienced contractors committed to reliable, high-quality service. Every project is handled by licensed, vetted professionals you can trust.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Fast Response",
    description:
      "We respond quickly, communicate clearly, and keep projects moving on schedule. No waiting, no guessing — just consistent, reliable progress.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
    title: "Quality Workmanship",
    description:
      "We focus on durable results, clean finishes, and attention to detail. Every job we complete is one we're proud to put our name on.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-[0.15em] mb-4">
            <span className="w-8 h-px bg-orange-500 rounded-full" />
            Our Commitment
            <span className="w-8 h-px bg-orange-500 rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Why Homeowners Choose ProBuild
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            We combine professional expertise with genuine care for every
            project we take on.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative bg-slate-50 hover:bg-[#1e3a5f] rounded-2xl p-10 text-center transition-all duration-400 hover:shadow-2xl hover:-translate-y-2 cursor-default"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-orange-100 group-hover:bg-orange-500/20 text-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-7 transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 group-hover:text-white/65 leading-relaxed text-sm transition-colors duration-300">
                {feature.description}
              </p>

              {/* Accent line */}
              <div className="mt-8 w-10 h-1 bg-orange-500 rounded-full mx-auto opacity-60 group-hover:opacity-100 group-hover:w-16 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
