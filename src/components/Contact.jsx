import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram, Send, Sparkles } from "lucide-react";
import Blob from "./Blob";
import FadeIn from "./FadeIn";
import data from "../data/portfolio.json";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Suggestion: Use EmailJS or Formspree
    // For EmailJS setup:
    // 1. npm install @emailjs/browser
    // 2. Use emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target, 'YOUR_PUBLIC_KEY')

    // Simulating API call
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden bg-dark"
    >
      <Blob className="w-[600px] h-[600px] bg-pink bottom-0 -right-[200px]" />
      <Blob className="w-[400px] h-[400px] bg-lavender top-0 -left-[100px]" />

      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center relative z-10">
        <FadeIn>
          <p className="text-pink font-dm-sans tracking-[0.4em] text-xs uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mb-6 font-extrabold leading-tight">
            Let's Create
            <br />
            <span className="text-rose">Something Beautiful ✦</span>
          </h2>
          <p className="text-white/50 font-dm-sans text-base md:text-lg leading-relaxed mb-16 max-w-xl mx-auto">
            Looking for a precision dental CAD designer? I'd love to bring your
            restorations to life with artistry and technical excellence.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="glass rounded-[40px] p-8 md:p-12 relative overflow-hidden">
            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-dm-sans focus:outline-none focus:border-pink/50 focus:ring-4 focus:ring-pink/10 transition-all"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-dm-sans focus:outline-none focus:border-pink/50 focus:ring-4 focus:ring-pink/10 transition-all"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Lab / Clinic Name (Optional)"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-dm-sans focus:outline-none focus:border-pink/50 focus:ring-4 focus:ring-pink/10 transition-all"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-dm-sans focus:outline-none focus:border-pink/50 focus:ring-4 focus:ring-pink/10 transition-all resize-none"
                />

                <motion.button
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 20px 60px rgba(255,107,157,0.4)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="w-full py-5 rounded-full bg-linear-to-r from-pink to-lavender text-white font-dm-sans font-bold text-lg flex items-center justify-center gap-3 shadow-xl transition-all disabled:opacity-50"
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message <Send size={20} />
                    </>
                  )}
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-10"
              >
                <div className="w-20 h-20 bg-pink/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="text-pink" size={40} />
                </div>
                <h3 className="font-playfair text-3xl text-white mb-4 font-bold">
                  Message Sent!
                </h3>
                <p className="text-white/55 font-dm-sans">
                  Thanks for reaching out! I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 text-pink font-dm-sans font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="flex flex-wrap justify-center gap-10 md:gap-16 mt-16">
            <a
              href={`mailto:${data.contact.email}`}
              className="group flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-pink/20 transition-colors">
                <Mail
                  className="text-white/40 group-hover:text-pink transition-colors"
                  size={24}
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
                Email
              </span>
              <span className="text-sm text-white/60">
                {data.contact.email}
              </span>
            </a>

            <a
              href={`https://linkedin.com${data.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-pink/20 transition-colors">
                <Linkedin
                  className="text-white/40 group-hover:text-pink transition-colors"
                  size={24}
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
                LinkedIn
              </span>
              <span className="text-sm text-white/60">
                {data.contact.linkedin.split("/").pop()}
              </span>
            </a>

            <a
              href={`https://instagram.com/${data.contact.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-pink/20 transition-colors">
                <Instagram
                  className="text-white/40 group-hover:text-pink transition-colors"
                  size={24}
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
                Instagram
              </span>
              <span className="text-sm text-white/60">
                {data.contact.instagram}
              </span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
