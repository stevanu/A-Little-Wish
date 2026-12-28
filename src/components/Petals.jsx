import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Gentle falling rose petals (only for the closing scene).
 */
export default function Petals({ count = 14, className = "" }) {
  const reduce = useReducedMotion();

  const petals = useMemo(() => {
    let seed = 7;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    return Array.from({ length: count }, () => ({
      left: `${rand() * 100}%`,
      delay: rand() * 10,
      duration: 14 + rand() * 12,
      size: 8 + rand() * 10,
      drift: (rand() - 0.5) * 160,
      rotate: rand() * 360,
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {petals.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{
            left: p.left,
            top: "-6%",
            width: p.size,
            height: p.size * 0.72,
            borderRadius: "0 100% 0 100%",
            background:
              "linear-gradient(135deg, #E8C7CD 0%, #C89CA9 70%, #A87C8A 100%)",
            opacity: 0.55,
          }}
          animate={
            reduce
              ? {}
              : {
                  y: ["-6vh", "112vh"],
                  x: [0, p.drift, -p.drift * 0.4, 0],
                  rotate: [p.rotate, p.rotate + 240],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
