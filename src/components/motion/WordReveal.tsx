"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = {
  text: string;
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
};

/**
 * Scroll-linked statement: each word brightens from fg-subtle to fg as the section passes.
 * It's a colour blend, not opacity, so text meets AA contrast at every point (including SSR).
 *
 * Reduced motion is handled in CSS, not with a branch here. Returning a different
 * tree when useReducedMotion() is true made the server and the client render
 * different text, which broke hydration for anyone with the OS setting on and left
 * useScroll holding a ref that was never hydrated.
 */
export function WordReveal({ text, as: Tag = "h2", id, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <Tag id={id} ref={ref as never} className={cn(className)} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </Tag>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const mix = useTransform(progress, range, [0, 100], { clamp: true });
  const color = useTransform(mix, (v) => `color-mix(in oklab, var(--color-fg) ${v}%, var(--color-fg-subtle))`);
  return (
    <motion.span aria-hidden className="word-reveal" style={{ color }}>
      {children}{" "}
    </motion.span>
  );
}
