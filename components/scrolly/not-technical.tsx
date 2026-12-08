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

const STALL = [
  "Budget approved",
  "Pilot demos well",
  "Nobody owns the output",
  "Policy written after the fact",
  "Usage quietly stops",
  "“Next year”",
];

const WHO = [
  "You have approved budget for AI tools, vendors, or consultants, and the return still isn't on the page.",
  "A pilot demonstrated well and never shipped, and the reason has never been written down.",
  "You own operations or revenue at a company too big for spreadsheets and too small for an internal AI team.",
  "You run an MSP, and you're answering for a client stack you don't own.",
  "You have to approve what an agent is allowed to reach, and nobody has told you what it will actually touch.",
  "Two people doing the same job produce different quality, and your process can't tell you why.",
  "You're the one who defends the decision in the room, with your name on it.",
];

const SURFACES = [
  {
    label: "Technical Discovery",
    body: "The stated problem and the real problem are rarely the same. A ticket-volume problem is usually an access-model problem, because the tickets are the only place the failure is visible. I find out which layer is broken before anyone commits to fixing the wrong one.",
  },
  {
    label: "AI and Workflow Design",
    body: "Anything running unattended has to handle its own failure, because silent failure is the expensive kind. You find out weeks later, when a reply never arrived. The specification and the failure path get designed first, then the automation.",
  },
  {
    label: "Sales Discovery and Pipeline",
    body: "A qualification bar that lives in one person's judgment doesn't survive that person leaving, and it can't be audited or improved because nobody else can see it. I move it out of the judgment and into the system.",
  },
  {
    label: "CRM, Reporting and Process",
    body: "The dashboard is almost never the bottleneck. The consolidation feeding it is. Better reporting on an unsettled definition doesn't produce a better answer, it produces a confident wrong one faster, with a chart attached.",
  },
];

const NUMBERS = [
  { n: "10", label: "agents in production behind one orchestrator" },
  { n: "1,000+", label: "prompt and completion pairs authored into a 500K-prompt evaluation corpus" },
  { n: "4", label: "consulting engagements across four industries" },
  { n: "2018", label: "building at Quincy Labs since" },
];

const SEATS = [
  ["Ovation Point", "identity and access analysis"],
  ["The Defensible", "IAM assessments"],
  ["King & Company Capital", "presales engineering"],
  ["Diverse ICT", "sales engineering"],
  ["Quincy Labs", "co-founder, applied AI"],
] as const;

const STACK = [
  "Python",
  "TypeScript",
  "AWS Bedrock",
  "n8n",
  "Entra ID and Conditional Access",
  "Intune",
  "ServiceNow",
  "HubSpot",
  "Microsoft Defender",
  "Microsoft Purview",
  "Salesforce (functional)",
  "Solidity",
];

const FAQ = [
  {
    q: "Is the call really free?",
    a: "Yes. Thirty minutes, no deck, and no pricing conversation unless you ask for one.",
  },
  {
    q: "What do I need to bring?",
    a: "What was bought or proposed, and who has to defend the result. That's enough to start.",
  },
  {
    q: "Do I need an AI project?",
    a: "No. Most of what I'm describing predates AI. AI only made the cost of an unsettled definition arrive faster.",
  },
  {
    q: "Is this for my industry?",
    a: "The pattern holds across them. A retail pharmacy consent problem and a machine-learning annotation problem turned out to be the same problem wearing different clothes: nobody had agreed what a clean record looks like.",
  },
  {
    q: "What happens after?",
    a: "You leave with the decision written down and whose it is. If the next step is work I can do, I'll say so. If it isn't, I'll tell you that too.",
  },
];

/* Meet Diamond */

const MEET_SCENE: Partial<Scene> = { dust: 0.55, globeScale: 1.1, dunes: 1 };

function meetSteps(reduced: boolean): Step[] {
  return [
    {
      bare: true,
      body: (
        <div className="flex flex-col items-center">
          <div className="relative mb-8 aspect-square w-full max-w-[18rem] overflow-hidden rounded-2xl border border-swiss-border shadow-lg sm:max-w-sm">
            <Image
              src={HEADSHOT}
              alt="Diamond Ray Louden"
              fill
              priority
              sizes="(min-width: 640px) 384px, 288px"
              className="object-cover"
            />
          </div>
          <p className={`${eyebrow} mb-3 text-swiss-accent`}>
            01 / Meet Diamond
          </p>
          <h1 className="swiss-heading text-4xl text-swiss-text sm:text-6xl">
            Not A Technical Problem
          </h1>
          {!reduced ? <ScrollCue /> : null}
        </div>
      ),
    },
    {
      body: (
        <p className="text-lg">
          I&rsquo;m Diamond, and I get called in when a technology decision has
          stalled and nobody in the room can say why.
        </p>
      ),
    },
    {
      body: (
        <p>
          The hardest thing I&rsquo;ve built wasn&rsquo;t a model. It was a{" "}
          {strong(
            "specification narrow enough that a first responder could verify its output in under sixty seconds.",
          )}{" "}
          Model capability was never the constraint. The constraint was deciding
          what a correct answer looked like, in writing, before anyone built
          anything.
        </p>
      ),
    },
    {
      body: (
        <p>
          That&rsquo;s the pattern in nearly every AI decision I&rsquo;m brought into. The
          technology works.{" "}
          {strong("The decision underneath it was never made.")}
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
  const steps = meetSteps(reduced);
  return (
    <Chapter
      id="meet"
      scene={MEET_SCENE}
      steps={steps}
      reduced={reduced}
      backdrop={(active) =>
        active > 0 ? (
          <GiantWord
            text={active === steps.length - 1 ? "Talk" : "Stall"}
            className="text-[22vw] text-white/[0.06]"
          />
        ) : null
      }
    />
  );
}

/* The Stall */

const STALL_SCENE: Partial<Scene> = { dust: 0.85, globeScale: 1.35, dunes: 0.55 };

const STALL_STEPS: Step[] = [
  ...STALL.map((step, i) => ({
    body: (
      <>
        <p className={`${eyebrow} mb-4 text-swiss-accent`}>
          {String(i + 1).padStart(2, "0")} / {STALL.length}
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
          Nothing in that sequence is a technical failure. Every step is a
          business decision that no one was assigned to make.
        </p>
        <p>
          Most teams don&rsquo;t need a better model. They need someone to{" "}
          {strong("settle the definition before the process gets built.")} That
          is the whole job.
        </p>
      </div>
    ),
    scene: { globeScale: 1.6, dunes: 0.3 },
  },
];

function StallCard({ active }: { active: number }) {
  const step = STALL_STEPS[active];
  const walking = active < STALL.length;
  return (
    <div className="glass-panel w-full max-w-xl swiss-body leading-relaxed text-swiss-text-secondary">
      {walking ? (
        <p className="swiss-subheading mb-6 text-center text-lg text-swiss-text sm:text-xl">
          You know what the tool was supposed to do. The decision never got
          made.
        </p>
      ) : null}
      <Swap id={active}>{step?.body}</Swap>
      <div className="mt-6 flex justify-center gap-1.5">
        {STALL_STEPS.map((_, i) => (
          <span
            key={i}
            aria-hidden
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              i === active ? "bg-swiss-accent" : "bg-swiss-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function StallChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="stall"
      index={2}
      title="The Stall"
      scene={STALL_SCENE}
      steps={STALL_STEPS}
      reduced={reduced}
      pinnedStepVh={50}
      pinned={(active) => <StallCard active={active} />}
      backdrop={(active) => (
        <GiantWord
          text={
            active < STALL.length
              ? String(active + 1).padStart(2, "0")
              : "Settle"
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
        This is for you if the technology is working and the result still
        isn&rsquo;t.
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

/* Where I Work */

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
        Four places the decision usually goes missing.
      </p>
      <Swap id={active}>{WORK_STEPS[active]?.body}</Swap>
      <div className="mt-6 flex justify-center gap-1.5">
        {WORK_STEPS.map((_, i) => (
          <span
            key={i}
            aria-hidden
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              i === active ? "bg-swiss-accent" : "bg-swiss-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function WorkChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="work"
      index={4}
      title="Where I Work"
      scene={WORK_SCENE}
      steps={WORK_STEPS}
      reduced={reduced}
      pinnedStepVh={55}
      pinned={(active) => <WorkCard active={active} />}
      backdrop={(active) => (
        <GiantWord
          text={SURFACES[active]?.label.split(" ")[0] ?? "Work"}
          className="text-[18vw] text-white/[0.05]"
        />
      )}
    />
  );
}

/* The Teardown */

const TEARDOWN_SCENE: Partial<Scene> = {
  dust: 0.9,
  globeScale: 1.25,
  dunes: 0.85,
};

function TeardownCta() {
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
          Send me one initiative that stalled. I&rsquo;ll take it apart in writing:
          what was actually being decided, who was never assigned to decide it,
          and which part of it was genuinely technical.
        </p>
        <p>
          Twenty minutes of your time. The writing is mine. You approve it
          before anything is published, with names removed, or it stays between
          us entirely. Your call, made after you&rsquo;ve read it.
        </p>
      </div>
      <CalendlyButton
        note="Teardown: one initiative that stalled."
        eventName="not_technical_cta"
        eventProps={{ section: "teardown" }}
        className="mt-7 inline-block font-mono text-[12px] uppercase tracking-[0.2em] text-swiss-accent transition-colors hover:text-swiss-accent-hover"
      >
        Ask for a teardown &rarr;
      </CalendlyButton>
    </motion.div>
  );
}

function TeardownChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="teardown"
      index={5}
      title="The Teardown"
      scene={TEARDOWN_SCENE}
      steps={[{ bare: true, body: <TeardownCta /> }]}
      reduced={reduced}
      backdrop={() => (
        <GiantWord
          text="Write"
          className="text-[22vw] text-[rgb(255_138_61/0.1)]"
        />
      )}
    />
  );
}

/* Translator */

const TRANSLATOR_SCENE: Partial<Scene> = {
  dust: 0.5,
  globeScale: 2,
  dunes: 0.35,
};

const TRANSLATOR_STEPS: Step[] = [
  {
    width: "wide",
    body: (
      <>
        <p className="swiss-heading mb-6 text-2xl text-swiss-text sm:text-3xl">
          Between the people who build the systems and the leaders who answer
          for them.
        </p>
        <p className="text-left">
          I&rsquo;ve sat on both sides of that line. Retail floors, four consulting
          engagements across automotive, retail pharmacy, technology and
          consumer goods, enterprise language-model evaluation, outbound sales,
          identity and access assessments, and my own agent systems running in
          production. The breadth isn&rsquo;t padding, it&rsquo;s pattern matching across
          rooms. It&rsquo;s why I can sit with engineers, operators, and a CISO in
          the same meeting and keep one sentence true for all three.
        </p>
      </>
    ),
  },
  ...NUMBERS.map((item) => ({
    body: (
      <>
        <p className="swiss-heading mb-3 text-5xl text-swiss-accent sm:text-6xl">
          {item.n}
        </p>
        <p className="swiss-body text-swiss-text-secondary">{item.label}</p>
      </>
    ),
  })),
  {
    width: "wide" as const,
    body: (
      <div className="flex flex-col gap-2 text-left">
        {SEATS.map(([name, role]) => (
          <div
            key={name}
            className="flex flex-col gap-1 border-b border-swiss-border py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <span className="swiss-subheading text-swiss-text">{name}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-swiss-text-secondary">
              {role}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    width: "wide" as const,
    body: (
      <div className="flex flex-wrap justify-center gap-2">
        {STACK.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-swiss-border bg-swiss-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-swiss-text-secondary"
          >
            {tool}
          </span>
        ))}
      </div>
    ),
  },
];

function TranslatorChapter({ reduced }: ChapterComponent) {
  return (
    <Chapter
      id="translator"
      index={6}
      title="The Translator In The Middle"
      scene={TRANSLATOR_SCENE}
      steps={TRANSLATOR_STEPS}
      reduced={reduced}
      backdrop={(active) => (
        <GiantWord
          text={
            active >= 1 && active <= NUMBERS.length
              ? NUMBERS[active - 1].n
              : "Both"
          }
          className={
            active >= 1 && active <= NUMBERS.length
              ? "text-[rgb(255_138_61/0.14)] text-[24vw]"
              : "text-[22vw] text-white/[0.05]"
          }
        />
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
        You don&rsquo;t need it figured out before the call. If you had it figured
        out, it wouldn&rsquo;t have stalled.
      </p>
      <p className="swiss-heading mt-6 text-2xl text-swiss-text sm:text-3xl">
        Stop re-scoping the tool. Settle the decision.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <CalendlyButton
          note="Not a technical problem: a decision that stalled."
          eventName="not_technical_cta"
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
          text="Decide"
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
      <MeetChapter reduced={reduced} />
      <StallChapter reduced={reduced} />
      <WhoChapter reduced={reduced} />
      <WorkChapter reduced={reduced} />
      <TeardownChapter reduced={reduced} />
      <TranslatorChapter reduced={reduced} />
      <FaqChapter reduced={reduced} />
      <NextChapter reduced={reduced} />
    </>
  );
}

export default function ScrollyNotTechnical() {
  return <ScrollyShell>{(reduced) => <Essay reduced={reduced} />}</ScrollyShell>;
}
