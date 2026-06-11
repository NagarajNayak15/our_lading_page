import heroBg from "../img/hero.png";
export default function Hero() {
  return (
    <section id="Home" className="relative bg-white overflow-hidden border-b border-gray-100">
      <div
  className="w-full mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 min-h-[92vh] h-full items-center"
  style={{
    backgroundImage: `url(${heroBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
        {/* Left content */}
        <div className="py-20 lg:py-0 z-10">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-6">
            We Are Codelance
          </p>
          <h1 className="text-5xl xl:text-6xl font-black text-gray-900 leading-[1.04] tracking-tight mb-6">
            We Build Brands.<br />
            We Drive Growth.
          </h1>
          <p className="text-[15px] text-gray-500 leading-relaxed max-w-90 mb-10">
            A creative digital agency helping ambitious businesses grow through strategy, design and technology.
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <button className="flex items-center gap-2.5 px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-150 cursor-pointer border-0">
              Our Services <span>→</span>
            </button>
            <button className="px-6 py-3 bg-transparent text-gray-900 text-sm font-medium border border-gray-200 rounded-md hover:border-gray-400 transition-colors duration-150 cursor-pointer">
              View Our Work
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
