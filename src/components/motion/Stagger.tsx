"use client";

import { motion } from "framer-motion";
import { dur, easeOutExpo, stagger as step } from "@/styles/motion";

/*
 * Reveal, for a list. One viewport trigger on the container walks its children
 * in instead of each child owning an observer, which keeps the order right when
 * a whole group scrolls in at once.
 *
 * Children must be <StaggerItem>. Only transform and opacity animate, and
 * MotionConfig (reducedMotion="user") drops the movement and keeps the fade for
 * anyone who asks for that.
 */

const container = {
  hidden: {},
  shown: { transition: { staggerChildren: step } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: dur.slow, ease: easeOutExpo } },
};

type As = "div" | "ul" | "ol";

export function Stagger({
  children,
  as = "div",
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  as?: As;
  className?: string;
  /** Held before the first child moves, for a section with its own lead-in. */
  delay?: number;
}) {
  const Comp = as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;
  return (
    <Comp
      className={className}
      variants={container}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ delayChildren: delay }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  as = "div",
  className,
}: {
  children: React.ReactNode;
  as?: "div" | "li";
  className?: string;
}) {
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp className={className} variants={item}>
      {children}
    </Comp>
  );
}
