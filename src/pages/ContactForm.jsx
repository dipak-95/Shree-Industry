import emailjs from "@emailjs/browser";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { MapPin, Phone, Mail, Send, User, AtSign, MessageSquare, PhoneCall } from "lucide-react";

export default function ContactForm() {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out", once: true, offset: 60 });
  }, []);

  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [number,  setNumber]  = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(number)) {
      toast.error("Phone number must be exactly 10 digits!", { position: "top-right", autoClose: 2000 });
      return;
    }

    setLoading(true);
    emailjs
      .send(
        "service_wwch9r6",
        "template_95zuvyz",
        { from_name: name, from_email: email, from_number: number, message, to_email: "shreeindustries479@gmail.com", to_name: "Vivek Devaliya" },
        "znF3bh2AKQD6MZ8Os"
      )
      .then(() => {
        toast.success("Message sent successfully 🎉", { position: "top-right", autoClose: 3000 });
        setName(""); setEmail(""); setNumber(""); setMessage("");
      })
      .catch(() => {
        toast.error("Failed to send message ❌", { position: "top-right", autoClose: 2000 });
      })
      .finally(() => setLoading(false));
  };

  return (
    <div id="contact" className="overflow-x-hidden">
      <ToastContainer theme="light" />

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <div
        className="relative min-h-[45vh] sm:min-h-[52vh] md:min-h-[60vh] bg-cover bg-center flex items-center justify-center"
      >
        <img src="/contact2.jpg" alt="Contact Us" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        <div className="relative z-10 text-center px-4" data-aos="fade-up">
          <span className="hero-badge">We'd Love To Hear From You</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Contact <span className="text-red-400">Us</span>
          </h1>
        </div>
      </div>

      {/* ─── MAIN CONTENT ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* LEFT PANEL */}
          <div data-aos="fade-right" className="lg:col-span-2 space-y-6">
            <div>
              <div className="section-divider-left" />
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Get In Touch</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Whether you need CNC machining, custom engineering solutions, or support for industrial projects —
              we ensure quick communication and professional assistance.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Contact us for inquiries, quotations, collaboration, or technical advice tailored to your project.
            </p>

            <div className="space-y-4 pt-2">
              {[
                { icon: <MapPin size={20} />,   text: "Rajkot, Gujarat, India" },
                { icon: <PhoneCall size={20} />, text: "+91 97375 48285" },
                { icon: <Mail size={20} />,      text: "info@shreeindustries.com" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-gray-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT FORM */}
          <form
            data-aos="fade-left"
            onSubmit={sendEmail}
            className="lg:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-xl p-8 md:p-10 space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900">Send Us a Message</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="Full Name"      icon={<User size={16}/>}     value={name}   onChange={e => setName(e.target.value)}   type="text"  placeholder="Your name" />
              <FormField label="Email Address"  icon={<AtSign size={16}/>}   value={email}  onChange={e => setEmail(e.target.value)}  type="email" placeholder="you@email.com" />
            </div>

            <FormField
              label="Phone Number" icon={<Phone size={16}/>}
              value={number}
              onChange={e => setNumber(e.target.value.replace(/\D/g, ""))}
              type="tel" maxLength="10" placeholder="10-digit mobile number"
            />

            {/* message */}
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
                <MessageSquare size={14} className="text-red-500" /> Message
              </label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows="5"
                placeholder="Describe your CNC requirement..."
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-400 transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn-primary w-full justify-center rounded-xl py-3.5 text-base ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? "Sending…" : <><Send size={18} /> Send Message</>}
            </button>
          </form>

        </div>
      </section>
    </div>
  );
}

/* ── Reusable input field ───────────────────────────────────── */
const FormField = ({ label, icon, value, onChange, type, maxLength, placeholder }) => (
  <div>
    <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
      <span className="text-red-500">{icon}</span> {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      maxLength={maxLength}
      placeholder={placeholder}
      required
      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 text-sm placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-400 transition"
    />
  </div>
);
