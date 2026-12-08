"use client";

import { useEffect } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useInView } from "react-intersection-observer";
import { BsPauseFill, BsPlayFill } from "react-icons/bs";
import { HiArrowUpRight } from "react-icons/hi2";
import { scrollToMix, useMixPlayer } from "@/components/mix-player";
import { formatTime, mixes, type Mix } from "@/lib/mixes";
import { GiantWord } from "./backdrops";
import { Chapter, type Step } from "./chapter";
import type { Scene } from "./scene";
import { Swap, eyebrow, strong } from "./ui";

const MIXES_SCENE: Partial<Scene> = { dust: 0.45, globeScale: 1.15, dunes: 0.8 };
const MIX_STEP_SCENES: Partial<Scene>[] = [
  {},
  { globeScale: 1.05, dunes: 0.95 },
  { globeScale: 1.25, dunes: 0.7 },
  { globeScale: 1.4, dunes: 0.55 },
];

const chip =
  "rounded-full border border-swiss-border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide";

function MixIntro() {
  return (
    <div className="text-center">
      <p className="mb-2 text-5xl font-semibold tracking-tight text-swiss-accent sm:text-6xl">
        {mixes.length} mixes
      </p>
      <p>
        House, R&amp;B and hip hop. {strong("Press play and keep scrolling")},
        the music follows you.
      </p>
    </div>
  );
}

/** Seek bar: a styled track with a transparent range input over it for pointer and keys. */
function SeekBar({ mix }: { mix: Mix }) {
  const { current, time, duration, seek } = useMixPlayer();
  const isCurrent = current?.id === mix.id;
  const total = isCurrent ? duration : mix.length;
  const elapsed = isCurrent ? time : 0;
  const pct = total > 0 ? Math.min(100, (elapsed / total) * 100) : 0;

  return (
    <div className="min-w-0 flex-1">
      <div className="relative flex h-6 items-center">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-swiss-accent"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={Math.max(1, Math.floor(total))}
          step={1}
          value={Math.floor(elapsed)}
          disabled={!isCurrent}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label={`Seek in ${mix.title}`}
          aria-valuetext={`${formatTime(elapsed)} of ${formatTime(total)}`}
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
        />
        <div className="pointer-events-none absolute inset-x-0 h-1.5 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-swiss-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-swiss-card" />
      </div>
      <div className="flex justify-between font-mono text-[11px] tabular-nums">
        <span>{formatTime(elapsed)}</span>
        <span>{formatTime(total)}</span>
      </div>
    </div>
  );
}

function PlayButton({ mix }: { mix: Mix }) {
  const { current, playing, loading, toggle } = useMixPlayer();
  const isCurrent = current?.id === mix.id;
  const isPlaying = isCurrent && playing;
  return (
    <button
      type="button"
      onClick={() => toggle(mix.id)}
      aria-label={isPlaying ? `Pause ${mix.title}` : `Play ${mix.title}`}
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-swiss-accent text-swiss-bg shadow-[0_0_24px_rgb(255_138_61/0.35)] transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-swiss-text"
    >
      {isCurrent && loading ? (
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-swiss-bg border-t-transparent" />
      ) : isPlaying ? (
        <BsPauseFill className="h-7 w-7" aria-hidden />
      ) : (
        <BsPlayFill className="ml-1 h-7 w-7" aria-hidden />
      )}
    </button>
  );
}

function MixCard({ mix, index }: { mix: Mix; index: number }) {
  const { failed } = useMixPlayer();
  return (
    <div className="text-left">
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-swiss-border sm:h-24 sm:w-24">
          <Image
            src={mix.cover}
            alt={`${mix.title} cover art`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className={`${eyebrow} mb-1 text-swiss-accent`}>
            {String(index + 1).padStart(2, "0")} / {String(mixes.length).padStart(2, "0")}
            <span className="mx-1.5 opacity-50">&middot;</span>
            {formatTime(mix.length)}
          </p>
          <h3 className="swiss-heading text-2xl text-swiss-text">{mix.title}</h3>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {mix.tags.map((tag) => (
          <li key={tag} className={chip}>
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center gap-4">
        <PlayButton mix={mix} />
        <SeekBar mix={mix} />
      </div>
      <div className="mt-4 flex min-h-[1.25rem] flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
        {failed === mix.id ? (
          <p role="alert" className="text-swiss-text">
            This mix didn&rsquo;t load. Mixcloud has the full set.
          </p>
        ) : null}
        <a
          href={mix.mixcloud}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-swiss-accent hover:underline"
        >
          Full mix on Mixcloud
          <HiArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );
}

/** Which mix is playing, when it isn't the one on the card. Its space is always held so the card never jumps. */
function NowPlaying({ shown }: { shown: Mix | null }) {
  const { current, playing } = useMixPlayer();
  const visible = !!current && current.id !== shown?.id;
  return (
    <div className="mb-4 flex h-6 items-center justify-center">
      {visible ? (
        <button
          type="button"
          onClick={() => scrollToMix(current.id)}
          className="flex items-center gap-2 rounded-full border border-swiss-border px-3 py-0.5 text-xs text-swiss-text transition-colors hover:border-swiss-accent hover:text-swiss-accent"
        >
          <span
            aria-hidden
            className={clsx(
              "h-1.5 w-1.5 rounded-full bg-swiss-accent",
              playing && "animate-pulse",
            )}
          />
          {playing ? "Now playing" : "Paused"}: {current.title}
        </button>
      ) : null}
    </div>
  );
}

const MIX_STEPS: Step[] = [
  { body: <MixIntro /> },
  ...mixes.map((mix, i) => ({
    scene: MIX_STEP_SCENES[i + 1],
    body: <MixCard mix={mix} index={i} />,
  })),
];

export function MixesChapter({ reduced }: { reduced: boolean }) {
  const { setChapterInView } = useMixPlayer();
  const { ref, inView } = useInView();
  useEffect(() => setChapterInView(inView), [inView, setChapterInView]);

  return (
    <div ref={ref}>
      <Chapter
        id="mixes"
        nav="Mixes"
        index={2}
        title="Mixes"
        scene={MIXES_SCENE}
        steps={MIX_STEPS}
        reduced={reduced}
        pinnedStepVh={60}
        pinned={(active) => {
          const mix = active > 0 ? mixes[active - 1] : null;
          return (
            <div className="glass-panel swiss-body w-full max-w-xl leading-relaxed text-swiss-text-secondary">
              <NowPlaying shown={mix} />
              <div className="flex min-h-[17rem] items-center sm:min-h-[15.5rem]">
                <div className="w-full">
                  <Swap id={active}>
                    {mix ? <MixCard mix={mix} index={active - 1} /> : <MixIntro />}
                  </Swap>
                </div>
              </div>
            </div>
          );
        }}
        backdrop={(active) => (
          <GiantWord
            text={active > 0 ? mixes[active - 1].genre : "Mixes"}
            className="whitespace-nowrap text-[18vw] text-[rgb(255_138_61/0.1)]"
          />
        )}
      />
    </div>
  );
}
