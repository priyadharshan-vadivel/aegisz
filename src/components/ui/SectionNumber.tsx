import { cn } from "@/lib/cn";
import type { Tone } from "./tone";

/**
 * The profile's ghost section numeral: a huge 01, 02 … sitting behind the
 * section heading at the top right. Purely decorative, so it is aria-hidden and
 * never announced or selectable.
 *
 * It positions itself, so the parent must be `relative` (SectionHeading does
 * this for you).
 *
 * Hidden below `lg`: narrower than that it has nowhere to sit and lands on top
 * of the wrapped heading, which is the one thing a background numeral must never
 * do. It was `md`, but a 768px viewport still put 01-05 straight across the
 * section headings — caught by the Home stage's numeral-overlap assertion.
 *
 * It drifts, very slowly, on transform alone (`ghost-drift` in globals.css).
 * The travel is a few pixels over 18s: enough to keep the page from feeling
 * like a screenshot, small enough that it never reads as an animation and can
 * never move the numeral onto the heading. Frozen under reduced motion.
 */
export function SectionNumber({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "ghost-drift pointer-events-none absolute -top-8 right-0 hidden font-extrabold leading-none tracking-[-0.04em] select-none lg:block",
        "text-[clamp(4.5rem,13vw,10rem)]",
        // Barely-there on black; the profile's zinc-200 on white.
        tone === "dark" ? "text-surface-2" : "text-zinc-200",
        className,
      )}
    >
      {children}
    </span>
  );
}
