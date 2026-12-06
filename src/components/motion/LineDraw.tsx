"use client";

import { motion } from "framer-motion";
import { dur, easeOutExpo } from "@/styles/motion";
import { cn } from "@/lib/cn";

/*
 * A hairline that draws itself across when it scrolls in.
 *
 * scaleX, not width: width would lay the section out twice a frame. The rule is
 * a 1px top border on a block of zero height, so it costs no vertical space and
 * sits wherever a plain `border-t` would. Under reduced motion MotionConfig
 * settles it at full width immediately.
 */
export function LineDraw({
  className,
  delay = 0,
  origin = "left",
}: {
  className?: string;
  delay?: number;
  origin?: "left" | "right";
}) {
  return (
    <motion.div
      aria-hidden
      className={cn("h-px w-full origin-left border-t", origin === "right" && "origin-right", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: dur.slow, delay, ease: easeOutExpo }}
    />
  );
}
