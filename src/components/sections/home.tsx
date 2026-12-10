import { Fragment } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { GlobeLazy } from "@/components/hero/GlobeLazy";
import { Reveal } from "@/components/motion/Reveal";
import { ScaleOnScroll } from "@/components/motion/ScaleOnScroll";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { home } from "@/content/home";
import { visionVideo } from "@/content/video";
import { ConnectDialog } from "./ConnectDialog";
import { VideoSlot } from "./VideoSlot";

/*
 * The homepage: one idea per screen, huge type, a lot of room. No cards, no
 * eyebrow + heading + grid, no decorative icons. Numbers appear once, on the
 * process, where the order is real.
 */

/** Each idea gets a screen. */
const screen = "flex min-h-[min(100svh,60rem)] flex-col justify-center py-section";

/**
 * The word rise is CSS, so the LCP headline paints before hydration. The whole
 * globe sits beside the headline on a wide screen and, smaller and dimmed,
 * behind it on a narrow one. Its box is fixed-aspect from the first paint and
 * the canvas loads after idle, so it never shifts layout or delays the text.
 */
export function Hero() {
  const words = home.hero.title.split(" ");
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-var(--ae-header-h))] items-center overflow-hidden py-16"
    >
      <Container className="grid items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div className="text-center lg:text-left">
          <h1 id="hero-title" aria-label={home.hero.title} className="text-display text-fg">
            {words.map((w, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span aria-hidden className="rise" style={{ animationDelay: `${70 * i}ms` }}>
                  {w}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="rise mx-auto mt-6 block max-w-[34ch] text-lead text-fg lg:mx-0" style={{ animationDelay: "320ms" }}>
            {home.hero.line}
          </p>
          <div className="rise mt-9 block" style={{ animationDelay: "420ms" }}>
            <a href="#vision" className={buttonClasses("primary", "lg")}>
              {home.hero.cta}
            </a>
          </div>
        </div>
        <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[min(92vw,30rem)] -translate-x-1/2 -translate-y-1/2 opacity-40 lg:static lg:z-auto lg:w-full lg:max-w-[40rem] lg:translate-x-0 lg:translate-y-0 lg:justify-self-end lg:opacity-100">
          <ScaleOnScroll leaving from={1} to={1.12}>
            <GlobeLazy className="w-full" />
          </ScaleOnScroll>
        </div>
      </Container>
    </section>
  );
}

function Statement({ id, label, text }: { id: string; label: string; text: string }) {
  return (
    <Reveal>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-sand">
        {label}
      </h2>
      <ScaleOnScroll from={0.94}>
        <p className="mt-8 text-statement text-balance text-fg">{text}</p>
      </ScaleOnScroll>
    </Reveal>
  );
}

/** Vision first, then Mission (verbatim), close enough to read as a pair, then the film that says both. */
export function VisionMission() {
  return (
    <>
      <section aria-label="Vision and mission" className="py-section">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div id="vision">
              <Statement id="vision" {...home.vision} />
            </div>
            <div id="mission" className="mt-[clamp(11rem,6rem+10vw,15rem)]">
              <Statement id="mission" {...home.mission} />
            </div>
          </div>
        </Container>
      </section>
      {visionVideo && (
        <section aria-label={visionVideo.title} className="pb-section">
          <Container className="max-w-6xl">
            <ScaleOnScroll from={0.9}>
              <VideoSlot dockable />
            </ScaleOnScroll>
          </Container>
        </section>
      )}
    </>
  );
}

export function WhyAegisZ() {
  const w = home.why;
  return (
    <section id="why" aria-labelledby="why-title" className={`${screen} bg-light`}>
      <Container className="max-w-6xl">
        <ScaleOnScroll from={0.94}>
          <h2 id="why-title" className="max-w-[18ch] text-mega text-ink">
            {w.title}
          </h2>
        </ScaleOnScroll>
        <Reveal className="mt-12 grid gap-8 md:grid-cols-2 md:gap-16">
          <p className="max-w-measure text-lead text-zinc-500">{w.body}</p>
          <p className="max-w-[28ch] text-h3 text-ink">{w.custom}</p>
        </Reveal>
      </Container>
    </section>
  );
}

/** The one real sequence on the site, so the one place with numbers. */
export function HowWeWork() {
  const p = home.process;
  return (
    <section id="process" aria-labelledby="process-title" className="py-section">
      <Container className="max-w-6xl">
        <h2 id="process-title" className="text-lg font-semibold text-sand">
          {p.title}
        </h2>
        <Stagger as="ol" className="mt-12 space-y-12 md:space-y-16">
          {p.steps.map((s) => (
            <StaggerItem as="li" key={s.label} className="grid gap-3 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-10">
              <span className="pt-2 text-lg font-semibold text-green tabular-nums md:pt-5">{s.number}</span>
              <div>
                <h3 className="text-mega text-fg">{s.label}</h3>
                <p className="mt-3 max-w-measure text-lead text-fg-muted">{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/** Whole row is the link. */
export function Offerings() {
  const o = home.offerings;
  return (
    <section id="offerings" aria-labelledby="offerings-title" className={`${screen} bg-light`}>
      <Container className="max-w-6xl">
        <h2 id="offerings-title" className="text-lg font-semibold text-zinc-500">
          {o.title}
        </h2>
        <Stagger as="ul" className="mt-10">
          {o.items.map((item) => (
            <StaggerItem as="li" key={item.title} className="border-t border-zinc-200 first:border-t-0">
              <Link href={item.href} className="group block py-10">
                <h3 className="max-w-[24ch] text-h2 text-ink group-hover:text-accent-text">{item.title}</h3>
                <p className="mt-4 max-w-measure text-body text-zinc-500">{item.body}</p>
                <span className="mt-3 inline-block text-body font-semibold text-accent-text underline-offset-4 group-hover:underline">
                  Learn more
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function Principles() {
  const p = home.principles;
  return (
    <section id="principles" aria-labelledby="principles-title" className={screen}>
      <Container className="max-w-5xl">
        <h2 id="principles-title" className="text-lg font-semibold text-sand">
          {p.title}
        </h2>
        <Stagger as="ul" className="mt-14 space-y-12">
          {p.items.map((item) => (
            <StaggerItem as="li" key={item.title}>
              <h3 className="text-h2 text-fg">{item.title}</h3>
              <p className="mt-3 max-w-measure text-body text-fg-muted">{item.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function Closing() {
  const c = home.closing;
  return (
    <section aria-labelledby="closing-title" className={`${screen} items-center bg-light text-center`}>
      <Container>
        <ScaleOnScroll from={0.9}>
          <h2 id="closing-title" className="mx-auto max-w-[16ch] text-mega text-ink">
            {c.title}
          </h2>
        </ScaleOnScroll>
        <div className="mt-12">
          <ConnectDialog label={c.cta} />
        </div>
      </Container>
    </section>
  );
}
