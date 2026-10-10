import { motion } from "framer-motion";

export default function Button({ children, className = "", ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className={`btn ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
