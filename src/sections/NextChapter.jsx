import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import StarField from "../components/StarField";
import DustField from "../components/DustField";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import { nextChapter } from "../content";

/**
 * SECTION 08 — A WISH FOR YOUR NEXT CHAPTER
 * Night sky slowly warms into a sunrise while each wish appears,
 * one at a time.
 */
export default function NextChapter() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // sky gradient warms up as the section is scrolled through
  const skyOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0, 0.85, 1]);
  const sunY = useTransform(scrollYProgress, [0.3, 1], ["38%", "24%"]);
  const sunScale = useTransform(scrollYProgress, [0.3, 1], [0.6, 1]);

  return (
    <section
      ref={ref}
      id="next"
      className="relative min-h-[100svh] overflow-hidden px-5 py-32"
    >
      {/* night base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #11172B 0%, #1a1f3a 45%, #2a2a48 100%)",
        }}
      />
      <StarField count={80} />

      {/* sunrise layer — fades in with scroll */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: reduce ? 0.6 : skyOpacity,
          background:
            "linear-gradient(180deg, rgba(32,34,61,0) 0%, #3a3350 38%, #6b4a5a 62%, #b07a6a 82%, #d8a27e 100%)",
        }}
      />

      {/* sun glow rising from the horizon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full"
        style={{
          top: reduce ? "30%" : sunY,
          scale: reduce ? 1 : sunScale,
          background:
            "radial-gradient(circle, rgba(255,236,200,0.85) 0%, rgba(240,196,150,0.4) 28%, rgba(200,156,169,0.12) 55%, transparent 72%)",
          filter: "blur(12px)",
        }}
      />
      <DustField count={18} color="#F2D9A8" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal>
          <SectionLabel>A wish for your next chapter</SectionLabel>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 font-serif text-2xl font-normal italic text-ivory/75 sm:text-3xl">
            {nextChapter.intro}
          </p>
        </Reveal>

        <ul className="mt-14 space-y-9">
          {nextChapter.lines.map((line, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                duration: 1.4,
                delay: reduce ? 0 : 0.2 + i * 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto max-w-2xl font-serif text-[1.35rem] font-normal leading-[1.55] text-ivory/90 sm:text-2xl md:text-[1.7rem]"
            >
              {line}
            </motion.li>
          ))}
        </ul>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-16 h-px w-14 bg-ivory/30" />
        </Reveal>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 font-serif text-3xl font-normal tracking-tight text-ivory sm:text-4xl md:text-5xl"
        >
          {nextChapter.closing}
        </motion.p>
      </div>
    </section>
  );
}
