import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToHero() {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrollTop / docHeight) * 100);
      setShow(scrollTop > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      style={{
        background: `conic-gradient(#dc2626 ${progress}%, rgba(220,38,38,0.15) ${progress}%)`,
      }}
      className={`fixed bottom-20 right-5 z-[9998] w-12 h-12 rounded-full cursor-pointer
        flex items-center justify-center transition-all duration-300
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <span className="w-9 h-9 rounded-full bg-white text-red-600 flex items-center justify-center shadow-md hover:bg-red-600 hover:text-white transition">
        <ArrowUp size={16} />
      </span>
    </button>
  );
}
