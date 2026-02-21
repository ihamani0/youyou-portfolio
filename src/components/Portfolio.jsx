import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Blob from "./Blob";
import FadeIn from "./FadeIn";
import data from "../data/portfolio.json";

const floatAnim = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

export default function Portfolio() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 overflow-hidden bg-[#0d0511]"
    >
      <Blob className="w-[500px] h-[500px] bg-pink top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <FadeIn>
          <p className="text-mint font-dm-sans tracking-[0.4em] text-xs uppercase mb-3 text-center">
            Projects & Works
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mb-20 font-extrabold text-center">
            Portfolio
            <br />
            <span className="text-pink">Gallery ✦</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {data.projects.map((project, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setActive(active === i ? null : i)}
                className="relative overflow-hidden cursor-pointer transition-all duration-300 p-8 md:p-10 rounded-[32px] border bg-white/4"
                style={{
                  borderColor:
                    active === i
                      ? `var(--color-${project.color})`
                      : `color-mix(in srgb, var(--color-${project.color}) 20%, transparent)`,
                  backgroundColor:
                    active === i
                      ? "rgba(255, 255, 255, 0.08)"
                      : "rgba(255, 255, 255, 0.04)",
                  boxShadow:
                    active === i
                      ? `0 20px 60px color-mix(in srgb, var(--color-${project.color}) 15%, transparent)`
                      : "none",
                }}
              >
                {/* Decoration blob */}
                <div
                  className="absolute -top-5 -right-5 w-28 h-28 rounded-full opacity-10 blur-2xl"
                  style={{ backgroundColor: `var(--color-${project.color})` }}
                />

                <motion.div
                  animate={floatAnim.animate}
                  className="text-5xl md:text-6xl mb-6 block"
                >
                  {project.emoji}
                </motion.div>

                <span
                  className="font-dm-sans text-[10px] md:text-xs tracking-[0.3em] uppercase font-bold"
                  style={{ color: `var(--color-${project.color})` }}
                >
                  {project.category}
                </span>

                <h3 className="font-playfair text-xl md:text-2xl text-white mt-3 mb-4 font-bold">
                  {project.title}
                </h3>

                <AnimatePresence>
                  {active === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-white/55 font-dm-sans text-sm leading-relaxed mb-6"
                    >
                      {project.desc}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[10px] md:text-xs font-dm-sans font-semibold"
                      style={{
                        backgroundColor: `color-mix(in srgb, var(--color-${project.color}) 15%, transparent)`,
                        color: `var(--color-${project.color})`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 text-white/25 text-xs font-dm-sans flex items-center gap-1.5">
                  {active === i ? "▲ Less info" : "▼ More info"}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
