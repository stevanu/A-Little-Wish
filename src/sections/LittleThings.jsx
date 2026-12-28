import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Coffee,
  Ear,
  Heart,
  MoonStar,
  Smile,
  Sparkles,
  X,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { littleThings } from "../content";

const ICONS = { Smile, Ear, Coffee, MoonStar, Sparkles, Heart };

/**
 * SECTION 03 — IT'S THE LITTLE THINGS ABOUT YOU
 * Six editorial cards. Hover = soft glow. Click = opens the message.
 */
export default function LittleThings() {
  const [active, setActive] = useState(null); // item index or null
  const reduce = useReducedMotion();

  // close on Escape
  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const item = active !== null ? littleThings.items[active] : null;

  return (
    <section
      id="little"
      className="relative overflow-hidden bg-indigo px-5 py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 55% at 15% 0%, rgba(200,156,169,0.14) 0%, transparent 60%), radial-gradient(60% 50% at 90% 100%, rgba(216,189,145,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="Little things about you"
          title={littleThings.title}
          subtitle={littleThings.subtitle}
        />

        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.3em] text-ivory/42">
          {littleThings.hint}
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {littleThings.items.map((it, i) => {
            const Icon = ICONS[it.icon] || Sparkles;
            return (
              <motion.button
                key={it.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open: ${it.title}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 1,
                  delay: (i % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reduce ? {} : { y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-ivory/[0.09] bg-ivory/[0.035] p-7 text-left transition-colors duration-500 hover:border-rose/40 hover:bg-ivory/[0.06]"
              >
                <span className="absolute right-5 top-5 font-serif text-sm text-ivory/38">
                  {it.id}
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-rose/30 bg-rose/10 text-rose transition-colors duration-500 group-hover:bg-rose/20">
                  <Icon size={18} strokeWidth={1.4} />
                </span>

                <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-ivory sm:text-[1.6rem]">
                  {it.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-silver/68">
                  {it.text.length > 64 ? `${it.text.slice(0, 62)}…` : it.text}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-rose/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  open
                  <span aria-hidden="true">→</span>
                </span>

                {/* hover glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(200,156,169,0.28) 0%, transparent 70%)",
                  }}
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Message modal */}
      <AnimatePresence>
        {item && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/75 px-5 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-rose/25 bg-gradient-to-b from-[#242741] to-[#181c31] p-8 text-center shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] sm:p-10"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/10 text-ivory/50 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <X size={15} />
              </button>

              <span className="font-serif text-sm text-rose/70">{item.id}</span>
              <h3 className="mt-3 font-serif text-3xl font-normal text-ivory">
                {item.title}
              </h3>
              <div
                aria-hidden="true"
                className="mx-auto my-6 h-px w-10 bg-rose/40"
              />
              <p className="font-serif text-xl font-normal leading-relaxed text-ivory/85">
                {item.text}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
