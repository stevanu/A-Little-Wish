import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import StarField from "../components/StarField";
import Moon from "../components/Moon";
import Petals from "../components/Petals";
import DustField from "../components/DustField";
import Reveal from "../components/Reveal";
import { finalLetter } from "../content";

/**
 * SECTION 09 — BEFORE YOU GO
 * The emotional climax: night sky, bright stars, rose petals,
 * the final lines, then the big "HAPPY BIRTHDAY, NOVITA".
 */
export default function FinalLetter() {
  const restart = () => {
    document.getElementById("opening")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="final"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-28"
    >
      {/* night sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 100%, #20223D 0%, #11172B 55%, #0a0f1d 100%)",
        }}
      />
      <StarField count={140} />
      <DustField count={20} color="#D8BD91" />
      <Petals count={14} />

      {/* moon, top right */}
      <motion.div
        className="pointer-events-none absolute right-[6%] top-[10%] hidden opacity-90 sm:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <Moon size={110} halo={false} />
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal>
          <p className="font-serif text-2xl font-normal italic text-silver/80 sm:text-3xl">
            {finalLetter.title}
          </p>
        </Reveal>

        <div className="mt-12 space-y-8">
          {finalLetter.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.15 + i * 0.22} y={20} duration={1.4}>
              <p className="mx-auto max-w-xl font-serif text-xl font-normal leading-[1.6] text-ivory/85 sm:text-2xl">
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        {/* pause, then the last line */}
        <Reveal delay={0.35} duration={1.6}>
          <p className="mt-16 max-w-2xl font-serif text-2xl font-normal italic leading-relaxed text-champagne sm:text-3xl">
            {finalLetter.lastLine}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-16 h-px w-14 bg-lavender/30" />
        </Reveal>

        {/* HAPPY BIRTHDAY */}
        <motion.h1
          initial={{ opacity: 0, y: 26, letterSpacing: "0.14em" }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: "0.05em" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 font-serif text-[2.1rem] font-normal leading-[1.08] tracking-tight text-ivory sm:text-5xl md:text-6xl"
        >
          {finalLetter.heading}
        </motion.h1>

        <Reveal delay={0.3}>
          <p className="mt-6 text-[11px] uppercase tracking-[0.34em] text-lavender/65">
            {finalLetter.date}
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="mt-10 font-hand text-4xl text-blush/85 sm:text-5xl">
            {finalLetter.signoff}
          </p>
        </Reveal>

        <Reveal delay={0.5}>
          <button
            type="button"
            onClick={restart}
            className="group mt-16 inline-flex items-center gap-2.5 rounded-full border border-ivory/15 bg-ivory/[0.03] px-7 py-3.5 text-[10px] uppercase tracking-[0.28em] text-ivory/60 backdrop-blur-sm transition-all duration-500 hover:border-rose/50 hover:text-ivory"
          >
            <RotateCcw
              size={13}
              className="transition-transform duration-500 group-hover:-rotate-45"
            />
            {finalLetter.button}
          </button>
        </Reveal>

        <Reveal delay={0.5}>
          <p className="mt-14 text-[10px] uppercase tracking-[0.3em] text-ivory/20">
            a little universe, just for you
          </p>
        </Reveal>
      </div>
    </section>
  );
}
