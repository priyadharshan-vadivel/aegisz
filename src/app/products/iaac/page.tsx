import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { Magnetic, Reveal, ScrollProgress, Stagger, StaggerItem } from "@/components/motion";
import { iaac } from "@/content/iaac";
import { demoCta } from "@/content/site";
import { JsonLd, breadcrumbLd, softwareLd } from "@/lib/ld";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  // The plan's row, minus the brand: the layout template appends " · AegisZ".
  title: "IAAC | Intent-Aware Access Control for Linux",
  description:
    "IAAC evaluates the intent of Linux commands before they run and allows, blocks or routes them for review, including commands from privileged users.",
  path: "/products/iaac",
});

/*
 * /products/iaac, rebuilt against docs/copy.md on the Products stage.
 *
 * Every shape differs from the homepage's: the hero carries the terminal full
 * width rather than in a split, the three steps run as a vertical rail rather
 * than the horizontal ProcessSteps row, and the six "what IAAC does" items are
 * the page's only card grid.
 *
 * Gone with the deck: the compliance framework marquee, the two-plane
 * architecture diagram, the deployment tiers and their per-server pricing line,
 * the roadmap, the PAM/EDR/SIEM comparison and the gated overview PDF.
 */
export default function IaacPage() {
  return (
    <MotionProvider>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: iaac.name, path: iaac.href }])} />
      <JsonLd data={softwareLd({ name: iaac.name, description: iaac.intro, path: iaac.href })} />
      {/* ---------------- Hero (dark) ---------------- */}
      <section aria-labelledby="iaac-hero" className="overflow-hidden">
        <Container className="pt-14 pb-section sm:pt-24">
          <h1 id="iaac-hero" className="max-w-[22ch] text-display text-fg">
            Intent-aware access control for Linux
          </h1>
          <p className="mt-8 max-w-[52ch] text-lead text-fg-muted">{iaac.intro}</p>
          <div className="mt-10">
            <Magnetic className="flex sm:inline-flex">
              <LinkButton href={demoCta.href} size="lg" className="w-full sm:w-auto">
                Book an IAAC demo
              </LinkButton>
            </Magnetic>
          </div>

          <Reveal y={40} className="mt-20 sm:mt-24">
            <p className="mb-5 text-sm font-medium text-fg-subtle">A command, a verdict, before it runs</p>
            <TerminalCard mode="demo" />
          </Reveal>
        </Container>
      </section>

      {/* ---------------- 01 The problem (white) ---------------- */}
      <section id="problem" aria-labelledby="problem-title" className="bg-white py-section">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-24">
            <div>
              <Eyebrow tone="light" className="mb-5">
                The problem
              </Eyebrow>
              <h2 id="problem-title" className="max-w-[20ch] text-h2 text-ink">
                {iaac.problem.heading}
              </h2>
              <p className="mt-7 max-w-measure text-lead text-zinc-500">{iaac.problem.body}</p>
            </div>
            <Reveal className="lg:pt-16">
              <blockquote className="border-l-2 border-accent pl-7 text-statement text-ink">
                {iaac.problem.quote}
              </blockquote>
            </Reveal>
          </div>

          <p className="mt-20 border-t border-zinc-200 pt-14 text-statement text-accent-text">{iaac.statement}</p>
        </Container>
      </section>

      {/* ---------------- 02 Permission isn't intent (dark band) ---------------- */}
      <section
        id="intent"
        aria-labelledby="intent-title"
        className="border-y border-border bg-surface py-section"
      >
        <Container>
          <Eyebrow className="mb-6">
            The question it answers
          </Eyebrow>
          <h2 id="intent-title" className="max-w-[18ch] text-statement text-fg">
            {iaac.intent.quote}
          </h2>
          <dl className="mt-16 grid gap-10 border-t border-border-strong pt-10 md:grid-cols-2 md:gap-0">
            <div className="md:pr-12">
              <dt className="text-sm font-medium text-fg-subtle">Traditional security</dt>
              <dd className="mt-4 text-h3 text-fg-muted">{iaac.intent.asks}</dd>
            </div>
            <div className="md:border-l md:border-border-strong md:pl-12">
              <dt className="text-sm font-medium text-accent">IAAC</dt>
              <dd className="mt-4 text-h3 text-fg">{iaac.intent.answers}</dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* ---------------- 03 How it works (white) ---------------- */}
      <section id="how-it-works" aria-labelledby="how-title" className="bg-white py-section">
        <Container className="relative">
          <div className="max-w-3xl">
            <Eyebrow tone="light" className="mb-5">
              How it works
            </Eyebrow>
            <h2 id="how-title" className="text-h2 text-ink">
              Three steps, every time
            </h2>
          </div>
          {/* A vertical rail, not the homepage's horizontal step row. This page's
              signature motion: the rail fills as the three steps pass. */}
          <ScrollProgress className="mt-16 sm:pl-10" railClassName="hidden sm:block">
            <Stagger as="ol">
            {iaac.steps.map((step, i) => (
              <StaggerItem as="li" key={step.key}>
                <div className="grid gap-4 border-t border-zinc-200 py-10 sm:grid-cols-[6rem_1fr] sm:gap-10 lg:grid-cols-[10rem_1fr]">
                  <p aria-hidden className="font-mono text-[2.5rem] leading-none font-bold tabular-nums text-accent">
                    0{i + 1}
                  </p>
                  <div>
                    <h3 className="text-h3 text-ink">{step.title}</h3>
                    <p className="mt-3 max-w-measure text-body text-zinc-500">{step.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
            </Stagger>
          </ScrollProgress>
        </Container>
      </section>

      {/* ---------------- 04 What IAAC does (dark) ---------------- */}
      <Section id="capabilities" labelledBy="does-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <h2 id="does-title" className="max-w-[14ch] text-h2 text-fg">
            What IAAC does for a privileged session
          </h2>
          <Stagger as="ul">
            {iaac.does.map((item) => (
              <StaggerItem as="li" key={item.number}>
                <div className="border-t border-border-strong py-7 sm:grid sm:grid-cols-[2fr_3fr] sm:gap-10">
                  <h3 className="text-h3 text-fg">{item.title}</h3>
                  <p className="mt-2 text-body text-fg-muted sm:mt-0">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* ---------------- 05 Guardrails (white) ---------------- */}
      <section id="guardrails" aria-labelledby="guardrails-title" className="bg-white py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <h2 id="guardrails-title" className="max-w-[16ch] text-h2 text-ink">
                Built so it never gets in the way
              </h2>
            </div>
            <Stagger as="div">
              <dl>
              {iaac.guardrails.map((g) => (
                <StaggerItem key={g.title} className="border-t border-zinc-200 py-8">
                  <dt className="text-h3 text-ink">{g.title}</dt>
                  <dd className="mt-2 max-w-measure text-body text-zinc-500">{g.body}</dd>
                </StaggerItem>
              ))}
              </dl>
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ---------------- 06 Try it (dark band) ---------------- */}
      <section id="try-it" aria-labelledby="try-title" className="border-y border-border bg-surface py-section">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow className="mb-5">
                Try it
              </Eyebrow>
              <h2 id="try-title" className="max-w-[18ch] text-h2 text-fg">
                Type a command, see the verdict
              </h2>
              <p className="mt-7 max-w-measure text-lead text-fg-muted">
                Pick one of ours or type your own, and see what IAAC would decide.
              </p>
            </div>
            <TerminalCard mode="interactive" />
          </div>
        </Container>
      </section>

      {/* ---------------- 07 Deployment (white) ---------------- */}
      <section id="deployment" aria-labelledby="deploy-title" className="bg-white py-section">
        <Container>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-20">
            <div>
              <h2 id="deploy-title" className="text-h2 text-ink">
                Where it runs
              </h2>
            </div>
            <div className="md:pt-2">
              <p className="max-w-measure text-lead text-zinc-500">{iaac.deployment}</p>
              <p className="mt-6 max-w-measure text-body text-zinc-500">
                IAAC also powers the pre-execution threat defence missions in the{" "}
                <Link href="/products/cyber-sandbox" className="font-medium text-accent-text underline-offset-4 hover:underline">
                  Practical Cyber Sandbox
                </Link>
                .
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-text underline-offset-4 hover:underline"
              >
                Contact us
                <ArrowUpRight aria-hidden strokeWidth={2} className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Closing band (dark) ---------------- */}
      <CTABand
        id="iaac-cta"
        title="See it judge a command in your environment"
        body={iaac.closing}
        cta={{ href: demoCta.href, label: "Book an IAAC demo" }}
        secondary={{ href: "/contact", label: "Talk to us" }}
      />
    </MotionProvider>
  );
}
