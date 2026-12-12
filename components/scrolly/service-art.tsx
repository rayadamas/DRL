"use client";

import Image from "next/image";
import { useInView } from "react-intersection-observer";

/*
 * Banner art for the /services cards. Two real images (the drl.bio screenshot
 * and the DIA mix covers) and five drawn illustrations in the house tokens.
 * The drawings carry shapes and labels only, never numbers that read as results.
 */

const ACCENT = "var(--color-accent)";
const BORDER = "var(--color-border)";
const MUTED = "#3a3a3a";
const LABEL = "var(--color-text-secondary)";
const mono = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };

/**
 * The 16:9 frame every card banner sits in, with a soft glow and a one-time
 * fade-in. A CSS transition, so reduced motion is handled by `motion-reduce`.
 */
export function Banner({ children }: { children: React.ReactNode }) {
  const { ref, inView } = useInView({
    fallbackInView: true,
    triggerOnce: true,
    rootMargin: "0px 0px -10% 0px",
  });
  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] overflow-hidden border-b border-swiss-border bg-swiss-bg"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgb(255_138_61/0.16),transparent_65%)]"
      />
      <div
        className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
          inView ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Art({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 320 180"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

function Label({
  x,
  y,
  children,
  fill = LABEL,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={7}
      letterSpacing={1.4}
      fill={fill}
      textAnchor={anchor}
      style={mono}
    >
      {children}
    </text>
  );
}

/* 01 Job Search Operations: a pipeline that narrows left to right. */
export function PipelineArt() {
  const cols = [
    { x: 24, label: "APPLIED", rows: 6 },
    { x: 124, label: "REPLIED", rows: 3 },
    { x: 224, label: "INTERVIEW", rows: 1 },
  ];
  return (
    <Art>
      {cols.map((c, ci) => (
        <g key={c.label}>
          <Label x={c.x} y={30}>
            {c.label}
          </Label>
          <line x1={c.x} y1={36} x2={c.x + 72} y2={36} stroke={BORDER} />
          {Array.from({ length: c.rows }, (_, r) => (
            <rect
              key={r}
              x={c.x}
              y={44 + r * 16}
              width={ci === 2 ? 72 : 72 - ((r * 7) % 20)}
              height={9}
              rx={2}
              fill={ci === 2 ? ACCENT : MUTED}
              opacity={ci === 2 ? 1 : 1 - r * 0.08}
            />
          ))}
        </g>
      ))}
      <path
        d="M100 48 C112 48 112 48 124 48 M200 48 C212 48 212 48 224 48"
        stroke={ACCENT}
        strokeWidth={1.5}
        fill="none"
      />
      <circle cx={100} cy={48} r={2.5} fill={ACCENT} />
      <circle cx={200} cy={48} r={2.5} fill={ACCENT} />
      <g transform="translate(206 140)">
        <rect width={92} height={18} rx={9} fill="none" stroke={ACCENT} />
        <path
          d="M10 9.5 l3 3 l6 -6"
          stroke={ACCENT}
          strokeWidth={1.5}
          fill="none"
        />
        <Label x={24} y={12} fill={ACCENT}>
          NO DUPES
        </Label>
      </g>
    </Art>
  );
}

/* 03 Project Management: lanes, milestones, and a today line. */
export function TimelineArt() {
  const lanes = [
    [
      [30, 70],
      [120, 60],
    ],
    [
      [60, 90],
      [170, 50],
    ],
    [
      [40, 40],
      [100, 110],
    ],
    [
      [150, 80],
      [240, 50],
    ],
  ];
  const milestones = [
    [100, 0],
    [230, 1],
    [140, 2],
    [290, 3],
  ];
  return (
    <Art>
      {["W1", "W2", "W3", "W4", "W5", "W6"].map((w, i) => (
        <Label key={w} x={30 + i * 46} y={26}>
          {w}
        </Label>
      ))}
      <line x1={24} y1={34} x2={300} y2={34} stroke={BORDER} />
      {lanes.map((bars, li) =>
        bars.map(([x, w], bi) => (
          <rect
            key={`${li}-${bi}`}
            x={x}
            y={48 + li * 30}
            width={w}
            height={12}
            rx={3}
            fill={MUTED}
          />
        )),
      )}
      {milestones.map(([x, li]) => (
        <rect
          key={`${x}-${li}`}
          x={x - 5}
          y={49 + li * 30}
          width={10}
          height={10}
          fill={ACCENT}
          transform={`rotate(45 ${x} ${54 + li * 30})`}
        />
      ))}
      <line
        x1={180}
        y1={38}
        x2={180}
        y2={168}
        stroke={ACCENT}
        strokeDasharray="3 3"
      />
      <Label x={184} y={166} fill={ACCENT}>
        TODAY
      </Label>
    </Art>
  );
}

/* 04 Personal Operating Systems: an unlabeled vault graph around one hub. */
export function GraphArt() {
  const hub = [160, 92];
  const ring = [
    [96, 52],
    [124, 34],
    [196, 36],
    [228, 60],
    [244, 104],
    [216, 140],
    [164, 154],
    [110, 140],
    [80, 104],
    [132, 72],
    [194, 112],
    [140, 118],
  ];
  const outer = [
    [56, 70, 0],
    [70, 140, 8],
    [276, 82, 4],
    [262, 150, 5],
    [178, 14, 2],
    [40, 112, 8],
  ];
  return (
    <Art>
      {ring.map(([x, y], i) => (
        <line
          key={`h${i}`}
          x1={hub[0]}
          y1={hub[1]}
          x2={x}
          y2={y}
          stroke={BORDER}
        />
      ))}
      {ring.map(([x, y], i) => {
        const [nx, ny] = ring[(i + 1) % ring.length];
        return (
          <line
            key={`r${i}`}
            x1={x}
            y1={y}
            x2={nx}
            y2={ny}
            stroke={BORDER}
            opacity={0.6}
          />
        );
      })}
      {outer.map(([x, y, to], i) => (
        <line
          key={`o${i}`}
          x1={x}
          y1={y}
          x2={ring[to][0]}
          y2={ring[to][1]}
          stroke={BORDER}
          opacity={0.5}
        />
      ))}
      {outer.map(([x, y], i) => (
        <circle key={`oc${i}`} cx={x} cy={y} r={2.5} fill={MUTED} />
      ))}
      {ring.map(([x, y], i) => (
        <circle
          key={`c${i}`}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 5 : 3.5}
          fill={i === 9 ? ACCENT : "#5a5a5a"}
        />
      ))}
      <circle cx={hub[0]} cy={hub[1]} r={16} fill={ACCENT} opacity={0.15} />
      <circle cx={hub[0]} cy={hub[1]} r={8} fill={ACCENT} />
    </Art>
  );
}

/* 06 Custom Playlists: sequenced tracks with a tempo curve across them. */
export function PlaylistArt() {
  const rows = [0, 1, 2, 3, 4];
  return (
    <Art>
      <path
        d="M24 150 C70 140 100 60 160 56 S240 96 296 90"
        stroke={ACCENT}
        strokeWidth={2}
        fill="none"
        opacity={0.9}
      />
      {rows.map((r) => {
        const y = 30 + r * 26;
        return (
          <g key={r}>
            <rect
              x={24}
              y={y}
              width={272}
              height={20}
              rx={4}
              fill="#121212"
              fillOpacity={0.6}
              stroke={BORDER}
            />
            <path
              d={`M34 ${y + 6} l7 4 l-7 4 z`}
              fill={r === 2 ? ACCENT : LABEL}
            />
            <Label
              x={50}
              y={y + 13}
              fill={r === 2 ? ACCENT : LABEL}
            >{`0${r + 1}`}</Label>
            <rect
              x={70}
              y={y + 7}
              width={110 - ((r * 23) % 40)}
              height={6}
              rx={3}
              fill={MUTED}
            />
            <rect x={262} y={y + 7} width={22} height={6} rx={3} fill={MUTED} />
          </g>
        );
      })}
      <Label x={296} y={170} fill={ACCENT} anchor="end">
        TEMPO
      </Label>
    </Art>
  );
}

/* 07 Wellness Accountability: two weeks of check-ins with a streak line. */
export function WeekArt() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const weeks = [
    [1, 1, 0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1],
  ];
  const x = (i: number) => 76 + i * 35;
  return (
    <Art>
      {days.map((d, i) => (
        <Label key={i} x={x(i)} y={34} anchor="middle">
          {d}
        </Label>
      ))}
      {weeks.map((week, wi) => {
        const y = 70 + wi * 50;
        return (
          <g key={wi}>
            {wi === 1 ? (
              <line
                x1={x(0)}
                y1={y}
                x2={x(6)}
                y2={y}
                stroke={ACCENT}
                strokeWidth={2}
              />
            ) : null}
            {week.map((done, i) => (
              <g key={i}>
                <circle
                  cx={x(i)}
                  cy={y}
                  r={11}
                  fill={done ? (wi === 1 ? ACCENT : "#2a2a2a") : "#0a0a0a"}
                  stroke={done ? "none" : BORDER}
                  strokeDasharray={done ? undefined : "2 2"}
                />
                {done ? (
                  <path
                    d={`M${x(i) - 4.5} ${y} l3 3 l6 -6`}
                    stroke={wi === 1 ? "#0a0a0a" : LABEL}
                    strokeWidth={1.8}
                    fill="none"
                  />
                ) : null}
              </g>
            ))}
          </g>
        );
      })}
      <Label x={24} y={74}>
        WK 1
      </Label>
      <Label x={24} y={124} fill={ACCENT}>
        WK 2
      </Label>
    </Art>
  );
}

/* 02 Website Design & Development: the real drl.bio hero in a browser frame. */
export function BrowserFrame({
  src,
  alt,
  url,
}: {
  src: string;
  alt: string;
  url: string;
}) {
  return (
    <div className="absolute inset-x-5 bottom-0 top-5 overflow-hidden rounded-t-lg border border-b-0 border-swiss-border bg-swiss-card shadow-2xl sm:inset-x-8 sm:top-7">
      <div className="flex h-6 items-center gap-1.5 border-b border-swiss-border px-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-swiss-border"
          />
        ))}
        <span className="mx-auto rounded-full border border-swiss-border px-3 font-mono text-[9px] leading-4 tracking-[0.15em] text-swiss-text-secondary">
          {url}
        </span>
      </div>
      <div className="relative h-[calc(100%-1.5rem)]">
        <Image
          loading="eager"
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 480px, 90vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/* 05 DJ Booking: the three real mix covers, fanned. */
export function CoverStack({
  covers,
}: {
  covers: { src: string; alt: string }[];
}) {
  const tilt = [-10, 0, 10];
  const shift = ["-62%", "-50%", "-38%"];
  return (
    <div className="absolute inset-0">
      {covers.map((c, i) => (
        <div
          key={c.src}
          className="absolute top-1/2 aspect-square h-[72%] overflow-hidden rounded-md border border-swiss-border shadow-2xl"
          style={{
            left: "50%",
            transform: `translate(${shift[i]}, -50%) rotate(${tilt[i]}deg)`,
            zIndex: i === 1 ? 2 : 1,
          }}
        >
          <Image
            loading="eager"
            src={c.src}
            alt={c.alt}
            fill
            sizes="200px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

/* 04 Personal Operating Systems: Diamond's real vault graph, no titles shown. */
export function ScreenFrame({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <div className="absolute inset-0">
      <Image
        loading="eager"
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 520px, 90vw"
        className="object-cover"
      />
      <span className="absolute bottom-3 left-3 rounded-full border border-swiss-border bg-swiss-bg/80 px-3 font-mono text-[9px] uppercase leading-5 tracking-[0.18em] text-swiss-text-secondary">
        {label}
      </span>
    </div>
  );
}
