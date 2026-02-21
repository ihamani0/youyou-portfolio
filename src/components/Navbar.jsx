import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import data from "../data/portfolio.json";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 py-4 md:px-16 transition-all duration-400 ${
        scrolled
          ? "bg-dark/85 backdrop-blur-lg border-b border-pink/15"
          : "bg-transparent"
      }`}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="font-playfair text-xl md:text-2xl text-pink font-bold tracking-wider"
      >
        ✦ {data.personal.name.split(" ")[0]} Design
      </motion.div>

      <div className="hidden md:flex gap-9">
        {data.navLinks.map((link) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            whileHover={{ color: "#FF6B9D", y: -2 }}
            className="text-white/75 text-sm font-medium tracking-wide transition-colors"
          >
            {link}
          </motion.a>
        ))}
      </div>

      <div className="md:hidden">
        {/* Mobile menu could be added here */}
        <span className="text-pink text-2xl">☰</span>
      </div>
    </motion.nav>
  );
}
