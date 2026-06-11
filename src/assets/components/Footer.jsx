const InstagramIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 8v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
  </svg>
);
const DribbbleIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
  </svg>
);

const socials = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "LinkedIn",  Icon: LinkedInIcon  },
  { label: "Twitter",   Icon: TwitterIcon   },
  { label: "Dribbble",  Icon: DribbbleIcon  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="w-full mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 font-bold text-sm tracking-[0.15em] uppercase text-gray-900 no-underline mb-4">
              <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
                <path d="M2 20V2L12 14V2H20V20L10 8V20H2Z" fill="#111" />
              </svg>
              Nexora
            </a>
            <p className="text-[12px] text-gray-400 leading-relaxed">
              A creative digital agency focused on building brands and driving growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[11px] font-semibold text-gray-900 tracking-[0.15em] uppercase mb-5">Quick Links</p>
            <ul className="space-y-3 list-none p-0 m-0">
              {["Home","About","Services","Work","Blog","Contact"].map(l => (
                <li key={l}><a href="#" className="text-[12px] text-gray-500 hover:text-gray-900 no-underline transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[11px] font-semibold text-gray-900 tracking-[0.15em] uppercase mb-5">Services</p>
            <ul className="space-y-3 list-none p-0 m-0">
              {["Branding & Identity","Web Design & Development","Digital Marketing","SEO & Growth"].map(l => (
                <li key={l}><a href="#" className="text-[12px] text-gray-500 hover:text-gray-900 no-underline transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold text-gray-900 tracking-[0.15em] uppercase mb-5">Contact</p>
            <ul className="space-y-3 list-none p-0 m-0">
              {["hello@nexora.agency","+1 (555) 123-4567","123 Design Street","New York, NY 10001"].map(l => (
                <li key={l} className="text-[12px] text-gray-500">{l}</li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <p className="text-[11px] font-semibold text-gray-900 tracking-[0.15em] uppercase mb-5">Follow Us</p>
            <ul className="space-y-3 list-none p-0 m-0">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <a href="#" className="flex items-center gap-2 text-[12px] text-gray-500 hover:text-gray-900 no-underline transition-colors">
                    <Icon /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-gray-400">© 2024 Nexora. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[11px] text-gray-400 hover:text-gray-900 no-underline transition-colors">Privacy Policy</a>
            <a href="#" className="text-[11px] text-gray-400 hover:text-gray-900 no-underline transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
