import { motion, useReducedMotion } from "framer-motion";

/**
 * A soft glowing moon with a gentle halo.
 */
export default function Moon({ size = 200, className = "", halo = true }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {halo && (
        <motion.div
          className="absolute rounded-full"
          style={{
            inset: -size * 0.7,
            background:
              "radial-gradient(circle, rgba(247,240,232,0.22) 0%, rgba(216,189,145,0.10) 35%, transparent 68%)",
            filter: "blur(10px)",
          }}
          animate={
            reduce ? {} : { opacity: [0.7, 1, 0.7], scale: [1, 1.05, 1] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.div
        className="relative rounded-full"
        style={{
          width: size,
          height: size,
          background:
            "radial-gradient(circle at 38% 32%, #FFFBF2 0%, #F3EAD8 32%, #DCCFB8 62%, #B9A98F 100%)",
          boxShadow:
            "inset -14px -10px 30px rgba(120,105,80,0.35), 0 0 60px rgba(247,240,232,0.28)",
        }}
        animate={reduce ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* subtle craters */}
        <div
          className="absolute rounded-full opacity-25"
          style={{ width: size * 0.18, height: size * 0.18, left: "22%", top: "50%", background: "#A99A80", filter: "blur(2px)" }}
        />
        <div
          className="absolute rounded-full opacity-20"
          style={{ width: size * 0.1, height: size * 0.1, left: "55%", top: "26%", background: "#A99A80", filter: "blur(2px)" }}
        />
        <div
          className="absolute rounded-full opacity-15"
          style={{ width: size * 0.13, height: size * 0.13, left: "60%", top: "62%", background: "#A99A80", filter: "blur(2px)" }}
        />
      </motion.div>
    </div>
  );
}
