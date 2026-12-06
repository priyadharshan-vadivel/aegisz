import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { CTABand } from "@/components/ui/CTABand";
import { IntentPaths } from "@/components/hero/IntentPaths";
import { HeroGlobe } from "@/components/hero/HeroGlobe";
import { LineDraw, Magnetic, Marquee, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { LinkedInIcon } from "@/components/brand/LinkedInIcon";
import { home } from "@/content/home";
import { company } from "@/content/company";
import { demoCta } from "@/content/site";

/*
 * The homepage. Every string comes from src/content/home.ts, which is the
 * profile's own wording. No decorative numerals anywhere: numbers appear only
 * where order is real (the IAAC steps).
 *
 * Surfaces: two white sections only (Why AegisZ, Principles), flat, with black
 * text. Everything else is matte black or the raised ink surface. No two
 * sections share a shape: hero with globe, a statement, an asymmetric split,
 * ruled spec-sheet rows, a terminal split, a full-bleed band, two-column rows,
 * a portrait row, then the closing band.
 */

/* ---------------- Hero (dark) ---------------- */

/**
 * One headline, one line, one button. The word rise is CSS, not framer-motion,
 * so the LCP headline paints before hydration. The globe is a canvas in an
 * absolutely positioned, fixed-aspect box: it is never the LCP element and
 * cannot shift layout. It sits right on desktop and behind the text, dimmed, on
 * a phone.
 */
export function Hero() {
  const words = home.hero.title.split(" ");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[28%] bottom-[-8%] w-[118vw] opacity-35 sm:-right-[12%] sm:bottom-auto sm:top-1/2 sm:w-[min(62vw,820px)] sm:-translate-y-1/2 sm:opacity-100 lg:-right-[4%]">
          <HeroGlobe className="w-full" />
        </div>
      </div>
      <Container className="flex min-h-[calc(100svh-var(--ae-header-h))] flex-col justify-between gap-10 pt-12 pb-12 sm:justify-center sm:pt-16 sm:pb-20">
        <div className="max-w-3xl">
          <h1 id="hero-title" aria-label={home.hero.title} className="text-display text-fg">
            {/* The space goes BETWEEN the spans: an inline-block word with a
                non-breaking space inside left no wrap opportunity at all. */}
            {words.map((w, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span aria-hidden className="rise" style={{ animationDelay: `${70 * i}ms` }}>
                  {w}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="rise mt-8 block max-w-[38ch] text-lead text-fg-muted" style={{ animationDelay: "420ms" }}>
            {home.hero.line}
          </p>
        </div>
        <div className="rise block sm:mt-12" style={{ animationDelay: "520ms" }}>
          <Magnetic className="flex sm:inline-flex">
            <LinkButton href={demoCta.href} size="lg" className="w-full sm:w-auto">
              {home.hero.cta}
            </LinkButton>
          </Magnetic>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Vision and Mission (dark, raised) ---------------- */

/**
 * Large type, two rows divided by hairlines, the label in a narrow left column.
 * A statement, not two cards. Both texts are the profile's, verbatim: never
 * reword them here.
 */
export function VisionMission() {
  const v = home.visionMission;
  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-title"
      className="border-y border-border bg-surface py-section"
    >
      <Container>
        <Eyebrow className="mb-5">{v.eyebrow}</Eyebrow>
        <h2 id="vision-mission-title" className="sr-only">
          Vision and mission
        </h2>
        <LineDraw className="mt-8 border-border-strong" />
        <Stagger delay={0.1}>
          {v.panels.map((panel) => (
            <StaggerItem
              key={panel.key}
              className="grid gap-5 border-b border-border-strong py-12 last:border-b-0 lg:grid-cols-[14rem_1fr] lg:gap-16 lg:py-16"
            >
              <p className="label text-fg-subtle">{panel.label}</p>
              <p className="max-w-[40ch] text-h2 font-semibold tracking-[-0.02em] text-fg">{panel.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ---------------- Why AegisZ + three pillars (white) ---------------- */

/** Asymmetric split: the overview left, the three pillars as a ruled list right. */
export function Overview() {
  const o = home.overview;
  return (
    <section id="overview" aria-labelledby="overview-title" className="bg-white py-section">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-24">
          <div>
            <Eyebrow tone="light" className="mb-5">
              {o.eyebrow}
            </Eyebrow>
            <h2 id="overview-title" className="max-w-[22ch] text-h2 text-ink">
              {o.title}
            </h2>
            <p className="mt-7 max-w-measure text-lead text-zinc-500">{o.body}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-zinc-500">{o.pillarsLabel}</h3>
            <Stagger as="ul" className="mt-6">
              {o.pillars.map((p) => (
                <StaggerItem as="li" key={p.title}>
                  <div className="border-t border-zinc-200 py-7">
                    <h4 className="text-h3 text-ink">{p.title}</h4>
                    <p className="mt-3 max-w-measure text-body text-zinc-500">{p.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Four core offerings (dark) ---------------- */

/**
 * Spec-sheet rows, full width: title, description, arrow. Each whole row is the
 * link, so the target is the full row. No cards, no boxes.
 */
export function Offerings() {
  const o = home.offerings;
  return (
    <Section id="offerings" labelledBy="offerings-title">
      <SectionHeading id="offerings-title" eyebrow={o.eyebrow} title={o.title} />
      <Stagger as="ul" className="mt-14 border-b border-border-strong">
        {o.items.map((item) => (
          <StaggerItem as="li" key={item.title}>
            <Link
              href={item.href}
              className="group grid items-start gap-3 border-t border-border-strong py-8 transition-colors hover:border-accent focus-visible:outline-offset-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] md:gap-12"
            >
              <h3 className="text-h3 text-fg">{item.title}</h3>
              <p className="max-w-measure text-body text-fg-muted">{item.body}</p>
              <span className="flex items-center gap-1.5 font-medium text-fg">
                Read more
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={2}
                  className="size-4 transition-transform duration-[var(--ae-dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ---------------- IAAC (dark, with the intent paths) ---------------- */

/**
 * Split: heading and link left, the terminal card right, then the profile's
 * three-step row beneath. The intent-path diagram lives here, behind the
 * section, and on /products/iaac: it is IAAC's picture, not the company's.
 */
export function IaacSection() {
  const c = home.iaac;
  return (
    <section id="iaac" aria-labelledby="iaac-title" className="relative isolate overflow-hidden border-t border-border bg-bg py-section">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-40">
        <IntentPaths />
      </div>
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <Eyebrow className="mb-5">{c.eyebrow}</Eyebrow>
            <h2 id="iaac-title" className="max-w-[24ch] text-h2 text-fg">
              {c.title}
            </h2>
            <p className="mt-7 max-w-measure text-lead text-fg-muted">{c.body}</p>
            <Link
              href={c.href}
              className="mt-9 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
            >
              {c.link}
              <ArrowUpRight aria-hidden strokeWidth={2} className="size-4" />
            </Link>
          </div>
          <Reveal>
            <TerminalCard mode="demo" />
          </Reveal>
        </div>

        <div className="mt-20 border-t border-border-strong pt-14">
          <h3 className="text-sm font-medium text-fg-subtle">{c.stepsLabel}</h3>
          <ProcessSteps
            className="mt-8"
            steps={c.steps.map((s, i) => ({
              number: `0${i + 1}`,
              label: s.title,
              body: s.body,
            }))}
          />
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Cyber Sandbox teaser (dark) ---------------- */

/**
 * A full-bleed band, not a card: the Sandbox is one thing, mentioned once. The
 * status label is "Prototype available" and the link only shows the page —
 * there is nothing to buy or sign up for.
 *
 * The band's signature motion is the keyword run beneath it: the profile's
 * mission list, text only, moving slowly. Every word is approved copy, the
 * marquee pauses on hover and focus, and reduced motion swaps the loop for the
 * same list as a static wrap.
 */
export function SandboxTeaser() {
  const s = home.sandbox;
  return (
    <section id="sandbox" aria-labelledby="sandbox-title" className="border-y border-border bg-surface py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-20">
          <div className="max-w-2xl">
            <Eyebrow className="mb-6">{s.eyebrow}</Eyebrow>
            <h2 id="sandbox-title" className="text-h2 text-fg">
              {s.title}
            </h2>
            <p className="mt-6 max-w-measure text-lead text-fg-muted">{s.body}</p>
          </div>
          <div className="flex flex-col items-start gap-6 lg:items-end">
            <p className="inline-flex items-center rounded-pill border border-dashed border-accent px-4 py-1.5 font-mono text-label uppercase text-accent">
              {s.status}
            </p>
            <Link
              href={s.href}
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
            >
              {s.link}
              <ArrowUpRight aria-hidden strokeWidth={2} className="size-4" />
            </Link>
          </div>
        </div>
      </Container>

      <Marquee
        items={s.missions}
        label={s.missionsLabel}
        variant="text"
        className="mt-14 border-t border-border pt-7"
      />
    </section>
  );
}

/* ---------------- Five core principles (white) ---------------- */

/** Spec-sheet rows: the principle left, its line right, a hairline between. */
export function Principles() {
  const p = home.principles;
  return (
    <section id="principles" aria-labelledby="principles-title" className="bg-white py-section">
      <Container>
        <div className="max-w-4xl">
          <Eyebrow tone="light" className="mb-5">
            {p.eyebrow}
          </Eyebrow>
          <h2 id="principles-title" className="text-h2 text-ink">
            {p.title}
          </h2>
        </div>
        <Stagger as="ul" className="mt-14 border-b border-zinc-200">
          {p.items.map((item) => (
            <StaggerItem as="li" key={item.title}>
              <div className="grid gap-3 border-t border-zinc-200 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-16">
                <h3 className="text-h3 text-ink">{item.title}</h3>
                <p className="max-w-measure text-body text-zinc-500">{item.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ---------------- Leadership (dark) ---------------- */

/**
 * Two leaders, so two wide rows rather than a four-up strip — at this count a
 * four-column grid left two empty cells and read like a gap in the team.
 *
 * The portrait keeps the profile's treatment: a rounded frame with an orange
 * hairline on the dark surface. The images are the profile's own, 480px square,
 * which is the size the source holds; `sizes` stops Next serving more than the
 * frame can use. Alt text names the person and says it is a portrait, because
 * the name beside it is a heading, not a caption.
 */
export function Leadership() {
  const l = home.leadership;
  return (
    <Section id="leadership" labelledBy="leadership-title">
      <SectionHeading id="leadership-title" eyebrow={l.eyebrow} title={l.title} />
      <Stagger as="ul" className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
        {company.leadership.map((person) => (
          <StaggerItem as="li" key={person.name}>
            <div className="flex flex-col gap-7 border-t border-border-strong pt-8 sm:flex-row sm:gap-8">
              <span className="relative size-28 shrink-0 overflow-hidden rounded-lg border border-accent bg-surface-2 sm:size-32">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={`${person.name}, ${person.role} of AegisZ`}
                    fill
                    sizes="(min-width: 640px) 128px, 112px"
                    className="object-cover"
                  />
                ) : (
                  <span aria-hidden className="grid size-full place-items-center font-mono text-lead text-fg-muted">
                    {person.initials}
                  </span>
                )}
              </span>
              <div className="min-w-0">
                <h3 className="text-h3 text-fg">{person.name}</h3>
                <p className="mt-1.5 font-mono text-label uppercase text-accent">{person.role}</p>
                <p className="mt-4 max-w-measure text-body text-fg-muted">{person.summary}</p>
                {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 grid size-11 place-items-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-accent hover:text-fg"
                  >
                    <LinkedInIcon />
                    <span className="sr-only">{person.name} on LinkedIn (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ---------------- Closing band (dark) ---------------- */

export function HomeCta() {
  return (
    <CTABand
      title={home.closing.title}
      body={home.closing.body}
      cta={{ href: demoCta.href, label: "Book a demo" }}
      secondary={{ href: "/contact", label: "Talk to us" }}
    />
  );
}

