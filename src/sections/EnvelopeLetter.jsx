import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, X } from "lucide-react";
import DustField from "../components/DustField";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import { letter } from "../content";

/**
 * SECTION 02 — A LETTER FOR YOU
 * An ivory envelope with a dusty-rose wax seal. Click to break the seal,
 * open the flap in 3D, pull the letter out, then reveal the text.
 */
export default function EnvelopeLetter() {
  const reduce = useReducedMotion();
  // 0 closed · 1 seal breaks · 2 flap opens · 3 letter slides out · 4 reading
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);

  const openLetter = () => {
    if (step > 0) return;
    if (reduce) {
      setStep(4);
      setOpen(true);
      return;
    }
    setStep(1);
    setTimeout(() => setStep(2), 420);
    setTimeout(() => setStep(3), 1100);
    setTimeout(() => setOpen(true), 1750);
  };

  const reset = () => {
    setOpen(false);
    setStep(0);
  };

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-ivory px-5 py-28 text-midnight md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(232,199,205,0.7) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-10 h-80 w-80 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(216,189,145,0.45) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <Reveal>
          <SectionLabel light>A letter for you</SectionLabel>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-7 max-w-md font-serif text-2xl font-normal italic leading-snug text-midnight/75 sm:text-[1.7rem]">
            {letter.prompt}
          </p>
        </Reveal>

        {/* Envelope */}
        <div className="relative mt-14 w-full max-w-md" style={{ perspective: 1200 }}>
          <motion.button
            type="button"
            onClick={openLetter}
            aria-label="Open the letter"
            className="relative mx-auto block w-full cursor-pointer"
            style={{ aspectRatio: "4 / 2.7", perspective: 1200 }}
            whileHover={step === 0 ? { y: -6 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* soft shadow under envelope */}
            <span
              aria-hidden="true"
              className="absolute inset-x-8 -bottom-4 h-8 rounded-full bg-midnight/20 blur-2xl"
            />

            {/* envelope body */}
            <div className="absolute inset-0 overflow-hidden rounded-[10px] bg-gradient-to-br from-[#F7F0E8] to-[#EADFD2] shadow-[0_30px_70px_-30px_rgba(17,23,43,0.55)] ring-1 ring-midnight/10">
              {/* letter peeking (slides up when step >= 3) */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-x-5 bottom-4 top-5 rounded-sm bg-white/90 shadow-inner ring-1 ring-midnight/5"
                initial={{ y: 0, opacity: 0 }}
                animate={{
                  y: step >= 3 ? -34 : 0,
                  opacity: step >= 3 ? 1 : 0,
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* bottom fold lines */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/2"
                style={{
                  clipPath: "polygon(0 100%, 50% 0%, 100% 100%)",
                  background: "linear-gradient(180deg, #EFE6DA, #E4D8C8)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-40"
                style={{
                  background:
                    "linear-gradient(135deg, transparent 49.6%, rgba(17,23,43,0.08) 50%, transparent 50.4%), linear-gradient(-135deg, transparent 49.6%, rgba(17,23,43,0.08) 50%, transparent 50.4%)",
                }}
              />
            </div>

            {/* top flap — rotates open in 3D */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 origin-top"
              style={{
                height: "58%",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                zIndex: step >= 2 ? 1 : 5,
              }}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: step >= 2 ? -178 : 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="absolute inset-0 rounded-t-[10px]"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background: "linear-gradient(180deg, #FAF4EC, #EEE3D5)",
                  boxShadow: "inset 0 -2px 6px rgba(17,23,43,0.08)",
                }}
              />
            </motion.div>

            {/* wax seal — breaks & disappears */}
            <AnimatePresence>
              {step < 1 && (
                <motion.span
                  className="absolute left-1/2 top-[54%] z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #D9AEB9 0%, #C89CA9 45%, #A87C8A 100%)",
                    boxShadow:
                      "0 6px 16px rgba(17,23,43,0.25), inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(120,80,95,0.4)",
                  }}
                  exit={{ scale: 1.5, opacity: 0, rotate: 18, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  <span className="font-serif text-2xl italic text-ivory/90">N</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {step === 0 && (
            <p className="mt-8 text-center text-[10px] uppercase tracking-[0.3em] text-midnight/40">
              {letter.hint}
            </p>
          )}
        </div>
      </div>

      {/* Full letter view */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-midnight/70 px-4 py-10 backdrop-blur-md sm:px-6 sm:py-16"
            role="dialog"
            aria-modal="true"
            aria-label="A letter for Novita"
            onClick={(e) => {
              if (e.target === e.currentTarget) reset();
            }}
          >
            <motion.article
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="paper relative my-auto w-full max-w-2xl overflow-hidden rounded-md px-7 py-12 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] sm:px-14 sm:py-16 md:px-20"
            >
              <button
                type="button"
                onClick={reset}
                aria-label="Close the letter"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-midnight/10 bg-white/50 text-midnight/50 transition-colors hover:bg-white hover:text-midnight"
              >
                <X size={15} />
              </button>

              <div className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-midnight/[0.06]" />

              <p className="font-serif text-2xl italic text-midnight/75 sm:text-3xl">
                {letter.opening}
              </p>

              <div className="mt-8 space-y-6">
                {letter.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.35 + i * 0.28 }}
                    className="font-serif text-[1.1rem] leading-[1.95] text-midnight/80 sm:text-[1.2rem]"
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + letter.paragraphs.length * 0.28, duration: 1 }}
                className="mt-14 flex flex-col items-end"
              >
                <p className="font-serif text-base italic text-midnight/60">
                  {letter.closing}
                </p>
                <span className="mt-1 font-hand text-4xl leading-none text-rose">
                  {letter.signature}
                </span>
              </motion.div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
