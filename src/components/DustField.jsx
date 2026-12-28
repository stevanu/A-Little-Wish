import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Slow floating dust / light particles.
 */
export default function DustField({
  count = 22,
  className = "",
  color = "#D8BD91",
  area = "inset-0",
}) {
  const reduce = useReducedMotion();

  const particles = useMemo(() => {
    let seed = 99;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    return Array.from({ length: count }, () => ({
      left: `${rand() * 100}%`,
      top: `${rand() * 100}%`,
      size: 1.5 + rand() * 3,
      opacity: 0.15 + rand() * 0.45,
      drift: 20 + rand() * 50,
      duration: 9 + rand() * 12,
      delay: rand() * 8,
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-hidden ${area} ${className}`}
    >
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: color,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${color}`,
          }}
          animate={
            reduce
              ? {}
              : {
                  y: [0, -p.drift, 0],
                  x: [0, p.drift * 0.3, 0],
                  opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
