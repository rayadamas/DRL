"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BsPauseFill, BsPlayFill } from "react-icons/bs";
import {
  AUDIO_DOCK_ID,
  claimAudio,
  getAudioOwner,
  releaseAudio,
  subscribeAudio,
} from "@/lib/audio-focus";
import { MIX_ARTIST, mixes, type Mix } from "@/lib/mixes";

type MixPlayer = {
  current: Mix | null;
  playing: boolean;
  loading: boolean;
  time: number;
  duration: number;
  /** The mix whose file failed to load, if any. */
  failed: string | null;
  toggle: (id: string) => void;
  seek: (seconds: number) => void;
  /** The Mixes chapter reports whether it's on screen, so the pill knows when to show. */
  setChapterInView: (inView: boolean) => void;
};

const MixPlayerContext = createContext<MixPlayer | null>(null);

export function useMixPlayer() {
  const player = useContext(MixPlayerContext);
  if (!player) throw new Error("useMixPlayer needs a MixPlayerProvider");
  return player;
}

const isAbort = (error: unknown) =>
  error instanceof DOMException && error.name === "AbortError";

/**
 * Owns the one <audio> element for the home page. Nothing downloads until a
 * mix is played, scrolling never changes what's playing, and unmounting (leaving
 * the page) stops it.
 */
export function MixPlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const currentId = useRef<string | null>(null);
  const [current, setCurrent] = useState<Mix | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState<string | null>(null);
  const [chapterInView, setChapterInView] = useState(false);

  const play = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    el.play().catch((error) => {
      if (!isAbort(error)) setLoading(false);
    });
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const el = audio.current;
      const mix = mixes.find((m) => m.id === id);
      if (!el || !mix) return;
      if (currentId.current === id && failed !== id && el.getAttribute("src")) {
        if (el.paused) play();
        else el.pause();
        return;
      }
      currentId.current = id;
      setCurrent(mix);
      setFailed(null);
      setTime(0);
      setDuration(mix.length);
      setLoading(true);
      el.src = mix.src;
      play();
    },
    [failed, play],
  );

  const seek = useCallback((seconds: number) => {
    const el = audio.current;
    if (!el || !currentId.current) return;
    el.currentTime = seconds;
    setTime(seconds);
  }, []);

  // Another source taking focus (the showreel's sound) pauses the mix.
  useEffect(
    () =>
      subscribeAudio(() => {
        const el = audio.current;
        if (el && !el.paused && getAudioOwner() !== "mix") el.pause();
      }),
    [],
  );

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    const session = "mediaSession" in navigator ? navigator.mediaSession : null;
    const syncPosition = () => {
      if (!session?.setPositionState || !Number.isFinite(el.duration)) return;
      session.setPositionState({
        duration: el.duration,
        position: Math.min(el.currentTime, el.duration),
        playbackRate: el.playbackRate,
      });
    };
    const handlers: [keyof HTMLMediaElementEventMap, () => void][] = [
      [
        "play",
        () => {
          setPlaying(true);
          claimAudio("mix");
          if (session) session.playbackState = "playing";
        },
      ],
      [
        "pause",
        () => {
          setPlaying(false);
          releaseAudio("mix");
          if (session) session.playbackState = "paused";
          syncPosition();
        },
      ],
      ["waiting", () => setLoading(true)],
      ["playing", () => setLoading(false)],
      ["canplay", () => setLoading(false)],
      ["timeupdate", () => setTime(el.currentTime)],
      [
        "durationchange",
        () => {
          if (Number.isFinite(el.duration)) setDuration(el.duration);
          syncPosition();
        },
      ],
      ["seeked", syncPosition],
      [
        "ended",
        () => {
          currentId.current = null;
          setCurrent(null);
          setTime(0);
        },
      ],
      [
        "error",
        () => {
          if (!currentId.current) return;
          setFailed(currentId.current);
          setLoading(false);
          setPlaying(false);
          releaseAudio("mix");
        },
      ],
    ];
    handlers.forEach(([event, handler]) => el.addEventListener(event, handler));
    return () => {
      handlers.forEach(([event, handler]) =>
        el.removeEventListener(event, handler),
      );
      el.pause();
      el.removeAttribute("src");
      el.load();
      releaseAudio("mix");
      currentId.current = null;
      setCurrent(null);
      setPlaying(false);
      setLoading(false);
    };
  }, []);

  // Lock-screen and media-key controls.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    const el = audio.current;
    if (!current || !el) {
      session.metadata = null;
      return;
    }
    session.metadata = new MediaMetadata({
      title: current.title,
      artist: MIX_ARTIST,
      album: "drl.bio",
      artwork: [{ src: current.cover, sizes: "600x600", type: "image/jpeg" }],
    });
    const actions: [MediaSessionAction, MediaSessionActionHandler][] = [
      ["play", () => play()],
      ["pause", () => el.pause()],
      ["seekbackward", (d) => seek(Math.max(0, el.currentTime - (d.seekOffset ?? 10)))],
      ["seekforward", (d) => seek(Math.min(el.duration || Infinity, el.currentTime + (d.seekOffset ?? 30)))],
      ["seekto", (d) => d.seekTime !== undefined && seek(d.seekTime)],
    ];
    actions.forEach(([action, handler]) => {
      try {
        session.setActionHandler(action, handler);
      } catch {
        // Not every browser supports every action.
      }
    });
    return () => {
      actions.forEach(([action]) => {
        try {
          session.setActionHandler(action, null);
        } catch {}
      });
      session.metadata = null;
    };
  }, [current, play, seek]);

  const player: MixPlayer = {
    current,
    playing,
    loading,
    time,
    duration,
    failed,
    toggle,
    seek,
    setChapterInView,
  };

  return (
    <MixPlayerContext.Provider value={player}>
      {children}
      <audio ref={audio} preload="none" className="hidden" />
      <MixPill show={!!current && !chapterInView && failed !== current.id} />
    </MixPlayerContext.Provider>
  );
}

/** Scrolls back to the Mixes chapter, to the step for the given mix. */
export function scrollToMix(id: string) {
  const index = mixes.findIndex((m) => m.id === id);
  const section = document.getElementById("mixes");
  const step = section?.querySelectorAll("[data-step]")[index + 1];
  (step ?? section)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

/** Floating now-playing control, shown while the Mixes chapter is off screen. */
function MixPill({ show }: { show: boolean }) {
  const { current, playing, loading, toggle } = useMixPlayer();
  const [dock, setDock] = useState<HTMLElement | null>(null);
  useEffect(() => setDock(document.getElementById(AUDIO_DOCK_ID)), []);
  if (!dock) return null;

  return createPortal(
    <AnimatePresence>
      {show && current ? (
        <motion.div
          key="mix-pill"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.25 }}
          className="flex h-11 max-w-[calc(100vw-6rem)] items-center gap-1 rounded-full border border-swiss-border bg-swiss-bg/80 pl-1.5 pr-1 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => scrollToMix(current.id)}
            title="Back to the mixes"
            className="flex min-w-0 items-center gap-2 rounded-full py-1 pr-2 text-left text-xs text-swiss-text transition-colors hover:text-swiss-accent"
          >
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
              <Image src={current.cover} alt="" fill sizes="32px" className="object-cover" />
            </span>
            <span className="min-w-0 truncate">
              <span className="sr-only">{playing ? "Now playing: " : "Paused: "}</span>
              {current.title}
            </span>
          </button>
          <button
            type="button"
            onClick={() => toggle(current.id)}
            aria-label={playing ? `Pause ${current.title}` : `Play ${current.title}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-swiss-accent text-swiss-bg transition-transform hover:scale-105"
          >
            {loading ? (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-swiss-bg border-t-transparent" />
            ) : playing ? (
              <BsPauseFill className="h-4 w-4" aria-hidden />
            ) : (
              <BsPlayFill className="ml-0.5 h-4 w-4" aria-hidden />
            )}
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    dock,
  );
}
