import { motion, useScroll, useTransform } from "framer-motion";
import Blob from "./Blob";
import data from "../data/portfolio.json";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark"
    >
      {/* Blobs */}
      <Blob className="w-[600px] h-[600px] bg-pink -top-[100px] -right-[100px]" />
      <Blob className="w-[400px] h-[400px] bg-lavender -bottom-[50px] -left-[80px]" />
      <Blob className="w-[300px] h-[300px] bg-coral top-[40%] left-[20%]" />

      {/* Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,107,157,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,107,157,0.04)_1px,transparent_1px)] bg-size-[60px_60px]" />

      <motion.div
        style={{ y, opacity }}
        className="text-center relative z-10 px-4"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            type: "spring",
            bounce: 0.3,
          }}
          className="mb-8"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-linear-to-br from-pink to-lavender flex items-center justify-center text-5xl md:text-6xl shadow-[0_0_60px_rgba(255,107,157,0.4)]">
            {data.personal.avatar}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-pink font-dm-sans tracking-[0.4em] text-xs md:text-sm uppercase mb-4 font-medium"
        >
          {data.personal.role}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-playfair text-5xl md:text-7xl lg:text-9xl font-extrabold leading-[1.05] mb-6 bg-linear-to-br from-white via-rose to-lavender bg-clip-text text-transparent"
        >
          {data.personal.name.split(" ")[0]}
          <br />
          {data.personal.name.split(" ").slice(1).join(" ")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="text-white/55 font-dm-sans text-base md:text-lg max-w-lg mx-auto mb-12 leading-relaxed"
        >
          {data.personal.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <motion.a
            href="#portfolio"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 60px rgba(255,107,157,0.4)",
            }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-full bg-linear-to-r from-pink to-coral text-white font-dm-sans font-bold text-sm tracking-wide shadow-lg"
          >
            View My Work ✦
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, background: "rgba(255,107,157,0.12)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-full border-2 border-pink/40 text-pink font-dm-sans font-semibold text-sm transition-colors"
          >
            Let's Collaborate
          </motion.a>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mt-20 text-white/25 text-2xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
