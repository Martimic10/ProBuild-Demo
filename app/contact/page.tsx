import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactPageForm from "@/components/ContactPageForm";

export const metadata: Metadata = {
  title: "Contact | ProBuild Contractors",
  description:
    "Have a project in mind? Reach out to ProBuild Contractors today and we'll help you get started with a free estimate.",
};

// ─── Contact info data ───────────────────────────────────────────────────────

const contactDetails = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "(555) 123-4567",
    sub: "Mon–Sat during business hours",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "contact@probuildcontractors.com",
    sub: "We reply within 1 business day",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Office Address",
    value: "1234 Builder Ave, Suite 100\nAustin, TX 78701",
    sub: null,
    multiline: true,
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 am – 6:00 pm" },
  { day: "Saturday", time: "9:00 am – 2:00 pm" },
  { day: "Sunday", time: "Closed" },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#1e3a5f] pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
        {/* Dot grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glows */}
        <div aria-hidden className="absolute -top-40 -right-40 w-120 h-120 bg-orange-500/15 rounded-full blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-2xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-[0.18em] mb-6">
              <span className="w-8 h-px bg-orange-400 rounded-full" />
              Contact Us
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6">
              Start Your{" "}
              <span className="text-orange-400">Next Home</span>{" "}
              Project
            </h1>
            <p className="text-white/65 text-xl leading-relaxed">
              Have a project in mind? Reach out to ProBuild Contractors today
              and we&apos;ll help you get started with a free estimate.
            </p>
          </div>

          {/* Quick-contact strip */}
          <div className="flex flex-wrap gap-x-10 gap-y-4 mt-12 pt-10 border-t border-white/15">
            <div className="flex items-center gap-3 text-white/80">
              <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="text-sm font-medium">(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-sm font-medium">contact@probuildcontractors.com</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-sm font-medium">Mon–Fri 8am – 6pm</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Info + Form ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-start">

            {/* Left — contact info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Get In Touch</h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-10">
                Our team is ready to help with your next renovation or repair
                project. Reach out any way that works for you.
              </p>

              {/* Contact detail cards */}
              <div className="flex flex-col gap-5 mb-10">
                {contactDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-gray-100 hover:border-orange-100 hover:bg-orange-50/30 transition-colors duration-200"
                  >
                    <div className="w-11 h-11 bg-white border border-gray-100 text-orange-500 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                        {item.label}
                      </div>
                      <div className={`text-gray-800 font-medium text-sm leading-relaxed ${item.multiline ? "whitespace-pre-line" : ""}`}>
                        {item.value}
                      </div>
                      {item.sub && (
                        <div className="text-slate-400 text-xs mt-0.5">{item.sub}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Business hours */}
              <div className="p-6 bg-[#1e3a5f] rounded-2xl">
                <div className="flex items-center gap-2 mb-5">
                  <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Business Hours
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {hours.map((h) => (
                    <div key={h.day} className="flex items-center justify-between">
                      <span className="text-white/60 text-sm">{h.day}</span>
                      <span
                        className={`text-sm font-semibold ${
                          h.time === "Closed" ? "text-red-400" : "text-white"
                        }`}
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3 bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-gray-100 border border-gray-100">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Request a Free Quote
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Tell us about your project and we&apos;ll get back to you soon.
                </p>
              </div>
              <ContactPageForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── Map Section ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-[0.18em] mb-4">
              <span className="w-8 h-px bg-orange-500 rounded-full" />
              Our Location
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Serving the Austin Area
            </h2>
            <p className="text-slate-500 mt-3 text-base max-w-lg">
              Based in Austin, TX — proudly serving homeowners throughout the
              surrounding region.
            </p>
          </div>

          {/* Map container */}
          <div className="relative w-full h-105 md:h-125 rounded-3xl overflow-hidden border border-gray-200 shadow-lg bg-gray-100">
            {/* Replace the contents of this div with a real Google Maps embed */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-slate-400">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-600 text-base">Map Embed Area</p>
                <p className="text-sm text-slate-400 mt-1">
                  1234 Builder Ave, Suite 100, Austin, TX 78701
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Replace this block with a Google Maps iframe embed
                </p>
              </div>
            </div>

            {/* Address overlay badge */}
            <div className="absolute bottom-5 left-5 bg-white rounded-2xl shadow-lg p-4 flex items-start gap-3 max-w-xs">
              <div className="w-9 h-9 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">ProBuild Contractors</div>
                <div className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                  1234 Builder Ave, Suite 100<br />Austin, TX 78701
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden bg-[#0f1f3d]">
        {/* Blobs */}
        <div aria-hidden className="absolute -top-32 -left-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-400/8 rounded-full blur-3xl" />

        {/* Dot texture */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-[0.18em] mb-6">
            <span className="w-8 h-px bg-orange-400 rounded-full" />
            Let&apos;s Get Started
            <span className="w-8 h-px bg-orange-400 rounded-full" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Ready to{" "}
            <span className="text-orange-400">Improve Your Home?</span>
          </h2>

          <p className="text-white/55 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact ProBuild Contractors today and let&apos;s start planning
            your next project together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#quote-form"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-orange-500/25 hover:scale-[1.03] text-base"
            >
              Request a Quote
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

          <p className="mt-8 text-white/25 text-sm">
            Licensed &amp; Insured &nbsp;·&nbsp; Free Estimates &nbsp;·&nbsp; No Obligation
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
