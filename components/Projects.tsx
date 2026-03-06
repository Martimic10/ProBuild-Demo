const projects = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
    category: "Kitchen Renovation",
    title: "Modern Kitchen Overhaul",
    span: "col-span-1 sm:col-span-2 lg:col-span-1",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
    category: "Roofing",
    title: "Full Roof Replacement",
    span: "col-span-1",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=900&q=80",
    category: "Home Renovation",
    title: "Open Concept Living Space",
    span: "col-span-1",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900&q=80",
    category: "Bathroom Remodel",
    title: "Spa-Style Bathroom Upgrade",
    span: "col-span-1",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=900&q=80",
    category: "Exterior",
    title: "Exterior & Curb Appeal",
    span: "col-span-1",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=900&q=80",
    category: "Interior Remodel",
    title: "Living Room Redesign",
    span: "col-span-1",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-[0.15em] mb-4">
              <span className="w-8 h-px bg-orange-500 rounded-full" />
              Portfolio
              <span className="w-8 h-px bg-orange-500 rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
              Our Recent Work
            </h2>
          </div>
          <p className="text-slate-500 max-w-xs leading-relaxed text-sm md:text-base">
            A look at some of our recent projects — each one built with care
            and attention to detail.
          </p>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden rounded-2xl bg-gray-200 aspect-[4/3] ${project.span}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              {/* Always-visible label */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {project.category}
                </span>
              </div>

              {/* Hover reveal */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-orange-400 text-xs font-bold uppercase tracking-wider mb-1">
                  {project.category}
                </span>
                <span className="text-white font-bold text-lg leading-snug">
                  {project.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
