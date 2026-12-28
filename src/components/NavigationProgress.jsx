import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { chapters } from "../content";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrollProgress } from "../hooks/useScrollProgress";

const ids = chapters.map((c) => c.id);

export default function NavigationProgress() {
  const active = useActiveSection(ids);
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);

  const activeIndex = ids.indexOf(active);

  return (
    <>
      {/* Top hairline progress */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-rose via-champagne to-blush"
        style={{ scaleX: progress }}
      />

      {/* Minimal top bar */}
      <header className="fixed inset-x-0 top-0 z-50">
        {/* soft scrim so content never collides with the bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight/85 via-midnight/45 to-transparent"
        />
        <div className="relative flex items-center justify-between px-5 py-4 md:px-10">
          <a
            href="#opening"
            className="font-serif text-[13px] tracking-[0.28em] text-ivory/80 transition-colors hover:text-ivory"
          >
            A LITTLE UNIVERSE
          </a>

          <div className="flex items-center gap-3">
            {/* Chapter dots — desktop */}
            <nav
              aria-label="Chapters"
              className="hidden items-center gap-2 rounded-full border border-ivory/10 bg-midnight/40 px-4 py-2 backdrop-blur-md md:flex"
            >
              {chapters.map((c, i) => {
                const isActive = active === c.id;
                return (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    aria-label={`${i + 1}. ${c.label}`}
                    title={`${i + 1}. ${c.label}`}
                    className="group relative flex h-2.5 w-2.5 items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all duration-500 ${
                        isActive
                          ? "h-2.5 w-2.5 bg-rose shadow-[0_0_10px_rgba(200,156,169,0.8)]"
                          : "h-1.5 w-1.5 bg-ivory/25 group-hover:bg-ivory/60"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close chapters" : "Open chapters"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/10 bg-midnight/40 text-ivory/80 backdrop-blur-md md:hidden"
            >
              {open ? <X size={16} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Chapter counter — small, bottom-left (desktop only) */}
      <div className="pointer-events-none fixed bottom-6 left-8 z-40 hidden select-none items-center gap-3 lg:flex">
        <span className="font-serif text-sm text-ivory/70">
          {String(Math.max(0, activeIndex) + 1).padStart(2, "0")}
        </span>
        <span className="h-px w-6 bg-ivory/20" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/45">
          {chapters[Math.max(0, activeIndex)]?.label}
        </span>
      </div>

      {/* Mobile chapter sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-midnight/95 px-8 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col">
              {chapters.map((c, i) => (
                <motion.a
                  key={c.id}
                  href={`#${c.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.035, duration: 0.45 }}
                  className={`flex items-baseline gap-4 border-b border-ivory/5 py-3 font-serif text-2xl transition-colors ${
                    active === c.id ? "text-ivory" : "text-ivory/45"
                  }`}
                >
                  <span className="font-sans text-[10px] tracking-[0.25em] text-rose/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
