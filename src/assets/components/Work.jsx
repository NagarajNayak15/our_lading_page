const projects = [
  {
    brand: "Qubik",
    tag: "Web Design & Development",
    headline: "Building the future, together.",
    bg: "bg-gray-900",
    textColor: "text-white",
    subColor: "text-gray-400",
    shape1: "bg-gray-700",
    shape2: "bg-gray-600",
  },
  {
    brand: "Spvrk",
    tag: "Branding & Web Design",
    headline: "Fueling performance every day.",
    bg: "bg-stone-100",
    textColor: "text-gray-900",
    subColor: "text-gray-500",
    shape1: "bg-amber-200",
    shape2: "bg-amber-100",
  },
  {
    brand: "Nexgen",
    tag: "Web Design & Development",
    headline: "Next generation digital banking",
    bg: "bg-slate-800",
    textColor: "text-white",
    subColor: "text-slate-400",
    shape1: "bg-slate-600",
    shape2: "bg-blue-400",
  },
];

function ProjectCard({ project }) {
  return (
    <div id="Work" className="group cursor-pointer">
      <div className={`relative ${project.bg} rounded-2xl overflow-hidden h-60 mb-3`}>
        {/* decorative shapes */}
        <div className={`absolute top-5 right-5 w-14 h-14 ${project.shape1} rounded-lg rotate-12 opacity-70`} />
        <div className={`absolute top-10 right-12 w-9 h-9 ${project.shape2} rounded-md -rotate-6 opacity-50`} />
        {/* brand pill */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5">
          <div className={`w-4 h-4 rounded-sm ${project.shape1}`} />
          <span className={`text-[11px] font-semibold tracking-wider ${project.subColor}`}>{project.brand}</span>
        </div>
        {/* headline */}
        <div className="absolute bottom-5 left-5 right-10">
          <p className={`text-xl font-bold leading-snug ${project.textColor}`}>{project.headline}</p>
        </div>
      </div>
      <p className="text-[13px] font-semibold text-gray-900 group-hover:underline underline-offset-2">{project.brand}</p>
      <p className="text-[12px] text-gray-400 mt-0.5">{project.tag}</p>
    </div>
  );
}

export default function Work() {
  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-14">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-5">Our Work</p>
            <h2 className="text-4xl font-black text-gray-900 leading-[1.1] tracking-tight">
              Work that speaks<br />for itself
            </h2>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-[14px] text-gray-500 leading-relaxed max-w-70">
              We partner with forward-thinking brands to create digital experiences that make an impact.
            </p>
            <button className="self-start md:self-auto px-5 py-2.5 text-[13px] font-medium border border-gray-900 rounded-md bg-transparent text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-150 cursor-pointer whitespace-nowrap">
              View All Projects
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => <ProjectCard key={p.brand} project={p} />)}
        </div>
      </div>
    </section>
  );
}
