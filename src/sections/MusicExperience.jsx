import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, SkipBack, SkipForward } from "lucide-react";
import StarField from "../components/StarField";
import DustField from "../components/DustField";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import { useAudio } from "../audio/AudioProvider";

function fmt(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const BARS = [0.35, 0.6, 0.45, 0.8, 0.5, 0.7, 0.4, 0.65, 0.55, 0.9, 0.5, 0.72, 0.48, 0.66];

/**
 * SECTION 07 — A SONG I MADE FOR YOU
 * Uses the single global audio instance (AudioProvider).
 */
export default function MusicExperience() {
  const {
    playing,
    time,
    duration,
    volume,
    error,
    toggle,
    seekPercent,
    setVolume,
    index,
    track,
    tracks,
    next,
    prev,
    select,
  } = useAudio();
  const reduce = useReducedMotion();
  const [coverFailed, setCoverFailed] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);

  const progress = duration ? (time / duration) * 100 : 0;

  const activeLyric = useMemo(() => {
    if (!track?.lyrics?.length) return -1;
    let idx = -1;
    for (let i = 0; i < track.lyrics.length; i++) {
      if (track.lyrics[i].time <= time) idx = i;
    }
    return idx;
  }, [time, track]);

  return (
    <section
      id="song"
      className="relative overflow-hidden bg-midnight px-5 py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 110%, rgba(200,156,169,0.18) 0%, transparent 65%), radial-gradient(60% 40% at 20% 0%, rgba(216,189,145,0.08) 0%, transparent 60%)",
        }}
      />
      <StarField count={60} />
      <DustField count={12} color="#C89CA9" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel>A song for you</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-[2rem] font-normal leading-[1.12] tracking-tight text-ivory sm:text-4xl md:text-[2.9rem]">
              {track.title}
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-lavender/60">
              {track.label}
            </p>
          </Reveal>
        </div>

        {/* Intro lines */}
        <div className="mx-auto mt-10 max-w-xl text-center">
          {track.intro.map((line, i) => (
            <Reveal key={i} delay={0.15 + i * 0.15}>
              <p className="mt-2 font-serif text-lg italic leading-relaxed text-silver/78 sm:text-xl">
                {line}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Player card */}
        <Reveal delay={0.2}>
          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-ivory/[0.09] bg-[#171d33]/80 p-6 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-9">
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-10">
              {/* Artwork / vinyl */}
              <div className="relative flex h-48 w-48 shrink-0 items-center justify-center">
                {/* glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(200,156,169,0.3) 0%, transparent 68%)",
                    filter: "blur(14px)",
                  }}
                />
                {/* vinyl record */}
                <motion.div
                  className="absolute h-48 w-48 rounded-full"
                  style={{
                    background:
                      "repeating-radial-gradient(circle at 50% 50%, #15192c 0px, #1e2340 3px, #15192c 6px)",
                    boxShadow:
                      "0 20px 50px -20px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(247,240,232,0.06)",
                  }}
                  animate={playing && !reduce ? { rotate: 360 } : {}}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                >
                  {/* label */}
                  <div className="absolute inset-[30%] flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-rose via-blush to-champagne">
                    {!coverFailed ? (
                      <img
                        src={track.cover}
                        alt=""
                        onError={() => setCoverFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-serif text-2xl italic text-midnight/80">
                        N
                      </span>
                    )}
                    <span className="absolute h-2 w-2 rounded-full bg-midnight" />
                  </div>
                </motion.div>
              </div>

              {/* Controls */}
              <div className="w-full min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-rose/70">
                  now playing
                </p>
                <h3 className="mt-2 truncate font-serif text-3xl font-normal text-ivory">
                  {track.title}
                </h3>
                <p className="font-serif text-base italic text-silver/68">
                  {track.artist}
                </p>

                {/* waveform */}
                <div className="mt-6 flex h-10 items-end gap-1" aria-hidden="true">
                  {BARS.map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-[3px] flex-1 max-w-[4px] rounded-full bg-gradient-to-t from-rose/70 to-champagne/80"
                      style={{ height: `${h * 100}%`, originY: 1 }}
                      animate={
                        playing && !reduce
                          ? { scaleY: [0.35, 1, 0.5, 0.88, 0.4] }
                          : { scaleY: 0.45 }
                      }
                      transition={{
                        duration: 1.1 + (i % 4) * 0.25,
                        repeat: playing ? Infinity : 0,
                        ease: "easeInOut",
                        delay: i * 0.05,
                      }}
                    />
                  ))}
                </div>

                {/* progress */}
                <div className="mt-5">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.1"
                    value={progress}
                    onChange={(e) => seekPercent(Number(e.target.value))}
                    aria-label="Seek song"
                    className="slider w-full"
                    style={{
                      background: `linear-gradient(to right, #C89CA9 ${progress}%, rgba(247,240,232,0.14) ${progress}%)`,
                    }}
                  />
                  <div className="mt-2 flex items-center justify-between text-[10px] tracking-widest text-silver/45">
                    <span>{fmt(time)}</span>
                    <span>{fmt(duration)}</span>
                  </div>
                </div>

                {/* play + volume + lyrics */}
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous song"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 transition-colors hover:bg-ivory/10 hover:text-ivory"
                  >
                    <SkipBack size={16} fill="currentColor" />
                  </button>

                  <button
                    type="button"
                    onClick={toggle}
                    aria-label={playing ? "Pause song" : "Play song"}
                    className="flex h-13 w-13 h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-ivory text-midnight shadow-[0_10px_30px_-10px_rgba(247,240,232,0.5)] transition-transform duration-300 hover:scale-105 active:scale-95"
                  >
                    {playing ? (
                      <Pause size={19} fill="currentColor" />
                    ) : (
                      <Play size={19} fill="currentColor" className="ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next song"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 transition-colors hover:bg-ivory/10 hover:text-ivory"
                  >
                    <SkipForward size={16} fill="currentColor" />
                  </button>

                  <div className="flex min-w-0 flex-1 items-center gap-2 text-silver/45">
                    <Volume2 size={15} className="shrink-0" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      aria-label="Volume"
                      className="slider w-full max-w-[110px]"
                      style={{
                        background: `linear-gradient(to right, rgba(247,240,232,0.55) ${volume * 100}%, rgba(247,240,232,0.14) ${volume * 100}%)`,
                      }}
                    />
                  </div>

                  {track.lyrics?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowLyrics((v) => !v)}
                      className="rounded-full border border-ivory/15 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-ivory/60 transition-colors hover:bg-ivory/10 hover:text-ivory"
                    >
                      {showLyrics ? "Hide lyrics" : "Lyrics"}
                    </button>
                  )}
                </div>

                {error && (
                  <p className="mt-4 text-xs leading-relaxed text-rose/80">
                    Lagu belum bisa dimuat. Pastikan file ada di{" "}
                    <code className="text-ivory/70">
                      public/audio/seandainya-kau-tahu.mp3
                    </code>
                    .
                  </p>
                )}
              </div>
            </div>

            {/* Playlist */}
            <div className="mt-9 border-t border-ivory/[0.07] pt-7">
              <p className="text-[10px] uppercase tracking-[0.3em] text-rose/70">
                playlist · {tracks.length} lagu
              </p>
              <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                {tracks.map((t, i) => {
                  const active = i === index;
                  return (
                    <li key={t.src}>
                      <button
                        type="button"
                        onClick={() => select(i)}
                        aria-current={active ? "true" : undefined}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-300 ${
                          active
                            ? "border-rose/35 bg-rose/10"
                            : "border-ivory/[0.07] bg-transparent hover:border-ivory/20 hover:bg-ivory/[0.04]"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] ${
                            active
                              ? "bg-rose text-midnight"
                              : "bg-ivory/10 text-ivory/55"
                          }`}
                        >
                          {active && playing ? (
                            <span className="flex items-end gap-[2px]" aria-hidden="true">
                              <span className="h-2 w-[2px] animate-pulse bg-current" />
                              <span className="h-3 w-[2px] animate-pulse bg-current [animation-delay:150ms]" />
                              <span className="h-1.5 w-[2px] animate-pulse bg-current [animation-delay:300ms]" />
                            </span>
                          ) : (
                            String(i + 1).padStart(2, "0")
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block truncate font-serif text-[15px] ${
                              active ? "text-ivory" : "text-ivory/70"
                            }`}
                          >
                            {t.title}
                          </span>
                          <span className="block truncate text-[10px] uppercase tracking-[0.18em] text-lavender/58">
                            {t.artist}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Lyrics (optional, only if data provided) */}
            {showLyrics && track.lyrics?.length > 0 && (
              <div className="mx-auto mt-8 max-h-56 max-w-xl overflow-y-auto border-t border-ivory/[0.07] pt-6 text-center">
                {track.lyrics.map((l, i) => (
                  <p
                    key={i}
                    className={`py-1 font-serif text-lg transition-colors duration-500 ${
                      i === activeLyric ? "text-ivory" : "text-ivory/42"
                    }`}
                  >
                    {l.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
