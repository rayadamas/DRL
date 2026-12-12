"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendlyAssets, CalendlyButton } from "@/components/calendly";
import { GiantWord } from "./backdrops";
import { Chapter, type Step } from "./chapter";
import type { Scene } from "./scene";
import ScrollyShell from "./shell";
import {
  eyebrow,
  HEADSHOT,
  ScrollCue,
  strong,
  Swap,
  useLiveMotion,
} from "./ui";

type ChapterComponent = { reduced: boolean };

const GINA = {
  name: "Gina King",
  title: "CISO, King & Company Capital · vCISO x5",
  photo: "/proof/gina-king.jpg",
  profile: "https://www.linkedin.com/in/ironginaking/",
  post: "https://www.linkedin.com/posts/ironginaking_socialsaturday-share-7524918617675780096-KGt9/",
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function GinaChip() {
  return (
    <a
      href={GINA.profile}
      {...external}
      className="group mt-4 flex items-center gap-3 rounded-full border border-swiss-border py-1.5 pl-1.5 pr-4 transition-colors hover:border-swiss-accent"
    >
      <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
        <Image src={GINA.photo} alt={GINA.name} fill sizes="36px" className="object-cover" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-sm text-swiss-text">Client: {GINA.name}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-swiss-text-secondary">
          15k followers
        </span>
      </span>
      <span aria-hidden className="ml-auto font-mono text-swiss-accent transition-transform group-hover:translate-x-0.5">
        &rarr;
      </span>
    </a>
  );
}

function GinaProof() {
  const link =
    "font-mono text-[11px] uppercase tracking-[0.2em] text-swiss-accent transition-colors hover:text-swiss-accent-hover";
  return (
    <div className="flex flex-col gap-6 text-left sm:flex-row sm:items-start">
      <div className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border border-swiss-border">
        <Image src={GINA.photo} alt={GINA.name} fill sizes="88px" className="object-cover" />
      </div>
      <div>
        <p className={`${eyebrow} mb-2 text-swiss-accent`}>Client</p>
        <p className="swiss-subheading text-xl text-swiss-text">{GINA.name}</p>
        <p className="swiss-body text-sm text-swiss-text-secondary">{GINA.title}</p>
        <p className="swiss-body mt-4 text-swiss-text-secondary">
          Celebrated 15k followers in November 2026.
        </p>
        <blockquote className="mt-5 border-l-2 border-swiss-accent pl-4">
          <p className="swiss-body text-lg text-swiss-text">
            &ldquo;There&rsquo;s no reason why they can&rsquo;t all strengthen
            their pipelines.&rdquo;
          </p>
          <footer className="swiss-body mt-2 text-sm text-swiss-text-secondary">
            {GINA.name}, tagging me on her 15k post
          </footer>
        </blockquote>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <a href={GINA.post} {...external} className={link}>
            See her 15k post &rarr;
          </a>
          <a href={GINA.profile} {...external} className={link}>
            View her profile &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

const GAP = [
  "The post goes out",
  "A handful of reactions",
  "No comments",
  "Posting slows down",
  "The ready reader never gets a next step",
  "They call whoever gave them one",
];

const WHO = [
  "You’re after your next role, and recruiters view your profile without ever reaching out.",
  "You sell security, identity, or managed IT, and buyers read your feed before they take the meeting.",
  "You’re an independent consultant, fractional executive, or coach, and your profile is your pipeline.",
  "You advise on insurance or wealth, and your clients read every post and react to none of them.",
  "You founded the company, and buyers still want to hear from you rather than from the brand page.",
  "You post every week and can’t name one conversation it started.",
  "Someone told you to post more, and you suspect volume isn’t the answer.",
];

const SURFACES = [
  {
    label: "What You Post",
    body: "Teaching beats announcing. In a teardown of 40 lead-generation posts across four industries, the ones that taught first and made the offer last drew a median of 31 reactions, while the ones that opened with the offer drew a median of 1. I rebuild your posts around a real client moment, the lesson it taught, and a next step at the very end.",
  },
  {
    label: "How Often",
    body: "Cadence is a setting you tune against your own numbers, not a rule someone else’s account proved. I set it from yours, and I change one thing at a time so we can tell what worked.",
  },
  {
    label: "What Happens After",
    body: "The post opens the conversation and the follow-up carries it. I build the follow-through: every profile viewer gets one honest question about what drew them in, and everyone who engages gets a note that starts from where you actually met. Nothing sends without your sign-off.",
  },
  {
    label: "How It’s Scored",
    body: "Where buyers act privately, reactions undercount. Insurance clients, job seekers, and security buyers read a post and then send a message rather than be seen engaging with it. So the scorecard counts direct conversations, profile views, and messages, and reactions get reported but never targeted.",
  },
];

const FAQ = [
  {
    q: "Do I need a big following?",
    a: "No. Most of this is built for accounts under a few thousand engaged followers, where a public comment gate shows an empty thread and a direct message still lands.",
  },
  {
    q: "Will you write my posts?",
    a: "The read tells you what to change first. Whether I write, edit, or coach after that depends on what you need, and I’ll say which on the call.",
  },
  {
    q: "My industry is regulated.",
    a: "Then reactions were never your score. We plan around compliance review from the first post, and the scorecard counts the conversations that happen in private.",
  },
  {
    q: "Is the read really free?",
    a: "Yes. Twenty minutes to walk through it, no deck, and no pricing conversation unless you ask for one.",
  },
  {
    q: "What if my posts are already good?",
    a: "Then I’ll tell you so, and the work moves to what happens after they land.",
  },
];

const PAR = [
  {
    label: "The Problem",
    title: "People look, then leave quietly.",
    body: "Recruiters and buyers read your profile and your posts before they ever reach out. When nothing gives them a next step, they move on to whoever did.",
  },
  {
    label: "The Approach",
    title: "Fix what happens after they look.",
    body: "I work on what you post, how often you post, and the follow-up when someone views or engages. Every message starts from where you actually met, and nothing sends without your sign-off.",
  },
  {
    label: "The Results",
    title: "Conversations you can count.",
    body: "Posts that end in messages instead of likes, profile viewers who turn into calls, and a weekly scorecard of the conversations your feed started.",
    proof: true,
  },
];

/* Hero: problem, approach, results */

const HERO_SCENE: Partial<Scene> = { dust: 0.55, globeScale: 1.1, dunes: 1 };

function TrustHero({ reduced }: ChapterComponent) {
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
      <p className={`${eyebrow} mb-4 text-swiss-accent`}>
        01 / LinkedIn that starts conversations
      </p>
      <h1 className="swiss-heading max-w-3xl text-4xl text-swiss-text sm:text-5xl">
        Land the role. Land the client.
      </h1>
      <p className="swiss-body mt-4 max-w-xl text-lg text-swiss-text-secondary">
        Your LinkedIn should be starting both conversations.
      </p>
      <div className="mt-10 grid w-full gap-4 text-left sm:grid-cols-3">
        {PAR.map((item, i) => (
          <div key={item.label} className="swiss-card flex flex-col p-5 sm:p-6">
            <p className={`${eyebrow} mb-3 text-swiss-accent`}>
              {String(i + 1).padStart(2, "0")} / {item.label}
            </p>
            <h2 className="swiss-subheading mb-3 text-lg text-swiss-text">
              {item.title}
            </h2>
            <div className="mb-3 h-[2px] w-8 bg-swiss-accent" />
            <p className="swiss-body text-sm leading-relaxed text-swiss-text-secondary">
              {item.body}
            </p>
            {item.proof ? <GinaChip /> : null}
          </div>
        ))}
      </div>
      <CalendlyButton
        note="Trust is a record: I want my LinkedIn starting conversations."
        eventName="trust_cta"
        eventProps={{ section: "hero" }}
        className="mt-10 inline-flex items-center rounded-full bg-swiss-accent px-8 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-swiss-bg transition-all duration-300 hover:scale-105 hover:bg-swiss-accent-hover"
      >
        Book the thirty minutes &rarr;
      </CalendlyButton>
      {!reduced ? (
        <>
          <p className="swiss-body mt-10 text-sm text-swiss-text-secondary">
            The full story is below.
          </p>
          <div className="[&>p]:mt-3">
            <ScrollCue />
          </div>
        </>
      ) : null}
    </div>
  );
}

function HeroChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="top"
      scene={HERO_SCENE}
      steps={[{ bare: true, width: "full", body: <TrustHero reduced={reduced} /> }]}
      reduced={reduced}
    />
  );
}

/* Trust Is A Record */

const MEET_SCENE: Partial<Scene> = { dust: 0.55, globeScale: 1.1, dunes: 1 };

function meetSteps(): Step[] {
  return [
    {
      bare: true,
      body: (
        <h2 className="swiss-heading text-4xl text-swiss-text sm:text-6xl">
          Trust Is A Record
        </h2>
      ),
    },
    {
      body: (
        <p className="text-lg">
          I&rsquo;m Diamond, and I turn LinkedIn into a source of conversations
          for people whose work is sold on trust.
        </p>
      ),
    },
    {
      body: (
        <p>
          Your buyers keep a record of you long before they reach out.{" "}
          {strong("Every post is an entry, and so is every week you go quiet.")}
        </p>
      ),
    },
    {
      body: (
        <p>
          Reactions are the public part of that record. The part that pays is{" "}
          {strong(
            "the message from someone who read everything and never clicked like.",
          )}
        </p>
      ),
    },
    {
      bare: true,
      body: (
        <p className="swiss-heading text-3xl text-swiss-text sm:text-5xl">
          Let&rsquo;s talk.
        </p>
      ),
    },
  ];
}

function MeetChapter({ reduced }: ChapterComponent) {
  const steps = meetSteps();
  return (
    <Chapter
      id="meet"
      scene={MEET_SCENE}
      steps={steps}
      reduced={reduced}
      backdrop={(active) =>
        active > 0 ? (
          <GiantWord
            text={active === steps.length - 1 ? "Talk" : "Record"}
            className="text-[20vw] text-white/[0.06]"
          />
        ) : null
      }
    />
  );
}

/* The Gap */

const GAP_SCENE: Partial<Scene> = { dust: 0.85, globeScale: 1.35, dunes: 0.55 };

const GAP_STEPS: Step[] = [
  ...GAP.map((step, i) => ({
    body: (
      <>
        <p className={`${eyebrow} mb-4 text-swiss-accent`}>
          {String(i + 1).padStart(2, "0")} / {GAP.length}
        </p>
        <h3 className="swiss-heading text-2xl text-swiss-text sm:text-3xl">
          {step}
        </h3>
      </>
    ),
    scene: { globeScale: 1 + i * 0.08 },
  })),
  {
    body: (
      <div className="space-y-5 text-left">
        <p>
          Nothing in that chain is a writing problem. Every step is a
          follow-through decision nobody made about what to post, how often,
          and what to do once it lands.
        </p>
        <p>
          Most people don&rsquo;t need to post more. They need{" "}
          {strong("a next step for the reader who’s already paying attention.")}
        </p>
      </div>
    ),
    scene: { globeScale: 1.6, dunes: 0.3 },
  },
];

function Dots({ count, active }: { count: number; active: number }) {
  return (
    <div className="mt-6 flex justify-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            i === active ? "bg-swiss-accent" : "bg-swiss-border"
          }`}
        />
      ))}
    </div>
  );
}

function GapCard({ active }: { active: number }) {
  const walking = active < GAP.length;
  return (
    <div className="glass-panel w-full max-w-xl swiss-body leading-relaxed text-swiss-text-secondary">
      {walking ? (
        <p className="swiss-subheading mb-6 text-center text-lg text-swiss-text sm:text-xl">
          The post landed. Nothing happened after it.
        </p>
      ) : null}
      <Swap id={active}>{GAP_STEPS[active]?.body}</Swap>
      <Dots count={GAP_STEPS.length} active={active} />
    </div>
  );
}

function GapChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="gap"
      index={2}
      title="The Problem"
      scene={GAP_SCENE}
      steps={GAP_STEPS}
      reduced={reduced}
      pinnedStepVh={50}
      pinned={(active) => <GapCard active={active} />}
      backdrop={(active) => (
        <GiantWord
          text={
            active < GAP.length ? String(active + 1).padStart(2, "0") : "Next"
          }
          className="text-[rgb(255_138_61/0.12)] text-[28vw]"
        />
      )}
    />
  );
}

/* Who It's For */

const WHO_SCENE: Partial<Scene> = { dust: 0.7, globeScale: 1.5, dunes: 0.7 };

const WHO_STEPS: Step[] = WHO.map((line, i) => ({
  body: (
    <>
      <p className={`${eyebrow} mb-4 text-swiss-accent`}>
        {String(i + 1).padStart(2, "0")} / {WHO.length}
      </p>
      <p className="text-left text-base leading-relaxed sm:text-lg">{line}</p>
    </>
  ),
}));

function WhoCard({ active }: { active: number }) {
  return (
    <div className="glass-panel w-full max-w-xl swiss-body text-swiss-text-secondary">
      <p className="swiss-subheading mb-6 text-center text-lg text-swiss-text">
        This is for you if people vet you before they call you.
      </p>
      <Swap id={active}>
        <div className="flex gap-4 text-left">
          <span
            aria-hidden
            className="mt-1 h-4 w-[3px] shrink-0 bg-swiss-accent"
          />
          <div>{WHO_STEPS[active]?.body}</div>
        </div>
      </Swap>
    </div>
  );
}

function WhoChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="who"
      index={3}
      title="Who It’s For"
      scene={WHO_SCENE}
      steps={WHO_STEPS}
      reduced={reduced}
      pinnedStepVh={48}
      pinned={(active) => <WhoCard active={active} />}
      backdrop={() => (
        <GiantWord text="You" className="text-[28vw] text-white/[0.05]" />
      )}
    />
  );
}

/* What I Fix */

const WORK_SCENE: Partial<Scene> = { dust: 0.6, globeScale: 1.8, dunes: 0.4 };

const WORK_STEPS: Step[] = SURFACES.map((s) => ({
  body: (
    <>
      <h3 className="swiss-subheading mb-3 text-xl text-swiss-text">
        {s.label}
      </h3>
      <div className="mb-4 h-[2px] w-10 bg-swiss-accent" />
      <p className="text-left text-sm leading-relaxed sm:text-base">{s.body}</p>
    </>
  ),
}));

function WorkCard({ active }: { active: number }) {
  return (
    <div className="glass-panel w-full max-w-xl swiss-body text-swiss-text-secondary">
      <p className="swiss-subheading mb-6 text-center text-lg text-swiss-text">
        Where the conversation usually goes missing.
      </p>
      <Swap id={active}>{WORK_STEPS[active]?.body}</Swap>
      <Dots count={WORK_STEPS.length} active={active} />
    </div>
  );
}

function WorkChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="work"
      index={4}
      title="The Approach"
      scene={WORK_SCENE}
      steps={WORK_STEPS}
      reduced={reduced}
      pinnedStepVh={55}
      pinned={(active) => <WorkCard active={active} />}
      backdrop={(active) => (
        <GiantWord
          text={["Post", "Often", "After", "Score"][active] ?? "Fix"}
          className="text-[18vw] text-white/[0.05]"
        />
      )}
    />
  );
}

/* The Read */

const READ_SCENE: Partial<Scene> = { dust: 0.9, globeScale: 1.25, dunes: 0.85 };

function ReadCta() {
  const reduced = useReducedMotion();
  const { ref, live } = useLiveMotion(!!reduced);
  const glow = (alpha: number, blur: number) =>
    `0 0 ${blur}px rgb(255 138 61 / ${alpha}), inset 0 0 0 1px rgb(255 138 61 / 0.4)`;
  return (
    <motion.div
      ref={ref}
      className="glass-panel relative mx-auto max-w-xl overflow-hidden !border-transparent text-left !px-6 !py-8 sm:!px-10 sm:!py-10"
      style={{ boxShadow: glow(0.22, 22) }}
      animate={
        live
          ? { boxShadow: [glow(0.14, 16), glow(0.38, 40), glow(0.14, 16)] }
          : { boxShadow: glow(0.2, 18) }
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
      <p className="swiss-subheading mb-6 text-xl text-swiss-text">
        Before you hire anyone, including me.
      </p>
      <div className="swiss-body space-y-5 text-swiss-text-secondary">
        <p>
          Send me your last thirty days of posts. I&rsquo;ll write back what
          each one asked the reader to do, which ones should have started a
          conversation, and the first change I&rsquo;d make.
        </p>
        <p>
          It takes twenty minutes of your time to walk through it. It&rsquo;s a
          diagnosis rather than a free fix, and it&rsquo;s yours to keep
          whether or not we work together.
        </p>
      </div>
      <CalendlyButton
        note="Engagement read: my last thirty days of posts."
        eventName="trust_cta"
        eventProps={{ section: "read" }}
        className="mt-7 inline-block font-mono text-[12px] uppercase tracking-[0.2em] text-swiss-accent transition-colors hover:text-swiss-accent-hover"
      >
        Ask for a read &rarr;
      </CalendlyButton>
    </motion.div>
  );
}

function ReadChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="read"
      index={6}
      title="The Read"
      scene={READ_SCENE}
      steps={[{ bare: true, body: <ReadCta /> }]}
      reduced={reduced}
      backdrop={() => (
        <GiantWord
          text="Read"
          className="text-[22vw] text-[rgb(255_138_61/0.1)]"
        />
      )}
    />
  );
}

/* Proof */

const PROOF_SCENE: Partial<Scene> = { dust: 0.5, globeScale: 2, dunes: 0.35 };

const PROOF_STEPS: Step[] = [
  {
    width: "wide",
    body: (
      <>
        <p className="swiss-heading mb-6 text-2xl text-swiss-text sm:text-3xl">
          Here&rsquo;s who it runs for.
        </p>
        <p className="text-left">
          I&rsquo;ve built outbound and partnership pipelines for a workforce
          nonprofit and a remote-work startup, and I run LinkedIn outreach for{" "}
          <a
            href="https://www.linkedin.com/in/ironginaking/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-swiss-accent underline-offset-4 hover:underline"
          >
            Gina King
          </a>
          {" "}today.
        </p>
      </>
    ),
  },
  { width: "wide", body: <GinaProof /> },
];

function ProofChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="proof"
      index={5}
      title="The Results"
      scene={PROOF_SCENE}
      steps={PROOF_STEPS}
      reduced={reduced}
      backdrop={() => (
        <GiantWord text="Proof" className="text-[22vw] text-white/[0.05]" />
      )}
    />
  );
}

/* FAQ */

const FAQ_SCENE: Partial<Scene> = { dust: 0.45, globeScale: 1.4, dunes: 0.6 };

function FaqChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="faq"
      index={7}
      title="FAQ"
      scene={FAQ_SCENE}
      steps={[
        {
          width: "wide",
          body: (
            <>
              <p className="swiss-subheading mb-8 text-center text-xl text-swiss-text">
                Quick answers before you book.
              </p>
              <div className="flex flex-col gap-3 text-left">
                {FAQ.map((item) => (
                  <details key={item.q} className="swiss-card group px-5 py-4">
                    <summary className="swiss-subheading flex cursor-pointer list-none items-center justify-between gap-4 text-swiss-text">
                      {item.q}
                      <span
                        aria-hidden
                        className="font-mono text-swiss-accent transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="swiss-body mt-4 text-swiss-text-secondary">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </>
          ),
        },
      ]}
      reduced={reduced}
      backdrop={() => (
        <GiantWord text="FAQ" className="text-[24vw] text-white/[0.05]" />
      )}
    />
  );
}

/* Your Next Step */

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
        You don&rsquo;t need more followers to start. You need a next step for
        the ones you already have.
      </p>
      <p className="swiss-heading mt-6 text-2xl text-swiss-text sm:text-3xl">
        Stop counting reactions. Start counting conversations.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <CalendlyButton
          note="Trust is a record: my LinkedIn isn't starting conversations."
          eventName="trust_cta"
          eventProps={{ section: "next_step" }}
          className="group relative inline-flex items-center overflow-hidden rounded-full bg-swiss-accent px-8 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-swiss-bg transition-all duration-300 hover:scale-105 hover:bg-swiss-accent-hover"
        >
          {live && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              animate={{ x: ["0%", "400%"] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatDelay: 2.4,
                ease: "easeInOut",
              }}
            />
          )}
          <span className="relative">Book the thirty minutes &rarr;</span>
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
      index={8}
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
      <MeetChapter reduced={reduced} />
      <GapChapter reduced={reduced} />
      <WhoChapter reduced={reduced} />
      <WorkChapter reduced={reduced} />
      <ProofChapter reduced={reduced} />
      <ReadChapter reduced={reduced} />
      <FaqChapter reduced={reduced} />
      <NextChapter reduced={reduced} />
    </>
  );
}

export default function ScrollyTrust() {
  return <ScrollyShell>{(reduced) => <Essay reduced={reduced} />}</ScrollyShell>;
}
