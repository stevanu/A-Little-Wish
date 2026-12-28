import { motion } from "framer-motion";

/**
 * Gentle fade + slide-up reveal on scroll.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  duration = 1.1,
  className = "",
  as = "div",
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
