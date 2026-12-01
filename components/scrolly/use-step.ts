"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** A zero-height line across the middle of the viewport: the scrollytelling trigger. */
export const MIDLINE = "-50% 0px -50% 0px";

/** Index of the step currently crossing the trigger line (the middle of the screen by default). */
export function useStep(count: number, rootMargin = MIDLINE) {
  const [active, setActive] = useState(0);
  const nodes = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.step));
          }
        }
      },
      { rootMargin },
    );
    nodes.current.slice(0, count).forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [count, rootMargin]);

  const register = useCallback(
    (i: number) => (el: HTMLElement | null) => {
      nodes.current[i] = el;
    },
    [],
  );

  return { active, register };
}
