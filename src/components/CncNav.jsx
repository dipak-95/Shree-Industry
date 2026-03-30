import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LINKS = [
  { label: "Home",               to: "/" },
  { label: "About Us",           to: "/AboutUs" },
  { label: "Infrastructure",     to: "/Infrastructure" },
  { label: "Quality",            to: "/Quality" },
  { label: "Capability",         to: "/capibility" },
  { label: "Industries We Serve",to: "/valueablepartner" },
  { label: "Gallery",            to: "/Gallery" },
];

export default function CncNav() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const navigate   = useNavigate();
  const location   = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close mobile menu on route change */
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-[9999] transition-all duration-300
          ${scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-gray-200/60 border-b border-gray-100"
            : "bg-white border-b border-gray-100"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center h-16 lg:h-18">

            {/* LOGO */}
            <button
              onClick={() => go("/")}
              className="flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <img
                src="/Logo4.png"
                alt="Shree Industries"
                className="h-12 lg:h-14 w-auto object-contain"
              />
            </button>

            {/* DESKTOP LINKS */}
            <div className="hidden lg:flex flex-1 justify-center items-center gap-1 xl:gap-2">
              {LINKS.map(({ label, to }) => {
                const active = location.pathname === to ||
                  (to !== "/" && location.pathname.toLowerCase().startsWith(to.toLowerCase()));
                return (
                  <button
                    key={to}
                    onClick={() => go(to)}
                    className={`nav-link cursor-pointer px-3 py-1.5 text-sm xl:text-[0.92rem] font-semibold rounded-md transition-colors duration-200
                      ${active
                        ? "text-red-600 active"
                        : "text-gray-700 hover:text-red-600 hover:bg-red-50"}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* DESKTOP CTA */}
            <div className="hidden lg:flex shrink-0 ml-4">
              <button
                onClick={() => go("/contact")}
                className="btn-primary text-sm px-5 py-2 rounded-lg"
              >
                Contact Us
              </button>
            </div>

            {/* MOBILE HAMBURGER */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden ml-auto w-10 h-10 flex flex-col justify-center items-center gap-1.5 rounded-lg hover:bg-gray-100 transition"
            >
              <span className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-gray-800 transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="bg-white border-t border-gray-100 shadow-lg px-4 py-4 space-y-1">
            {LINKS.map(({ label, to }) => {
              const active = location.pathname === to ||
                (to !== "/" && location.pathname.toLowerCase().startsWith(to.toLowerCase()));
              return (
                <button
                  key={to}
                  onClick={() => go(to)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium text-base transition
                    ${active
                      ? "bg-red-50 text-red-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-red-600"}`}
                >
                  {label}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                onClick={() => go("/contact")}
                className="btn-primary w-full justify-center text-base rounded-xl"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* SPACER */}
      <div className="h-16 lg:h-18" />
    </>
  );
}