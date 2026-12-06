import { cn } from "@/lib/cn";

/**
 * Infinite keyword row. Screen readers get one real list, read once. Every animated copy is
 * aria-hidden. Pauses on hover. Under reduced motion the animation is hidden and the real
 * list is shown as a static wrap.
 *
 * Two looks. `chip` is the bordered pill row. `text` is the one the brand rules
 * ask for on a running band: words only, separated by the eyebrow diamond, with
 * no boxes to read as a row of buttons.
 */
export function Marquee({
  items,
  label,
  variant = "chip",
  className,
}: {
  items: string[];
  label: string;
  variant?: "chip" | "text";
  className?: string;
}) {
  const text = variant === "text";
  const chip = text
    ? "shrink-0 font-mono text-sm tracking-[0.04em] text-fg-muted"
    : "shrink-0 rounded-pill border border-border-strong px-5 py-2.5 font-mono text-sm text-fg";
  const row = text ? "flex items-center gap-8 pr-8" : "flex gap-3 pr-3";

  const copy = (key: string) => (
    <ul key={key} className={row} aria-hidden>
      {items.map((i) => (
        <li key={i} className={chip}>
          {text && (
            <span aria-hidden className="mr-8 text-[0.6em] align-middle text-accent">
              ◆
            </span>
          )}
          {i}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("marquee-wrap", className)}>
      {/* The one accessible list: visually hidden while animating, a static wrap under reduced motion. */}
      <ul
        aria-label={label}
        className={cn(
          "sr-only motion-reduce:not-sr-only motion-reduce:flex motion-reduce:flex-wrap",
          text ? "motion-reduce:gap-x-8 motion-reduce:gap-y-2" : "motion-reduce:gap-3",
        )}
      >
        {items.map((i) => (
          <li key={i} className={chip}>
            {i}
          </li>
        ))}
      </ul>
      {/* Decorative loop. Four copies so each half is wider than any viewport; -50% loops seamlessly. */}
      <div
        aria-hidden
        className={cn(
          "overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] motion-reduce:hidden",
          !text && "rounded-pill",
        )}
      >
        <div className="marquee flex w-max">{["a", "b", "c", "d"].map(copy)}</div>
      </div>
    </div>
  );
}
