export default function Contact() {
  return (
    <section id="contact-section" className="bg-white border-b border-gray-100">

      {/* Top: Form + Info */}
      <div id="Contact" className="max-w-7xl mx-auto px-6 lg:px-10 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left — Form */}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-5">
            Send Us a Message
          </p>
          <h2 className="text-4xl font-black text-gray-900 leading-[1.1] tracking-tight mb-10">
            Tell us about<br />your project
          </h2>

          <div className="flex flex-col gap-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="border border-gray-200 border-r-0 border-b-0 px-4 py-3 md:border-r-0">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full text-[13px] text-gray-900 placeholder-gray-400 bg-transparent outline-none"
                />
              </div>
              <div className="border border-gray-200 border-b-0 px-4 py-3">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full text-[13px] text-gray-900 placeholder-gray-400 bg-transparent outline-none"
                />
              </div>
            </div>

            <div className="border border-gray-200 border-b-0 px-4 py-3">
              <input
                type="text"
                placeholder="Company Name"
                className="w-full text-[13px] text-gray-900 placeholder-gray-400 bg-transparent outline-none"
              />
            </div>

            <div className="border border-gray-200 border-b-0 px-4 py-3">
              <input
                type="text"
                placeholder="Subject"
                className="w-full text-[13px] text-gray-900 placeholder-gray-400 bg-transparent outline-none"
              />
            </div>

            <div className="border border-gray-200 px-4 py-3">
              <textarea
                rows={5}
                placeholder="Message"
                className="w-full text-[13px] text-gray-900 placeholder-gray-400 bg-transparent outline-none resize-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4 flex-wrap">
            <button className="flex items-center gap-2.5 px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors duration-150 cursor-pointer border-0">
              Send Message <span>→</span>
            </button>
            <p className="text-[11px] text-gray-400">
              🔒 We respect your privacy. Your information will never be shared.
            </p>
          </div>
        </div>

        {/* Right — Contact Info */}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-5">
            Contact Information
          </p>
          <h2 className="text-4xl font-black text-gray-900 leading-[1.1] tracking-tight mb-10">
            We're here<br />to help
          </h2>

          <div className="flex flex-col divide-y divide-gray-100">
            {[
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                ),
                label: "Email",
                line1: "rajnayak0908@gmail.com",
                line2: "We reply within 24 hours",
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.67 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 5.91 5.91l.81-.81a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                ),
                label: "Phone",
                line1: "+91 7338436427",
                line2: "Mon – Fri, 9:00 AM – 6:00 PM IST",
              },
              // {
              //   icon: (
              //     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              //       <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              //       <circle cx="12" cy="10" r="3" />
              //     </svg>
              //   ),
              //   label: "Office",
              //   line1: "120 Design Street",
              //   line2: "New York, NY 10014, USA",
              // },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                label: "Business Hours",
                line1: "Monday – Friday",
                line2: "9:00 AM – 6:00 PM EST",
              },
            ].map(({ icon, label, line1, line2 }) => (
              <div key={label} className="flex items-start gap-4 py-5">
                <div className="w-9 h-9 rounded-md border border-gray-200 flex items-center justify-center shrink-0 text-gray-500">
                  {icon}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-gray-900">{label}</p>
                  <p className="text-[13px] text-gray-500 mt-0.5">{line1}</p>
                  <p className="text-[12px] text-gray-400 mt-0.5">{line2}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Map + CTA */}
      <div className="max-w-7xl mx-auto px-6 border-t border-gray-100 grid grid-cols-1 lg:grid-cols-2">
        {/* Map embed */}
        <div className="h-72 lg:h-80 w-full overflow-hidden grayscale">
          <iframe
            title="Nexora Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617!2d-74.006!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMjEuNiJX!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Visit CTA */}
        <div className="border-l border-gray-100 px-10 py-12 flex flex-col justify-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-4">
            Visit Our Office
          </p>
          <h3 className="text-3xl font-black text-gray-900 leading-[1.1] tracking-tight mb-3">
            Let's meet in person
          </h3>
          <p className="text-[14px] text-gray-500 leading-relaxed max-w-xs mb-8">
            We welcome every meeting, opportunity, and chance to build something meaningful together.
          </p>
          <button className="self-start flex items-center gap-2.5 px-5 py-2.5 bg-transparent text-gray-900 text-sm font-medium border border-gray-900 rounded-md hover:bg-gray-900 hover:text-white transition-all duration-150 cursor-pointer">
            Get Directions <span>→</span>
          </button>
        </div>
      </div>

    </section>
  );
}
