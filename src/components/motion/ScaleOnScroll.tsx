import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Scale tied to scroll position, with no JavaScript: a CSS scroll-driven
 * animation (globals.css, .scroll-scale). `from` is the scale as the box enters
 * from below, settling at `to` by mid-screen; `leaving` runs it as the box
 * scrolls off the top instead. Browsers without scroll timelines, and reduced
 * motion, simply show it at rest.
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
  return (
    <div className={className}>
      <div
        className={cn("scroll-scale", leaving && "scroll-scale-leave")}
        style={{ "--scale-from": from, "--scale-to": to } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
