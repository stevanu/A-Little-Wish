import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mic, MicOff, Sparkles, Wind } from "lucide-react";
import StarField from "../components/StarField";
import DustField from "../components/DustField";
import SectionHeading from "../components/SectionHeading";
import { wish } from "../content";

/**
 * SECTION 06 — MAKE A WISH
 * Elegant cake with one candle. "Make a Wish" lights the candle.
 * The candle can be blown out with the microphone (if allowed)
 * or with the always-available fallback button.
 */
export default function BirthdayWish() {
  const reduce = useReducedMotion();
  // 'idle' -> 'lit' -> 'blown'
  const [phase, setPhase] = useState("idle");
  const [micState, setMicState] = useState("off"); // off | asking | on | denied
  const [level, setLevel] = useState(0);

  const streamRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const stopMic = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (ctxRef.current) {
      try {
        ctxRef.current.close();
      } catch {
        /* ignore */
      }
      ctxRef.current = null;
    }
    setMicState("off");
    setLevel(0);
  }, []);

  // cleanup on unmount
  useEffect(() => stopMic, [stopMic]);

  const blow = useCallback(() => {
    setPhase("blown");
    stopMic();
  }, [stopMic]);

  const lightCandle = () => {
    setPhase("lit");
  };

  const startMic = async () => {
    if (phaseRef.current !== "lit") return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicState("denied");
      return;
    }
    try {
      setMicState("asking");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const data = new Uint8Array(analyser.fftSize);
      setMicState("on");

      let quietFrames = 0;
      const tick = () => {
        if (phaseRef.current !== "lit") return;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        setLevel(rms);
        // blow = a sustained burst of air
        if (rms > 0.16) {
          quietFrames++;
          if (quietFrames > 4) {
            blow();
            return;
          }
        } else {
          quietFrames = 0;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setMicState("denied");
    }
  };

  const lit = phase === "lit";
  const blown = phase === "blown";

  return (
    <section
      id="wish"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-indigo px-5 py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 75%, rgba(216,189,145,0.22) 0%, rgba(32,34,61,0) 62%), radial-gradient(100% 70% at 50% 0%, #1c1f3a 0%, #20223D 55%, #12162b 100%)",
        }}
      />
      <StarField count={70} />
      <DustField count={16} color="#D8BD91" />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <SectionHeading
          label={wish.eyebrow}
          title={wish.title}
          subtitle={wish.subtitle}
        />

        {/* Cake */}
        <div className="relative mx-auto mt-14 w-full max-w-sm">
          {/* candle glow when lit */}
          <AnimatePresence>
            {lit && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(216,189,145,0.45) 0%, rgba(216,189,145,0.12) 40%, transparent 70%)",
                }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.06, 1] }}
                exit={{ opacity: 0, scale: 1.3 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </AnimatePresence>

          {/* candle */}
          <div className="relative z-10 mx-auto flex flex-col items-center">
            <div className="relative h-12 w-3">
              {/* flame */}
              <AnimatePresence>
                {lit && (
                  <motion.span
                    className="absolute -top-4 left-1/2 block h-6 w-3 -translate-x-1/2 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 70%, #FFF6DF 0%, #F2C879 45%, #D8943E 100%)",
                      borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                      boxShadow: "0 0 18px rgba(242,200,121,0.9)",
                      transformOrigin: "50% 100%",
                    }}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{
                      opacity: 1,
                      scale: [1, 1.08, 0.96, 1],
                      rotate: [-2, 2, -1, 0],
                    }}
                    exit={{ opacity: 0, scale: 0.2, y: -10 }}
                    transition={{
                      duration: 1.8,
                      repeat: lit ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                  >
                    {/* wind from mic tilts the flame */}
                    {micState === "on" && level > 0.05 && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-white/40 blur-[2px]"
                        style={{ opacity: Math.min(1, level * 4) }}
                      />
                    )}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* candle body */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-12 w-3 -translate-x-1/2 rounded-t-sm"
                style={{
                  background:
                    "linear-gradient(90deg, #E8C7CD 0%, #F7F0E8 50%, #C89CA9 100%)",
                }}
              />
              {/* wick */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 h-2 w-px -translate-x-1/2 bg-midnight/70"
              />
            </div>
          </div>

          {/* cake body */}
          <div className="relative mt-1">
            {/* top tier */}
            <div
              className="relative mx-auto h-16 w-56 rounded-t-2xl"
              style={{
                background:
                  "linear-gradient(180deg, #F7F0E8 0%, #EFE3D4 60%, #E3D2BF 100%)",
              }}
            >
              {/* drip icing */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-6"
                style={{
                  background:
                    "radial-gradient(12px 12px at 12px 0%, #E8C7CD 98%, transparent 100%) repeat-x",
                  backgroundSize: "24px 12px",
                  transform: "translateY(12px)",
                }}
              />
            </div>
            {/* bottom tier */}
            <div
              className="mx-auto h-20 w-72 rounded-b-[18px] rounded-t-md"
              style={{
                background:
                  "linear-gradient(180deg, #EADBCB 0%, #D9C4B0 55%, #C7AE98 100%)",
              }}
            />
            {/* plate / shadow */}
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-3 w-80 rounded-full bg-midnight/40 blur-md"
            />
          </div>

          {/* golden particles when blown */}
          <AnimatePresence>
            {blown &&
              !reduce &&
              Array.from({ length: 18 }).map((_, i) => {
                const angle = (i / 18) * Math.PI * 2;
                const dist = 90 + (i % 4) * 34;
                return (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    className="absolute left-1/2 top-2 h-1.5 w-1.5 rounded-full bg-champagne"
                    style={{ boxShadow: "0 0 8px #D8BD91" }}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    animate={{
                      opacity: 0,
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist - 30,
                      scale: 0.3,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.2, ease: "easeOut" }}
                  />
                );
              })}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-12 flex flex-col items-center gap-4">
          {phase === "idle" && (
            <button
              type="button"
              onClick={lightCandle}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose to-champagne px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.26em] text-midnight transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              <Sparkles size={14} />
              {wish.button}
            </button>
          )}

          {lit && (
            <>
              <button
                type="button"
                onClick={blow}
                className="inline-flex items-center gap-2.5 rounded-full border border-champagne/50 bg-champagne/10 px-7 py-3 text-[11px] uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-champagne/20"
              >
                <Wind size={14} />
                {wish.blowButton}
              </button>

              {/* <div className="flex flex-col items-center gap-2">
                {micState !== "on" && micState !== "asking" && (
                  <button
                    type="button"
                    onClick={startMic}
                    className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-ivory/45 underline-offset-4 transition-colors hover:text-ivory/80 hover:underline"
                  >
                    {micState === "denied" ? (
                      <MicOff size={12} />
                    ) : (
                      <Mic size={12} />
                    )}
                    {micState === "denied" ? wish.microDenied : wish.microOff}
                  </button>
                )}
                {micState === "asking" && (
                  <span className="text-[10px] uppercase tracking-[0.24em] text-ivory/40">
                    menunggu izin mikrofon…
                  </span>
                )}
                {micState === "on" && (
                  <div className="flex flex-col items-center gap-2">
                    <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-champagne/80">
                      <Mic size={12} />
                      {wish.microOn}
                    </span>
                    <span className="h-1 w-32 overflow-hidden rounded-full bg-ivory/10">
                      <span
                        className="block h-full rounded-full bg-champagne transition-[width] duration-100"
                        style={{ width: `${Math.min(100, level * 400)}%` }}
                      />
                    </span>
                  </div>
                )}
                {phase === "lit" && micState !== "on" && (
                  <span className="text-[10px] uppercase tracking-[0.24em] text-ivory/42">
                    {wish.micHint}
                  </span>
                )}
              </div> */}
            </>
          )}
        </div>

        {/* After blown */}
        <AnimatePresence>
          {blown && (
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              <p className="mx-auto max-w-md font-serif text-xl italic leading-relaxed text-silver/85 sm:text-2xl">
                {wish.blown}
              </p>
              <p className="mt-5 font-serif text-4xl font-normal tracking-tight text-ivory sm:text-5xl">
                {wish.greeting}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPhase("idle");
                  setMicState("off");
                }}
                className="mt-7 text-[10px] uppercase tracking-[0.26em] text-ivory/45 underline-offset-4 transition-colors hover:text-ivory/70 hover:underline"
              >
                {wish.again}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
