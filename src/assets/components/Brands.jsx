const brands = [
  { name: "VELOX",    symbol: "▼" },
  { name: "kanba",    symbol: "❋" },
  { name: "Flowbase", symbol: "⊟" },
  { name: "Sitemark", symbol: "✳" },
  { name: "Horizen",  symbol: "◎" },
  { name: "uicon",    symbol: ""  },
];

export default function Brands() {
  return (
    <section className="py-14 border-b border-gray-100 bg-white">
      <p className="text-center text-[10px] font-semibold tracking-[0.28em] uppercase text-gray-400 mb-10">
        Trusted By Ambitious Brands
      </p>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-y-8">
          {brands.map((b) => (
            <div
              key={b.name}
              className="flex items-center gap-1.5 text-gray-300 hover:text-gray-500 transition-colors duration-200 cursor-default"
            >
              {b.symbol && <span className="text-sm">{b.symbol}</span>}
              <span className="text-sm font-semibold tracking-widest uppercase">{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
