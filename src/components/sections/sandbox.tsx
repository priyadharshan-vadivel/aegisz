import { cn } from "@/lib/cn";

/*
 * A decorative hairline field for the Sandbox's skill-verification band.
 *
 * It replaces the Practical Readiness Scorecard illustration, which drew a
 * product interface the documents do not describe: a mission line, segmented
 * fill levels and a "verified from environment telemetry" footer, none of which
 * is in docs/copy.md. The Sandbox is still in development, so the page shows
 * only what the source says and draws nothing that could be read as a feature.
 *
 * This depicts nothing. It is a grid of brand hairlines with a few orange
 * ticks, aria-hidden, there to give the band a surface rather than to stand in
 * for a screenshot.
 */
export function HairlineField({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none select-none", className)}>
      <svg
        viewBox="0 0 480 220"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        className="h-full w-full"
      >
        <defs>
          <pattern id="sb-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="var(--ae-zinc-400)" strokeOpacity="0.18" strokeWidth="1" />
          </pattern>
          <linearGradient id="sb-fade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="70%" stopColor="#8a8a8a" />
            <stop offset="100%" stopColor="#000" />
          </linearGradient>
          <mask id="sb-mask">
            <rect width="480" height="220" fill="url(#sb-fade)" />
          </mask>
        </defs>
        <g mask="url(#sb-mask)">
          <rect width="480" height="220" fill="url(#sb-grid)" />
          {/* Three ticks at irregular spacing, deliberately not four: at four they
              lined up one per measure above and started to read as a status
              light beside each one. This marks nothing. */}
          {[
            [73, 58],
            [206, 141],
            [367, 99],
          ].map(([x, y]) => (
            <rect key={x} x={x - 3} y={y - 3} width="6" height="6" fill="var(--ae-accent)" fillOpacity="0.75" />
          ))}
        </g>
      </svg>
    </div>
  );
}
