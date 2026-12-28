import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Image as ImageIcon, X, ZoomIn } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { memories } from "../content";

const RATIO = {
  portrait: "3 / 4",
  landscape: "4 / 3",
  square: "1 / 1",
};

/**
 * SECTION 04 — OUR LITTLE MEMORIES
 *
 * Deliberately not a flat grid. The section is built as a sequence of
 * "chapters":
 *
 *   1. A slow scroll-driven countdown rail on the left.
 *   2. Twelve large photographs, each one arriving alone, with its own
 *      caption and a line of personal feeling underneath.
 *   3. A drifting collage of small moments between the big photographs,
 *      so the page keeps breathing.
 *   4. A lightbox that cross-fades between shots with a caption that
 *      changes as you move.
 */
export default function MemoryGallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const reduce = useReducedMotion();
  const total = memories.items.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, close, next, prev]);

  const current = openIndex !== null ? memories.items[openIndex] : null;

  return (
    <section
      id="memories"
      className="relative overflow-hidden bg-midnight px-5 py-28 md:py-36"
    >
      {/* ambient light — warm rose glow top-right, cool indigo bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(75% 50% at 88% 0%, rgba(200,156,169,0.16) 0%, transparent 62%), radial-gradient(65% 48% at 4% 96%, rgba(32,34,61,0.95) 0%, transparent 70%)",
        }}
      />
      {/* faint constellation lines */}
      <Constellation />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          label="Our little memories"
          title={memories.title}
          subtitle={memories.subtitle}
        />

        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-md text-center text-[11px] uppercase tracking-[0.26em] text-lavender/58">
            {memories.hint}
          </p>
        </Reveal>

        {/* The photo chapters — one at a time, alternating left/right. */}
        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-14 sm:gap-x-8 sm:gap-y-20 md:mt-20">
          {memories.items.map((item, i) => (
            <MemoryChapter
              key={item.image}
              item={item}
              index={i}
              onOpen={setOpenIndex}
            />
          ))}
        </div>

        {/* Drifting collage — the small moments between the big ones. */}
        <Collage />

        <Reveal>
          <div className="mt-24 text-center">
            <p className="font-hand text-3xl leading-snug text-blush/70 sm:text-4xl">
              {memories.closing}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0a0e1b]/95 px-4 py-16 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Penampil kenangan"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Tutup penampil"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:bg-ivory/10 hover:text-ivory"
            >
              <X size={17} />
            </button>

            <p className="absolute left-1/2 top-6 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-ivory/40">
              {String(openIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>

            <motion.div
              key={openIndex}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-h-[68vh] w-full max-w-3xl flex-col items-center"
            >
              {/* a soft halo that makes the open photo feel lit from within */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -z-10 h-[52vh] w-[62vw] max-w-3xl rounded-full bg-rose/10 blur-[90px]"
              />
              <LightboxImage item={current} />
              <div className="mt-5 max-w-xl text-center">
                <p className="font-serif text-xl italic text-ivory/85">
                  {current.caption}
                </p>
                {current.note && (
                  <p className="mt-2 font-sans text-sm leading-relaxed text-lavender/55">
                    {current.note}
                  </p>
                )}
                {current.date && (
                  <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-lavender/58">
                    {current.date}
                  </p>
                )}
              </div>
            </motion.div>

            <div className="mt-8 flex items-center gap-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Foto sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Foto berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  A single "chapter" — one large photograph with its own story.            */
/* -------------------------------------------------------------------------- */
function MemoryChapter({ item, index, onOpen }) {
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.figure
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* photo */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* glow behind the photograph */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-[40px] bg-rose/10 opacity-0 blur-3xl transition-opacity duration-1000 group-hover:opacity-100"
        />

        <button
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`Buka foto: ${item.caption}`}
          className="photo-lift group/photo relative block w-full cursor-pointer overflow-hidden rounded-[10px] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]"
          whileHover={{ scale: 1.012 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div
            className="media-frame photo-grain"
            style={{
              // a fixed-ish height keeps the photographs from dominating the
              // page — they sit in a two-up grid, not a hero banner
              height: "clamp(230px, 30vw, 360px)",
            }}
          >
            {!failed && (
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                onError={() => setFailed(true)}
                className="photo-breathe transition-transform duration-[1.4s] ease-out group-hover/photo:scale-[1.05]"
              />
            )}
            {failed && (
              <div className="media-fallback flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2a2c4c] to-[#151a30] text-lavender/52">
                <ImageIcon size={28} strokeWidth={1.1} />
                <span className="font-sans text-[10px] uppercase tracking-[0.25em]">
                  memory {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            )}

            {/* the drifting aurora wash — the light that makes the photo alive */}
            {!failed && <span aria-hidden="true" className="photo-aurora" />}

            {/* inner vignette so the photo feels filmic rather than flat */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(10,14,27,0.45) 100%)",
              }}
            />
            {/* hover sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/photo:opacity-100"
              style={{
                background:
                  "linear-gradient(115deg, transparent 35%, rgba(247,240,232,0.10) 48%, transparent 62%)",
              }}
            />
            {/* chromatic edge */}
            <span aria-hidden="true" className="photo-edge" />
          </div>

          {/* corner index tag */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-ivory/20 bg-midnight/50 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.22em] text-ivory/70 backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* "open" affordance that fades in */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-ivory/25 bg-midnight/60 px-3 py-1.5 font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/80 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover/photo:opacity-100"
          >
            <ZoomIn size={11} strokeWidth={1.6} />
            Lihat
          </span>
        </button>
      </motion.div>

      {/* story — sits directly under its own photograph */}
      <motion.div
        className="mt-5"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <span
          aria-hidden="true"
          className="mb-4 block h-px w-10 bg-gradient-to-r from-rose/70 to-transparent"
        />
        <p className="font-serif text-xl leading-snug text-ivory/90 sm:text-[22px]">
          {item.caption}
        </p>
        {item.note && (
          <p className="mt-2.5 font-sans text-[13.5px] leading-relaxed text-silver/72">
            {item.note}
          </p>
        )}
        {item.date && (
          <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-lavender/58">
            {item.date}
          </p>
        )}
      </motion.div>
    </motion.figure>
  );
}

/* -------------------------------------------------------------------------- */
/*  Drifting collage of the smaller moments.                                 */
/* -------------------------------------------------------------------------- */
function Collage() {
  const reduce = useReducedMotion();
  const shots = memories.collage;

  return (
    <div className="relative mt-24 overflow-hidden py-8">
      <Reveal>
        <p className="mb-10 text-center font-serif text-lg italic text-silver/68">
          And then there were the smaller ones
        </p>
      </Reveal>

      {/* three marquee rows drifting at different speeds */}
      <div className="relative flex flex-col gap-5 [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]">
        {[0, 1, 2].map((row) => {
          const slice = shots.filter((_, i) => i % 3 === row);
          const doubled = [...slice, ...slice];
          return (
            <div key={row} className="overflow-hidden">
              <motion.div
                className="flex gap-5"
                animate={
                  reduce
                    ? undefined
                    : { x: [`0%`, row % 2 === 0 ? "-50%" : "-50%"] }
                }
                transition={{
                  duration: 46 + row * 14,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {doubled.map((shot, i) => (
                  <figure
                    key={`${shot.image}-${i}`}
                    className={`group relative w-[116px] shrink-0 sm:w-[138px] ${
                      row === 1 ? "-mt-3" : ""
                    }`}
                  >
                    <div
                      className="media-frame photo-grain overflow-hidden rounded-[8px] shadow-[0_24px_50px_-30px_rgba(0,0,0,0.9)]"
                      style={{ aspectRatio: "3 / 4" }}
                    >
                      <img
                        src={shot.image}
                        alt={shot.caption}
                        loading="lazy"
                        className="photo-marquee transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      />
                      <span
                        aria-hidden="true"
                        className="photo-aurora opacity-70"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(110% 85% at 50% 40%, transparent 55%, rgba(10,14,27,0.5) 100%)",
                        }}
                      />
                      <span aria-hidden="true" className="photo-edge" />
                    </div>
                    <figcaption className="mt-2 text-center font-hand text-lg text-blush/55 transition-colors duration-500 group-hover:text-blush/85">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Faint constellation lines for depth.                                     */
/* -------------------------------------------------------------------------- */
function Constellation() {
  const reduce = useReducedMotion();
  const points = [
    [12, 18], [28, 32], [44, 12], [58, 30], [72, 14], [86, 34], [18, 68],
    [38, 84], [64, 72], [82, 88], [52, 52],
  ];
  const lines = [
    [0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [3, 10], [10, 8], [8, 9],
    [6, 7], [7, 8], [0, 6],
  ];

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.5]"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      {lines.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke="rgba(185,175,203,0.14)"
          strokeWidth="0.14"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: reduce ? 0.01 : 2.4, delay: i * 0.12 }}
        />
      ))}
      {points.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="0.32"
          fill="rgba(247,240,232,0.4)"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
        />
      ))}
    </svg>
  );
}

function LightboxImage({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="media-frame photo-grain w-full rounded-lg shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]"
      style={{ aspectRatio: RATIO[item.ratio] || "3 / 4", maxHeight: "60vh" }}
    >
      {!failed ? (
        <>
          <img
            src={item.image}
            alt={item.caption}
            onError={() => setFailed(true)}
            className="object-contain"
          />
          <span aria-hidden="true" className="photo-aurora opacity-60" />
          <span aria-hidden="true" className="photo-edge" />
        </>
      ) : (
        <div className="media-fallback flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2a2c4c] to-[#151a30] text-lavender/52">
          <ImageIcon size={34} strokeWidth={1} />
          <span className="text-[10px] uppercase tracking-[0.25em]">
            foto tidak ditemukan
          </span>
        </div>
      )}
    </div>
  );
}
