import { motion } from "framer-motion";

/**
 * Frosted glass card used for floating messages.
 */
export default function GlassPanel({ children, className = "", ...props }) {
  return (
    <motion.div
      className={`rounded-2xl border border-ivory/12 bg-midnight/60 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
