"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { HiChevronDown } from "react-icons/hi2";
import { acronymTooltip } from "@/lib/acronyms";

export const HEADSHOT = "/Corporate headshot with cinematic amber gradient.png";
export const HOME_PORTRAIT = "/Upward Gaze Amid Copper Sparkles.png";
export const EASE = [0.16, 1, 0.3, 1] as const;

export const strong = (text: React.ReactNode, title?: string) => (
  <span title={title} className="font-medium text-swiss-text">
    {text}
  </span>
);

/** An acronym or term whose expansion shows as a hover tooltip. */
export const term = (text: string) => (
  <span title={acronymTooltip(text)} className="cursor-help">
    {text}
  </span>
);

export const pad = (n: number) => String(n).padStart(2, "0");

export const eyebrow = "font-mono text-[11px] uppercase tracking-[0.25em]";

/**
 * True only while the node is on screen. Use it to stop infinite Framer loops
 * once a card scrolls away so the main thread is not animating off-screen work.
 */
export function useLiveMotion(reduced = false) {
  const { ref, inView } = useInView({
    rootMargin: "15% 0px",
    triggerOnce: false,
  });
  return { ref, live: !reduced && inView };
}

/** Swaps its content in place, for pinned cards that change with each step. */
export function Swap({
  id,
  children,
}: {
  id: React.Key;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.22 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/** The bouncing "Scroll" hint under a hero. */
export function ScrollCue() {
  const { ref, live } = useLiveMotion();
  return (
    <motion.p
      ref={ref}
      aria-hidden
      animate={live ? { y: [0, 8, 0] } : { y: 0 }}
      transition={
        live
          ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.2 }
      }
      className={`${eyebrow} mt-16 flex flex-col items-center gap-2 text-swiss-text-secondary`}
    >
      Scroll
      <HiChevronDown className="h-4 w-4" />
    </motion.p>
  );
}
