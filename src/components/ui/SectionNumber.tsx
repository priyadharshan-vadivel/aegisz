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
 * Hidden below `md`: there it has nowhere to sit and lands on top of the wrapped
 * heading, which is the one thing a background numeral must never do.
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
        "pointer-events-none absolute -top-6 right-0 hidden font-extrabold leading-none tracking-[-0.04em] select-none md:block",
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
