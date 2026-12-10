import { cn } from "@/lib/cn";
import type { Verdict } from "@/content/iaac";
import type { Tone } from "./tone";

/**
 * IAAC's three verdict pills, exactly as the profile draws them:
 *   ALLOW  white outline
 *   BLOCK  solid orange, near-black text (6.06:1) — never white text
 *   REVIEW dashed outline
 *
 * The shape and the word carry the verdict, so colour is never the only signal
 * and the pills still read for anyone who cannot separate the hues.
 */
const styles: Record<Verdict, Record<Tone, string>> = {
  allow: {
    dark: "border-solid border-fg text-fg",
    light: "border-solid border-ink text-ink",
  },
  block: {
    dark: "border-solid border-accent bg-accent text-accent-fg",
    light: "border-solid border-accent bg-accent text-accent-fg",
  },
  review: {
    dark: "border-dashed border-fg-muted text-fg-muted",
    light: "border-dashed border-zinc-500 text-zinc-500",
  },
};

export function VerdictPill({
  verdict,
  tone = "dark",
  live,
  className,
}: {
  verdict: Verdict;
  tone?: Tone;
  /** Marks the verdict that has just landed: a short accent ring, no colour change. */
  live?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold tracking-[0.12em] uppercase",
        "transition-[box-shadow] duration-[var(--ae-dur-slow)]",
        styles[verdict][tone],
        live && "ring-2 ring-accent/40",
        className,
      )}
    >
      {verdict}
    </span>
  );
}
