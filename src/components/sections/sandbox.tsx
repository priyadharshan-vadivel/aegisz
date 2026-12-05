import { sandbox } from "@/content/sandbox";
import { cn } from "@/lib/cn";

/*
 * Practical Readiness Scorecard — a drawing of the interface, not a report.
 *
 * It carries no numbers, percentages or grades on purpose: segmented pips show
 * the shape of the UI without implying a measurement, and the whole panel is
 * aria-hidden behind a visible caption that says it is an illustration. If this
 * ever shows real telemetry, it needs real data and a different component.
 */

const SEGMENTS = 10;
/** Fill per row. Decorative only — these are not readings. */
const fill = [7, 5, 8, 6];

export function Scorecard({ className }: { className?: string }) {
  return (
    <figure className={cn("m-0", className)}>
      <div
        aria-hidden
        className="overflow-hidden rounded-lg border border-border-strong bg-surface shadow-tile"
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="ml-2 truncate font-mono text-[0.75rem] text-fg-muted">
            practical readiness scorecard
          </span>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          {/* Lower-case, untracked: this is the product’s own terminal voice, not an
              eyebrow label. */}
          <p className="font-mono text-[0.75rem] text-fg-subtle">mission: linux runtime hardening</p>
          <dl className="space-y-5">
            {sandbox.scorecard.map((measure, row) => (
              <div key={measure} className="grid gap-2.5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                <dt className="font-mono text-[0.8125rem] text-fg">{measure}</dt>
                <dd className="flex gap-2">
                  {Array.from({ length: SEGMENTS }, (_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-2.5 w-3 rounded-[2px] sm:w-4",
                        i < fill[row] ? (row === 3 ? "bg-accent" : "bg-fg-muted") : "bg-border-strong",
                      )}
                    />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-border pt-5 font-mono text-[0.75rem] text-fg-subtle">
            verified from environment telemetry
          </p>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-fg-subtle">
        An illustration of the Practical Readiness Scorecard interface. Not real data.
      </figcaption>
    </figure>
  );
}
