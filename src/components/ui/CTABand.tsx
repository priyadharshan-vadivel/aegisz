import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { LinkButton } from "./Button";
import { Eyebrow } from "./Eyebrow";
import type { Tone } from "./tone";

type Action = { label: string; href: string };

type CTABandProps = {
  /** Must be unique on the page: the band is labelled by its heading. */
  id?: string;
  eyebrow?: string;
  title: string;
  body?: string;
  cta: Action;
  secondary?: Action;
  tone?: Tone;
  className?: string;
};

/**
 * Closing band: one heading, one short line, one primary button — the hero rule
 * applied at the other end of the page. No badges or micro-labels.
 */
export function CTABand({
  id = "cta-title",
  eyebrow,
  title,
  body,
  cta,
  secondary,
  tone = "dark",
  className,
}: CTABandProps) {
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby={id}
      className={cn("border-t", dark ? "border-border bg-bg" : "border-zinc-200 bg-white", className)}
    >
      <Container className="py-section">
        <div className="max-w-measure">
          {eyebrow && (
            <Eyebrow tone={tone} className="mb-6">
              {eyebrow}
            </Eyebrow>
          )}
          <h2 id={id} className={cn("text-h2", dark ? "text-fg" : "text-ink")}>
            {title}
          </h2>
          {body && <p className={cn("mt-5 text-lead", dark ? "text-fg-muted" : "text-zinc-500")}>{body}</p>}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <LinkButton href={cta.href} size="lg">
              {cta.label}
            </LinkButton>
            {secondary && (
              <LinkButton
                href={secondary.href}
                variant="secondary"
                size="lg"
                className={dark ? undefined : "border-zinc-200 text-ink hover:border-zinc-500 hover:bg-zinc-100"}
              >
                {secondary.label}
              </LinkButton>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
