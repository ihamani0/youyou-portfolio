import { motion } from "framer-motion";
import Blob from "./Blob";
import FadeIn from "./FadeIn";
import data from "../data/portfolio.json";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative py-24 md:py-32 overflow-hidden bg-[#0f0610]"
    >
      <Blob className="w-[400px] h-[400px] bg-lavender top-0 -left-[100px]" />

      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <FadeIn>
          <p className="text-lavender font-dm-sans tracking-[0.4em] text-xs uppercase mb-3">
            Education & Certifications
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mb-20 font-extrabold">
            My Learning
            <br />
            <span className="text-pink">Journey ✦</span>
          </h2>
        </FadeIn>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-linear-to-b from-pink to-lavender opacity-30" />

          {data.journey.map((item, i) => (
            <FadeIn key={i} delay={i * 0.15} direction="left">
              <motion.div
                whileHover={{ x: 8 }}
                className="flex gap-8 md:gap-10 mb-16 last:mb-0 relative"
              >
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full shrink-0 bg-linear-to-br from-pink/20 to-lavender/20 border-2 border-pink/30 flex items-center justify-center text-2xl md:text-3xl"
                  >
                    {item.icon}
                  </motion.div>
                </div>

                <div className="pt-2">
                  <span className="text-pink font-dm-sans text-xs md:text-sm font-bold tracking-widest">
                    {item.year}
                  </span>
                  <h3 className="font-playfair text-xl md:text-2xl text-white mt-2 mb-1 font-bold">
                    {item.title}
                  </h3>
                  <p className="text-lavender font-dm-sans text-xs md:text-sm mb-3 font-medium">
                    {item.place}
                  </p>
                  <p className="text-white/50 font-dm-sans text-sm md:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
