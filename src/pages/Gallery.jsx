import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const galleryImages = [
  "product4.JPG", "infra11.jpg", "Product4-1.JPG",
  "infra7.jpg", "Product2-1.jpg", "Product2-2.jpg",
  "product1.JPG", "Product1-1.png", "infra16.JPG",
  "infra14.JPG", "infra1.jpg", "Product4-2.png",
  "Product5-3.png", "infra12.jpg", "Product5-1.png", "infra24.JPG",
];

export default function Gallery() {
  useEffect(() => {
    AOS.init({ once: true, offset: 80, easing: "ease-out-cubic", duration: 700 });
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <div
        className="relative min-h-[45vh] sm:min-h-[52vh] md:min-h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('Gallery.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        <div className="relative z-10 text-center px-4" data-aos="fade-up">
          <span className="hero-badge">Our Work</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Manufacturing <span className="text-red-400">Gallery</span>
          </h1>
        </div>
      </div>

      {/* ─── GALLERY GRID ──────────────────────────────────────── */}
      <section className="bg-white py-14 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <div className="section-divider" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Work in Action</h2>
            <p className="text-gray-500 mt-3">A glimpse into our precision manufacturing capabilities</p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              auto-rows-[220px] sm:auto-rows-[240px] lg:auto-rows-[260px] gap-4"
          >
            {galleryImages.map((img, i) => {
              const isMid = i % 3 === 1;
              return (
                <div
                  key={i}
                  data-aos="fade-up"
                  data-aos-delay={(i % 6) * 80}
                  className={`relative rounded-2xl overflow-hidden shadow-md border border-gray-100 group
                    ${isMid ? "md:row-span-2" : ""}`}
                >
                  <img
                    src={`/${img}`}
                    alt={`Gallery ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-3 left-3 text-white text-xs font-semibold bg-red-600/90 px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    Precision Part {i + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
