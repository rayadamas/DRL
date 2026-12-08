"use client";

import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const chicagoTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const IDLE_LABEL_INTERVAL_MS = 2500;

export function PresenceDot({
  active,
  size,
  className = "relative",
}: {
  active: boolean;
  size: "lg" | "sm";
  /** Must include a positioning utility; the z badge is placed against it. */
  className?: string;
}) {
  const isLarge = size === "lg";
  return (
    <span className={`inline-flex ${className}`} aria-hidden>
      <span
        className={`block rounded-full transition-colors duration-500 ${
          active ? "bg-green-500" : "bg-yellow-400"
        } ${isLarge ? "h-6 w-6 border-4 border-swiss-bg" : "h-2 w-2"}`}
      />
      <span
        className={`absolute font-black leading-none text-yellow-400 transition-all duration-500 ${
          active ? "scale-75 opacity-0" : "scale-100 opacity-100"
        } ${
          isLarge
            ? "-right-2 -top-3 text-[13px]"
            : "-right-[7px] -top-[9px] text-[9px] normal-case"
        }`}
      >
        z
      </span>
    </span>
  );
}

export function AvailabilityLine({ active }: { active: boolean }) {
  const [time, setTime] = useState<string | null>(null);
  const [showIdle, setShowIdle] = useState(false);
  const { ref, inView } = useInView({ rootMargin: "20% 0px", triggerOnce: false });

  useEffect(() => {
    if (!inView) return;
    const tick = () => setTime(chicagoTime.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [inView]);

  useEffect(() => {
    if (!inView || active) {
      setShowIdle(false);
      return;
    }
    const id = setInterval(
      () => setShowIdle((prev) => !prev),
      IDLE_LABEL_INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [active, inView]);

  const labelClass =
    "[grid-area:1/1] transition-all duration-500 motion-reduce:translate-y-0";

  return (
    <p
      ref={ref}
      className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-swiss-text-secondary"
    >
      <span className="flex items-center gap-3.5">
        <PresenceDot active={active} size="sm" />
        <span className="grid justify-items-start">
          <span
            className={`${labelClass} ${
              active ? "text-swiss-text" : "text-swiss-text-secondary"
            } ${
              showIdle ? "-translate-y-1 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            Available for work
          </span>
          <span
            aria-hidden
            className={`${labelClass} text-yellow-400 ${
              showIdle ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            }`}
          >
            Idle
          </span>
        </span>
      </span>
      <span className="h-3 w-px bg-swiss-border" aria-hidden />
      <span>
        Chicago{" "}
        <span className="tabular-nums text-swiss-text">
          {time ?? "--:--:--"}
        </span>
      </span>
    </p>
  );
}

export function RoleLabel() {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      <span className="h-px w-5 shrink-0 bg-swiss-accent sm:w-8" />
      <span className="whitespace-nowrap text-xs sm:text-base font-medium uppercase tracking-[0.12em] text-swiss-accent">
        Sales Engineering · Applied AI
      </span>
      <span className="h-px w-5 shrink-0 bg-swiss-accent sm:w-8" />
    </div>
  );
}
