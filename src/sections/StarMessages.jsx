import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import StarField from "../components/StarField";
import DustField from "../components/DustField";
import SectionHeading from "../components/SectionHeading";
import GlassPanel from "../components/GlassPanel";
import { stars } from "../content";

/**
 * Star positions in a 0..1000 x 0..600 coordinate space so the
 * constellation lines and the dots always line up.
 */
const POSITIONS = [
  { x: 150, y: 120 },
  { x: 360, y: 300 },
  { x: 585, y: 120 },
  { x: 830, y: 270 },
  { x: 670, y: 480 },
  { x: 380, y: 470 },
  { x: 180, y: 400 },
];

const VIEW_W = 1000;
const VIEW_H = 600;

/**
 * SECTION 05 — TOUCH THE STARS
 * Click each star: it lights up, a constellation line connects to the
 * previous one, and a glass panel shows its message.
 */
export default function StarMessages() {
  const reduce = useReducedMotion();
  const [found, setFound] = useState([]); // array of star ids in click order
  const [active, setActive] = useState(null);
  const panelRef = useRef(null);

  const total = stars.items.length;
  const allFound = found.length === total;

  const foundOrder = useMemo(
    () =>
      found
        .map((id) => stars.items.findIndex((s) => s.id === id))
        .map((i) => POSITIONS[i]),
    [found]
  );

  const toggleStar = (id) => {
    setActive(id);
    setFound((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const activeStar = active ? stars.items.find((s) => s.id === active) : null;

  return (
    <section
      id="stars"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-midnight px-5 py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 70% at 50% 10%, #1b2140 0%, #11172B 55%, #0b1020 100%)",
        }}
      />
      <StarField count={110} />
      <DustField count={14} color="#D8BD91" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <SectionHeading
          label="Touch the stars"
          title={stars.title}
          subtitle={stars.subtitle}
        />
        <p className="mt-5 text-center text-[10px] uppercase tracking-[0.3em] text-ivory/42">
          {stars.hint} · {found.length}/{total}
        </p>

        {/* Sky map */}
        <div className="relative mt-10 w-full">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            {/* constellation lines between found stars, in the order they were found */}
            {foundOrder.slice(1).map((p, i) => {
              const prev = foundOrder[i];
              return (
                <motion.line
                  key={`${i}-${p.x}-${p.y}`}
                  x1={prev.x}
                  y1={prev.y}
                  x2={p.x}
                  y2={p.y}
                  stroke="#D8BD91"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                  strokeDasharray="4 6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 1.1, ease: "easeOut" }}
                />
              );
            })}
            {/* closing line when everything is found */}
            {allFound && (
              <motion.line
                x1={foundOrder[foundOrder.length - 1].x}
                y1={foundOrder[foundOrder.length - 1].y}
                x2={foundOrder[0].x}
                y2={foundOrder[0].y}
                stroke="#D8BD91"
                strokeWidth="1"
                strokeOpacity="0.55"
                strokeDasharray="4 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reduce ? 0 : 1.4, ease: "easeOut" }}
              />
            )}
          </svg>

          {/* clickable stars (HTML on top of SVG, percentage positioned) */}
          {stars.items.map((s, i) => {
            const p = POSITIONS[i] || { x: 500, y: 300 };
            const isFound = found.includes(s.id);
            const isActive = active === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleStar(s.id)}
                aria-label={`${s.label}${isFound ? " (found)" : ""}`}
                className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                style={{ left: `${(p.x / VIEW_W) * 100}%`, top: `${(p.y / VIEW_H) * 100}%` }}
              >
                {/* glow */}
                <motion.span
                  aria-hidden="true"
                  className="absolute rounded-full"
                  style={{
                    width: 64,
                    height: 64,
                    background:
                      "radial-gradient(circle, rgba(247,240,232,0.55) 0%, rgba(216,189,145,0.25) 40%, transparent 70%)",
                  }}
                  animate={{ opacity: isActive ? 1 : isFound ? 0.75 : 0.35, scale: isActive ? 1.25 : 1 }}
                  transition={{ duration: 0.8 }}
                />
                {/* star core */}
                <motion.span
                  aria-hidden="true"
                  className="relative block rounded-full bg-ivory"
                  style={{
                    boxShadow: "0 0 12px rgba(247,240,232,0.9)",
                  }}
                  animate={{ width: isActive ? 14 : isFound ? 11 : 8, height: isActive ? 14 : isFound ? 11 : 8 }}
                  transition={{ duration: 0.5 }}
                />
                {/* sparkles around active star */}
                {isActive && !reduce && (
                  <>
                    {[0, 90, 180, 270].map((deg) => (
                      <motion.span
                        key={deg}
                        aria-hidden="true"
                        className="absolute h-4 w-px bg-champagne/70"
                        style={{ transform: `rotate(${deg}deg) translateY(-14px)` }}
                        initial={{ opacity: 0, scaleY: 0 }}
                        animate={{ opacity: [0, 1, 0], scaleY: [0, 1, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, delay: deg / 400 }}
                      />
                    ))}
                  </>
                )}
                <span className="sr-only">{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Message panel */}
        <div className="relative mx-auto mt-6 min-h-[120px] w-full max-w-md">
          <AnimatePresence mode="wait">
            {activeStar && (
              <GlassPanel
                key={activeStar.id}
                ref={panelRef}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative text-center"
                role="status"
              >
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close message"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-ivory/40 transition-colors hover:bg-ivory/10 hover:text-ivory"
                >
                  <X size={13} />
                </button>
                <p className="text-[10px] uppercase tracking-[0.3em] text-champagne/70">
                  {activeStar.label}
                </p>
                <p className="mt-4 font-serif text-2xl font-normal italic leading-relaxed text-ivory/90">
                  {activeStar.text}
                </p>
                {!isFound(activeStar.id, found) && null}
              </GlassPanel>
            )}
          </AnimatePresence>
        </div>

        {/* finale line once every star has been found */}
        <AnimatePresence>
          {allFound && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 text-center"
            >
              <p className="font-serif text-lg italic text-silver/72">
                {stars.intro}
              </p>
              <p className="mt-3 flex items-center justify-center gap-3 font-serif text-2xl font-normal text-ivory sm:text-3xl">
                <Sparkles size={16} className="text-champagne" />
                {stars.finale}
                <Sparkles size={16} className="text-champagne" />
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function isFound(id, found) {
  return found.includes(id);
}
