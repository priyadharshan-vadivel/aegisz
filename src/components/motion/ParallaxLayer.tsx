"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

/*
 * Pointer parallax, desktop only.
 *
 * The pointer's position across the viewport shifts the layer by at most
 * `depth` pixels, sprung so it trails rather than snaps. It is transform-only
 * and the layer never takes pointer events, so nothing it sits over becomes
 * harder to hit.
 *
 * Switched off entirely under prefers-reduced-motion, on coarse pointers and
 * below the `sm` breakpoint — a phone has no hover, and a touch-drag reading as
 * parallax just looks like a bug.
 */
export function ParallaxLayer({
  children,
  depth = 14,
  className,
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 60, damping: 20, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 60, damping: 20, mass: 0.6 });
  const on = useRef(false);

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)");
    const wide = window.matchMedia("(min-width: 640px)");
    const sync = () => {
      on.current = fine.matches && wide.matches;
      if (!on.current) {
        x.set(0);
        y.set(0);
      }
    };
    sync();

    const move = (e: PointerEvent) => {
      if (!on.current || e.pointerType !== "mouse") return;
      x.set((e.clientX / window.innerWidth - 0.5) * 2 * depth);
      y.set((e.clientY / window.innerHeight - 0.5) * 2 * depth);
    };

    fine.addEventListener("change", sync);
    wide.addEventListener("change", sync);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      fine.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
      window.removeEventListener("pointermove", move);
    };
  }, [depth, reduce, x, y]);

  return (
    <motion.div style={{ x, y }} className={cn("pointer-events-none", className)}>
      {children}
    </motion.div>
  );
}
