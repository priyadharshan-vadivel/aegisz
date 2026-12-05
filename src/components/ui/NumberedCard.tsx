import { cn } from "@/lib/cn";
import type { Tone } from "./tone";

type NumberedCardProps = {
  /** "01" … "04". Decorative: the title carries the meaning. */
  number: string;
  title: string;
  body?: React.ReactNode;
  tone?: Tone;
  as?: "div" | "li" | "article";
  /** Pick the level that keeps the page's heading order intact. */
  titleAs?: "h2" | "h3" | "h4" | "p";
  className?: string;
};

/**
 * The profile's numbered card: a hairline rule across the top, a big orange
 * numeral, a bold title and one short grey line. No box, no shadow.
 *
 * The numeral keeps --ae-accent on white: at this size it is a graphic, and
 * WCAG treats bold text this large as large text (3:1), which it clears.
 */
export function NumberedCard({
  number,
  title,
  body,
  tone = "dark",
  as: Tag = "div",
  titleAs: Title = "h3",
  className,
}: NumberedCardProps) {
  return (
    <Tag className={cn("border-t pt-6", tone === "dark" ? "border-border-strong" : "border-zinc-200", className)}>
      <p aria-hidden className="font-mono text-[2rem] leading-none font-bold tabular-nums text-accent">
        {number}
      </p>
      <Title className={cn("mt-5 text-h3", tone === "dark" ? "text-fg" : "text-ink")}>{title}</Title>
      {body && (
        <p className={cn("mt-3 max-w-measure text-body", tone === "dark" ? "text-fg-muted" : "text-zinc-500")}>{body}</p>
      )}
    </Tag>
  );
}
