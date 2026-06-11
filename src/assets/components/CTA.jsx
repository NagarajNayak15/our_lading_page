export default function CTA() {
  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="w-full mx-auto px-6 lg:px-10">
        <div className="bg-gray-50 rounded-3xl px-10 py-14 flex flex-col lg:flex-row items-center justify-between gap-10">
          <h2 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight tracking-tight max-w-xs text-center lg:text-left">
            Let's create something amazing together
          </h2>
          <p className="text-[14px] text-gray-500 leading-relaxed max-w-60   text-center">
            Ready to take your brand to the next level?<br />Let's talk about your project.
          </p>
          <button className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white text-[14px] font-semibold rounded-xl hover:bg-gray-800 transition-colors duration-150 cursor-pointer border-0 whitespace-nowrap">
            Let's Talk →
          </button>
        </div>
      </div>
    </section>
  );
}
