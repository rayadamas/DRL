"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { BsArrowRight, BsGithub, BsLinkedin } from "react-icons/bs";
import { HiArrowUpRight, HiChevronDown, HiGlobeAlt } from "react-icons/hi2";
import Contact from "@/components/contact";
import { AvailabilityLine, PresenceDot, RoleLabel } from "@/components/intro";
import LogoBadges from "@/components/logo-badges";
import ProjectPanel from "@/components/project-panel";
import { acronymTooltip } from "@/lib/acronyms";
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
  industryValueData,
  industryValueTotal,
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
import type { Scene } from "./scene";

type ChapterComponent = { reduced: boolean };

const HEADSHOT = "/Corporate headshot with cinematic amber gradient.png";
const EASE = [0.16, 1, 0.3, 1] as const;

const strong = (text: React.ReactNode) => (
  <span className="font-medium text-swiss-text">{text}</span>
);

/** Drops spelled-out acronyms, e.g. "Enterprise IT (Information Technology)" to "Enterprise IT". */
const short = (label: string) => label.replace(/\s*\([^)]*\)/g, "");

const pad = (n: number) => String(n).padStart(2, "0");

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.25em]";

const chip =
  "rounded-full border border-swiss-border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide";

/** Swaps its content in place, for pinned cards that change with each step. */
function Swap({ id, children }: { id: React.Key; children: React.ReactNode }) {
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
  const glow = (alpha: number, blur: number) =>
    `0 0 ${blur}px rgb(${rgb} / ${alpha})`;
  return (
    <motion.div
      className="rounded-full"
      style={{ boxShadow: glow(0.7, 20) }}
      animate={
        reduced
          ? undefined
          : {
              y: [0, -6, 0],
              boxShadow: [glow(0.45, 12), glow(1, 34), glow(0.45, 12)],
            }
      }
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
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
                src={HEADSHOT}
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
          {!reduced ? (
            <motion.p
              aria-hidden
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className={`${eyebrow} mt-16 flex flex-col items-center gap-2 text-swiss-text-secondary`}
            >
              Scroll
              <HiChevronDown className="h-4 w-4" />
            </motion.p>
          ) : null}
        </div>
      ),
    },
    {
      body: (
        <p className="swiss-heading text-2xl text-swiss-text sm:text-4xl">
          I turn ideas into systems that work.
        </p>
      ),
    },
    {
      body: (
        <>
          <p className="text-lg">
            {strong("17+ years")} of experience across retail, healthcare, and
            tech, with strengths in {strong("React")}, {strong("Next.js")}, and{" "}
            {strong("AI")} (artificial intelligence).
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Beacon rgb="255 138 61" delay={0} reduced={reduced}>
              <Link
                href="#contact"
                className="group flex items-center gap-2 rounded-full bg-swiss-text px-6 py-3 font-medium text-swiss-bg transition-all duration-300 hover:scale-105 hover:bg-swiss-accent"
              >
                Contact Me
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

const REEL_REDUCED: Step[] = [
  {
    width: "wide",
    body: (
      <>
        <video
          src="/visionreel_drl.mp4"
          controls
          playsInline
          preload="metadata"
          aria-label="Diamond Ray Louden vision reel"
          className="mb-4 aspect-video w-full rounded-lg"
        />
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
              Rooms I&rsquo;ve worked in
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
  "In the margins",
];

const ABOUT_STEPS: Step[] = [
  {
    body: (
      <p>
        I&rsquo;m at my best when I&rsquo;m {strong("close to the problem,")} in
        the room where the question is still half-formed, not three slides into
        the readout.
      </p>
    ),
  },
  {
    body: (
      <p>
        Right now that means {strong("applied AI")} (artificial intelligence):
        shipping agents and automations, retrieval systems on{" "}
        {strong("AWS Bedrock")} (Amazon Web Services), n8n workflows that
        survive contact with reality, and the prompt-engineering rigor I picked
        up authoring {strong("1,100+ training pairs")} for Amazon&rsquo;s
        Project Neo. I work in {strong("Python and TypeScript")}, and I&rsquo;m
        comfortable in the Solidity / web3 stack when the problem calls for it.
      </p>
    ),
  },
  {
    body: (
      <p>
        The breadth on the r&eacute;sum&eacute; isn&rsquo;t padding, it&rsquo;s
        pattern-matching across rooms. Retail floors, Accenture engagements
        (Macy&rsquo;s taxonomy, Walgreens program design, accessibility scans),
        enterprise NLP (natural language processing) training, and BDR (business
        development representative) outbound. That mix is why I can sit with
        engineers, operators, and a CISO (chief information security officer)
        in the same week {strong("without translation tax")}.
      </p>
    ),
  },
  {
    body: (
      <p>
        I am also a certified audio engineer &amp;{" "}
        <a
          href="https://www.mixcloud.com/djdiaray/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-swiss-accent underline transition-colors hover:text-swiss-text"
        >
          DJ
        </a>
        , that thread stays in the margins on purpose.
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

/* Portfolio value */

const PORTFOLIO_SCENE: Partial<Scene> = {
  dust: 0.35,
  globeScale: 0.75,
  dunes: 0.6,
};

const toMillions = (value: string) =>
  parseFloat(value.replace(/[^0-9.]/g, "")) * (value.endsWith("K") ? 0.001 : 1);

const VALUE_ROWS = industryValueData.map((row) => ({
  ...row,
  label: short(row.industry),
  amount: toMillions(row.value),
}));
const VALUE_MAX = Math.max(...VALUE_ROWS.map((row) => row.amount));
const VALUE_TOTAL_STEP = VALUE_ROWS.length + 1;

const PORTFOLIO_HEADLINES = [
  `${VALUE_ROWS.length} Industries`,
  ...VALUE_ROWS.map((row) => row.value),
  industryValueTotal,
];

const PORTFOLIO_INTRO =
  "Modeled lifetime value influenced by industry: how engagement spans sectors over time, not a claim of cash booked.";
const PORTFOLIO_TOTAL =
  "Total modeled portfolio value influenced across industries.";

function MiniBars({ focus }: { focus: number | null }) {
  return (
    <ul className="mt-5 space-y-1 text-left">
      {VALUE_ROWS.map((row, i) => {
        const lit = focus === null || focus === i;
        return (
          <li
            key={row.industry}
            className={clsx(
              "rounded-md px-2 py-1.5 transition-colors duration-500",
              focus === i && "bg-white/[0.06]",
            )}
          >
            <div className="mb-1 flex justify-between gap-3 text-[11px] sm:text-xs">
              <span
                title={acronymTooltip(row.industry)}
                className={clsx(
                  "transition-opacity duration-500",
                  lit ? "text-swiss-text" : "opacity-50",
                )}
              >
                {row.label}
              </span>
              <span
                className={clsx(
                  "transition-opacity duration-500",
                  lit ? "text-swiss-text" : "opacity-50",
                )}
              >
                {row.value}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full bg-swiss-accent"
                initial={false}
                animate={{
                  width: `${(row.amount / VALUE_MAX) * 100}%`,
                  opacity: lit ? 1 : 0.2,
                }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const valueFigure = (text: string) => (
  <p className="mb-2 text-5xl font-semibold tracking-tight text-swiss-accent sm:text-6xl">
    {text}
  </p>
);

/** The one card the industries scroll through while it stays pinned. */
function ValueCard({ active }: { active: number }) {
  const focus =
    active >= 1 && active <= VALUE_ROWS.length ? active - 1 : null;
  const row = focus !== null ? VALUE_ROWS[focus] : null;
  const caption = row ? (
    <>
      {strong(row.label)}, across {row.years}.
    </>
  ) : active === VALUE_TOTAL_STEP ? (
    PORTFOLIO_TOTAL
  ) : (
    PORTFOLIO_INTRO
  );

  return (
    <div className="glass-panel swiss-body w-full max-w-xl text-center leading-relaxed text-swiss-text-secondary">
      <Swap id={PORTFOLIO_HEADLINES[active]}>
        {valueFigure(PORTFOLIO_HEADLINES[active])}
      </Swap>
      <div className="flex min-h-[3.25rem] items-center justify-center">
        <Swap id={active}>
          <p>{caption}</p>
        </Swap>
      </div>
      <MiniBars focus={focus} />
      <div className="mt-5 flex items-center justify-center gap-1.5" aria-hidden>
        {VALUE_ROWS.map((r, i) => (
          <span
            key={r.industry}
            className={clsx(
              "h-1 rounded-full transition-all duration-500",
              focus === i
                ? "w-6 bg-swiss-accent"
                : active === VALUE_TOTAL_STEP
                  ? "w-3 bg-swiss-accent"
                  : "w-3 bg-white/15",
            )}
          />
        ))}
      </div>
    </div>
  );
}

const PORTFOLIO_STEPS: Step[] = [
  {
    body: (
      <>
        {valueFigure(PORTFOLIO_HEADLINES[0])}
        <p>{PORTFOLIO_INTRO}</p>
      </>
    ),
  },
  ...VALUE_ROWS.map((row, i) => ({
    scene: { globeScale: 0.6 + (row.amount / VALUE_MAX) * 0.7 },
    body: (
      <>
        {valueFigure(row.value)}
        <p>
          {strong(row.label)}, across {row.years}.
        </p>
        <MiniBars focus={i} />
      </>
    ),
  })),
  {
    scene: { globeScale: 1.5 },
    body: (
      <>
        {valueFigure(industryValueTotal)}
        <p>{PORTFOLIO_TOTAL}</p>
        <MiniBars focus={null} />
      </>
    ),
  },
];

function PortfolioChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="portfolio"
      nav="Portfolio"
      index={2}
      title="Portfolio Influenced"
      scene={PORTFOLIO_SCENE}
      steps={PORTFOLIO_STEPS}
      reduced={reduced}
      pinnedStepVh={55}
      pinned={(active) => <ValueCard active={active} />}
      backdrop={(active) => (
        <GiantWord
          text={PORTFOLIO_HEADLINES[active]}
          className={clsx(
            "whitespace-nowrap text-[rgb(255_138_61/0.13)]",
            PORTFOLIO_HEADLINES[active].length > 6 ? "text-[12vw]" : "text-[22vw]",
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
      index={3}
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
              <p className="swiss-label mb-2 text-swiss-accent">
                {short(category.category)}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill.label}
                    className="rounded-md border border-swiss-border bg-swiss-card px-2.5 py-1 text-xs font-medium text-swiss-text transition-colors duration-300 hover:border-swiss-accent hover:text-swiss-accent"
                  >
                    {skill.label}
                    {skill.expansion ? (
                      <span className="ml-1 font-normal text-swiss-text-secondary">
                        ({skill.expansion})
                      </span>
                    ) : null}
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
      index={4}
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
                <td className="w-[18%] px-4 py-4 align-top font-medium text-swiss-text">
                  {row.domain}
                </td>
                {RACI_COLS.map((col) => (
                  <td key={col.key} className="px-4 py-4 align-top leading-relaxed">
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
            <h3 className="swiss-heading mb-3 text-sm text-swiss-text">
              {short(row.domain)}
            </h3>
            <dl className="space-y-2">
              {RACI_COLS.map((col) => (
                <div key={col.key}>
                  <dt className="swiss-label text-[10px] text-swiss-accent">
                    {col.label}
                  </dt>
                  <dd className="text-xs">{row[col.key]}</dd>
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
        {strong("applied AI")} (artificial intelligence), or{" "}
        {strong("GTM (go-to-market) automation")} needs an owner, not a
        spectator.
      </p>
    ),
  },
  ...raciData.map((row) => ({
    width: "wide" as const,
    body: (
      <>
        <h3 className="swiss-heading mb-4 text-xl text-swiss-text">
          {short(row.domain)}
        </h3>
        <dl className="space-y-3">
          {RACI_COLS.map((col) => (
            <div
              key={col.key}
              className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
            >
              <dt className="swiss-label text-swiss-accent">{col.label}</dt>
              <dd className="text-sm">{row[col.key]}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
  })),
  { width: "full" as const, body: <RaciChart /> },
  { bare: true, body: <ArgumentCta /> },
];

function ArgumentCta() {
  const reduced = useReducedMotion();
  const glow = (alpha: number, blur: number) =>
    `0 0 ${blur}px rgb(255 138 61 / ${alpha}), inset 0 0 0 1px rgb(255 138 61 / 0.45)`;
  return (
    <motion.div
      className="glass-panel relative mx-auto max-w-xl overflow-hidden !border-transparent !px-6 !py-8 text-center sm:!px-10 sm:!py-10"
      style={{ boxShadow: glow(0.25, 24) }}
      animate={
        reduced
          ? undefined
          : { boxShadow: [glow(0.15, 18), glow(0.4, 44), glow(0.15, 18)] }
      }
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        aria-hidden
        className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(255_138_61)] to-transparent"
      />
      <p className={`${eyebrow} mb-3 text-swiss-accent`}>
        The short read
      </p>
      <h3 className="swiss-heading text-3xl text-swiss-text sm:text-4xl">
        Not A Technical Problem
      </h3>
      <p className="swiss-body mx-auto mt-4 max-w-md leading-relaxed text-swiss-text-secondary">
        Most of what stalls inside these rows is not a technical problem. It is
        a decision nobody was assigned to make.
      </p>
      <Link
        href="/not-technical"
        className="group relative mt-7 inline-flex items-center gap-2 overflow-hidden rounded-full bg-swiss-accent px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-swiss-accent-hover"
      >
        {!reduced && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            animate={{ x: ["0%", "400%"] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
          />
        )}
        <span className="relative">Read the argument</span>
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
      index={5}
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
    blurb: "1,100+ training pairs for Amazon’s Project Neo, alongside accessibility and commerce work.",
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
    blurb: "Identity and access risk turned into scoped work, with AWS AI credentials to match.",
  },
];

const MONTHS = "JanFebMarAprMayJunJulAugSepOctNovDec";
const startYear = (date: string) => Number(date.match(/\d{4}/)?.[0]);
/** Months since year 0, for ordering "Mar 2023 - Jul 2024" style dates. */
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
            {short(item.title)}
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
            <p className="swiss-heading mt-1 text-sm leading-snug text-swiss-text">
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
            <p className="mt-3 text-xs leading-relaxed">{item.description}</p>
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
      index={6}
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
    <>
      <HomeChapter reduced={reduced} />
      <ReelChapter reduced={reduced} />
      <AboutChapter reduced={reduced} />
      <PortfolioChapter reduced={reduced} />
      <ProjectsChapter reduced={reduced} />
      <SkillsChapter reduced={reduced} />
      <EngageChapter reduced={reduced} />
      <ExperienceChapter reduced={reduced} />
      <ContactChapter reduced={reduced} />
    </>
  );
}
