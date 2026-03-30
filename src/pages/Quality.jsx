import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { CheckCircle2, Clock, TrendingUp, Users, Trash2 } from "lucide-react";

const STAGES = [
  "Estimating", "Order Entry", "Process Planning", "Programming",
  "Inbound Inspection", "In Process Inspection", "Final Inspection", "Packaging",
];

const STRENGTHS = [
  { icon: <Clock size={28} />,         label: "On Time Delivery" },
  { icon: <TrendingUp size={28} />,    label: "Improve Productivity" },
  { icon: <Users size={28} />,         label: "Enhance Human Skills" },
  { icon: <Trash2 size={28} />,        label: "Reduce Rejection & Wastage" },
];

const FLOW_CARDS = [
  {
    num: "01", title: "Material Inspection", aos: "fade-right", delay: 200,
    desc: "All raw materials are verified through certificates, hardness tests, and dimensional checks before entering production.",
  },
  {
    num: "02", title: "In-Process Inspection", aos: "fade-up", delay: 300,
    desc: "Real-time monitoring, sample checks, & machine-wise process control ensure accuracy throughout machining.",
  },
  {
    num: "03", title: "Final Inspection", aos: "fade-left", delay: 400,
    desc: "100% inspection using precision tools, gauges, and CMM verification ensures components meet every specification.",
  },
];

export default function Quality() {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out", once: true, offset: 60 });
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <div
        className="relative min-h-[45vh] sm:min-h-[52vh] md:min-h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/quality2.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        <div className="relative z-10 text-center px-4" data-aos="fade-up">
          <span className="hero-badge">Zero-Defect Philosophy</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Quality <span className="text-red-400">Assurance</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ─── OUR COMMITMENT ──────────────────────────────────── */}
        <section className="py-14 md:py-20" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Commitment to Quality</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-5">
            {[
              "At Shree Industries, Quality is built into every step of our manufacturing Process. We are committed to delivering components that meet global standards of precision, performance & reliability.",
              "Our goal is to exceed customer expectations through continuous improvement, disciplined processes & zero-defect thinking.",
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm">
                  {i + 1}
                </div>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── HOW WE CONTROL QUALITY ──────────────────────────── */}
        <section className="py-8 md:py-14" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">How We Control Quality</h2>
            <p className="text-gray-500 mt-3">Three-stage inspection approach for flawless output</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FLOW_CARDS.map((c) => (
              <div key={c.num} data-aos={c.aos} data-aos-delay={c.delay}
                className="card-lift bg-white rounded-2xl p-7 border border-gray-100 shadow-sm relative overflow-hidden">
                {/* bg number */}
                <div className="absolute top-3 right-5 text-6xl font-black text-gray-100 select-none">{c.num}</div>
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white font-bold flex items-center justify-center text-sm mb-5">
                    {c.num}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{c.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── QC PROCESS ──────────────────────────────────────── */}
        <section className="py-8 md:py-14" data-aos="fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* LEFT */}
            <div data-aos="fade-right">
              <div className="section-divider-left" />
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">Our Quality Control Process</h2>
              <div className="space-y-5 text-gray-600 text-base sm:text-lg leading-relaxed">
                <p>At Shree Industries, our quality control process is engineered with a systematic and multi-stage approach to ensure every component meets the highest levels of accuracy, stability, and performance.</p>
                <p>Each finished component undergoes a thorough final inspection where dimensional accuracy, surface finish, and functional tolerances are validated.</p>
              </div>
            </div>

            {/* RIGHT steps */}
            <div data-aos="fade-left" className="space-y-3">
              {STAGES.map((stage, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 60} className="check-item">
                  <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 font-medium text-base">{stage}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SYSTEMS & DOCUMENTATION ─────────────────────────── */}
        <section className="py-8 md:py-14" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Systems & Documentation</h2>
            <p className="text-gray-500 mt-3">Structured processes backed by complete traceability</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                dt: "Systems",
                dd: "Every manufacturing process is supported by well-defined SOPs, inspection reports, calibration records, and fully traceable quality documentation to maintain control and accountability.",
              },
              {
                dt: "Documentation",
                dd: "We follow structured documentation workflows that ensure consistency, repeatability, and complete transparency across all stages of manufacturing operations.",
              },
            ].map((s, i) => (
              <div key={i} data-aos={i === 0 ? "fade-right" : "fade-left"} data-aos-delay={150 + i * 100}
                className="card-lift bg-white rounded-2xl p-7 border-l-4 border-red-500 border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">— {s.dt}</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{s.dd}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── SKILLED TEAM ────────────────────────────────────── */}
        <section className="py-8 md:py-14" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Skilled & Dedicated Quality Team</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-5">
            {[
              "Our quality team is trained to maintain strict industrial standards and ensure every part meets customer expectations. With expertise in CMM measurement, GD&T interpretation, and root-cause analysis, they act as the backbone of our quality system.",
              "Their commitment to accuracy, discipline, and documentation ensures flawless output every time.",
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <CheckCircle2 size={22} className="text-red-600 shrink-0 mt-0.5" />
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── CUSTOMER CONFIDENCE ─────────────────────────────── */}
        <section className="py-8 md:py-14" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Customer Confidence</h2>
            <p className="text-gray-500 mt-3">Trust built through consistency, quality, and performance</p>
          </div>
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border border-gray-100 shadow-sm" data-aos="zoom-in">
            <div className="flex items-start gap-4">
              <CheckCircle2 size={22} className="text-red-600 shrink-0 mt-1" />
              <p className="text-gray-600 text-base sm:text-xl leading-relaxed">
                We deliver components with consistency, reliability, and precision you can trust. Our strong quality systems enable
                long-term partnerships built on dependable performance, transparency, and customer satisfaction.
              </p>
            </div>
          </div>
        </section>

        {/* ─── KEY STRENGTHS ───────────────────────────────────── */}
        <section className="py-8 md:py-14 mb-8" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Key Strengths</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STRENGTHS.map((s, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 80}
                className="card-lift bg-white rounded-2xl p-7 text-center shadow-sm border border-gray-100 flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shadow-sm">
                  {s.icon}
                </div>
                <p className="text-gray-800 font-semibold text-sm sm:text-base leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}