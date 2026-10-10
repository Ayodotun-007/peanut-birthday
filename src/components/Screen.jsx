import { motion } from "framer-motion";

// Wraps every screen so they all slide/fade in and out the same way.
export default function Screen({ children, className = "" }) {
  return (
    <motion.section
      className={`screen ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      {children}
    </motion.section>
  );
}
