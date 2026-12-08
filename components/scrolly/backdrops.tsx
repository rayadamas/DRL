"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";
import {
  claimAudio,
  getAudioOwner,
  releaseAudio,
  subscribeAudio,
} from "@/lib/audio-focus";
import { projectsData, type ProjectData } from "@/lib/data";
import { skillsByCompetency } from "@/lib/product-data";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Darkens the middle of the screen so the text cards stay readable over a busy backdrop. */
function Vignette({ strength = 0.75 }: { strength?: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 60% 70% at 50% 50%, rgb(0 0 0 / ${strength}) 0%, rgb(0 0 0 / ${strength * 0.45}) 55%, transparent 100%)`,
      }}
    />
  );
}

/** One oversized word or figure, crossfading when it changes. */
export function GiantWord({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-[4vw]">
      <AnimatePresence mode="wait">
        <motion.span
          key={text}
          initial={{ opacity: 0, y: "6vh", filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "-6vh", filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: EASE }}
          className={clsx(
            "select-none text-balance text-center font-semibold leading-[0.9] tracking-tight",
            className ?? "text-[22vw] text-white/[0.05]",
          )}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/**
 * The showreel, framed whole between the header and its caption so nothing
 * covers it. Plays only while on screen; the caption fades once it has been read.
 */
export function ReelStage({
  playing,
  showCaption,
}: {
  playing: boolean;
  showCaption: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) video.play().catch(() => {});
    else video.pause();
  }, [playing]);

  useEffect(() => {
    if (ref.current) ref.current.muted = muted;
    if (muted) releaseAudio("reel");
    else claimAudio("reel");
  }, [muted]);

  // A mix starting mutes the reel; unmuting the reel (above) pauses the mix.
  useEffect(() => {
    const unsubscribe = subscribeAudio(() => {
      if (getAudioOwner() === "mix") setMuted(true);
    });
    return () => {
      unsubscribe();
      releaseAudio("reel");
    };
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="aspect-video w-full max-w-[min(100%,calc((100vh_-_15rem)*16/9))] overflow-hidden rounded-xl border border-swiss-border bg-black shadow-2xl">
        <video
          ref={ref}
          src="/visionreel_drl.mp4"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Diamond Ray Louden vision reel"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <motion.p
          animate={{ opacity: showCaption ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="swiss-body text-sm text-swiss-text-secondary"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-swiss-accent">
            Showreel v2
          </span>
          <span className="mx-2 opacity-50">/</span>
          Designed and edited by me.
        </motion.p>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-pressed={!muted}
          className="flex items-center gap-2 rounded-full border border-swiss-border bg-swiss-bg/70 px-4 py-2 text-sm text-swiss-text backdrop-blur transition-colors hover:border-swiss-accent hover:text-swiss-accent"
        >
          {muted ? (
            <HiSpeakerXMark className="h-4 w-4" aria-hidden />
          ) : (
            <HiSpeakerWave className="h-4 w-4" aria-hidden />
          )}
          {muted ? "Sound on" : "Sound off"}
        </button>
      </div>
    </div>
  );
}

export type ProjectFilter = {
  label: string;
  test: (p: ProjectData) => boolean;
};

/** Every project as a tilted wall of tiles; a spotlight blows one up to fill the screen. */
export function ProjectMosaic({
  filter,
  spotlight,
}: {
  filter: ProjectFilter | null;
  spotlight: ProjectData | null;
}) {
  const tiles = [...projectsData, ...projectsData];
  return (
    <>
      <div className="absolute left-1/2 top-1/2 grid w-[150vw] -translate-x-1/2 -translate-y-1/2 -rotate-6 grid-cols-3 gap-2 sm:w-[130vw] sm:grid-cols-5 sm:gap-3">
        {tiles.map((project, i) => {
          const lit = !spotlight && (!filter || filter.test(project));
          return (
            <motion.div
              key={i}
              animate={{
                opacity: spotlight ? 0.06 : lit ? 0.5 : 0.07,
                scale: lit ? 1 : 0.94,
              }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative aspect-[4/3] overflow-hidden rounded-lg"
            >
              <Image
                src={project.imageUrl}
                alt=""
                fill
                sizes="(min-width: 640px) 26vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {spotlight ? (
          <motion.div
            key={spotlight.title}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={spotlight.imageUrl}
              alt=""
              fill
              sizes="100vw"
              className={clsx(
                "object-cover brightness-[0.35] saturate-[0.85]",
                spotlight.imagePosition,
              )}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
      <Vignette />
    </>
  );
}

const ALL_SKILLS = skillsByCompetency.flatMap((group) =>
  group.skills.map((skill) => ({ label: skill.label, category: group.category })),
);

/** Every skill as a field of words; the categories in focus light up. */
export function SkillField({ lit }: { lit: readonly string[] | null }) {
  return (
    <>
      <div className="absolute inset-0 flex items-center justify-center p-[4vw]">
        <ul className="flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-7 sm:gap-y-4">
          {ALL_SKILLS.map((skill, i) => {
            const on = lit === null || lit.includes(skill.category);
            return (
              <motion.li
                key={`${skill.label}-${i}`}
                animate={{ opacity: lit === null ? 0.22 : on ? 0.85 : 0.06 }}
                transition={{ duration: 0.5, delay: on ? (i % 9) * 0.02 : 0 }}
                className={clsx(
                  "whitespace-nowrap text-sm font-medium tracking-tight sm:text-2xl",
                  on && lit !== null ? "text-swiss-accent" : "text-swiss-text",
                )}
              >
                {skill.label}
              </motion.li>
            );
          })}
        </ul>
      </div>
      <Vignette strength={0.6} />
    </>
  );
}

const RACI = ["R", "A", "C", "I"];

/** The four letters of the engagement model, spread across the screen. */
export function RaciLetters({ focus }: { focus: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-between px-[3vw]">
      {RACI.map((letter, i) => (
        <motion.span
          key={letter}
          animate={{ opacity: focus ? 0.12 : 0.05, y: focus ? 0 : 20 }}
          transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
          className="select-none text-[28vw] font-semibold leading-none text-white sm:text-[22vw]"
        >
          {letter}
        </motion.span>
      ))}
    </div>
  );
}

export type Era = { from: number; to: number; label: string };

/** A year axis along the bottom of the screen with the current era lit. */
export function Timeline({
  eras,
  active,
  first,
  last,
}: {
  eras: readonly Era[];
  active: number;
  first: number;
  last: number;
}) {
  const era = eras[active] ?? eras[0];
  const span = last + 1 - first;
  const left = ((era.from - first) / span) * 100;
  const width = ((era.to + 1 - era.from) / span) * 100;
  const years = Array.from({ length: span }, (_, i) => first + i);

  return (
    <>
      <GiantWord text={era.label} className="text-[18vw] text-white/[0.06]" />
      <div className="absolute inset-x-[6vw] top-[14vh] sm:bottom-[13vh] sm:top-auto">
        <div className="relative h-px bg-white/15">
          <motion.div
            className="absolute -top-px h-[3px] rounded-full bg-swiss-accent shadow-[0_0_16px_rgba(255,138,61,0.8)]"
            animate={{ left: `${left}%`, width: `${width}%` }}
            transition={{ duration: 0.7, ease: EASE }}
          />
        </div>
        <ol className="relative mt-3 h-4 font-mono text-[9px] tabular-nums text-swiss-text-secondary sm:text-[11px]">
          {years.map((year) => {
            const on = year >= era.from && year <= era.to;
            return (
              <li
                key={year}
                style={{ left: `${((year - first + 0.5) / span) * 100}%` }}
                className={clsx(
                  "absolute -translate-x-1/2 transition-colors duration-500",
                  on ? "text-swiss-accent" : "opacity-40",
                  year % 2 === 1 && !on && "hidden sm:block",
                )}
              >
                {year}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
