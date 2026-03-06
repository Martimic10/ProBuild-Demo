import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | ProBuild Contractors",
  description:
    "From renovations and repairs to full-service remodeling, ProBuild Contractors delivers dependable craftsmanship designed to improve and protect your home.",
};

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    id: 1,
    label: "Service 01",
    title: "Home Renovations",
    description:
      "Upgrade your home with thoughtful renovations that improve both comfort and value. From partial upgrades to full interior transformations, we bring quality craftsmanship to every detail.",
    bullets: [
      "Kitchen and bathroom updates",
      "Full-room transformations",
      "Modern finishes and layouts",
    ],
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=85",
    imageAlt: "Renovation crew working inside a home on an interior remodel",
    imageLeft: true,
  },
  {
    id: 2,
    label: "Service 02",
    title: "Roofing & Repairs",
    description:
      "Our roofing and repair services are built to protect your home and keep it in excellent condition. We handle projects efficiently, using durable materials and dependable workmanship.",
    bullets: [
      "Roof repair and replacement",
      "Exterior damage fixes",
      "Preventative repair solutions",
    ],
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=85",
    imageAlt: "Roofing contractors working on a residential roof replacement",
    imageLeft: false,
  },
  {
    id: 3,
    label: "Service 03",
    title: "Interior Remodeling",
    description:
      "Transform your living spaces with interior remodeling designed for style, function, and long-term value. We help create clean, modern spaces tailored to your home.",
    bullets: [
      "Kitchen and bathroom remodeling",
      "Flooring, walls, and trim updates",
      "Functional space improvements",
    ],
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=85",
    imageAlt: "Modern remodeled kitchen with new cabinetry and clean finishes",
    imageLeft: true,
  },
  {
    id: 4,
    label: "Service 04",
    title: "General Maintenance",
    description:
      "Keep your property in top shape with ongoing maintenance and repair services. We help homeowners stay ahead of wear and tear with reliable, detail-focused work.",
    bullets: [
      "Routine repair work",
      "Exterior and interior upkeep",
      "Small project improvements",
    ],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=85",
    imageAlt: "Contractor performing home maintenance and exterior repair work",
    imageLeft: false,
  },
];

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
    title: "Quality Craftsmanship",
    description:
      "We focus on clean finishes, durable materials, and work that lasts long after the project is done.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    title: "Clear Communication",
    description:
      "We keep homeowners informed throughout every stage — no surprises, no guesswork, just consistent updates.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Dependable Service",
    description:
      "We show up, follow through, and take pride in the final result. Your satisfaction is the standard.",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <div className="w-5 h-5 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
      <svg className="w-3 h-3 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}

interface Service {
  id: number;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  imageLeft: boolean;
}

function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const bg = index % 2 === 0 ? "bg-white" : "bg-slate-50";

  return (
    <section className={`${bg} py-20 md:py-28`}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`flex flex-col gap-12 lg:gap-20 items-center ${
            service.imageLeft ? "lg:flex-row" : "lg:flex-row-reverse"
          }`}
        >
          {/* Image */}
          <div className="w-full lg:w-[52%]">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-gray-200">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 52vw"
              />
              {/* Service label badge */}
              <div className="absolute top-5 left-5 z-10">
                <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                  {service.label}
                </span>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="w-full lg:w-[48%] flex flex-col justify-center">
            {/* Section label */}
            <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-[0.18em] mb-5">
              <span className="w-8 h-px bg-orange-500 rounded-full" />
              {service.label}
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-5 leading-[1.1]">
              {service.title}
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              {service.description}
            </p>

            {/* Bullets */}
            <ul className="flex flex-col gap-3 mb-10">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-slate-600 font-medium text-sm leading-relaxed">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-orange-500/20 hover:scale-[1.02] text-sm"
              >
                Request This Service
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#1e3a5f] pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
        {/* Subtle dot-grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Top-right orange glow */}
        <div
          aria-hidden
          className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-orange-500/15 rounded-full blur-3xl"
        />
        {/* Bottom-left glow */}
        <div
          aria-hidden
          className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-2xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            {/* Label */}
            <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-[0.18em] mb-6">
              <span className="w-8 h-px bg-orange-400 rounded-full" />
              What We Offer
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6">
              Construction &amp;{" "}
              <span className="text-orange-400">Home Services</span>{" "}
              Built Around Quality
            </h1>

            {/* Supporting copy */}
            <p className="text-white/65 text-xl leading-relaxed max-w-2xl mb-10">
              From renovations and repairs to full-service remodeling, ProBuild
              Contractors delivers dependable craftsmanship designed to improve
              and protect your home.
            </p>

            {/* CTA */}
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-orange-500/30 hover:scale-[1.02] text-base"
            >
              Request a Quote
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-x-12 gap-y-6 mt-16 pt-12 border-t border-white/15">
            {[
              { value: "250+", label: "Projects Completed" },
              { value: "15+", label: "Years Experience" },
              { value: "5-Star", label: "Client Satisfaction" },
              { value: "4", label: "Core Services" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/50 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ─────────────────────────────────────────────────────── */}
      <div className="h-px bg-gray-100" />

      {/* ── Service Blocks ───────────────────────────────────────────────── */}
      {services.map((service, index) => (
        <ServiceBlock key={service.id} service={service} index={index} />
      ))}

      {/* ── Why Our Services Stand Out ───────────────────────────────────── */}
      <section className="py-24 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-[0.18em] mb-5">
              <span className="w-8 h-px bg-orange-400 rounded-full" />
              Our Difference
              <span className="w-8 h-px bg-orange-400 rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Built for Reliability, Quality,{" "}
              <br className="hidden md:block" />
              and Peace of Mind
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed">
              Every service we offer is backed by the same commitment to doing
              things right the first time.
            </p>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group bg-white/5 hover:bg-white/10 border border-white/8 hover:border-orange-500/30 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-orange-500/15 text-orange-400 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500/25 transition-colors duration-300">
                  {feature.icon}
                </div>
                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-3">
                  {feature.title}
                </h3>
                {/* Description */}
                <p className="text-white/55 text-sm leading-relaxed">
                  {feature.description}
                </p>
                {/* Accent */}
                <div className="mt-6 w-8 h-0.5 bg-orange-500 rounded-full opacity-50 group-hover:opacity-100 group-hover:w-14 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section id="services-cta" className="relative py-28 overflow-hidden bg-white">
        {/* Subtle orange glow top-right */}
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 bg-orange-100/70 rounded-full blur-3xl" />
        {/* Subtle slate glow bottom-left */}
        <div aria-hidden className="absolute -bottom-32 -left-32 w-96 h-96 bg-slate-100/80 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-[0.18em] mb-6">
            <span className="w-8 h-px bg-orange-500 rounded-full" />
            Get Started
            <span className="w-8 h-px bg-orange-500 rounded-full" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight mb-6">
            Need Help With Your{" "}
            <span className="text-orange-500">Next Home Project?</span>
          </h2>

          <p className="text-slate-500 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Get in touch with ProBuild Contractors today for a free estimate and
            expert guidance on your next renovation or repair.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-orange-500/25 hover:scale-[1.03] text-base"
            >
              Request a Free Quote
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-gray-700 font-semibold px-10 py-4 rounded-xl border border-gray-200 transition-all duration-200 text-base"
            >
              <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (555) 123-4567
            </a>
          </div>

          <p className="mt-8 text-slate-400 text-sm">
            Licensed &amp; Insured &nbsp;·&nbsp; Free Estimates &nbsp;·&nbsp; No Obligation
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
