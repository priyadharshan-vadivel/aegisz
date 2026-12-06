"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

/*
 * A sticky rule that fills as its section passes. Used to tie a numbered list
 * together — the reader can see how far through the sequence they are without
 * a number being animated at them.
 *
 * scaleY on a 1px-wide rule, so it is transform-only. It is decorative and
 * aria-hidden: the list's own numbers carry the meaning. Under reduced motion
 * MotionConfig settles the spring instantly, which leaves a plain rule that
 * still tracks the scroll position without easing.
 */
export function ScrollProgress({
  targetRef,
  className,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start 0.8", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  return (
    <div aria-hidden className={cn("absolute top-0 bottom-0 w-px bg-zinc-200", className)}>
      <motion.div style={{ scaleY }} className="h-full w-px origin-top bg-accent" />
    </div>
  );
}

/** Convenience for a section that just needs the ref. */
export function useProgressTarget() {
  return useRef<HTMLElement>(null);
}
