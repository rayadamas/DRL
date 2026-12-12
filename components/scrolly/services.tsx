"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CalendlyAssets, CalendlyButton } from "@/components/calendly";
import { GiantWord } from "./backdrops";
import { Chapter } from "./chapter";
import type { Scene } from "./scene";
import ScrollyShell from "./shell";
import {
  Banner,
  BrowserFrame,
  CoverStack,
  PipelineArt,
  PlaylistArt,
  ScreenFrame,
  TimelineArt,
  WeekArt,
} from "./service-art";
import { eyebrow, HEADSHOT, pad, ScrollCue, useLiveMotion } from "./ui";

type ChapterComponent = { reduced: boolean };

const CONFIDENTIAL =
  "Every engagement is confidential. I don’t name clients or share their details without their written okay, which is why the examples on this page are described rather than named.";

const PAR = [
  {
    label: "The Problem",
    title: "It matters, and it keeps sliding.",
    body: "Your site needs a rebuild, your search needs a rhythm, and your notes need a home, but each one waits behind work that feels more urgent because nobody else is holding it.",
  },
  {
    label: "The Approach",
    title: "One person holds it until it’s done.",
    body: "I scope it with you on a call, run it on a dated schedule you can see, and send nothing in your name without your sign-off.",
  },
  {
    label: "The Results",
    title: "Finished, and still running after I leave.",
    body: "You get the thing itself, whether that’s a live site, a working vault, or a booked night, plus the habits that keep it going without me.",
  },
];

type Service = {
  art: React.ReactNode;
  label: string;
  title: string;
  problem: string;
  approach: string;
  result: string;
  proof?: string;
  callout?: { label: string; body: string };
  forWho: string;
  notFor: string;
  disclaimer?: string;
  email?: boolean;
  links?: { href: string; label: string; external?: boolean }[];
};

const BUILD: Service[] = [
  {
    art: <PipelineArt />,
    label: "Job Search Operations",
    title: "Your job search, run like a pipeline.",
    problem:
      "A search spread across tabs, inboxes, and memory loses on consistency, not talent, because follow-ups slip and nobody can say what matters today.",
    approach:
      "We set your target roles and hard exclusions first. From there the system keeps applications and outreach moving every day and checks every company before every submit, and I’m the human in the middle of it, reviewing what goes out and talking it through with you.",
    result:
      "You get a live tracker of every application, reply, and interview, with responses per hundred applications so you always know where you stand. You handle the interviews, and I handle everything before them.",
    callout: {
      label: "The human in the middle",
      body: "An AI tool can fill out applications. It can’t tell you a role is wrong for you, give you a straight read on your resume, or talk you through an offer. I can, and you can book time with me whenever you need advice or a candid conversation, not just a status update.",
    },
    proof:
      "I’ve run this system for a senior digital transformation leader’s search, from targeting through the weekly action digest.",
    forWho:
      "Job seekers in a serious search, and the placement firms that support them.",
    notFor:
      "Anyone who wants an interview guaranteed, because nobody honest can promise one.",
  },
  {
    art: (
      <BrowserFrame
        src="/services/web-drl-bio.png"
        alt="The drl.bio home page"
        url="drl.bio"
      />
    ),
    label: "Website Design & Development",
    title: "A site that does a job.",
    problem:
      "Most personal and small-business sites describe you and then stop, with no clear next step for the person who came ready to act.",
    approach:
      "I design and build around the one action you want a visitor to take, write the copy with you, and ship it on a modern stack you actually own.",
    result:
      "A fast, live site with a working call to action, analytics you can read, and pages you can update without calling me.",
    proof: "This site is the example. I designed, wrote, and built drl.bio.",
    forWho:
      "Consultants, artists, and small teams who need a site that books the next conversation.",
    notFor: "Large e-commerce catalogs.",
  },
  {
    art: <TimelineArt />,
    label: "Project Management",
    title: "Someone holding the dates.",
    problem:
      "Creative and small-team projects stall in the gap between the idea and the deadline, since everyone’s doing the work and nobody’s holding the timeline.",
    approach:
      "I build one board as the single source of truth, run a steady check-in rhythm, and follow up on every open item until it’s closed or consciously dropped.",
    result:
      "Milestones that land on the dates you set, and a team that knows what’s next without asking.",
    proof:
      "I’ve run creative project management for an independent artist’s release, from the launch party through the milestones that followed.",
    forWho: "Artists, founders, and small teams with a launch or a deadline.",
    notFor: "Enterprise programs that need a certified PMO.",
  },
  {
    art: (
      <ScreenFrame
        src="/services/vault-graph.png"
        alt="Graph view of Diamond's Obsidian vault: more than 8,000 linked notes, titles hidden"
        label="My vault · 8,000+ notes since 2021"
      />
    ),
    label: "Personal Operating Systems",
    title: "Your notes, organized like an office.",
    problem:
      "Notes, tasks, and ideas pile up across apps until finding the right one takes longer than redoing the work.",
    approach:
      "I set up an Obsidian vault around how you actually work, with folders, templates, and a weekly review you’ll keep, and I teach you to run it yourself.",
    result:
      "One place where your projects, people, and plans live, and a system you can find anything in within seconds.",
    proof:
      "That’s my own vault above. Each dot is a note, a tag, or a file, each line is a link between two of them, and the dense clusters are where my work and life connect the most. I’ve built it note by note since 2021, it holds more than 8,000 notes now, and I run my consulting, job search, and content from it every day.",
    forWho:
      "Consultants, students, and anyone juggling more projects than a to-do app can hold.",
    notFor: "Teams needing an enterprise knowledge base.",
  },
];

const SOUND: Service[] = [
  {
    art: (
      <CoverStack
        covers={[
          {
            src: "/mixes/dia-in-kitchen.jpg",
            alt: "DIA in the Kitchen mix cover",
          },
          { src: "/mixes/miss-dia.jpg", alt: "Miss DIA mix cover" },
          { src: "/mixes/make-it-dia.jpg", alt: "Make It DIA mix cover" },
        ]}
      />
    ),
    label: "DJ Booking",
    title: "A night that reads the room.",
    problem: "The wrong set can empty a room that was built to stay full.",
    approach:
      "We talk through the crowd, the moments, and the must-plays, and then I build the set around the energy you want at each hour.",
    result:
      "A floor that fills early and stays full, with house, R&B, and hip hop blended for your crowd.",
    forWho: "Parties, launches, brand events, and private celebrations.",
    notFor: "Gigs needing a single-genre specialist.",
    email: true,
    links: [{ href: "/#mixes", label: "Hear three full sets" }],
  },
  {
    art: <PlaylistArt />,
    label: "Custom Playlists",
    title: "The right music, already sequenced.",
    problem:
      "A shuffled playlist turns a planned moment into background noise.",
    approach:
      "I sequence a playlist for your event, your brand, or your moment, matching the tempo and mood to how you want the time to feel.",
    result:
      "A ready-to-play playlist on your platform, ordered with a DJ’s ear, that you can reuse.",
    proof:
      "Here’s one I made in a different mood than my mixes: bare sounds & emotions.",
    forWho: "Hosts, shops, studios, and anyone marking a moment.",
    notFor: "Licensed commercial broadcast.",
    email: true,
    links: [
      {
        href: "https://music.apple.com/us/playlist/bare-sounds-emotions/pl.u-kv9lJedCX01g40",
        label: "bare sounds & emotions on Apple Music",
        external: true,
      },
      { href: "/#mixes", label: "Hear my mixes" },
    ],
  },
  {
    art: <WeekArt />,
    label: "Wellness Accountability Partner",
    title: "Someone in your corner, every week.",
    problem:
      "Most routines fail when motivation dips and there’s nobody to check in with.",
    approach:
      "We build a simple routine together, cleared with your doctor where it matters, and I check in weekly to keep you honest, adjust what isn’t working, and celebrate what is.",
    result:
      "A routine you’re still doing in month three, and a person who notices when you skip.",
    forWho:
      "People starting or restarting a routine who want support, in tech and beyond.",
    notFor: "Anyone needing medical, therapy, or nutrition care.",
    disclaimer:
      "I’m an accountability partner, not a doctor, therapist, dietitian, or certified trainer, and nothing I share is medical, mental health, or nutrition advice. Talk to your doctor before starting or changing any exercise or diet, and stop and get help if anything hurts or feels wrong. Our check-ins don’t create a provider relationship, and you’re responsible for your own choices and results. I’m not a crisis service, so if you’re struggling or thinking about harming yourself, call or text 988 (U.S.) or call 911.",
  },
];

const pill =
  "inline-flex items-center rounded-full bg-swiss-accent px-8 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-swiss-bg transition-all duration-300 hover:scale-105 hover:bg-swiss-accent-hover";
const textLink =
  "font-mono text-[11px] uppercase tracking-[0.2em] text-swiss-accent transition-colors hover:text-swiss-accent-hover";

/* Hero */

const HERO_SCENE: Partial<Scene> = { dust: 0.55, globeScale: 1.1, dunes: 1 };

function ServicesHero({ reduced }: ChapterComponent) {
  return (
    <div className="flex flex-col items-center pt-20 sm:pt-32 md:pt-24">
      <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-full border border-swiss-border shadow-lg sm:h-28 sm:w-28">
        <Image
          src={HEADSHOT}
          alt="Diamond Ray Louden"
          fill
          priority
          sizes="112px"
          className="object-cover"
        />
      </div>
      <p className={`${eyebrow} mb-4 text-swiss-accent`}>01 / Services</p>
      <h1 className="swiss-heading max-w-3xl text-4xl text-swiss-text sm:text-5xl">
        Built, booked, and kept on schedule.
      </h1>
      <p className="swiss-body mt-4 max-w-xl text-lg text-swiss-text-secondary">
        Seven ways to work with me, from a site that books your calls to a set
        that keeps the floor full.
      </p>
      <div className="mt-10 grid w-full gap-4 text-left sm:grid-cols-3">
        {PAR.map((item, i) => (
          <div key={item.label} className="swiss-card flex flex-col p-5 sm:p-6">
            <p className={`${eyebrow} mb-3 text-swiss-accent`}>
              {pad(i + 1)} / {item.label}
            </p>
            <h2 className="swiss-subheading mb-3 text-lg text-swiss-text">
              {item.title}
            </h2>
            <div className="mb-3 h-[2px] w-8 bg-swiss-accent" />
            <p className="swiss-body text-sm leading-relaxed text-swiss-text-secondary">
              {item.body}
            </p>
          </div>
        ))}
      </div>
      <CalendlyButton
        note="Services: I'd like to scope a project."
        eventName="services_cta"
        eventProps={{ section: "hero" }}
        className={`mt-10 ${pill}`}
      >
        Book the thirty minutes &rarr;
      </CalendlyButton>
      <p className="swiss-body mt-5 max-w-xl text-sm leading-relaxed text-swiss-text-secondary">
        {CONFIDENTIAL}
      </p>
      {!reduced ? (
        <div className="mt-6 [&>p]:mt-3">
          <ScrollCue />
        </div>
      ) : null}
    </div>
  );
}

function HeroChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="top"
      scene={HERO_SCENE}
      steps={[
        { bare: true, width: "full", body: <ServicesHero reduced={reduced} /> },
      ]}
      reduced={reduced}
    />
  );
}

/* Service cards */

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="swiss-label mb-1 text-swiss-accent">{label}</p>
      <p className="text-sm leading-relaxed">{children}</p>
    </div>
  );
}

function ServiceCard({ service, n }: { service: Service; n: number }) {
  return (
    <article className="swiss-card flex flex-col overflow-hidden text-left">
      <Banner>{service.art}</Banner>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className={`${eyebrow} mb-3 text-swiss-accent`}>
          {pad(n)} / {service.label}
        </p>
        <h3 className="swiss-subheading mb-3 text-xl text-swiss-text">
          {service.title}
        </h3>
        <div className="mb-4 h-[2px] w-8 bg-swiss-accent" />
        <div className="swiss-body flex flex-1 flex-col gap-4 text-swiss-text-secondary">
          <Row label="Problem">{service.problem}</Row>
          <Row label="Approach">{service.approach}</Row>
          <Row label="Result">{service.result}</Row>
          {service.callout ? (
            <div className="rounded-md border border-[rgb(255_138_61/0.4)] bg-[rgb(255_138_61/0.05)] p-3">
              <p className="swiss-label mb-1 text-swiss-accent">
                {service.callout.label}
              </p>
              <p className="text-sm leading-relaxed text-swiss-text">
                {service.callout.body}
              </p>
            </div>
          ) : null}
          {service.proof ? (
            <p className="border-l-2 border-swiss-accent pl-3 text-sm italic leading-relaxed">
              {service.proof}
            </p>
          ) : null}
          <p className="text-sm leading-relaxed">
            <span className="text-swiss-text">For </span>
            {service.forWho.charAt(0).toLowerCase() +
              service.forWho.slice(1)}{" "}
            <span className="text-swiss-text">Not for </span>
            {service.notFor.charAt(0).toLowerCase() + service.notFor.slice(1)}
          </p>
          {service.disclaimer ? (
            <details className="group rounded-md border border-swiss-border px-3 py-2 text-xs leading-relaxed">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-mono uppercase tracking-[0.18em] text-swiss-text">
                Please read: not medical advice
                <span
                  aria-hidden
                  className="text-swiss-accent transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2">{service.disclaimer}</p>
            </details>
          ) : null}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <CalendlyButton
            note={`Services: ${service.label}.`}
            eventName="services_cta"
            eventProps={{ section: service.label }}
            className={textLink}
          >
            Book the thirty minutes &rarr;
          </CalendlyButton>
          {service.email ? (
            <a href="mailto:diamond@drl.bio" className={textLink}>
              Write to diamond@drl.bio
            </a>
          ) : null}
          {service.links?.map((l) =>
            l.external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                {l.label} &rarr;
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={textLink}>
                {l.label} &rarr;
              </Link>
            ),
          )}
        </div>
      </div>
    </article>
  );
}

function LaneChapter({
  id,
  index,
  title,
  intro,
  word,
  services,
  start,
  scene,
  reduced,
}: {
  id: string;
  index: number;
  title: string;
  intro: string;
  word: string;
  services: Service[];
  start: number;
  scene: Partial<Scene>;
  reduced: boolean;
}) {
  return (
    <Chapter
      id={id}
      index={index}
      title={title}
      scene={scene}
      steps={[
        {
          bare: true,
          width: "full",
          body: (
            <div>
              <p className="swiss-body mx-auto mb-8 max-w-xl text-center text-lg text-swiss-text-secondary">
                {intro}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {services.map((s, i) => (
                  <ServiceCard key={s.label} service={s} n={start + i} />
                ))}
              </div>
            </div>
          ),
        },
      ]}
      reduced={reduced}
      backdrop={() => (
        <GiantWord text={word} className="text-[20vw] text-white/[0.05]" />
      )}
    />
  );
}

/* Next step */

const NEXT_SCENE: Partial<Scene> = { dust: 0.3, globeScale: 1.05, dunes: 1 };

function NextCta() {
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
      <p className="swiss-body text-swiss-text-secondary">
        Every engagement is confidential, and pricing is set on the call once
        we&rsquo;ve scoped the work.
      </p>
      <p className="swiss-body mt-3 text-xs text-swiss-text-secondary">
        Wellness accountability is peer support, not medical or mental health
        care.
      </p>
      <p className="swiss-heading mt-6 text-2xl text-swiss-text sm:text-3xl">
        Tell me what keeps sliding.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <CalendlyButton
          note="Services: I'd like to scope a project."
          eventName="services_cta"
          eventProps={{ section: "next_step" }}
          className={pill}
        >
          Book the thirty minutes &rarr;
        </CalendlyButton>
        <a
          href="mailto:diamond@drl.bio"
          className="glass-panel glass-panel--tight font-mono text-[11px] uppercase tracking-[0.18em] text-swiss-text-secondary transition-colors hover:text-swiss-text"
        >
          Or write to diamond@drl.bio
        </a>
      </div>
    </motion.div>
  );
}

function NextChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="next"
      index={4}
      title="Your Next Step"
      scene={NEXT_SCENE}
      steps={[{ bare: true, body: <NextCta /> }]}
      reduced={reduced}
      backdrop={() => (
        <GiantWord
          text="Talk"
          className="text-[18vw] text-[rgb(255_138_61/0.12)]"
        />
      )}
    />
  );
}

function Essay({ reduced }: { reduced: boolean }) {
  return (
    <>
      <CalendlyAssets />
      <HeroChapter reduced={reduced} />
      <LaneChapter
        id="build"
        index={2}
        title="Build & Organize"
        intro="For the work that runs your career and your business: the site, the search, the schedule, and the system underneath them."
        word="Build"
        services={BUILD}
        start={1}
        scene={{ dust: 0.6, globeScale: 1.5, dunes: 0.6 }}
        reduced={reduced}
      />
      <LaneChapter
        id="sound"
        index={3}
        title="Sound & Support"
        intro="For the moments and the habits: the night out, the right music, and someone in your corner."
        word="Sound"
        services={SOUND}
        start={BUILD.length + 1}
        scene={{ dust: 0.8, globeScale: 1.25, dunes: 0.8 }}
        reduced={reduced}
      />
      <NextChapter reduced={reduced} />
    </>
  );
}

export default function ScrollyServices() {
  return (
    <ScrollyShell>{(reduced) => <Essay reduced={reduced} />}</ScrollyShell>
  );
}
