"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { BsArrowRight, BsGithub, BsLinkedin } from "react-icons/bs";
import { HiArrowUpRight, HiGlobeAlt } from "react-icons/hi2";
import Contact from "@/components/contact";
import { AvailabilityLine, PresenceDot, RoleLabel } from "@/components/intro";
import LogoBadges from "@/components/logo-badges";
import { MixPlayerProvider } from "@/components/mix-player";
import ProjectPanel from "@/components/project-panel";
import { acronymTooltip } from "@/lib/acronyms";
import {
  claimAudio,
  getAudioOwner,
  releaseAudio,
  subscribeAudio,
} from "@/lib/audio-focus";
import {
  experiencesData,
  projectsData,
  type ExperienceItem,
  type ProjectData,
} from "@/lib/data";
import {
  experienceLogoSrc,
  resolveExperienceLogo,
} from "@/lib/experience-logos";
import { usePresence } from "@/lib/hooks";
import {
  proofData,
  proofIntro,
  proofSummary,
  raciData,
  skillsByCompetency,
} from "@/lib/product-data";
import {
  GiantWord,
  ProjectMosaic,
  RaciLetters,
  ReelStage,
  SkillField,
  Timeline,
  type Era,
  type ProjectFilter,
} from "./backdrops";
import { Chapter, type Step } from "./chapter";
import { MixesChapter } from "./mixes";
import type { Scene } from "./scene";
import {
  EASE,
  HOME_PORTRAIT,
  ScrollCue,
  Swap,
  eyebrow,
  pad,
  strong,
  term,
  useLiveMotion,
} from "./ui";

type ChapterComponent = { reduced: boolean };

const chip =
  "rounded-full border border-swiss-border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide";

/* Home */

/** Bobs its child and pulses a glow in the given color (an "r g b" triplet). */
function Beacon({
  rgb,
  delay,
  reduced,
  children,
}: {
  rgb: string;
  delay: number;
  reduced: boolean;
  children: React.ReactNode;
}) {
  const { ref, live } = useLiveMotion(reduced);
  const glow = (alpha: number, blur: number) =>
    `0 0 ${blur}px rgb(${rgb} / ${alpha})`;
  return (
    <motion.div
      ref={ref}
      className="rounded-full"
      style={{ boxShadow: glow(0.7, 20) }}
      animate={
        live
          ? {
              y: [0, -6, 0],
              boxShadow: [glow(0.45, 12), glow(1, 34), glow(0.45, 12)],
            }
          : { y: 0, boxShadow: glow(0.55, 16) }
      }
      transition={
        live
          ? { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }
          : { duration: 0.2 }
      }
    >
      {children}
    </motion.div>
  );
}

const HOME_SCENE: Partial<Scene> = { dust: 0.5, globeScale: 1, dunes: 1 };

function HomeChapter({ reduced }: ChapterComponent) {
  const present = usePresence();
  const steps: Step[] = [
    {
      bare: true,
      body: (
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative mb-8 h-28 w-28"
          >
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-swiss-card shadow-lg">
              <Image
                src={HOME_PORTRAIT}
                alt="Diamond Ray Louden"
                fill
                priority
                sizes="112px"
                className="object-cover"
              />
            </div>
            <PresenceDot
              active={present}
              size="lg"
              className="absolute bottom-1 right-1"
            />
          </motion.div>
          <h1 className="swiss-heading mb-4 text-5xl text-swiss-text sm:text-7xl">
            Diamond Ray Louden
          </h1>
          <RoleLabel />
          <AvailabilityLine active={present} />
          {!reduced ? <ScrollCue /> : null}
        </div>
      ),
    },
    {
      body: (
        <p className="swiss-heading text-2xl text-swiss-text sm:text-4xl">
          Between the people who build the systems and the leaders who answer
          for them.
        </p>
      ),
    },
    {
      body: (
        <>
          <p className="text-lg">
            {strong("17+ years")} of work across retail, healthcare and tech.
            Today I run {strong("discovery")}, turn{" "}
            {strong("identity and access risk")} into scoped work, and build
            the {strong("AI automation")} that makes the motion repeatable.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Beacon rgb="255 138 61" delay={0} reduced={reduced}>
              <Link
                href="#contact"
                className="group flex items-center gap-2 rounded-full bg-swiss-text px-6 py-3 font-medium text-swiss-bg transition-all duration-300 hover:scale-105 hover:bg-swiss-accent"
              >
                Let&rsquo;s talk
                <BsArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Beacon>
            <Beacon rgb="10 102 194" delay={0.4} reduced={reduced}>
              <a
                href="https://www.linkedin.com/in/diamond-ray/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A66C2] bg-swiss-card text-white transition-all hover:scale-110 hover:bg-[#0A66C2]"
              >
                <BsLinkedin className="h-5 w-5" />
              </a>
            </Beacon>
            <Beacon rgb="255 255 255" delay={0.8} reduced={reduced}>
              <a
                href="https://github.com/rayadamas"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-swiss-card text-white transition-all hover:scale-110 hover:bg-[#181717]"
              >
                <BsGithub className="h-5 w-5" />
              </a>
            </Beacon>
          </div>
        </>
      ),
    },
  ];

  return (
    <Chapter
      id="home"
      nav="Home"
      scene={HOME_SCENE}
      steps={steps}
      reduced={reduced}
      backdrop={(active) => (active > 0 ? <GiantWord text="Hello" /> : null)}
    />
  );
}

/* Showreel */

const REEL_SCENE: Partial<Scene> = { dust: 0.3, globeScale: 0.9, dunes: 0.4 };

/** Scroll distance the reel stays pinned for: the caption shows during the first step only. */
const REEL_HOLD: Step[] = [{ body: null }, { body: null }, { body: null }];

/** The plain-controls reel for reduced motion, yielding to a mix like the pinned one does. */
function ReducedReel() {
  const ref = useRef<HTMLVideoElement>(null);
  const sync = () => {
    const video = ref.current;
    if (video && !video.paused && !video.muted) claimAudio("reel");
    else releaseAudio("reel");
  };
  useEffect(() => {
    const unsubscribe = subscribeAudio(() => {
      if (getAudioOwner() === "mix") ref.current?.pause();
    });
    return () => {
      unsubscribe();
      releaseAudio("reel");
    };
  }, []);
  return (
    <video
      ref={ref}
      src="/visionreel_drl.mp4"
      controls
      playsInline
      preload="metadata"
      aria-label="Diamond Ray Louden vision reel"
      onPlay={sync}
      onPause={sync}
      onVolumeChange={sync}
      className="mb-4 aspect-video w-full rounded-lg"
    />
  );
}

const REEL_REDUCED: Step[] = [
  {
    width: "wide",
    body: (
      <>
        <ReducedReel />
        <p className="text-center text-sm">
          (Showreel v2. Designed and edited by me.)
        </p>
      </>
    ),
  },
];

function ReelChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="reel"
      nav="Home"
      scene={REEL_SCENE}
      steps={reduced ? REEL_REDUCED : REEL_HOLD}
      reduced={reduced}
      backdrop={() => <div className="absolute inset-0 bg-black/55" />}
      pinned={(active, inView) => (
        <ReelStage playing={inView} showCaption={active === 0} />
      )}
      after={
        <div className="relative flex min-h-[70vh] items-center justify-center px-4">
          <div className="glass-panel w-full max-w-3xl text-center">
            <p className={`${eyebrow} mb-5 text-swiss-accent`}>
              Rooms I&rsquo;ve worked and trained in
            </p>
            <div className="[&>div]:!mb-0 [&>div]:!px-0">
              <LogoBadges />
            </div>
          </div>
        </div>
      }
    />
  );
}

/* About */

const ABOUT_SCENE: Partial<Scene> = { dust: 1, globeScale: 1.4, dunes: 0.8 };

const ABOUT_KEYWORDS = [
  "Close to the problem",
  "Applied AI",
  "Across rooms",
  "Behind the decks",
];

const ABOUT_STEPS: Step[] = [
  {
    body: (
      <p>
        I&rsquo;m at my best {strong("close to the problem")}, in the room where
        the question&rsquo;s still half-formed, not three slides into the
        readout.
      </p>
    ),
  },
  {
    body: (
      <p>
        Right now that means {strong("applied AI", acronymTooltip("AI"))}: ten
        Python agents behind one orchestrator in production, retrieval on{" "}
        {term("AWS")} Bedrock, n8n workflows that survive contact with reality,
        and the evaluation rigor I picked up authoring{" "}
        {strong("1,000+ prompt-and-completion pairs")} for a 500K-prompt corpus
        on Amazon&rsquo;s Project Neo. I work in{" "}
        {strong("Python and TypeScript")}, and in Solidity when the problem
        calls for it.
      </p>
    ),
  },
  {
    body: (
      <p>
        The range is the point. Retail floors taught me where the metrics live.
        Accenture put me inside Maserati, Walgreens, Macy&rsquo;s and Mondelez.
        Sales engineering taught me to scope and price what I find. That&rsquo;s
        why I can sit with engineers, operators and a {term("CISO")} in the same
        week {strong("without a translation tax")}.
      </p>
    ),
  },
  {
    body: (
      <p>
        I&rsquo;m also a certified audio engineer and{" "}
        <a
          href="https://www.mixcloud.com/djdiaray/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-swiss-accent underline transition-colors hover:text-swiss-text"
        >
          DJ
        </a>
        . Three of my{" "}
        <a
          href="#mixes"
          className="text-swiss-accent underline transition-colors hover:text-swiss-text"
        >
          mixes
        </a>{" "}
        are right below.
      </p>
    ),
  },
];

function AboutChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="about"
      nav="About"
      index={1}
      title="About"
      scene={ABOUT_SCENE}
      steps={ABOUT_STEPS}
      reduced={reduced}
      backdrop={(active) => (
        <GiantWord
          text={ABOUT_KEYWORDS[active]}
          className="text-[18vw] text-white/[0.08] sm:text-[14vw]"
        />
      )}
    />
  );
}

/* Proof */

const PROOF_SCENE: Partial<Scene> = {
  dust: 0.35,
  globeScale: 0.75,
  dunes: 0.6,
};

/** Intro, one slide per result, then the industries summary. */
const PROOF_SLIDES: { figure: string; label?: string; context: string }[] = [
  proofIntro,
  ...proofData,
  proofSummary,
];
const PROOF_SUMMARY_STEP = PROOF_SLIDES.length - 1;
const PROOF_GLOBE = [0.75, 0.9, 1, 1.1, 1.2, 1.3, 1.5];

function ProofCaption({ active }: { active: number }) {
  const slide = PROOF_SLIDES[active];
  return (
    <p title={acronymTooltip(`${slide.label ?? ""} ${slide.context}`)}>
      {slide.label ? <>{strong(`${slide.label}.`)} </> : null}
      {slide.context}
    </p>
  );
}

/** The five result labels, the active one lit. No figures: they aren't on one scale. */
function ProofList({ active }: { active: number }) {
  const focus = active >= 1 && active <= proofData.length ? active - 1 : null;
  const all = active === PROOF_SUMMARY_STEP;
  return (
    <ul className="mt-5 space-y-1 text-left text-xs sm:text-sm">
      {proofData.map((item, i) => (
        <li
          key={item.label}
          title={acronymTooltip(item.label)}
          className={clsx(
            "flex items-center gap-3 rounded-md px-2 py-1.5 transition-colors duration-500",
            focus === i ? "bg-white/[0.06] text-swiss-text" : all ? "text-swiss-text" : "opacity-50",
          )}
        >
          <span
            aria-hidden
            className={clsx(
              "h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500",
              focus === i || all ? "bg-swiss-accent" : "bg-white/20",
            )}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

const proofFigure = (text: string) => (
  <p className="mb-2 whitespace-nowrap text-5xl font-semibold tracking-tight text-swiss-accent sm:text-6xl">
    {text}
  </p>
);

/** The one card the results scroll through while it stays pinned. */
function ProofCard({ active }: { active: number }) {
  const figure = PROOF_SLIDES[active].figure;
  return (
    <div className="glass-panel swiss-body w-full max-w-xl text-center leading-relaxed text-swiss-text-secondary">
      <Swap id={figure}>{proofFigure(figure)}</Swap>
      <div className="flex h-[10.5rem] items-center justify-center sm:h-[6.5rem]">
        <Swap id={active}>
          <ProofCaption active={active} />
        </Swap>
      </div>
      <ProofList active={active} />
    </div>
  );
}

const PROOF_STEPS: Step[] = PROOF_SLIDES.map((slide, i) => ({
  scene: { globeScale: PROOF_GLOBE[i] },
  body: (
    <>
      {proofFigure(slide.figure)}
      <ProofCaption active={i} />
      <ProofList active={i} />
    </>
  ),
}));

function ProofChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="portfolio"
      nav="Proof"
      index={3}
      title="Proof"
      scene={PROOF_SCENE}
      steps={PROOF_STEPS}
      reduced={reduced}
      pinnedStepVh={55}
      pinned={(active) => <ProofCard active={active} />}
      backdrop={(active) => (
        <GiantWord
          text={PROOF_SLIDES[active].figure}
          className={clsx(
            "whitespace-nowrap text-[rgb(255_138_61/0.13)]",
            PROOF_SLIDES[active].figure.length > 6 ? "text-[12vw]" : "text-[22vw]",
          )}
        />
      )}
    />
  );
}

/* Projects */

const PROJECTS_SCENE: Partial<Scene> = { dust: 1, globeScale: 1.7, dunes: 0.5 };

const PROJECT_FILTERS: (ProjectFilter & {
  copy: (count: number) => React.ReactNode;
})[] = [
  {
    label: "All work",
    test: () => true,
    copy: (n) => <p>{strong(`${n} projects`)}, built or co-built.</p>,
  },
  {
    label: "Creator",
    test: (p) => p.role === "creator",
    copy: (n) => (
      <p>{strong(`${n} as creator`)}: work I conceived and built end to end.</p>
    ),
  },
  {
    label: "Collaborator",
    test: (p) => p.role === "collaborator",
    copy: (n) => (
      <p>{strong(`${n} as collaborator`)}: co-founder and team contributions.</p>
    ),
  },
  {
    label: "AI, Data & Automation",
    test: (p) => p.industries.includes("AI, Data & Automation"),
    copy: (n) => <p>Applied AI threads through {strong(`${n} of them`)}.</p>,
  },
];

function linkLabel(url: string) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "github.com") return "GitHub";
    if (host === "linkedin.com") return "LinkedIn";
    return host;
  } catch {
    return "Open project";
  }
}

function FilterBody({ filter }: { filter: (typeof PROJECT_FILTERS)[number] }) {
  const matching = projectsData.filter(filter.test);
  return (
    <>
      <p className={`${eyebrow} mb-4 text-swiss-accent`}>{filter.label}</p>
      <div className="mb-4 flex justify-center gap-2">
        {matching.slice(0, 5).map((project) => (
          <div
            key={project.title}
            className="relative aspect-[4/3] w-14 overflow-hidden rounded-md border border-swiss-border sm:w-20"
          >
            <Image
              src={project.imageUrl}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      {filter.copy(matching.length)}
    </>
  );
}

function ProjectBody({
  project,
  index,
  onOpen,
}: {
  project: ProjectData;
  index: number;
  onOpen: (project: ProjectData) => void;
}) {
  return (
    <div className="text-left">
      <div className="relative mb-4 aspect-[2/1] overflow-hidden rounded-lg border border-swiss-border">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(min-width: 640px) 640px, 90vw"
          className={`object-cover ${project.imagePosition ?? "object-[center_40%]"}`}
        />
      </div>
      <p className={`${eyebrow} mb-2`}>
        <span className="text-swiss-accent">
          {project.role === "creator" ? "Creator" : "Collaborator"}
        </span>
        <span className="mx-2 opacity-50">/</span>
        {pad(index + 1)} of {projectsData.length}
      </p>
      <h3 className="swiss-heading mb-2 text-2xl text-swiss-text">
        {project.title}
      </h3>
      <p className="line-clamp-4 text-sm sm:line-clamp-none">
        {project.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {[...new Set([...project.industries, ...project.tags])].map((tag) => (
          <li key={tag} title={acronymTooltip(tag)} className={chip}>
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="rounded-full bg-swiss-text px-4 py-2 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent"
        >
          View details &rarr;
        </button>
        {project.liveLink ? (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-swiss-border px-4 py-2 text-sm text-swiss-text transition-colors hover:border-swiss-accent hover:text-swiss-accent"
          >
            <HiGlobeAlt className="h-4 w-4" aria-hidden />
            Live site
          </a>
        ) : null}
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-swiss-border px-4 py-2 text-sm text-swiss-text transition-colors hover:border-swiss-accent hover:text-swiss-accent"
          >
            <HiArrowUpRight className="h-4 w-4" aria-hidden />
            {linkLabel(project.link)}
          </a>
        ) : null}
      </div>
    </div>
  );
}

function ProjectsChapter({ reduced }: ChapterComponent) {
  const [open, setOpen] = useState<ProjectData | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const projectAt = (active: number) =>
    projectsData[active - PROJECT_FILTERS.length] ?? null;

  const steps: Step[] = [
    ...PROJECT_FILTERS.map((filter) => ({
      body: <FilterBody filter={filter} />,
    })),
    ...projectsData.map((project, i) => ({
      width: "wide" as const,
      scene: { dunes: 0.2 },
      body: <ProjectBody project={project} index={i} onOpen={setOpen} />,
    })),
  ];

  return (
    <Chapter
      id="projects"
      nav="Projects"
      index={4}
      title="Projects"
      scene={PROJECTS_SCENE}
      steps={steps}
      reduced={reduced}
      pinnedStepVh={50}
      pinned={(active) => {
        const project = projectAt(active);
        return (
          <div
            className={clsx(
              "glass-panel swiss-body w-full leading-relaxed text-swiss-text-secondary transition-[max-width] duration-500",
              project ? "max-w-2xl" : "max-w-xl text-center",
            )}
          >
            <Swap id={active}>
              {project ? (
                <ProjectBody
                  project={project}
                  index={active - PROJECT_FILTERS.length}
                  onOpen={setOpen}
                />
              ) : (
                <FilterBody filter={PROJECT_FILTERS[active]} />
              )}
            </Swap>
          </div>
        );
      }}
      backdrop={(active) => (
        <ProjectMosaic
          filter={PROJECT_FILTERS[active] ?? null}
          spotlight={projectAt(active)}
        />
      )}
      after={<ProjectPanel project={open} onClose={close} />}
    />
  );
}

/* Skills */

const SKILLS_SCENE: Partial<Scene> = { dust: 0.6, globeScale: 2.4, dunes: 0.25 };

const SKILL_COUNT = skillsByCompetency.reduce((n, g) => n + g.skills.length, 0);

/** Competencies grouped into a few verbs, by their index in `skillsByCompetency`. */
const SKILL_GROUPS = [
  { verb: "Build", groups: [0, 1, 8] },
  { verb: "Secure", groups: [2, 3] },
  { verb: "Connect", groups: [4, 5, 7] },
  { verb: "Measure & sell", groups: [6, 9] },
  { verb: "Create", groups: [10] },
].map((g) => ({
  verb: g.verb,
  categories: g.groups.map((i) => skillsByCompetency[i]),
}));

const SKILL_STEPS: Step[] = [
  {
    body: (
      <p>
        {strong(`${SKILL_COUNT} skills`)} across{" "}
        {strong(`${skillsByCompetency.length} competencies`)}, grouped by what
        they let me do.
      </p>
    ),
  },
  ...SKILL_GROUPS.map((group) => ({
    width: "wide" as const,
    body: (
      <>
        <p className="swiss-heading mb-4 text-2xl text-swiss-text">
          {group.verb}
        </p>
        <div className="space-y-4">
          {group.categories.map((category) => (
            <div key={category.category}>
              <p
                title={acronymTooltip(category.category)}
                className="swiss-label mb-2 text-swiss-accent"
              >
                {category.category}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill.label}
                    title={acronymTooltip(skill.label)}
                    className="rounded-md border border-swiss-border bg-swiss-card px-2.5 py-1 text-xs font-medium text-swiss-text transition-colors duration-300 hover:border-swiss-accent hover:text-swiss-accent"
                  >
                    {skill.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </>
    ),
  })),
];

function SkillsChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="skills"
      nav="Skills"
      index={5}
      title="Skills"
      scene={SKILLS_SCENE}
      steps={SKILL_STEPS}
      reduced={reduced}
      backdrop={(active) => (
        <SkillField
          lit={
            active === 0
              ? null
              : SKILL_GROUPS[active - 1].categories.map((c) => c.category)
          }
        />
      )}
    />
  );
}

/* Engage */

const ENGAGE_SCENE: Partial<Scene> = { dust: 0.8, globeScale: 1.2, dunes: 0.6 };

const RACI_COLS = [
  { key: "r", label: "Responsible" },
  { key: "a", label: "Accountable" },
  { key: "c", label: "Consulted" },
  { key: "i", label: "Informed" },
] as const;

function RaciChart() {
  return (
    <>
      <p className={`${eyebrow} mb-4 text-center text-swiss-accent`}>
        The full picture
      </p>
      <div className="hidden overflow-x-auto rounded-xl border border-swiss-border bg-swiss-card md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-swiss-border bg-white/[0.03]">
              <th className="swiss-label px-4 py-3 font-medium">Domain</th>
              {RACI_COLS.map((col) => (
                <th
                  key={col.key}
                  className="swiss-label px-4 py-3 font-medium text-swiss-accent"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {raciData.map((row) => (
              <tr
                key={row.domain}
                className="border-b border-swiss-border last:border-0"
              >
                <td
                  title={acronymTooltip(row.domain)}
                  className="w-[18%] px-4 py-4 align-top font-medium text-swiss-text"
                >
                  {row.domain}
                </td>
                {RACI_COLS.map((col) => (
                  <td
                    key={col.key}
                    title={acronymTooltip(row[col.key])}
                    className="px-4 py-4 align-top leading-relaxed"
                  >
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="space-y-3 md:hidden">
        {raciData.map((row) => (
          <li
            key={row.domain}
            className="rounded-xl border border-swiss-border bg-swiss-card p-4"
          >
            <h3
              title={acronymTooltip(row.domain)}
              className="swiss-heading mb-3 text-sm text-swiss-text"
            >
              {row.domain}
            </h3>
            <dl className="space-y-2">
              {RACI_COLS.map((col) => (
                <div key={col.key}>
                  <dt className="swiss-label text-[10px] text-swiss-accent">
                    {col.label}
                  </dt>
                  <dd title={acronymTooltip(row[col.key])} className="text-xs">
                    {row[col.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

const ENGAGE_STEPS: Step[] = [
  {
    body: (
      <p>
        Bring me in where {strong("discovery")}, {strong("identity risk")},{" "}
        {strong("applied AI", acronymTooltip("AI"))} or{" "}
        {strong("go-to-market automation")} needs an owner, not a spectator.
      </p>
    ),
  },
  ...raciData.map((row) => ({
    width: "wide" as const,
    body: (
      <>
        <h3
          title={acronymTooltip(row.domain)}
          className="swiss-heading mb-4 text-xl text-swiss-text"
        >
          {row.domain}
        </h3>
        <dl className="space-y-3">
          {RACI_COLS.map((col) => (
            <div
              key={col.key}
              className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
            >
              <dt className="swiss-label text-swiss-accent">{col.label}</dt>
              <dd title={acronymTooltip(row[col.key])} className="text-sm">
                {row[col.key]}
              </dd>
            </div>
          ))}
        </dl>
      </>
    ),
  })),
  { width: "full" as const, body: <RaciChart /> },
  {
    bare: true,
    body: (
      <PageCta
        eyebrow="The short read"
        title="Not A Technical Problem"
        body="Most of what stalls inside these rows isn't a technical problem. It's a decision nobody was assigned to make."
        href="/not-technical"
        label="Read the argument"
      />
    ),
  },
  {
    bare: true,
    body: (
      <PageCta
        eyebrow="The service"
        title="Trust Is A Record"
        body="Recruiters and buyers read your LinkedIn long before they reach out. Here's how to make it start the conversation."
        href="/trust"
        label="See how it works"
      />
    ),
  },
  {
    bare: true,
    body: (
      <PageCta
        eyebrow="Work with me"
        title="Services"
        body="Websites, project management, Obsidian systems, and job searches run like pipelines, plus DJ sets, playlists, and wellness accountability. Every engagement is confidential."
        href="/services"
        label="See the services"
      />
    ),
  },
];

function PageCta({
  eyebrow: kicker,
  title,
  body,
  href,
  label,
}: {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  label: string;
}) {
  const reduced = useReducedMotion();
  const { ref, live } = useLiveMotion(!!reduced);
  const glow = (alpha: number, blur: number) =>
    `0 0 ${blur}px rgb(255 138 61 / ${alpha}), inset 0 0 0 1px rgb(255 138 61 / 0.45)`;
  return (
    <motion.div
      ref={ref}
      className="glass-panel relative mx-auto max-w-xl overflow-hidden !border-transparent !px-6 !py-8 text-center sm:!px-10 sm:!py-10"
      style={{ boxShadow: glow(0.25, 24) }}
      animate={
        live
          ? { boxShadow: [glow(0.15, 18), glow(0.4, 44), glow(0.15, 18)] }
          : { boxShadow: glow(0.22, 20) }
      }
      transition={
        live
          ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.2 }
      }
    >
      <div
        aria-hidden
        className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(255_138_61)] to-transparent"
      />
      <p className={`${eyebrow} mb-3 text-swiss-accent`}>
        {kicker}
      </p>
      <h3 className="swiss-heading text-3xl text-swiss-text sm:text-4xl">
        {title}
      </h3>
      <p className="swiss-body mx-auto mt-4 max-w-md leading-relaxed text-swiss-text-secondary">
        {body}
      </p>
      <Link
        href={href}
        className="group relative mt-7 inline-flex items-center gap-2 overflow-hidden rounded-full bg-swiss-accent px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-swiss-accent-hover"
      >
        {live && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            animate={{ x: ["0%", "400%"] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
          />
        )}
        <span className="relative">{label}</span>
        <BsArrowRight className="relative transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}

function EngageChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="engage"
      nav="Engage"
      index={6}
      title="How I engage"
      scene={ENGAGE_SCENE}
      steps={ENGAGE_STEPS}
      reduced={reduced}
      backdrop={(active) => (
        <RaciLetters focus={active > 0 && active <= raciData.length} />
      )}
    />
  );
}

/* Experience */

const EXPERIENCE_SCENE: Partial<Scene> = {
  dust: 0.7,
  globeScale: 0.9,
  dunes: 0.8,
};

const ERAS: (Era & { title: string; blurb: string })[] = [
  {
    from: 2013,
    to: 2016,
    label: "2013–16",
    title: "Where details carry consequences",
    blurb: "Clinical training, then retail operations where the metrics lived on the floor.",
  },
  {
    from: 2018,
    to: 2021,
    label: "2018–21",
    title: "First builds",
    blurb: "Co-founded Quincy Labs, kept medical billing moving, and studied decentralized finance.",
  },
  {
    from: 2022,
    to: 2022,
    label: "2022",
    title: "Into the consulting rooms",
    blurb: "Accenture client work at Maserati and Walgreens, and hardware-secured Web3 at GridPlus.",
  },
  {
    from: 2023,
    to: 2024,
    label: "2023–24",
    title: "Training the models",
    blurb: "1,000+ prompt-and-completion pairs for Amazon’s Project Neo, alongside accessibility and commerce work.",
  },
  {
    from: 2025,
    to: 2025,
    label: "2025",
    title: "Building the pipeline",
    blurb: "Outbound discovery, a selective sales fellowship, AI coursework, and an artist’s business backbone.",
  },
  {
    from: 2026,
    to: 2026,
    label: "Now",
    title: "Sales engineering",
    blurb: "Identity and access risk turned into scoped work, $4.2M closed-won, with AWS AI credentials to match.",
  },
];

const MONTHS = "JanFebMarAprMayJunJulAugSepOctNovDec";
const startYear = (date: string) => Number(date.match(/\d{4}/)?.[0]);
/** Months since year 0, for ordering "Mar 2023 to Jul 2024" style dates. */
const startMonth = (date: string) =>
  startYear(date) * 12 + Math.max(0, MONTHS.indexOf(date.slice(0, 3)) / 3);

const ERA_ITEMS = ERAS.map((era) =>
  experiencesData
    .filter((item) => {
      const year = startYear(item.date);
      return year >= era.from && year <= era.to;
    })
    .sort((a, b) => startMonth(a.date) - startMonth(b.date)),
);

const OPEN_DELAY_MS = 120;
const CLOSE_DELAY_MS = 160;

/** One role in an era list, with the full write-up in a pop-up on hover, focus, or tap. */
function RoleRow({ item }: { item: ExperienceItem }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastPointer = useRef("mouse");
  const logo = item.logo ?? resolveExperienceLogo(item.company);

  const schedule = (next: boolean) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => setOpen(next),
      next ? OPEN_DELAY_MS : CLOSE_DELAY_MS,
    );
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && schedule(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && schedule(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onPointerDown={(e) => {
          lastPointer.current = e.pointerType;
        }}
        onClick={(e) => {
          clearTimeout(timer.current);
          if (e.detail !== 0 && lastPointer.current === "mouse") setOpen(true);
          else setOpen((o) => !o);
        }}
        className={clsx(
          "-mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-swiss-accent",
          open ? "bg-white/[0.06]" : "hover:bg-white/[0.04]",
        )}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-swiss-border bg-white p-1">
          {logo ? (
            <Image
              src={experienceLogoSrc(logo)}
              alt=""
              width={28}
              height={28}
              className="h-6 w-6 object-contain"
            />
          ) : (
            <span aria-hidden className="text-sm">
              {item.type === "education" ? "🎓" : "•"}
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-swiss-text">
            {item.title}
          </span>
          <span className="block truncate text-xs">
            {item.company.split(" · ")[0]} &middot; {item.date}
          </span>
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label={`${item.title} details`}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE }}
            className="absolute inset-x-0 top-full z-30 mt-1 rounded-xl border border-swiss-border bg-swiss-card p-4 text-left shadow-xl"
          >
            <p className="swiss-label text-[10px] text-swiss-accent">{item.date}</p>
            <p
              title={acronymTooltip(item.title)}
              className="swiss-heading mt-1 text-sm leading-snug text-swiss-text"
            >
              {item.title}
            </p>
            <p className="mt-0.5 text-xs font-medium">
              {item.companyUrl ? (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-swiss-accent hover:underline"
                >
                  {item.company}
                  <HiArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              ) : (
                item.company
              )}
            </p>
            <p
              title={acronymTooltip(item.description)}
              className="mt-3 text-xs leading-relaxed"
            >
              {item.description}
            </p>
            {item.industries?.length ? (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {item.industries.map((industry) => (
                  <li
                    key={industry}
                    title={acronymTooltip(industry)}
                    className={chip}
                  >
                    {industry}
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

const EXPERIENCE_STEPS: Step[] = ERAS.map((era, i) => ({
  width: "wide",
  scene: { globeScale: 0.9 + i * 0.14 },
  body: (
    <>
      <p className={`${eyebrow} mb-2 text-swiss-accent`}>{era.label}</p>
      <h3 className="swiss-heading mb-2 text-2xl text-swiss-text">{era.title}</h3>
      <p className="mb-4 text-sm">{era.blurb}</p>
      <ul className="space-y-1">
        {ERA_ITEMS[i].map((item) => (
          <RoleRow key={`${item.title}-${item.date}`} item={item} />
        ))}
      </ul>
    </>
  ),
}));

function ExperienceChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="experience"
      nav="Experience"
      index={7}
      title="Experience & Education"
      scene={EXPERIENCE_SCENE}
      steps={EXPERIENCE_STEPS}
      reduced={reduced}
      backdrop={(active) => (
        <Timeline eras={ERAS} active={active} first={2013} last={2026} />
      )}
    />
  );
}

/* Contact */

const CONTACT_SCENE: Partial<Scene> = { dust: 0.25, globeScale: 1, dunes: 1 };

function ContactChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="contact-chapter"
      nav="Contact"
      scene={CONTACT_SCENE}
      steps={[]}
      reduced={reduced}
      backdrop={() => (
        <GiantWord text="Let’s talk" className="text-[18vw] text-white/[0.05]" />
      )}
      after={
        <div className="relative pt-[30vh]">
          <Contact />
        </div>
      }
    />
  );
}

export default function Story({ reduced }: { reduced: boolean }) {
  return (
    <MixPlayerProvider>
      <HomeChapter reduced={reduced} />
      <ReelChapter reduced={reduced} />
      <AboutChapter reduced={reduced} />
      <MixesChapter reduced={reduced} />
      <ProofChapter reduced={reduced} />
      <ProjectsChapter reduced={reduced} />
      <SkillsChapter reduced={reduced} />
      <EngageChapter reduced={reduced} />
      <ExperienceChapter reduced={reduced} />
      <ContactChapter reduced={reduced} />
    </MixPlayerProvider>
  );
}
