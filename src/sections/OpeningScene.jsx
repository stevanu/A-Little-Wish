import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import StarField from "../components/StarField";
import Moon from "../components/Moon";
import DustField from "../components/DustField";
import { opening } from "../content";

/**
 * SECTION 01 — THE BEGINNING
 *
 * A quiet night sky, a glowing moon, three lines appearing slowly, then a
 * cinematic transition when the visitor enters.
 *
 * The reveal is driven by a single monotonic `stage` counter rather than a
 * set of independent booleans, so every line can never be "skipped" by a
 * late timer. Stage 4 is the final beat (name + date + button) and is what
 * unlocks the CTA.
 */
const STAGE = {
  NIGHT: 0,
  LINE_ONE: 1,
  LINE_TWO: 2,
  LINE_THREE: 3,
  NAME: 4,
};

// Beats (ms) — each one nudges the stage forward by exactly one step.
const BEATS = [
  { at: 700, stage: STAGE.LINE_ONE },
  { at: 2900, stage: STAGE.LINE_TWO },
  { at: 5000, stage: STAGE.LINE_THREE },
  { at: 7100, stage: STAGE.NAME },
];

export default function OpeningScene() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(STAGE.NIGHT);
  const [entering, setEntering] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = BEATS.map(({ at, stage: next }) =>
      setTimeout(() => setStage(next), reduce ? Math.min(at, 400) : at),
    );
    return () => timers.current.forEach(clearTimeout);
  }, [reduce]);

  const enter = useCallback(() => {
    if (entering) return;
    setEntering(true);
    setTimeout(
      () => {
        document
          .getElementById("letter")
          ?.scrollIntoView({ behavior: "smooth" });
        setEntering(false);
      },
      reduce ? 50 : 1500,
    );
  }, [entering, reduce]);

  return (
    <section
      id="opening"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* deep night background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 95% at 50% 0%, #20223D 0%, #11172B 58%, #0c1120 100%)",
        }}
      />

      {/* stars — brighten while entering */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: entering ? 1 : 0.85 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <StarField count={90} />
      </motion.div>
      <DustField count={18} color="#D8BD91" />

      {/* moon — slowly approaches during the transition */}
      <motion.div
        className="absolute left-1/2 top-[11%] -translate-x-1/2"
        animate={
          entering ? { scale: 2.1, y: 70, opacity: 0.9 } : { scale: 1, y: 0 }
        }
        transition={{ duration: reduce ? 0.01 : 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Moon size={150} />
      </motion.div>

      {/* light particles burst on enter */}
      <AnimatePresence>
        {entering && (
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[11%] h-[40vmin] w-[40vmin] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(247,240,232,0.35) 0%, rgba(216,189,145,0.14) 35%, transparent 70%)",
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      {/* text */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: entering ? 0 : 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: reduce ? 0.01 : 0.7 }}
          className="mt-[30vh] flex flex-col items-center sm:mt-[26vh]"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: stage >= STAGE.LINE_ONE ? 1 : 0,
              y: stage >= STAGE.LINE_ONE ? 0 : 12,
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-xl italic text-silver/85 sm:text-2xl"
          >
            {opening.lines[0]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: stage >= STAGE.LINE_TWO ? 1 : 0,
              y: stage >= STAGE.LINE_TWO ? 0 : 12,
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-lg font-serif text-xl italic leading-relaxed text-silver/85 sm:text-2xl"
          >
            {opening.lines[1]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: stage >= STAGE.LINE_THREE ? 1 : 0,
              y: stage >= STAGE.LINE_THREE ? 0 : 12,
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-lg font-serif text-xl italic leading-relaxed text-silver/85 sm:text-2xl"
          >
            {opening.lines[2]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{
              opacity: stage >= STAGE.NAME ? 1 : 0,
              y: stage >= STAGE.NAME ? 0 : 18,
            }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-center"
          >
            <h1 className="font-serif text-5xl font-normal tracking-tight text-ivory sm:text-6xl md:text-7xl">
              {opening.name}
            </h1>
            <p className="mt-4 md:mt-10 text-[11px] uppercase tracking-[0.34em] text-lavender/70">
              {opening.date}
            </p>

            <div className="mt-10">
              <button
                type="button"
                onClick={enter}
                className="group inline-flex items-center gap-3 rounded-full border border-ivory/20 bg-ivory/[0.04] px-7 py-3.5 text-[11px] uppercase tracking-[0.26em] text-ivory/85 backdrop-blur-sm transition-all duration-500 hover:border-rose/60 hover:bg-rose/10 hover:text-ivory"
              >
                {opening.button}
                <ChevronDown
                  size={14}
                  className="transition-transform duration-500 group-hover:translate-y-0.5"
                />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= STAGE.NAME ? 1 : 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="absolute bottom-7 left-1/2 z-10 w-full -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.3em] text-ivory/42"
      >
        a little universe, just for you
      </motion.p>
    </section>
  );
}
