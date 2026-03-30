import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const QUICK_LINKS = [
  ["Home",               "/"],
  ["About Us",           "/AboutUs"],
  ["Quality",            "/Quality"],
  ["Infrastructure",     "/Infrastructure"],
  ["Capability",         "/capibility"],
  ["Industries We Serve","/valueablePartner"],
  ["Gallery",            "/Gallery"],
];

const CAPABILITIES = [
  "CNC Turning",
  "CNC Milling",
  "Precision Components",
  "Precision Grinding",
];

export default function CncFoot() {
  const navigate = useNavigate();
  const go = (to) => {
    navigate(to);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <footer className="bg-gray-950 text-gray-300">

      {/* TOP BAND */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>
            <img src="/Logo4.png" alt="Shree Industries" className="h-12 w-auto mb-4 brightness-0 invert" />
            <p className="text-sm leading-relaxed text-gray-400">
              Precision CNC machining solutions delivering reliable and
              high-quality industrial components since 2022.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-500 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map(([label, path]) => (
                <li key={label}>
                  <button
                    onClick={() => go(path)}
                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white hover:gap-2.5 transition-all duration-200 cursor-pointer"
                  >
                    <ArrowRight size={12} className="text-red-500" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CAPABILITIES */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-500 mb-4">Capabilities</h4>
            <ul className="space-y-2">
              {CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-center gap-1.5 text-sm text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-500 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={15} className="text-red-500 mt-0.5 shrink-0" />
                Rajkot, Gujarat, India
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Phone size={15} className="text-red-500 mt-0.5 shrink-0" />
                +91 97375 48285
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Mail size={15} className="text-red-500 mt-0.5 shrink-0" />
                info@shreeindustries.com
              </li>
            </ul>

            <button
              onClick={() => go("/contact")}
              className="mt-6 btn-primary text-sm py-2.5 px-5 rounded-lg w-full justify-center"
            >
              Get in Touch
            </button>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} Shree Industries. All rights reserved.</p>
        <p>
          Designed by{" "}
          <a
            href="https://pearlproduction.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-500 hover:text-red-400 font-semibold transition"
          >
            PEARL PRODUCTION
          </a>
        </p>
      </div>
    </footer>
  );
}