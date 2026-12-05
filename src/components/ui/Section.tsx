import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { SectionNumber } from "./SectionNumber";
import type { Tone } from "./tone";

type SectionProps = {
  id?: string;
  labelledBy?: string;
  tone?: "default" | "surface";
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, labelledBy, tone = "default", className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-section", tone === "surface" && "bg-surface", className)}>
      <Container>{children}</Container>
    </section>
  );
}

type HeadingProps = {
  id: string;
  eyebrow?: string;
  /** Section number, e.g. "01": shown in the eyebrow and as the ghost numeral behind the heading. */
  number?: string;
  title: string;
  body?: React.ReactNode;
  as?: "h1" | "h2";
  align?: "start" | "center";
  /** Which surface this heading sits on. Drives the orange that small text may use. */
  surface?: Tone;
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  number,
  title,
  body,
  as: Tag = "h2",
  align = "start",
  surface = "dark",
  className,
}: HeadingProps) {
  const dark = surface === "dark";
  return (
    /*
     * Two wrappers on purpose. The ghost numeral anchors to the FULL content
     * width, so it sits out at the right margin; the text is capped at
     * max-w-4xl. Anchoring both to the same box put the numeral straight on top
     * of the heading whenever the heading ran long.
     */
    <div className={cn("relative", className)}>
      {number && <SectionNumber tone={surface}>{number}</SectionNumber>}
      <div className={cn("relative max-w-4xl", align === "center" && "mx-auto text-center")}>
        {eyebrow && (
          <Eyebrow number={number} tone={surface} className={cn("mb-5", align === "center" && "justify-center")}>
            {eyebrow}
          </Eyebrow>
        )}
        <Tag id={id} className={cn(Tag === "h1" ? "text-h1" : "text-h2", dark ? "text-fg" : "text-ink")}>
          {title}
        </Tag>
        {body && (
          <div
            className={cn(
              "mt-6 max-w-measure text-lead",
              dark ? "text-fg-muted" : "text-zinc-500",
              align === "center" && "mx-auto",
            )}
          >
            {body}
          </div>
        )}
      </div>
    </div>
  );
}
