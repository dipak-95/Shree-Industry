import AOS from "aos";
import { FaUserTie } from "react-icons/fa";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Target, Eye, HelpCircle, Factory, CheckCircle2 } from "lucide-react";

const MILESTONES = [
  {
    year: "2022", title: "Journey Began", align: "left",
    points: ["Factory established", "Started with 1 CNC Machine", "Foundation set for precision manufacturing"],
  },
  {
    year: "2023", title: "Expansion Phase", align: "right",
    points: ["Added 1 CNC Machine", "Production demand increased", "Team started expanding"],
  },
  {
    year: "2024", title: "Technological Growth", align: "left",
    points: ["Acquired 1 VMC Machine", "Advanced machining capability", "Efficiency improved"],
  },
  {
    year: "2025", title: "Major Expansion & Leadership", align: "right", highlight: true,
    points: ["Total CNC Machines: 4", "Team strength: 12", "MD: Mehul P. Devaliya", "ED: Piyush P. Devaliya"],
  },
];

const WHY = [
  "High-Precision Machining",
  "Reliable Quality Control",
  "Modern Manufacturing Technology",
  "Custom Engineering Solutions",
  "On-Time & Efficient Production",
  "Trusted Industry Partner",
];

export default function AboutUs() {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out", once: true, offset: 60 });
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <div
        className="relative min-h-[45vh] sm:min-h-[52vh] md:min-h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/who2.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        <div className="relative z-10 text-center px-4" data-aos="fade-up">
          <span className="hero-badge">Who We Are</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            About <span className="text-red-400">Us</span>
          </h1>
        </div>
      </div>

      {/* ─── OUR MILESTONES ────────────────────────────────────── */}
      <section className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Milestones</h2>
            <p className="text-gray-500 mt-3">A journey of growth, precision, and commitment</p>
          </div>

          {/* TIMELINE */}
          <div className="relative">
            {/* centre line (desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-red-200 via-red-400 to-red-200 -translate-x-1/2" />

            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <div
                  key={i}
                  data-aos={m.align === "left" ? "fade-right" : "fade-left"}
                  className={`relative md:w-[48%] ${m.align === "right" ? "md:ml-auto" : ""}`}
                >
                  {/* dot */}
                  <div
                    className={`hidden md:flex absolute top-6 w-4 h-4 rounded-full border-2 border-white shadow-md items-center justify-center
                      ${m.highlight ? "bg-red-600" : "bg-red-400"}
                      ${m.align === "left" ? "right-[-34px]" : "left-[-34px]"}`}
                  />

                  <div className={`bg-white rounded-2xl p-6 shadow-md border-l-4 ${m.highlight ? "border-red-600" : "border-red-300"} hover:shadow-xl transition-shadow`}>
                    <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 ${m.highlight ? "bg-red-600 text-white" : "bg-red-50 text-red-600"}`}>
                      {m.year}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{m.title}</h3>
                    <ul className="space-y-1.5">
                      {m.points.map((p, j) => (
                        <li key={j} className="flex items-center gap-2 text-gray-600 text-sm">
                          <CheckCircle2 size={14} className="text-red-500 shrink-0" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTENT SECTIONS ──────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* WHO WE ARE */}
        <section className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right" className="relative rounded-2xl overflow-hidden shadow-2xl order-2 md:order-1">
            <img src="/who4.jpg" alt="Who We Are" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
          </div>
          <div data-aos="fade-left" className="order-1 md:order-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <HelpCircle size={22} />
              </div>
              <div className="section-divider-left !mb-0" style={{ margin: 0 }} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">Who We Are</h2>
            <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>Established in the year 2022 in Rajkot, Gujarat, <strong className="text-gray-900">"Shree Industries"</strong>.</p>
              <p>
                We are a trusted precision manufacturing partner delivering high-accuracy CNC components for every industry.
                Our focus is quality, reliability, and unmatched engineering excellence.
              </p>
            </div>
          </div>
        </section>

        {/* OUR MISSION */}
        <section className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-3xl">
          <div data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <Target size={22} />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">Our Mission</h2>
            <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>We visualize a future fueled by innovation & global manufacturing excellence.</p>
              <p>Our mission is to deliver world-class precision components through advanced machining, strict quality control, and continuous innovation.</p>
              <p>We aim to be the most reliable manufacturing partner for industries that demand accuracy and excellence.</p>
            </div>
          </div>
          <div data-aos="fade-left" className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img src="/vision2.png" alt="Mission" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        </section>

        {/* OUR VISION */}
        <section className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right" className="relative rounded-2xl overflow-hidden shadow-2xl order-2 md:order-1">
            <img src="/mission.jpg" alt="Vision" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
          </div>
          <div data-aos="fade-left" className="order-1 md:order-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <Eye size={22} />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">Our Vision</h2>
            <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>Our vision is to become a global leader in precision engineering, known for unmatched accuracy, innovation, and reliability.</p>
              <p className="font-semibold text-gray-800">We are committed to excellence by combining:</p>
              <ul className="space-y-2 ml-2">
                {["Exceptional Expertise","Advanced Technology","Cost-Effective Production","Versatile Manufacturing Capabilities"].map(v => (
                  <li key={v} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-red-500 shrink-0" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
              <p>We deliver engineering accuracy industries trust.</p>
            </div>
          </div>
        </section>

        {/* WHY SHREE INDUSTRIES */}
        <section className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-3xl mb-4">
          <div data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <Factory size={22} />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">Why Shree Industries?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WHY.map((item) => (
                <div key={item} className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                  <CheckCircle2 size={18} className="text-red-600 shrink-0" />
                  <span className="text-gray-700 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 mt-6 text-base sm:text-lg leading-relaxed">
              Shree Industries stands for trust, precision, and world-class industrial capability.
            </p>
          </div>
          <div data-aos="fade-left" className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img src="/why.JPG" alt="Why Choose Us" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="py-14 md:py-20">
          <div className="text-center mb-12" data-aos="fade-up">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Leadership</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              { name: "Mr. Mehul P. Devaliya",  role: "Managing Director",  desc: "Provides strategic direction and leadership for growth & excellence." },
              { name: "Mr. Piyush P. Devaliya", role: "Executive Director", desc: "Oversees operations, quality control & client satisfaction." },
            ].map((l, i) => (
              <div key={i} data-aos={i === 0 ? "fade-right" : "fade-left"}
                className="card-lift bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center mx-auto mb-5 shadow-md">
                  <FaUserTie className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{l.name}</h3>
                <p className="text-red-600 font-semibold text-sm mt-1 mb-4">{l.role}</p>
                <p className="text-gray-600 leading-relaxed">{l.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
