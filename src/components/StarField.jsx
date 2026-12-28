import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Sparse, deterministic star field. Fades in gently, twinkles slowly.
 */
export default function StarField({
  count = 70,
  className = "",
  color = "#F7F0E8",
  twinkle = true,
}) {
  const reduce = useReducedMotion();

  const stars = useMemo(() => {
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    return Array.from({ length: count }, () => ({
      top: `${rand() * 100}%`,
      left: `${rand() * 100}%`,
      size: rand() > 0.88 ? 2.6 : rand() > 0.55 ? 1.6 : 1,
      opacity: 0.2 + rand() * 0.6,
      duration: 3.5 + rand() * 5.5,
      delay: rand() * 6,
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((s, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            background: color,
            opacity: s.opacity,
            boxShadow: s.size > 2 ? `0 0 6px ${color}` : undefined,
          }}
          animate={
            twinkle && !reduce
              ? { opacity: [s.opacity * 0.3, s.opacity, s.opacity * 0.3] }
              : {}
          }
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
