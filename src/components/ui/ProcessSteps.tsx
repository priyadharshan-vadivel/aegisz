import { cn } from "@/lib/cn";
import type { Tone } from "./tone";

export type ProcessStep = { number: string; label: string; body?: string };

/**
 * The profile's process row: 01 Understand → 02 Design → 03 Engineer → 04 Validate,
 * orange numerals with arrows between them.
 *
 * An ordered list, so the sequence survives without the arrows; the arrows are
 * aria-hidden decoration. Side by side from `md` up, stacked below it, where the
 * arrows would read as clutter on a 375px screen.
 */
export function ProcessSteps({
  steps,
  tone = "dark",
  className,
}: {
  steps: readonly ProcessStep[];
  tone?: Tone;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ol className={cn("grid gap-8 md:flex md:items-start md:gap-0", className)}>
      {steps.map((step, i) => (
        <li
          key={step.number}
          className={cn(
            "border-t pt-5 md:flex-1 md:pr-6",
            dark ? "border-border-strong" : "border-zinc-200",
          )}
        >
          <div className="flex items-baseline gap-3">
            <span aria-hidden className="font-mono text-[1.75rem] leading-none font-bold tabular-nums text-accent">
              {step.number}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className={cn("ml-auto hidden md:inline", dark ? "text-fg-subtle" : "text-zinc-500")}>
                →
              </span>
            )}
          </div>
          <p className={cn("mt-4 text-h3", dark ? "text-fg" : "text-ink")}>{step.label}</p>
          {step.body && (
            <p className={cn("mt-2 text-body", dark ? "text-fg-muted" : "text-zinc-500")}>{step.body}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
