"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Scale tied to scroll position (transform only, so no layout shift). `from` is
 * the scale as the box enters from below, `to` once it reaches the middle; with
 * `leaving`, it runs as the box scrolls off the top instead. Off under reduced
 * motion, and until mounted, so the server HTML is the finished page.
 */
export function ScaleOnScroll({
  children,
  from = 0.92,
  to = 1,
  leaving = false,
  className,
}: {
  children: React.ReactNode;
  from?: number;
  to?: number;
  leaving?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => setOn(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: leaving ? ["start start", "end start"] : ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [from, to]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={on ? { scale } : undefined}>{children}</motion.div>
    </div>
  );
}
