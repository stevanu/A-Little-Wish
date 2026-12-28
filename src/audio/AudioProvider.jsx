import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { playlist } from "../content";

/**
 * ONE global <audio> instance driving the whole playlist.
 *
 * - the first track starts automatically the moment the page opens — the
 *   visitor never has to press a play button
 * - browsers block *audible* autoplay until the visitor interacts with the
 *   page, so we fall back to muted playback and lift the mute as soon as the
 *   browser allows it
 * - tracks advance automatically when one ends, and the loop wraps around
 * - playback continues across sections (single element, never remounted)
 */
const AudioCtx = createContext(null);

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const autoplayTried = useRef(false);
  const unlockAttached = useRef(false);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const track = playlist[index];

  // create ONE audio element on mount
  useEffect(() => {
    const a = new Audio();
    a.preload = "auto";
    a.src = playlist[0].src;
    a.volume = volume;
    audioRef.current = a;

    const onTime = () => setTime(a.currentTime);
    const onMeta = () => {
      setDuration(Number.isFinite(a.duration) ? a.duration : 0);
      setReady(true);
    };
    const onEnd = () => {
      // advance to the next track (the playlist loops)
      setIndex((i) => (i + 1) % playlist.length);
    };
    const onErr = () => setError(true);
    const onPlay = () => {
      setPlaying(true);
      setAutoplayBlocked(false);
      window.dispatchEvent(new Event("universe:play"));
    };
    const onPause = () => setPlaying(false);

    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);
    a.addEventListener("error", onErr);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);

    return () => {
      a.pause();
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
      a.removeEventListener("error", onErr);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.src = "";
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // when the index changes, load the next track and keep playing
  const loadedSrc = useRef(playlist[0].src);
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const src = playlist[index].src;
    if (loadedSrc.current === src) return; // already on this track
    loadedSrc.current = src;
    a.src = src;
    a.load();
    setTime(0);
    setDuration(0);
    setReady(false);
    // keep the music rolling — the visitor should never have to press play
    const kick = () => {
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
    };
    kick();
    a.addEventListener("canplay", kick, { once: true });
  }, [index]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // ---- autoplay on open, with a gesture fallback ----------------------------
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    let cancelled = false;

    const waitForCanPlay = () =>
      new Promise((resolve) => {
        if (a.readyState >= 2) return resolve();
        const done = () => {
          a.removeEventListener("canplaythrough", done);
          a.removeEventListener("loadeddata", done);
          resolve();
        };
        a.addEventListener("canplaythrough", done, { once: true });
        a.addEventListener("loadeddata", done, { once: true });
        // don't hang forever on a slow network
        setTimeout(done, 3000);
      });

    const tryAutoplay = async () => {
      if (autoplayTried.current) return;
      autoplayTried.current = true;

      // The element must be able to play before we ask. Calling play() at
      // readyState 0 gets rejected immediately.
      await waitForCanPlay();
      if (cancelled) return;

      // 1) Try audible playback straight away. Some browsers allow it.
      try {
        a.muted = false;
        a.volume = volume;
        await a.play();
        return;
      } catch {
        /* continue to the muted attempts */
      }

      // 2) Browsers block audible autoplay until a gesture, but almost all of
      //    them still permit *muted* playback. Retry with backoff until the
      //    gate opens (or a gesture unlocks the element).
      const backoff = [250, 500, 900, 1500];
      for (const wait of backoff) {
        if (cancelled) return;
        await new Promise((r) => setTimeout(r, wait));
        if (cancelled) return;
        try {
          a.muted = true;
          a.volume = volume;
          await a.play();
          try {
            a.muted = false;
          } catch {
            /* stay muted until the gesture listener below fires */
          }
          return;
        } catch {
          /* still blocked — try the next backoff step */
        }
      }
      /* fully blocked — the gesture listener below will unlock it */
      setAutoplayBlocked(true);
    };

    // The very first click / tap / keypress / scroll anywhere unlocks audio.
    const unlock = () => {
      if (cancelled) return;
      if (!a.paused) {
        a.muted = false;
        a.volume = volume;
        detach();
        return;
      }
      a.muted = false;
      a.volume = volume;
      a.play()
        .then(() => detach())
        .catch(() => {
          /* not really unlocked yet — keep listening for the next gesture */
        });
    };

    const events = ["pointerdown", "touchstart", "keydown", "wheel"];
    const detach = () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock, true));
      unlockAttached.current = false;
    };

    tryAutoplay();
    events.forEach((ev) => window.addEventListener(ev, unlock, true));
    unlockAttached.current = true;

    return () => {
      cancelled = true;
      detach();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    try {
      setError(false);
      await a.play();
    } catch {
      if (!a.duration) setError(true);
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) play();
    else pause();
  }, [play, pause]);

  const select = useCallback((i) => {
    setIndex((i + playlist.length) % playlist.length);
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % playlist.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + playlist.length) % playlist.length);
  }, []);

  const seek = useCallback((seconds) => {
    const a = audioRef.current;
    if (!a) return;
    const t = Math.max(0, Math.min(seconds, a.duration || 0));
    a.currentTime = t;
    setTime(t);
  }, []);

  const seekPercent = useCallback(
    (pct) => {
      const a = audioRef.current;
      if (!a || !Number.isFinite(a.duration)) return;
      seek((pct / 100) * a.duration);
    },
    [seek]
  );

  const value = useMemo(
    () => ({
      playing,
      time,
      duration,
      volume,
      error,
      ready,
      autoplayBlocked,
      index,
      track,
      tracks: playlist,
      play,
      pause,
      toggle,
      seek,
      seekPercent,
      setVolume,
      select,
      next,
      prev,
    }),
    [
      playing,
      time,
      duration,
      volume,
      error,
      ready,
      autoplayBlocked,
      index,
      track,
      play,
      pause,
      toggle,
      seek,
      seekPercent,
      select,
      next,
      prev,
    ]
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used inside <AudioProvider>");
  return ctx;
}
