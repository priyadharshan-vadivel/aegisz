import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { SectionNumber } from "@/components/ui/SectionNumber";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { CTABand } from "@/components/ui/CTABand";
import { IntentPaths } from "@/components/hero/IntentPaths";
import {
  LineDraw,
  Magnetic,
  Marquee,
  ParallaxLayer,
  Reveal,
  ScrollProgress,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { LinkedInIcon } from "@/components/brand/LinkedInIcon";
import { home } from "@/content/home";
import { company } from "@/content/company";
import { demoCta } from "@/content/site";

/*
 * The homepage, rebuilt against the AegisZ Company Profile 2026. Every string
 * comes from src/content/home.ts, which is the profile's own wording.
 *
 * Sections alternate black and white, as the profile's pages do, and no two use
 * the same shape: hero, a two-panel statement, an asymmetric split, 2x2
 * numbered cards, a terminal split plus a process row, a full-bleed band, a
 * two-column numbered list, a portrait row, then the closing band.
 */

type Cta = { href: string; label: string };

export function CtaPair({
  primary = { href: demoCta.href, label: "Book an IAAC demo" },
  secondary,
}: {
  primary?: Cta;
  secondary: Cta;
}) {
  return (
    <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
      <Magnetic className="flex">
        <LinkButton href={primary.href} size="lg" className="w-full sm:w-auto">
          {primary.label}
        </LinkButton>
      </Magnetic>
      <Magnetic className="flex">
        <LinkButton href={secondary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
          {secondary.label}
        </LinkButton>
      </Magnetic>
    </div>
  );
}

/* ---------------- 01 Hero (dark) ---------------- */

/**
 * One headline, one line, one button — no badges or micro-labels. The word rise
 * is CSS, not framer-motion, so the LCP headline paints before hydration. The
 * background is <IntentPaths>, drawn in code; there is no hero image.
 */
export function Hero() {
  const words = home.hero.title.split(" ");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Drawn in code, not an image: the box is absolute and aria-hidden, so it
          is never the LCP element and cannot shift layout. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Pointer parallax, desktop only; ParallaxLayer is inert on a phone
            and under reduced motion. The layer is oversized so the shift can
            never uncover an edge. */}
        <ParallaxLayer depth={16} className="absolute -inset-8">
          <IntentPaths />
        </ParallaxLayer>
      </div>
      <Container className="flex min-h-[calc(100svh-var(--ae-header-h))] flex-col justify-between gap-10 pt-12 pb-12 sm:justify-center sm:pt-16 sm:pb-20">
        <div className="max-w-5xl">
          <h1 id="hero-title" aria-label={home.hero.title} className="text-display text-fg">
            {/*
              The space goes BETWEEN the spans, not inside them. Each word is an
              inline-block, so a non-breaking space inside it left the headline
              with no wrap opportunity at all and the last word ran past the
              viewport — which overflow-x: clip then cut off.
            */}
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

/* ---------------- 02 Vision and Mission (dark, raised) ---------------- */

/**
 * One statement in two panels, not two cards: a single hairline divides them
 * and each panel carries its own ghost numeral and ◆ label. It sits on the
 * raised surface so it reads as a continuation of the hero rather than a new
 * page, and the white Why AegisZ section below restarts the alternation.
 *
 * Both texts are the profile's, verbatim. Never reword them here.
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
        <Eyebrow number="01" className="mb-5">
          {v.eyebrow}
        </Eyebrow>
        <h2 id="vision-mission-title" className="sr-only">
          Vision and mission
        </h2>

        <LineDraw className="mt-8 border-border-strong" />

        <Stagger className="grid lg:grid-cols-2" delay={0.1}>
          {v.panels.map((panel, i) => (
            <StaggerItem
              key={panel.key}
              className={
                // One hairline between the panels: a left rule on the second
                // from lg, a top rule on the stacked phone layout.
                i === 0
                  ? "relative pt-10 pb-12 lg:pr-16 lg:pb-0"
                  : "relative border-t border-border-strong pt-10 pb-0 lg:border-t-0 lg:border-l lg:pt-10 lg:pl-16"
              }
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -top-2 right-0 hidden font-extrabold leading-none tracking-[-0.04em] text-surface-2 select-none lg:block lg:text-[clamp(4rem,8vw,7rem)]"
              >
                {panel.numeral}
              </span>
              <p className="label text-accent">{panel.label}</p>
              <p className="mt-6 max-w-[34ch] text-h3 font-semibold tracking-[-0.01em] text-fg">
                {panel.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ---------------- 03 Why AegisZ + three pillars (white) ---------------- */

/**
 * Why AegisZ. Asymmetric split: the profile's overview line holds the left
 * column and leads straight into the three pillars, which run down the right as
 * a hairline-ruled list. Deliberately not a three-card grid — the offerings
 * below are the page's only card grid.
 */
export function Overview() {
  const o = home.overview;
  return (
    <section id="overview" aria-labelledby="overview-title" className="bg-white py-section">
      {/* No ghost numeral here: this section's right half is the pillar list, so
          the numeral had nowhere to sit but on top of the copy — and it
          double-numbered against the pillars' own 01. The numeral is kept for
          the sections whose heading row is otherwise empty. */}
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-24">
          <div>
            <Eyebrow number="02" tone="light" className="mb-5">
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
                <StaggerItem as="li" key={p.number}>
                  <div className="grid gap-x-6 gap-y-2 border-t border-zinc-200 py-7 sm:grid-cols-[auto_1fr]">
                    <p aria-hidden className="font-mono text-[1.75rem] leading-none font-bold tabular-nums text-accent">
                      {p.number}
                    </p>
                    <div>
                      <h4 className="text-h3 text-ink">{p.title}</h4>
                      <p className="mt-3 max-w-measure text-body text-zinc-500">{p.body}</p>
                    </div>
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

/* ---------------- 04 Four core offerings (dark) ---------------- */

/** The whole card is the link, so the target is the full tile, not just the title. */
export function Offerings() {
  const o = home.offerings;
  return (
    <Section id="offerings" labelledBy="offerings-title">
      <SectionHeading id="offerings-title" eyebrow={o.eyebrow} number="03" title={o.title} />
      <Stagger as="ul" className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {o.items.map((item) => (
          <StaggerItem as="li" key={item.number} className="h-full">
            <Link
              href={item.href}
              className="group block h-full rounded-sm focus-visible:outline-offset-4"
            >
              <NumberedCard
                number={item.number}
                title={item.title}
                titleAs="h3"
                body={
                  <>
                    {item.body}
                    <span className="mt-4 flex items-center gap-1.5 font-medium text-fg">
                      Read more
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={2}
                        className="size-4 transition-transform duration-[var(--ae-dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </>
                }
                interactive
                className="h-full border-border-strong"
              />
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ---------------- 05 IAAC (white) ---------------- */

/**
 * Split: the terminal card on the left, the heading and link on the right, then
 * the profile's three-step row full width beneath. The card draws itself black
 * on this white section, which is how the profile uses it.
 */
export function IaacSection() {
  const c = home.iaac;
  return (
    <section id="iaac" aria-labelledby="iaac-title" className="bg-white py-section">
      {/* No ghost numeral: the terminal card fills the right half. */}
      <Container>
        {/* Heading first in the DOM: with the card first, a 375px screen opened
            the section on an unexplained terminal. Desktop order is unchanged. */}
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <Eyebrow number="04" tone="light" className="mb-5">
              {c.eyebrow}
            </Eyebrow>
            <h2 id="iaac-title" className="max-w-[24ch] text-h2 text-ink">
              {c.title}
            </h2>
            <p className="mt-7 max-w-measure text-lead text-zinc-500">{c.body}</p>
            <Link
              href={c.href}
              className="mt-9 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-text underline-offset-4 hover:underline"
            >
              {c.link}
              <ArrowUpRight aria-hidden strokeWidth={2} className="size-4" />
            </Link>
          </div>
          <Reveal>
            <TerminalCard mode="demo" />
          </Reveal>
        </div>

        <div className="mt-20 border-t border-zinc-200 pt-14">
          <h3 className="text-sm font-medium text-zinc-500">{c.stepsLabel}</h3>
          <ProcessSteps
            tone="light"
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

/* ---------------- 06 Cyber Sandbox teaser (dark) ---------------- */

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

/* ---------------- 07 Five core principles (white) ---------------- */

/**
 * A numbered list that flows into two columns from md up, so 01–05 read as one
 * sequence rather than an odd row of four plus one.
 */
export function Principles() {
  const p = home.principles;
  return (
    <section id="principles" aria-labelledby="principles-title" className="bg-white py-section">
      <Container className="relative">
        <SectionNumber tone="light">05</SectionNumber>
        <div className="relative max-w-4xl">
          <Eyebrow number="05" tone="light" className="mb-5">
            {p.eyebrow}
          </Eyebrow>
          <h2 id="principles-title" className="text-h2 text-ink">
            {p.title}
          </h2>
        </div>
        {/* The rail fills as the five principles pass: one progress cue for the
            sequence, so no number has to be animated. Decorative, md and up —
            the single-column phone layout has no margin to hang it in. */}
        <ScrollProgress className="mt-16 md:pl-10" railClassName="hidden md:block">
          <Stagger as="ol" className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {p.items.map((item) => (
            <StaggerItem as="li" key={item.number}>
              <div className="flex gap-5 border-t border-zinc-200 pt-6">
                <p aria-hidden className="font-mono text-[1.5rem] leading-none font-bold tabular-nums text-accent">
                  {item.number}
                </p>
                <div>
                  <h3 className="text-h3 text-ink">{item.title}</h3>
                  <p className="mt-3 max-w-measure text-body text-zinc-500">{item.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
          </Stagger>
        </ScrollProgress>
      </Container>
    </section>
  );
}

/* ---------------- 08 Leadership (dark) ---------------- */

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
      <SectionHeading id="leadership-title" eyebrow={l.eyebrow} number="06" title={l.title} />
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

/* ---------------- 09 Closing band (white) ---------------- */

export function HomeCta() {
  return (
    <CTABand
      tone="light"
      title={home.closing.title}
      body={home.closing.body}
      cta={{ href: demoCta.href, label: "Book a demo" }}
      secondary={{ href: "/contact", label: "Talk to us" }}
    />
  );
}

/* ---------------- Shared with other pages ---------------- */

/** Closing CTA for pages that have not been rebuilt yet. Remove when none are left. */
export function ClosingCta({ title = home.closing.title, body }: { title?: string; body?: string }) {
  return (
    <section aria-labelledby="cta-title" className="overflow-hidden border-t border-border">
      <Container className="py-section text-center">
        <h2 id="cta-title" className="mx-auto max-w-[16ch] text-h1 text-fg">
          {title}
        </h2>
        {body && <p className="mx-auto mt-6 max-w-measure text-lead text-fg-muted">{body}</p>}
        <div className="mt-10 flex justify-center">
          <CtaPair secondary={{ href: "/contact", label: "Talk to us" }} />
        </div>
      </Container>
    </section>
  );
}
