import { useState } from "react";

const navLinks = ["Home", "About", "Services", "Work", "Blog", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-bold text-sm tracking-[0.15em] uppercase text-gray-900 no-underline">
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
            <path d="M2 20V2L12 14V2H20V20L10 8V20H2Z" fill="#111" />
          </svg>
          Nexora
        </a>

        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link} className="relative">
              <button
                onClick={() => setActive(link)}
                className={`relative px-3 py-1.5 text-sm bg-transparent border-0 cursor-pointer transition-colors duration-150 font-normal
                  ${active === link ? "text-gray-900 font-medium" : "text-gray-500 hover:text-gray-900"}`}
              >
                {link}
                {active === link && (
                  <span className="absolute bottom-[-18px] left-0 right-0 h-[2px] bg-gray-900" />
                )}
              </button>
            </li>
          ))}
        </ul>

        <button className="hidden md:block px-5 py-2 text-sm font-medium border border-gray-900 rounded-md bg-transparent text-gray-900 cursor-pointer transition-all duration-150 hover:bg-gray-900 hover:text-white">
          Let's Talk
        </button>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-0 cursor-pointer p-1"
        >
          <span className={`block w-5 h-0.5 bg-gray-900 transition-all duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block w-5 h-0.5 bg-gray-900 transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-gray-900 transition-all duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => { setActive(link); setMenuOpen(false); }}
              className={`text-left py-2.5 text-sm border-b border-gray-100 bg-transparent border-x-0 border-t-0 cursor-pointer
                ${active === link ? "text-gray-900 font-medium" : "text-gray-500"}`}
            >
              {link}
            </button>
          ))}
          <button className="mt-3 w-full py-2.5 text-sm font-medium border border-gray-900 rounded-md bg-transparent text-gray-900 cursor-pointer hover:bg-gray-900 hover:text-white transition-all">
            Let's Talk
          </button>
        </div>
      )}
    </nav>
  );
}
