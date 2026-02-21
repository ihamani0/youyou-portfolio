import { motion } from "framer-motion";

export default function Blob({ style, className }) {
  return (
    <motion.div
      animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className={`blob ${className}`}
      style={style}
    />
  );
}
