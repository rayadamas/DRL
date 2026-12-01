"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useActiveSectionContext } from "@/context/active-section-context";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { setStageSignal } from "@/lib/immersive-signal";
import type { SectionName } from "@/lib/types";

export type StageSection = {
  id: string;
  label: string;
  nav: SectionName;
  content: React.ReactNode;
};

/** Scroll distance (in screen heights) a section holds still for. */
const HOLD_VH = 5;
/** Scroll distance (in screen heights) of the fly-through between sections. */
const TRAVEL_VH = 3;
const SETTLE_DELAY_MS = 140;
const SETTLE_MS = 450;
const NEIGHBOUR_JUMP_MS = 700;
const KEY_SCROLL_MS = 250;
const FADE_MS = 200;
const ARROW_STEP_PX = 80;
const HEADER_CLEARANCE_PX = 112;
const FOOT_CLEARANCE_PX = 48;

type Timeline = {
  vh: number;
  hold: number;
  travel: number;
  starts: number[];
  inner: number[];
  total: number;
};

/** Where a scroll position falls within a section's hold, inner-scroll and travel zones. */
type Located = {
  index: number;
  zone: "pre" | "inner" | "post" | "travel";
  /** Pixels of the section's own content scrolled past. */
  inner: number;
  /** Fly-through progress into the next section, 0 to 1. */
  t: number;
  /** Fraction through a hold zone, or pixels through the inner zone. */
  f: number;
};

function buildTimeline(heights: number[], vh: number): Timeline {
  const hold = HOLD_VH * vh;
  const travel = TRAVEL_VH * vh;
  const inner = heights.map((h) => Math.max(0, Math.round(h - vh)));
  const starts: number[] = [];
  let y = 0;
  inner.forEach((extra, i) => {
    starts.push(y);
    y += hold + extra + (i < inner.length - 1 ? travel : 0);
  });
  return { vh, hold, travel, starts, inner, total: y };
}

function locate(tl: Timeline, rawY: number): Located {
  const y = Math.min(Math.max(rawY, 0), tl.total);
  let index = 0;
  for (let i = tl.starts.length - 1; i >= 0; i--) {
    if (tl.starts[i] <= y) {
      index = i;
      break;
    }
  }
  const o = y - tl.starts[index];
  const half = tl.hold / 2;
  const extra = tl.inner[index];
  const last = index === tl.starts.length - 1;

  if (o < half) return { index, zone: "pre", inner: 0, t: 0, f: o / half };
  if (o < half + extra) {
    return { index, zone: "inner", inner: o - half, t: 0, f: o - half };
  }
  if (o < tl.hold + extra || last) {
    const f = Math.min(1, (o - half - extra) / half);
    return { index, zone: "post", inner: extra, t: 0, f };
  }
  const t = Math.min(1, (o - tl.hold - extra) / tl.travel);
  return { index, zone: "travel", inner: extra, t, f: t };
}

/** Inverse of `locate`, used to keep the visitor's place when the timeline is rebuilt. */
function toScroll(tl: Timeline, loc: Located) {
  const start = tl.starts[loc.index];
  const half = tl.hold / 2;
  const extra = tl.inner[loc.index];
  switch (loc.zone) {
    case "pre":
      return start + loc.f * half;
    case "inner":
      return start + half + Math.min(loc.f, extra);
    case "post":
      return start + half + extra + loc.f * half;
    case "travel":
      return start + tl.hold + extra + loc.f * tl.travel;
  }
}

/** Scroll position where section `i` finishes its content and the fly-through begins. */
function travelStart(tl: Timeline, i: number) {
  return tl.starts[i] + tl.hold + tl.inner[i];
}

function innerStart(tl: Timeline, i: number) {
  return tl.starts[i] + tl.hold / 2;
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);

type PanelStyle = {
  opacity: number;
  scale: number;
  blur: number;
  top: number;
  shown: boolean;
};

const HIDDEN: PanelStyle = { opacity: 0, scale: 1, blur: 0, top: 0, shown: false };
const REST: PanelStyle = { opacity: 1, scale: 1, blur: 0, top: 0, shown: true };

function panelStyle(
  tl: Timeline,
  y: number,
  k: number,
  reduced: boolean,
): PanelStyle {
  const { index, inner, t } = locate(tl, y);
  const e = smoothstep(t);
  if (k === index) {
    return {
      opacity: 1 - e,
      scale: reduced ? 1 : 1 - 0.1 * e,
      blur: reduced ? 0 : 4 * e,
      top: -inner,
      shown: e < 0.999,
    };
  }
  if (k === index + 1 && t > 0) {
    return {
      opacity: e,
      scale: reduced ? 1 : 1.08 - 0.08 * e,
      blur: 0,
      top: 0,
      shown: true,
    };
  }
  return { ...HIDDEN, top: k < index ? -tl.inner[k] : 0 };
}

function isInDialog(target: EventTarget | null) {
  return (
    target instanceof Element &&
    !!target.closest('[role="dialog"], [aria-modal="true"]')
  );
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

function scrollInstant(top: number) {
  // "instant" overrides the site-wide `scroll-behavior: smooth`.
  window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
}

function StagePanel({
  section,
  k,
  y,
  version,
  timeline,
  reducedRef,
  onHeight,
}: {
  section: StageSection;
  k: number;
  y: MotionValue<number>;
  version: MotionValue<number>;
  timeline: React.MutableRefObject<Timeline | null>;
  reducedRef: React.MutableRefObject<boolean>;
  onHeight: (k: number, height: number) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  const compute = (values: number[]) =>
    timeline.current
      ? panelStyle(timeline.current, values[0], k, reducedRef.current)
      : k === 0
        ? REST
        : HIDDEN;

  const opacity = useTransform([y, version], (v: number[]) => compute(v).opacity);
  const scale = useTransform([y, version], (v: number[]) => compute(v).scale);
  const filter = useTransform([y, version], (v: number[]) => {
    const blur = compute(v).blur;
    // Any filter makes the panel a backdrop root, which stops the glass
    // panels inside from blurring the canvas, so drop it at rest.
    return blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : "none";
  });
  const visibility = useTransform([y, version], (v: number[]) =>
    compute(v).shown ? "visible" : "hidden",
  );
  // Parked panels move off-screen so their in-view hooks stay quiet.
  const x = useTransform([y, version], (v: number[]) =>
    compute(v).shown ? "0vw" : "-300vw",
  );
  // `top` rather than a transform, so fixed overlays inside (the project
  // panel) still position against the viewport.
  const top = useTransform([y, version], (v: number[]) => compute(v).top);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => onHeight(k, el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, [k, onHeight]);

  return (
    <motion.div
      data-stage-panel={section.id}
      role="region"
      aria-label={section.label}
      style={{ opacity, scale, filter, visibility, x }}
      className="absolute inset-0 overflow-clip"
    >
      <motion.div
        ref={contentRef}
        style={{ top }}
        className="relative flex min-h-full flex-col justify-center gap-10 pb-16 pt-28 sm:pt-32 [&>*]:w-full [&>figure]:mb-0 [&>section]:mb-0"
      >
        {section.content}
      </motion.div>
    </motion.div>
  );
}

export default function ImmersiveStage({
  sections,
}: {
  sections: StageSection[];
}) {
  const count = sections.length;
  const reduced = usePrefersReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const { activeSection, setActiveSection, timeOfLastClick } =
    useActiveSectionContext();
  const activeSectionRef = useRef(activeSection);
  activeSectionRef.current = activeSection;

  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);

  const spacerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<Timeline | null>(null);
  const heights = useRef<number[]>(sections.map(() => 0));
  const activeIndexRef = useRef(-1);
  const rebuildFrame = useRef(0);
  const tweenFrame = useRef(0);
  const tweening = useRef(false);
  const touching = useRef(false);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const initialised = useRef(false);

  const scrollY = useMotionValue(0);
  const smoothY = useSpring(scrollY, {
    stiffness: 320,
    damping: 42,
    mass: 0.6,
    restDelta: 0.5,
  });
  const version = useMotionValue(0);

  const syncTo = useCallback(
    (top: number) => {
      scrollInstant(top);
      scrollY.set(top);
      smoothY.jump(top);
    },
    [scrollY, smoothY],
  );

  const updateFromScroll = useCallback(
    (y: number) => {
      const tl = timelineRef.current;
      if (!tl) return;
      const { index, t } = locate(tl, y);
      setStageSignal({ warp: reducedRef.current ? 0 : Math.sin(Math.PI * t) });
      const active = t > 0.5 ? index + 1 : index;
      if (active !== activeIndexRef.current) {
        activeIndexRef.current = active;
        setActiveIndex(active);
        setActiveSection(sections[active].nav);
        history.replaceState(null, "", `#${sections[active].id}`);
      }
    },
    [sections, setActiveSection],
  );

  const cancelTween = useCallback(() => {
    cancelAnimationFrame(tweenFrame.current);
    tweenFrame.current = 0;
    tweening.current = false;
  }, []);

  const animateTo = useCallback(
    (target: number, duration: number) => {
      cancelTween();
      const from = window.scrollY;
      if (Math.abs(target - from) < 1) return;
      const begin = performance.now();
      tweening.current = true;
      const step = (now: number) => {
        const p = Math.min(1, (now - begin) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        scrollInstant(from + (target - from) * eased);
        if (p < 1) {
          tweenFrame.current = requestAnimationFrame(step);
        } else {
          tweenFrame.current = 0;
          tweening.current = false;
        }
      };
      tweenFrame.current = requestAnimationFrame(step);
    },
    [cancelTween],
  );

  const go = useCallback(
    (target: number) => {
      const tl = timelineRef.current;
      if (!tl) return;
      const k = Math.max(0, Math.min(count - 1, target));
      const top = tl.starts[k];
      if (Math.abs(k - activeIndexRef.current) <= 1) {
        animateTo(top, NEIGHBOUR_JUMP_MS);
        return;
      }
      // Long jumps fade instead of flashing through every section between.
      cancelTween();
      setFading(true);
      setTimeout(() => {
        syncTo(top);
        setFading(false);
      }, FADE_MS);
    },
    [animateTo, cancelTween, count, syncTo],
  );

  const rebuild = useCallback(() => {
    cancelAnimationFrame(rebuildFrame.current);
    rebuildFrame.current = requestAnimationFrame(() => {
      const prev = timelineRef.current;
      const next = buildTimeline(heights.current, window.innerHeight);
      const loc = prev ? locate(prev, window.scrollY) : null;

      timelineRef.current = next;
      if (spacerRef.current) {
        spacerRef.current.style.height = `${next.total + next.vh}px`;
      }

      if (!initialised.current) {
        initialised.current = true;
        const fromHash = sections.findIndex(
          (s) => `#${s.id}` === window.location.hash,
        );
        syncTo(fromHash > 0 ? next.starts[fromHash] : 0);
      } else if (loc && !tweening.current) {
        const mapped = toScroll(next, loc);
        if (Math.abs(mapped - window.scrollY) > 1) syncTo(mapped);
      }

      version.set(version.get() + 1);
      updateFromScroll(window.scrollY);
    });
  }, [sections, syncTo, updateFromScroll, version]);

  const lastWidth = useRef(0);
  const lastHeight = useRef(0);

  const handleHeight = useCallback(
    (k: number, height: number) => {
      if (heights.current[k] === height) return;
      heights.current[k] = height;
      rebuild();
    },
    [rebuild],
  );

  useEffect(() => {
    version.set(version.get() + 1);
  }, [reduced, version]);

  // Activate the stage for the background and own scroll restoration.
  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    setStageSignal({ active: true, warp: 0 });
    lastWidth.current = window.innerWidth;
    lastHeight.current = window.innerHeight;
    return () => {
      history.scrollRestoration = previousRestoration;
      setStageSignal({ active: false, warp: 0 });
    };
  }, []);

  useEffect(() => smoothY.on("change", updateFromScroll), [smoothY, updateFromScroll]);

  useEffect(() => {
    const settle = () => {
      const tl = timelineRef.current;
      if (!tl || touching.current || tweening.current) return;
      const { index, t, zone } = locate(tl, window.scrollY);
      if (zone !== "travel" || t <= 0 || t >= 1) return;
      animateTo(t < 0.5 ? travelStart(tl, index) : tl.starts[index + 1], SETTLE_MS);
    };

    const scheduleSettle = () => {
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(settle, SETTLE_DELAY_MS);
    };

    const handleScroll = () => {
      scrollY.set(window.scrollY);
      if (!tweening.current) scheduleSettle();
    };

    const handleWheel = () => cancelTween();
    const handleTouchStart = () => {
      touching.current = true;
      cancelTween();
    };
    const handleTouchEnd = () => {
      touching.current = false;
      scheduleSettle();
    };

    const handleResize = () => {
      // Mobile browser bars resize the viewport constantly; ignore small changes.
      const widthChanged = window.innerWidth !== lastWidth.current;
      const heightChanged =
        Math.abs(window.innerHeight - lastHeight.current) > 150;
      if (!widthChanged && !heightChanged) return;
      lastWidth.current = window.innerWidth;
      lastHeight.current = window.innerHeight;
      rebuild();
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isTypingTarget(e.target) || isInDialog(e.target)) return;
      const tl = timelineRef.current;
      if (!tl) return;

      let dir = 0;
      let step = ARROW_STEP_PX;
      if (e.key === "ArrowDown") dir = 1;
      else if (e.key === "ArrowUp") dir = -1;
      else if (e.key === "PageDown" || e.key === "PageUp" || e.key === " ") {
        if (e.key === " ") {
          const tag = (e.target as HTMLElement | null)?.tagName;
          if (tag === "BUTTON" || tag === "A" || tag === "SUMMARY") return;
          dir = e.shiftKey ? -1 : 1;
        } else {
          dir = e.key === "PageDown" ? 1 : -1;
        }
        step = tl.vh * 0.85;
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        go(e.key === "Home" ? 0 : count - 1);
        return;
      }
      if (!dir) return;
      e.preventDefault();

      const loc = locate(tl, window.scrollY);
      const extra = tl.inner[loc.index];
      const last = loc.index === count - 1;

      if (loc.zone === "travel") {
        animateTo(
          dir > 0 ? tl.starts[loc.index + 1] : travelStart(tl, loc.index),
          NEIGHBOUR_JUMP_MS,
        );
        return;
      }

      // Tall sections read through their own content before moving on.
      if (extra > 0) {
        if (dir > 0 && loc.inner < extra - 1) {
          animateTo(
            innerStart(tl, loc.index) + Math.min(extra, loc.inner + step),
            KEY_SCROLL_MS,
          );
          return;
        }
        if (dir < 0 && loc.inner > 1) {
          animateTo(
            innerStart(tl, loc.index) + Math.max(0, loc.inner - step),
            KEY_SCROLL_MS,
          );
          return;
        }
      }

      if (dir > 0 && !last) {
        animateTo(tl.starts[loc.index + 1], NEIGHBOUR_JUMP_MS);
      } else if (dir < 0 && loc.index > 0) {
        animateTo(travelStart(tl, loc.index - 1), NEIGHBOUR_JUMP_MS);
      }
    };

    // Tabbing to something below the fold of a tall section scrolls it into view.
    const handleFocusIn = (e: FocusEvent) => {
      const tl = timelineRef.current;
      const target = e.target;
      if (!tl || !(target instanceof HTMLElement)) return;
      const panel = target.closest<HTMLElement>("[data-stage-panel]");
      if (!panel) return;
      const loc = locate(tl, window.scrollY);
      if (panel.dataset.stagePanel !== sections[loc.index].id) return;
      const extra = tl.inner[loc.index];
      if (!extra) return;

      const rect = target.getBoundingClientRect();
      let delta = 0;
      if (rect.bottom > tl.vh - FOOT_CLEARANCE_PX) {
        delta = rect.bottom - (tl.vh - FOOT_CLEARANCE_PX);
      } else if (rect.top < HEADER_CLEARANCE_PX) {
        delta = rect.top - HEADER_CLEARANCE_PX;
      }
      if (!delta) return;
      const nextInner = Math.min(extra, Math.max(0, loc.inner + delta));
      if (Math.abs(nextInner - loc.inner) > 1) {
        animateTo(innerStart(tl, loc.index) + nextInner, KEY_SCROLL_MS);
      }
    };

    scrollY.set(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKey);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      clearTimeout(settleTimer.current);
      cancelTween();
      cancelAnimationFrame(rebuildFrame.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("touchcancel", handleTouchEnd);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [animateTo, cancelTween, count, go, rebuild, scrollY, sections]);

  // Header nav clicks set the active section and bump timeOfLastClick.
  const mountClick = useRef(timeOfLastClick);
  useEffect(() => {
    if (timeOfLastClick === mountClick.current) return;
    const target = sections.findIndex(
      (s) => s.nav === activeSectionRef.current,
    );
    if (target >= 0) go(target);
  }, [timeOfLastClick, sections, go]);

  // Section components still report themselves in view while fading
  // through a fly-through; the stage's position is the source of truth.
  useEffect(() => {
    if (Date.now() - timeOfLastClick < 1000) return;
    const nav = sections[activeIndex]?.nav;
    if (nav && activeSection !== nav) setActiveSection(nav);
  }, [activeSection, activeIndex, sections, setActiveSection, timeOfLastClick]);

  return (
    <>
      <div
        ref={spacerRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 w-px"
      />

      <div
        className="fixed inset-0 z-10 transition-opacity ease-out"
        style={{ opacity: fading ? 0 : 1, transitionDuration: `${FADE_MS}ms` }}
      >
        {sections.map((section, k) => (
          <StagePanel
            key={section.id}
            section={section}
            k={k}
            y={smoothY}
            version={version}
            timeline={timelineRef}
            reducedRef={reducedRef}
            onHeight={handleHeight}
          />
        ))}
      </div>

      <nav
        aria-label="Sections"
        className="fixed right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex"
      >
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to ${s.label}`}
            aria-current={i === activeIndex ? "true" : undefined}
            className="group flex items-center gap-3"
          >
            <span className="pointer-events-none font-mono text-[10px] uppercase tracking-[0.2em] text-swiss-text-secondary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {s.label}
            </span>
            <span
              className={`block w-[3px] rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "h-6 bg-swiss-accent"
                  : "h-2 bg-swiss-text-secondary/50 group-hover:bg-swiss-text"
              }`}
            />
          </button>
        ))}
      </nav>

      <div className="pointer-events-none fixed bottom-4 left-1/2 z-20 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-swiss-text-secondary sm:hidden">
        {activeIndex + 1} / {count}
      </div>

      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: activeIndex === 0 ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none fixed bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-swiss-text-secondary sm:flex"
      >
        Scroll
        <motion.span
          animate={reduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          &darr;
        </motion.span>
      </motion.div>
    </>
  );
}
