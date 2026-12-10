"use client";

import { MotionConfig } from "framer-motion";

/**
 * All the old ThemeProvider did besides wrap next-themes: tell Framer Motion to
 * honour the OS "reduce motion" setting, which drops transform and layout
 * animations for anyone who asks for that. The theme toggle is gone; this stays.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
