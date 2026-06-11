import { useState } from "react";
// import { useNavigate } from "react-router-dom";

const navLinks = ["Home", "About", "Services", "Work", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  // const navigate = useNavigate();
    const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="w-full mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
          <a
            href="#"
            className="flex items-center gap-3 font-semibold text-[15px] tracking-[0.12em] uppercase text-black no-underline"
          >
            {/* Logo */}
            <div className="relative w-9 h-9 flex items-center justify-center">
              
              <svg
                width="34"
                height="34"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Left Shape */}
                <path
                  d="M7 20C7 11.5 12.5 6 21 6H28L22 12H21C16 12 13 15 13 20C13 25 16 28 21 28H22L28 34H21C12.5 34 7 28.5 7 20Z"
                  fill="#111111"
                />

                {/* Slash */}
                <path
                  d="M18 34L27 6H33L24 34H18Z"
                  fill="#111111"
                />
              </svg>
            </div>

            {/* Brand Name */}
            <span className="tracking-[0.18em]">
              Codelance
            </span>
          </a>

        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link} className="relative">
              <button
                onClick={() => {
                  setActive(link)
                  scrollToSection(link)
                }}
                className={`relative px-3 py-1.5 text-sm bg-transparent border-0 cursor-pointer transition-colors duration-150 font-normal
                  ${active === link ? "text-gray-900 font-medium" : "text-gray-500 hover:text-gray-900"}`}
              >
                {link}
                {active === link && (
                  <span className="absolute -bottom-4.5 left-0 right-0 h-0.5 bg-gray-900" />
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
