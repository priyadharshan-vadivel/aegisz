"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/*
 * Hero background, drawn in code — no imagery, no canvas, no WebGL.
 *
 * It echoes the IAAC terminal card: administrative commands travel along
 * hairline "intent paths" and resolve at a verdict node — ALLOW (white
 * outline), BLOCK (solid orange), REVIEW (dashed outline), the profile's pill
 * set. The whole thing is one <svg> plus the CSS keyframes in globals.css:
 *
 * - Only `transform` and `opacity` animate, so nothing reflows or repaints.
 * - The markup is static, server-rendered and aria-hidden, so it is never the
 *   LCP element and cannot shift layout (the parent reserves its box).
 * - The CSS kill switch in globals.css freezes it under prefers-reduced-motion,
 *   leaving the full diagram legible as a still.
 * - An IntersectionObserver parks the animations while the hero is off-screen.
 *
 * Two framings, one source. A phone viewport slices a 16:10 drawing down to a
 * third of its width, which cropped the verdict column — the one thing worth
 * seeing — clean off. So the narrow variant reframes on that column and fades
 * from the top, where the headline sits, instead of from the left. Only one is
 * ever displayed; `display: none` stops the other's animations dead.
 */

/** x of the verdict column. */
const NODE_X = 880;

type Route = {
  id: "a" | "b" | "c";
  verdict: "ALLOW" | "BLOCK" | "REVIEW";
  y: number;
  /** Polyline from off-canvas left to the node. 45° elbows only. */
  points: string;
  /** Faint tributaries, so the lane reads as an estate rather than one wire. */
  stubs: string[];
};

const routes: Route[] = [
  {
    id: "a",
    verdict: "ALLOW",
    y: 150,
    points: "-60,210 420,210 480,150 820,150",
    stubs: ["120,210 170,160 300,160", "250,210 290,250 430,250"],
  },
  {
    id: "b",
    verdict: "BLOCK",
    y: 380,
    points: "-60,330 300,330 350,380 820,380",
    stubs: ["60,330 110,280 210,280", "430,380 480,330 540,330"],
  },
  {
    id: "c",
    verdict: "REVIEW",
    y: 610,
    points: "-60,560 180,560 230,610 820,610",
    stubs: ["330,610 380,560 470,560", "560,610 610,660 700,660"],
  },
];

type Variant = "wide" | "narrow";

const frame: Record<Variant, { viewBox: string; className: string; fade: React.ReactNode }> = {
  wide: {
    viewBox: "0 0 1200 760",
    className: "hidden sm:block",
    // Left to right: clear behind the headline, full strength at the verdicts.
    fade: (
      <linearGradient id="ip-fade-wide" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#000" />
        <stop offset="30%" stopColor="#3a3a3a" />
        <stop offset="62%" stopColor="#d8d8d8" />
        <stop offset="100%" stopColor="#fff" />
      </linearGradient>
    ),
  },
  narrow: {
    // Centred on the verdict column (x 880) so a phone's hard horizontal crop
    // keeps the nodes and their labels, not the empty approach.
    viewBox: "620 70 560 660",
    className: "sm:hidden",
    // Top to bottom: clear behind the headline, full strength in the empty
    // middle of the phone layout, easing off again above the button.
    fade: (
      <linearGradient id="ip-fade-narrow" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#000" />
        <stop offset="26%" stopColor="#2a2a2a" />
        <stop offset="52%" stopColor="#e2e2e2" />
        <stop offset="88%" stopColor="#e2e2e2" />
        <stop offset="100%" stopColor="#5a5a5a" />
      </linearGradient>
    ),
  },
};

function Drawing({ variant }: { variant: Variant }) {
  const f = frame[variant];
  const gridId = `ip-grid-${variant}`;
  const maskId = `ip-mask-${variant}`;
  const fadeId = `ip-fade-${variant}`;
  return (
    <svg
      viewBox={f.viewBox}
      aria-hidden
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", f.className)}
    >
      <defs>
        {/* Hairline grid. 48px cells, the same rhythm as the section rules. */}
        <pattern id={gridId} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="var(--ae-zinc-400)" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
        {/* A mask reads luminance, so these ramp white (shown) from black
            (hidden) — not opacity on black, which hides everything. */}
        {f.fade}
        <mask id={maskId}>
          <rect x="-200" y="-200" width="1600" height="1200" fill={`url(#${fadeId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <rect x="-200" y="-200" width="1600" height="1200" fill={`url(#${gridId})`} />

        {routes.map((r) => (
          <g key={r.id}>
            {r.stubs.map((pts, i) => (
              <polyline key={i} points={pts} fill="none" stroke="var(--ae-zinc-400)" strokeOpacity="0.16" strokeWidth="1" />
            ))}
            {/* The lane itself. */}
            <polyline points={r.points} fill="none" stroke="var(--ae-zinc-400)" strokeOpacity="0.4" strokeWidth="1" />

            {/* The command in flight: a 6px square, translate + opacity only. */}
            <rect className={`ip-run ip-run-${r.id}`} x="-3" y="-3" width="6" height="6" fill="var(--ae-accent)" />

            {/* Arrival ring, scaled from the node once the square lands. */}
            <circle
              className={`ip-land ip-land-${r.id}`}
              cx={NODE_X}
              cy={r.y}
              r="16"
              fill="none"
              stroke="var(--ae-accent)"
              strokeWidth="1"
            />

            {/* The verdict node, in the profile's pill set. Static: the motion is
                the arrival, not the label. */}
            {r.verdict === "BLOCK" ? (
              <rect x={NODE_X - 7} y={r.y - 7} width="14" height="14" fill="var(--ae-accent)" />
            ) : (
              <rect
                x={NODE_X - 7}
                y={r.y - 7}
                width="14"
                height="14"
                fill="none"
                stroke={r.verdict === "ALLOW" ? "var(--ae-white)" : "var(--ae-zinc-400)"}
                strokeWidth="1.5"
                strokeDasharray={r.verdict === "REVIEW" ? "3 3" : undefined}
              />
            )}
            <text
              x={NODE_X + 22}
              y={r.y + 4}
              fill={r.verdict === "BLOCK" ? "var(--ae-accent)" : "var(--ae-zinc-400)"}
              fillOpacity={r.verdict === "BLOCK" ? 0.9 : 0.6}
              fontFamily="var(--ae-font-mono)"
              fontSize="13"
              letterSpacing="2.4"
            >
              {r.verdict}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function IntentPaths({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Park the animations while the hero is scrolled away. Costs one observer and
  // no re-render: the attribute flip is enough for animation-play-state.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => el.toggleAttribute("data-idle", !entry.isIntersecting),
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("intent-paths h-full w-full", className)}>
      <Drawing variant="wide" />
      <Drawing variant="narrow" />
    </div>
  );
}
