import { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Brain, ChevronLeft, ChevronRight, Package,
  Ruler, Search, Settings, ArrowRight, CheckCircle2
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ─── Hero slides ─────────────────────────────────────────── */
const slides = [
  { src: "slider6.jpg",  label: "Precision Machined Components" },
  { src: "slider3.jpg",  label: "Industrial Engineering Excellence" },
  { src: "slider4.webp", label: "Quality You Can Trust" },
  { src: "slider5.webp", label: "On-Time Delivery Guaranteed" },
];

/* ─── Process steps ───────────────────────────────────────── */
const STEPS = [
  { icon: <Search size={28}/>,   title: "Requirement Analysis",        desc: "We study your drawings, tolerances, and application needs to fully understand your project." },
  { icon: <Brain size={28}/>,    title: "Engineering & Process Planning", desc: "Our team designs machining processes and prepares the most efficient workflow." },
  { icon: <Settings size={28}/>, title: "CNC Precision Machining",     desc: "High-accuracy CNC machines manufacture components with tight tolerances." },
  { icon: <Ruler size={28}/>,    title: "CMM Inspection & Quality Check", desc: "Each part is verified in our CMM lab for accuracy and compliance." },
  { icon: <Package size={28}/>,  title: "Packaging & On-Time Delivery", desc: "Components are safely packed and delivered on schedule." },
];

/* ─── Capabilities ────────────────────────────────────────── */
const CAPS = [
  { title: "CNC Turning",  img: "DX-200.png",       desc: "High-precision turned components for accurate fit and finish." },
  { title: "CNC Milling",  img: "VMC.png",           desc: "Complex geometries machined with unmatched accuracy." },
  { title: "Forging Work", img: "bearing.jpg",       desc: "Strong, durable parts shaped for maximum performance." },
  { title: "Casting Work", img: "precisions.webp",   desc: "Reliable, high-quality components formed with precision." },
];

/* ─── Expertise ───────────────────────────────────────────── */
const EXPERTISE = [
  { title: "Gear",                               images: ["Product1-2.png","product1.JPG","Product1-1.png"],                    desc: "Built with accuracy, durability, and consistent performance in every tooth." },
  { title: "Hydraulic Parts",                    images: ["infra7.jpg","Product2-2.jpg","Product2-1.jpg"],                      desc: "Ensuring consistent pressure handling and superior hydraulic efficiency." },
  { title: "Nylon Material Parts",               images: ["Product3-2.png","Product3-1.png","Product3.png"],                    desc: "High-quality nylon components engineered for strength, flexibility, and wear resistance." },
  { title: "Automotive Components",              images: ["infra16.JPG","Product4-1.JPG","Product4-2.png"],                     desc: "Designed for long life, perfect fit, and consistent performance on the road." },
  { title: "Machine Tools & Industrial Components", images: ["Product5-3.png","Product5-2.png","Product5-1.png"],               desc: "Reliable machine tools and industrial components for modern manufacturing." },
  { title: "Hardware Product",                   images: ["infra24.JPG","infra12.jpg","Product6-2.jpg"],                        desc: "Designed for consistent performance in heavy-duty applications." },
];

/* ─────────────────────────────────────────────────────────── */

/* Mini image carousel used inside Expertise cards */
function MiniCarousel({ images, title }) {
  const extended = [images[images.length - 1], ...images, images[0]];
  const [idx, setIdx]   = useState(1);
  const [anim, setAnim] = useState(true);

  useEffect(() => {
    if (idx === extended.length - 1) setTimeout(() => { setAnim(false); setIdx(1); }, 400);
    if (idx === 0)                  setTimeout(() => { setAnim(false); setIdx(extended.length - 2); }, 400);
  }, [idx]);

  useEffect(() => { if (!anim) requestAnimationFrame(() => setAnim(true)); }, [anim]);

  return (
    <div className="relative overflow-hidden h-44 bg-gray-100">
      <div
        className={`flex h-full ${anim ? "transition-transform duration-500 ease-out" : ""}`}
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {extended.map((img, i) => (
          <div key={i} className="w-full h-full flex-shrink-0">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <button onClick={() => setIdx(p => p - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-red-600 text-white p-1 rounded-full transition">
        <ChevronLeft size={16} />
      </button>
      <button onClick={() => setIdx(p => p + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-red-600 text-white p-1 rounded-full transition">
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic", offset: 60 });
  }, []);

  const gotoSlide = (n) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(n);
    setTimeout(() => setIsAnimating(false), 900);
  };

  /* Auto-advance */
  useEffect(() => {
    timerRef.current = setInterval(() => gotoSlide((current + 1) % slides.length), 4500);
    return () => clearInterval(timerRef.current);
  }, [current]);

  return (
    <div className="overflow-x-hidden">

      {/* ═══════════════ HERO ══════════════════════════════════ */}
      <section className="relative h-[52vh] sm:h-[58vh] lg:h-[92vh] overflow-hidden">

        {slides.map((s, i) => (
          <img
            key={i} src={s.src} alt={s.label}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out
              ${i === current ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
          />
        ))}

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />

        {/* content */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 lg:px-24 z-10">
          <div className="max-w-2xl">
            <span className="hero-badge">Rajkot, Gujarat · Est. 2022</span>
            <h1 className="hero-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              Advanced <span className="text-red-400">Precision</span><br />Manufacturing
            </h1>
            <p className="hero-text text-gray-300 text-base sm:text-lg mb-8 leading-relaxed max-w-xl"
               style={{ animationDelay: "0.15s" }}>
              At Shree Industries, precision is not just a process — it is a promise. Your trusted partner in world-class CNC components.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate("/contact")} className="btn-primary rounded-xl">
                Get a Quote <ArrowRight size={16} />
              </button>
              <button onClick={() => navigate("/capibility")} className="btn-outline rounded-xl" style={{ border: "2px solid rgba(255,255,255,0.5)", color: "#fff" }}>
                Our Capabilities
              </button>
            </div>
          </div>
        </div>

        {/* slide dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button key={i} onClick={() => gotoSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-red-500" : "w-2 bg-white/50"}`} />
          ))}
        </div>

        {/* arrows */}
        {[["left-4", () => gotoSlide((current - 1 + slides.length) % slides.length), <ChevronLeft size={22} />],
          ["right-4", () => gotoSlide((current + 1) % slides.length), <ChevronRight size={22} />]
        ].map(([pos, onClick, icon], i) => (
          <button key={i} onClick={onClick}
            className={`absolute ${pos} top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 hover:bg-red-600 text-white border border-white/20 transition-all`}>
            {icon}
          </button>
        ))}
      </section>

      {/* ═══════════════ STATS BAR ═════════════════════════════ */}
      <section className="bg-red-600 text-white py-5">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[["4+", "CNC Machines"], ["12+", "Team Members"], ["500+", "Parts Delivered"], ["100%", "Quality Assured"]].map(([num, label]) => (
            <div key={label}>
              <div className="text-2xl sm:text-3xl font-extrabold">{num}</div>
              <div className="text-xs sm:text-sm font-medium text-red-100 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ ABOUT SNIPPET ═════════════════════════ */}
      <section className="bg-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* image */}
          <div data-aos="fade-right" className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img src="/About.png" alt="Shree Industries" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
            <div className="absolute bottom-4 left-4 text-white text-sm font-semibold bg-red-600/90 px-3 py-1 rounded-full">
              Structured & Quality-Driven Process
            </div>
          </div>

          {/* text */}
          <div data-aos="fade-left">
            <div className="section-divider-left" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
              About <span className="text-red-600">Shree Industries</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              At <strong className="text-gray-800">Shree Industries</strong>, we believe precision is not just a process — it is a promise.
              Backed by skilled engineers, advanced equipment, and a commitment to excellence,
              we strive to be <strong className="text-gray-800">your trusted partner in precision work.</strong>
            </p>
            <ul className="space-y-3 mb-8">
              {["High-Precision Machining","Reliable Quality Control","Modern Manufacturing Technology","On-Time & Efficient Production"].map(t => (
                <li key={t} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 size={18} className="text-red-600 shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <button onClick={() => navigate("/AboutUs")} className="btn-primary rounded-xl">
              Learn More <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW WE WORK ═══════════════════════════ */}
      <section className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14" data-aos="fade-up">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">How We Work For You</h2>
            <p className="text-gray-500 mt-3 text-lg">A systematic 5-step journey from concept to delivery</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((s, i) => (
              <div key={i} data-aos="fade-up" data-aos-delay={i * 80}
                className="card-lift bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 flex flex-col items-center">
                {/* number badge */}
                <div className="w-8 h-8 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center mb-4">
                  {i + 1}
                </div>
                {/* icon circle */}
                <div className="w-14 h-14 rounded-full bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mb-4">
                  {s.icon}
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-2 leading-snug">{s.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ ENGINEERING WORK ══════════════════════ */}
      <section className="bg-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right" className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img src="/Work2.jpg" alt="Engineering Work" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
            <div className="absolute bottom-4 left-4 text-white text-sm font-semibold bg-red-600/90 px-3 py-1 rounded-full">
              Complete Solution of Engineering Work
            </div>
          </div>
          <div data-aos="fade-left">
            <div className="section-divider-left" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              Engineering <span className="text-red-600">Work</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              We follow a structured and quality-driven manufacturing process.
              From raw material selection to final inspection, every step is carefully planned and monitored.
              Our experienced team and modern CNC infrastructure enable us to deliver precision bearing and
              machining components that meet strict industrial standards.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════ CMM / QUALITY ══════════════════════════ */}
      <section className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <div className="section-divider-left" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              Precision Inspection with <span className="text-red-600">CMM Machine</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Quality is at the core of our manufacturing philosophy. We follow stringent quality management
              practices at every stage of production. Advanced inspection systems and standardized procedures
              ensure dimensional accuracy, consistency, and compliance with international quality standards
              for all engineered components.
            </p>
          </div>
          <div data-aos="fade-left" className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img src="/Cmm.jpg" alt="CMM Machine Inspection" className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
            <div className="absolute bottom-4 left-4 text-white text-sm font-semibold bg-red-600/90 px-3 py-1 rounded-full">
              Working With Stringent Quality Management Practices
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ OUR CAPABILITIES ══════════════════════ */}
      <section className="bg-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Capabilities</h2>
            <p className="text-gray-500 mt-3 text-lg">State-of-the-art machinery for every precision need</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPS.map((c, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 80}
                className="card-lift rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                <div className="overflow-hidden h-48">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
                <div className="p-5">
                  <div className="w-1 h-5 bg-red-600 rounded-full inline-block mr-2 align-middle" />
                  <span className="text-gray-900 font-bold text-base align-middle">{c.title}</span>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ OUR EXPERTISE ══════════════════════════ */}
      <section className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Expertise</h2>
            <p className="text-gray-500 mt-3 text-lg">Comprehensive precision solutions across diverse industries</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERTISE.map((e, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 60}
                className="card-lift rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                <MiniCarousel images={e.images} title={e.title} />
                <div className="p-5">
                  <div className="w-1 h-5 bg-red-600 rounded-full inline-block mr-2 align-middle" />
                  <span className="text-gray-900 font-bold text-base align-middle">{e.title}</span>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═════════════════════════════ */}
      <section className="bg-red-600 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center" data-aos="zoom-in">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Ready to Start Your Precision Project?
          </h2>
          <p className="text-red-100 text-lg mb-8">
            Get in touch today and let us deliver the accuracy your industry demands.
          </p>
          <button
            onClick={() => navigate("/contact")}
            className="bg-white text-red-600 font-bold px-8 py-3 rounded-xl hover:bg-gray-100 transition inline-flex items-center gap-2"
          >
            Contact Us <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </div>
  );
}
