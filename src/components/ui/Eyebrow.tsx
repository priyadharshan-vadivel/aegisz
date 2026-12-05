import { cn } from "@/lib/cn";
import type { Tone } from "./tone";

type EyebrowProps = {
  /** Section number shown before the label, e.g. "01". */
  number?: string;
  tone?: Tone;
  as?: "p" | "span" | "div";
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * The profile's eyebrow label: a small orange diamond, an optional section
 * number, then the label in 12px uppercase with wide tracking —
 * `◆ 01 COMPANY OVERVIEW`.
 */
export function Eyebrow({ number, tone = "dark", as: Tag = "p", id, className, children }: EyebrowProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "flex items-center gap-2.5 text-label uppercase",
        tone === "dark" ? "text-accent" : "text-accent-text",
        className,
      )}
    >
      <span aria-hidden className="text-[0.7em] leading-none">
        ◆
      </span>
      {number && <span className="tabular-nums">{number}</span>}
      <span>{children}</span>
    </Tag>
  );
}
