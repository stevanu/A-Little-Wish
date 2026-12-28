import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useAudio } from "../audio/AudioProvider";

const STORAGE_KEY = "universe-started";

function readStarted() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Small persistent player.
 * Shown from the moment the song is playing (autoplay on load) or once the
 * visitor has started it manually, and stays available on every section.
 */
export default function MusicPlayer() {
  const { playing, toggle, duration, time, track, index, tracks, next, prev } =
    useAudio();
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(readStarted);

  // Shows up automatically as soon as the song is rolling (autoplay).
  useEffect(() => {
    if (!playing) return;
    setStarted(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }, [playing]);

  useEffect(() => {
    const onPlay = () => {
      setStarted(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("universe:play", onPlay);
    return () => window.removeEventListener("universe:play", onPlay);
  }, []);

  const handleToggle = useCallback(() => {
    toggle();
    if (!playing) {
      setStarted(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  }, [toggle, playing]);

  const pct = duration ? Math.min(100, (time / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {started && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:fixed md:bottom-7 md:right-8 z-50"
        >
          <div className="flex items-center gap-3 rounded-full border border-ivory/12 bg-midnight/70 py-2 pl-2.5 pr-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <button
              type="button"
              onClick={handleToggle}
              aria-label={playing ? "Pause song" : "Play song"}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-midnight transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              {playing ? (
                <Pause size={15} fill="currentColor" />
              ) : (
                <Play size={15} fill="currentColor" className="ml-0.5" />
              )}
              {playing && !reduce && (
                <motion.span
                  className="absolute inset-0 rounded-full border border-rose/60"
                  animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              )}
            </button>

            <div className="min-w-0">
              <p className="max-w-[180px] truncate font-serif text-[15px] leading-tight text-ivory">
                {track?.title}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="relative block h-1.5 w-20 overflow-hidden rounded-full bg-ivory/15">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-rose to-champagne"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="text-[9px] uppercase tracking-[0.22em] text-ivory/40">
                  {playing ? "playing" : "paused"}
                </span>
              </div>
            </div>

            {/* track skip buttons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous song"
                className="flex h-7 w-7 items-center justify-center rounded-full text-ivory/50 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <SkipBack size={13} fill="currentColor" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next song"
                className="flex h-7 w-7 items-center justify-center rounded-full text-ivory/50 transition-colors hover:bg-ivory/10 hover:text-ivory"
              >
                <SkipForward size={13} fill="currentColor" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
