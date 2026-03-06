const testimonials = [
  {
    stars: 5,
    review:
      "ProBuild Contractors transformed our kitchen and made the entire process smooth from start to finish. The team was professional, punctual, and the quality exceeded our expectations. Couldn't ask for better.",
    name: "Sarah T.",
    role: "Homeowner — Austin, TX",
    initials: "ST",
  },
  {
    stars: 5,
    review:
      "We hired ProBuild for a full bathroom remodel and couldn't be happier. They completed the project on time and on budget, kept us informed every step of the way. Highly recommend for any home project.",
    name: "James R.",
    role: "Homeowner — Denver, CO",
    initials: "JR",
  },
  {
    stars: 5,
    review:
      "From the initial estimate to the final walkthrough, ProBuild was communicative and reliable. Our roof replacement was done quickly and professionally. Will absolutely use them again.",
    name: "Maria L.",
    role: "Homeowner — Phoenix, AZ",
    initials: "ML",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-[0.15em] mb-4">
            <span className="w-8 h-px bg-orange-500 rounded-full" />
            Testimonials
            <span className="w-8 h-px bg-orange-500 rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            What Clients Say
          </h2>
          <p className="text-slate-500 text-lg max-w-lg mx-auto leading-relaxed">
            Trusted by homeowners across the region. Here&#39;s what they have
            to say about working with us.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group flex flex-col bg-slate-50 hover:bg-white border border-transparent hover:border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-default"
            >
              {/* Stars */}
              <StarRating count={t.stars} />

              {/* Quote */}
              <blockquote className="mt-5 text-slate-600 leading-relaxed flex-1 text-sm italic">
                &ldquo;{t.review}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 mt-8 pt-6 border-t border-gray-100">
                <div className="w-11 h-11 rounded-full bg-[#1e3a5f] text-white flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
