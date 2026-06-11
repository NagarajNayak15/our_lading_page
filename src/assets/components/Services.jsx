const PenIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
  </svg>
);
const MonitorIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
  </svg>
);
const ChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"/><path d="M7 16l4-4 4 4 4-8"/>
  </svg>
);
const SparkleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M5 17l.5 2 2 .5-2 .5L5 22l-.5-2-2-.5 2-.5L5 17z"/>
  </svg>
);

const services = [
  { Icon: PenIcon,     title: "Branding & Identity",         desc: "We create memorable brands that stand out and build trust." },
  { Icon: MonitorIcon, title: "Web Design & Development",    desc: "Beautiful, responsive websites built for performance." },
  { Icon: ChartIcon,   title: "Digital Marketing",           desc: "Data-driven strategies that drive traffic and conversions." },
  { Icon: SparkleIcon, title: "SEO & Growth",                desc: "Improve your visibility and rank higher where it matters." },
];

export default function Services() {
  return (
    <section id="Services" className="py-24 bg-white border-b border-gray-100">
      <div id="About" className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-5">What We Do</p>
            <h2 className="text-4xl font-black text-gray-900 leading-[1.1] tracking-tight">
              Digital solutions that<br />drive real results
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <p className="text-[14px] text-gray-500 leading-relaxed">
              We combine creativity with strategy and technology to build digital experiences that connect, engage and convert.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:gap-3 transition-all duration-150 w-fit">
              Explore all services →
            </a>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="border border-gray-100 rounded-2xl p-7 flex flex-col gap-5 hover:border-gray-200 hover:shadow-md transition-all duration-200 group cursor-pointer"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-gray-600 group-hover:bg-gray-900 group-hover:text-white transition-all duration-200">
                <Icon />
              </div>
              <div>
                <h3 className="text-[13px] font-semibold text-gray-900 mb-2 leading-snug">{title}</h3>
                <p className="text-[12px] text-gray-500 leading-relaxed">{desc}</p>
              </div>
              <a href="#" className="mt-auto inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-900 hover:gap-2.5 transition-all duration-150 w-fit">
                Learn more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
