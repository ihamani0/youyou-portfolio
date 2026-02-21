import { motion } from "framer-motion";
import Blob from "./Blob";
import FadeIn from "./FadeIn";
import data from "../data/portfolio.json";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 overflow-hidden bg-dark"
    >
      <Blob className="w-[500px] h-[500px] bg-coral -bottom-[100px] -right-[100px]" />

      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <FadeIn>
          <p className="text-pink font-dm-sans tracking-[0.4em] text-xs uppercase mb-3">
            Work History
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mb-20 font-extrabold">
            Professional
            <br />
            <span className="text-rose">Experience ✦</span>
          </h2>
        </FadeIn>

        <div className="grid gap-6">
          {data.experience.map((exp, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <motion.div
                whileHover={{
                  y: -6,
                  boxShadow: "0 30px 80px rgba(255,107,157,0.12)",
                }}
                className="glass rounded-3xl p-8 md:p-10 transition-shadow"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                  <div>
                    <h3 className="font-playfair text-xl md:text-2xl text-white mb-1.5 font-bold">
                      {exp.role}
                    </h3>
                    <p className="text-pink font-dm-sans font-semibold text-sm md:text-base">
                      {exp.company}
                    </p>
                  </div>
                  <div className="md:text-right">
                    <span className="inline-block bg-pink/20 text-rose px-4 py-1.5 rounded-full text-xs font-dm-sans font-bold mb-2 lowercase">
                      {exp.period}
                    </span>
                    <p className="text-white/40 text-[11px] md:text-xs font-dm-sans uppercase tracking-widest">
                      {exp.type}
                    </p>
                  </div>
                </div>

                <p className="text-white/55 font-dm-sans text-sm md:text-base leading-relaxed mb-6">
                  {exp.desc}
                </p>

                <div className="flex flex-wrap gap-2 md:gap-3">
                  {exp.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="bg-pink/10 border border-lavender/30 text-lavender px-3 py-1 rounded-full text-xs font-dm-sans font-semibold"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
