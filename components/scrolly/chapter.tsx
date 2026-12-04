"use client";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import clsx from "clsx";
import SectionHeading from "@/components/section-heading";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { SectionName } from "@/lib/types";
import { applyScene, type Scene } from "./scene";
import { MIDLINE, useStep } from "./use-step";

export type Step = {
  /** The card's content. In a pinned chapter it is only shown with reduced motion. */
  body: React.ReactNode;
  /** Sits straight on the scene with no glass card, for title moments. */
  bare?: boolean;
  /** `wide` for lists and chips, `full` for tables. */
  width?: "wide" | "full";
  /** A small scene change while this step is active, layered over the chapter's. */
  scene?: Partial<Scene>;
};

type ChapterProps = {
  id: string;
  /** Header link to highlight while this chapter is on screen, if any. */
  nav?: SectionName;
  index?: number;
  title?: string;
  scene: Partial<Scene>;
  steps: readonly Step[];
  /** Pinned full-screen graphic behind the cards. Decorative: the cards carry the content. */
  backdrop?: (active: number, inView: boolean) => React.ReactNode;
  /**
   * Replaces the scrolling cards with one card held in place while the steps
   * scroll past underneath it, re-rendered for each step.
   */
  pinned?: (active: number, inView: boolean) => React.ReactNode;
  /** Scroll distance per step in a pinned chapter. */
  pinnedStepVh?: number;
  /** Regular, non-stepped content after the steps. */
  after?: React.ReactNode;
  reduced: boolean;
};

const CARD_WIDTH = { wide: "max-w-2xl", full: "max-w-5xl" } as const;

/**
 * One chapter of the pinned-scene story: the background and a full-screen
 * backdrop stay put while text cards scroll over them, and each card that
 * crosses the middle of the screen becomes the active step.
 */
export function Chapter({
  id,
  nav,
  index,
  title,
  scene,
  steps,
  backdrop,
  pinned,
  pinnedStepVh = 60,
  after,
  reduced,
}: ChapterProps) {
  const { active, register } = useStep(steps.length);
  const { ref, inView } = useInView({ rootMargin: MIDLINE });
  const { setActiveSection, timeOfLastClick } = useActiveSectionContext();
  const entered = useRef(false);

  const stepScene = steps[active]?.scene;
  useEffect(() => {
    if (!inView) {
      entered.current = false;
      return;
    }
    applyScene({ ...scene, ...stepScene }, reduced, !entered.current);
    entered.current = true;
  }, [inView, scene, stepScene, reduced]);

  useEffect(() => {
    if (nav && inView && Date.now() - timeOfLastClick > 1000) {
      setActiveSection(nav);
    }
  }, [inView, nav, setActiveSection, timeOfLastClick]);

  return (
    <section ref={ref} id={id} className="relative min-h-screen">
      {backdrop && !reduced ? (
        <div
          aria-hidden
          className={clsx(
            "pointer-events-none sticky top-0 -mb-[100vh] h-screen overflow-hidden transition-opacity duration-700",
            inView ? "opacity-100" : "opacity-0",
          )}
        >
          {backdrop(active, inView)}
        </div>
      ) : null}

      {index !== undefined && title ? (
        <div className="relative px-4 pt-[30vh]">
          <SectionHeading index={index}>{title}</SectionHeading>
        </div>
      ) : null}

      {pinned && !reduced ? (
        <div className="relative">
          <div className="sticky top-0 flex h-screen items-center justify-center px-4 pb-6 pt-28 sm:pt-24">
            {pinned(active, inView)}
          </div>
          <div aria-hidden className="pointer-events-none -mt-[100vh]">
            {steps.map((_, i) => (
              <div
                key={i}
                ref={register(i)}
                data-step={i}
                style={{ height: `${pinnedStepVh}vh` }}
              />
            ))}
          </div>
        </div>
      ) : (
        steps.map((step, i) => (
          <div
            key={i}
            ref={register(i)}
            data-step={i}
            className={clsx(
              "relative flex items-center justify-center px-4",
              reduced ? "py-8" : step.bare ? "min-h-screen" : "min-h-[85vh]",
            )}
          >
            <div
              className={clsx(
                "w-full",
                step.bare
                  ? clsx(
                      "text-center",
                      step.width ? CARD_WIDTH[step.width] : "max-w-3xl",
                    )
                  : clsx(
                      "glass-panel swiss-body leading-relaxed text-swiss-text-secondary",
                      step.width ? CARD_WIDTH[step.width] : "max-w-xl text-center",
                    ),
              )}
            >
              {/* Dim the text, not the glass card: opacity on the card would stop its blur. */}
              <div
                className={clsx(
                  "transition-opacity duration-500",
                  !reduced && active !== i ? "opacity-35" : "opacity-100",
                )}
              >
                {step.body}
              </div>
            </div>
          </div>
        ))
      )}

      {after}
    </section>
  );
}
