"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

/*
 * A rule down the side of a section that fills as the section passes. It ties a
 * numbered sequence together: the reader can see how far through they are
 * without a figure being animated at them.
 *
 * scaleY on a 1px rule, so it is transform-only. It owns the ref it measures,
 * which keeps the hook inside this client component and lets the sections that
 * use it stay server components. Decorative and aria-hidden — the list's own
 * numbers carry the meaning. Under reduced motion MotionConfig settles the
 * spring at once, leaving a rule that still tracks scroll without easing.
 */
export function ScrollProgress({
  children,
  className,
  railClassName,
}: {
  children: React.ReactNode;
  className?: string;
  /** Hide or offset the rail per breakpoint; it is absolutely positioned. */
  railClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div aria-hidden className={cn("absolute top-0 bottom-0 left-0 w-px bg-zinc-200", railClassName)}>
        <motion.div style={{ scaleY }} className="h-full w-px origin-top bg-accent" />
      </div>
      {children}
    </div>
  );
}
