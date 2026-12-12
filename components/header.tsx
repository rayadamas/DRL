"use client";
import React from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const pathname = usePathname();
  // Hash-only links resolve against the current route, so on any page other
  // than the home page they have to be prefixed to point back home.
  const isHome = pathname === "/";

  return (
    <header className="z-[999] fixed top-0 left-0 right-0 flex justify-center pt-4 sm:pt-6 px-2">
      <motion.nav
        className="px-1.5 sm:px-3 py-1.5 sm:py-2 bg-swiss-bg/70 backdrop-blur-md border border-swiss-border/50 rounded-2xl md:rounded-full max-w-full"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <ul className="flex flex-wrap md:flex-nowrap items-center justify-center gap-0 sm:gap-0.5 text-[0.7rem] sm:text-[0.85rem] font-medium text-swiss-text-secondary">
          {links.map((link, index) => {
            const isRoute = link.hash.startsWith("/");
            const active = isRoute
              ? pathname === link.hash
              : isHome && activeSection === link.name;
            return (
              <motion.li
                key={link.hash}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <Link
                  className={clsx(
                    "relative px-2 sm:px-3 py-1 sm:py-1.5 rounded-full block transition-all duration-200 whitespace-nowrap",
                    {
                      "text-swiss-text": active,
                      "hover:text-swiss-text": !active,
                    }
                  )}
                  href={isRoute || isHome ? link.hash : `/${link.hash}`}
                  onClick={() => {
                    if (isRoute) return;
                    setActiveSection(link.name);
                    setTimeOfLastClick(Date.now());
                  }}
                >
                  {active && (
                    <motion.span
                      className="absolute inset-0 bg-swiss-accent/25 rounded-full -z-10"
                      layoutId="activeSection"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  {link.name}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </motion.nav>
    </header>
  );
}
