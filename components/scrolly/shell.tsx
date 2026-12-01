"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { resetScene } from "./scene";

/**
 * Shared frame for every scrolly page: cancels the body top padding so the
 * first chapter can fill the viewport, draws the thin progress bar, and puts
 * the background scene back to its defaults when the page unmounts.
 */
export default function ScrollyShell({
  children,
}: {
  children: (reduced: boolean) => React.ReactNode;
}) {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => () => resetScene(), []);

  return (
    <main className="-mt-28 sm:-mt-36">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[1000] h-[2px] origin-left bg-swiss-accent"
      />
      {children(reduced)}
    </main>
  );
}
